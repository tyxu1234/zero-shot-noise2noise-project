"""Reproduce ZS-N2N with the authors' Colab hyperparameters; run controlled extensions."""

import argparse
import json
import math
import time
from pathlib import Path

import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, median_filter
from skimage.metrics import structural_similarity
from skimage.restoration import denoise_nl_means
import torch
import torch.nn as nn
import torch.nn.functional as F


ROOT = Path(__file__).resolve().parents[1]
DATA = Path(__file__).parent / "data" / "kodak"
OUTPUT = ROOT / "assets" / "generated"
SCENES = {"04": "Portrait", "13": "Woodland", "20": "Aircraft", "23": "Parrots"}
CHECKPOINTS = [0, 25, 100, 250, 500, 1000, 1500, 2000, 3000]


class NoisePredictor(nn.Module):
    def __init__(self, channels=3, width=48):
        super().__init__()
        self.layers = nn.Sequential(
            nn.Conv2d(channels, width, 3, padding=1), nn.LeakyReLU(0.2),
            nn.Conv2d(width, width, 3, padding=1), nn.LeakyReLU(0.2),
            nn.Conv2d(width, channels, 1),
        )

    def forward(self, image):
        return self.layers(image)


def pair_downsample(image):
    # Same fixed diagonal kernels as the paper, expressed without creating filters each step.
    a, b = image[..., 0::2, 0::2], image[..., 0::2, 1::2]
    c, d = image[..., 1::2, 0::2], image[..., 1::2, 1::2]
    return (b + c) * 0.5, (a + d) * 0.5


def crop(scene, size):
    img = Image.open(DATA / f"kodim{scene}.png").convert("RGB")
    x, y = (img.width - size) // 2, (img.height - size) // 2
    return np.asarray(img.crop((x, y, x + size, y + size)), dtype=np.float32) / 255


def make_noisy(clean, kind, level, seed):
    rng = np.random.default_rng(seed)
    if kind == "gaussian":
        return np.clip(clean + rng.normal(0, level / 255, clean.shape), 0, 1).astype(np.float32)
    if kind == "poisson":
        return (rng.poisson(clean * level) / level).astype(np.float32)
    if kind == "correlated":
        noise = gaussian_filter(rng.normal(size=clean.shape), sigma=(1.0, 1.0, 0))
        noise = (noise - noise.mean(axis=(0, 1), keepdims=True)) / noise.std(axis=(0, 1), keepdims=True)
        return np.clip(clean + noise * level / 255, 0, 1).astype(np.float32)
    raise ValueError(kind)


def measure(clean, pred):
    mse = float(np.mean((clean - pred) ** 2))
    return {"psnr": -10 * math.log10(max(mse, 1e-15)),
            "ssim": float(structural_similarity(clean, pred, data_range=1, channel_axis=-1))}


def estimate_noise_sigma(image):
    """Robust blind estimate from normalized 2x2 Haar diagonal coefficients."""
    detail = (image[0::2, 0::2] + image[1::2, 1::2]
              - image[0::2, 1::2] - image[1::2, 0::2]) / 2
    center = np.median(detail, axis=(0, 1), keepdims=True)
    return float(np.mean(np.median(np.abs(detail - center), axis=(0, 1)) / 0.67448975))


def tensor(image, device):
    return torch.from_numpy(image.copy()).permute(2, 0, 1).unsqueeze(0).to(
        device=device, memory_format=torch.channels_last)


def array(image):
    return image.detach().cpu().squeeze(0).permute(1, 2, 0).numpy()


def save_image(path, image):
    Image.fromarray(np.round(np.clip(image, 0, 1) * 255).astype(np.uint8)).save(path)


def relative(path):
    return path.relative_to(ROOT).as_posix()


def denoise(clean, noisy, steps, width, variant, device, folder, keep_frames):
    torch.manual_seed(2026)
    net = NoisePredictor(width=width).to(device=device, memory_format=torch.channels_last)
    count = sum(p.numel() for p in net.parameters())
    y = tensor(noisy, device)
    d1, d2 = pair_downsample(y)
    pair = torch.cat([d1, d2]).contiguous(memory_format=torch.channels_last)
    opt = torch.optim.Adam(net.parameters(), lr=0.001)
    schedule = torch.optim.lr_scheduler.StepLR(opt, step_size=1000, gamma=0.5)
    history = []
    if device.type == "cuda":
        torch.cuda.synchronize()
    start = time.perf_counter()

    @torch.no_grad()
    def snapshot(step, loss=None):
        pred = noisy if step == 0 else array((y - net(y)).clamp(0, 1))
        row = {"step": step, **measure(clean, pred), "loss": loss,
               "seconds": time.perf_counter() - start}
        if keep_frames:
            path = folder / f"step-{step}.png"
            save_image(path, pred)
            row["image"] = relative(path)
        history.append(row)
        return pred

    snapshot(0)
    for step in range(1, steps + 1):
        opt.zero_grad(set_to_none=True)
        p1, p2 = (pair - net(pair)).chunk(2)
        residual = F.mse_loss(p1, d2)
        if variant != "asymmetric":
            residual = (residual + F.mse_loss(p2, d1)) / 2
        if variant == "no-consistency":
            loss = residual
        else:
            q1, q2 = pair_downsample(y - net(y))
            consistency = F.mse_loss(p1, q1)
            if variant != "asymmetric":
                consistency = (consistency + F.mse_loss(p2, q2)) / 2
            loss = consistency if variant == "no-residual" else residual + consistency
        loss.backward()
        opt.step()
        schedule.step()
        if step in CHECKPOINTS or step == steps:
            pred = snapshot(step, float(loss.detach()))
            if step in (500, 1000, 2000, 3000) or step == steps:
                print(f"  {step:4d}/{steps}  {history[-1]['psnr']:.2f} dB  {history[-1]['seconds']:.1f}s", flush=True)
    if device.type == "cuda":
        torch.cuda.synchronize()
    elapsed = time.perf_counter() - start
    return pred, history, count, elapsed


def run_case(scene, size, kind, level, steps, width, variant, group, device, seed=42):
    case_id = f"{group}-{scene}-{kind}-{level}-{size}-{width}-{variant}-{steps}"
    folder = OUTPUT / case_id
    folder.mkdir(parents=True, exist_ok=True)
    print(f"{case_id}", flush=True)
    clean = crop(scene, size)
    noisy = make_noisy(clean, kind, level, seed)
    visual = group != "benchmark" or scene in SCENES
    if visual:
        save_image(folder / "clean.png", clean)
        save_image(folder / "noisy.png", noisy)
    pred, history, params, elapsed = denoise(clean, noisy, steps, width, variant, device, folder, visual)
    if visual:
        save_image(folder / "denoised.png", pred)
        save_image(folder / "error.png", np.clip(np.mean(abs(clean - pred), axis=2) * 5, 0, 1))
    sigma = estimate_noise_sigma(np.clip(noisy, 0, 1))
    baselines = {
        "Gaussian blur": gaussian_filter(noisy, sigma=(0.9, 0.9, 0)),
        "Median": median_filter(noisy, size=(3, 3, 1)),
        "Non-local means": denoise_nl_means(np.clip(noisy, 0, 1), h=max(0.6 * sigma, 1e-6),
                                            sigma=sigma, patch_size=5, patch_distance=6,
                                            fast_mode=True, channel_axis=-1),
    }
    scores = {"Noisy": measure(clean, noisy), "ZS-N2N": measure(clean, pred)}
    images = {name: relative(folder / f"{name}.png") for name in ("clean", "noisy", "denoised", "error")} if visual else {}
    for label, output in baselines.items():
        name = label.lower().replace(" ", "-")
        path = folder / f"{name}.png"
        output = np.clip(output, 0, 1)
        scores[label] = measure(clean, output)
        if visual:
            save_image(path, output)
            images[name] = relative(path)
    data = {"id": case_id, "group": group, "scene": scene, "name": SCENES.get(scene, f"Kodak {scene}"),
            "size": size, "noise": kind, "level": level, "seed": seed, "steps": steps,
            "width": width, "variant": variant, "params": params, "seconds": elapsed,
            "device": torch.cuda.get_device_name(device) if device.type == "cuda" else "CPU",
            "scores": scores, "images": images, "history": history}
    (folder / "result.json").write_text(json.dumps(data, indent=2), encoding="utf-8")
    return data


def publish():
    results = [json.loads(path.read_text(encoding="utf-8")) for path in OUTPUT.glob("*/result.json")]
    results.sort(key=lambda row: (row["group"], row["scene"], row["noise"], row["level"], row["width"], row["variant"]))
    payload = {"settings": {"dataset": "Kodak24", "optimizer": "Adam", "lr": .001,
                           "decayEvery": 1000, "decay": .5, "torch": torch.__version__,
                           "seed": 42, "modelSeed": 2026}, "cases": results}
    cpu_reference = Path(__file__).parent / "cpu_reference.json"
    if cpu_reference.exists():
        cpu = json.loads(cpu_reference.read_text(encoding="utf-8"))
        payload["cpuReference"] = {"scene": cpu["scene"], "steps": cpu["steps"],
                                   "seconds": cpu["seconds"], "psnr": cpu["scores"]["ZS-N2N"]["psnr"]}
    raw = json.dumps(payload, indent=2, ensure_ascii=False)
    (OUTPUT / "results.json").write_text(raw, encoding="utf-8")
    (OUTPUT / "results.js").write_text("window.EXPERIMENTS = " + raw + ";\n", encoding="utf-8")


def plan(mode):
    if mode == "hero":
        return [("23", 256, "gaussian", 25, 3000, 48, "full", "hero")]
    if mode == "reproduction":
        return [(s, 256, "gaussian", 25, 2000, 48, "full", "reproduction") for s in ("04", "13", "20")]
    if mode == "noise":
        return [(s, 128, kind, level, 1000, 48, "full", "noise")
                for kind, levels in (("gaussian", (10, 25, 50)), ("poisson", (50, 25, 10)))
                for level in levels for s in ("04", "23")]
    if mode == "benchmark":
        # Complete Kodak24, center crops and all six settings from Table 1.
        return [(f"{s:02d}", 256, kind, level, 2000, 48, "full", "benchmark")
                for kind, levels in (("gaussian", (25, 10, 50)), ("poisson", (50, 25, 10)))
                for level in levels for s in range(1, 25)]
    if mode == "ablation":
        return [("23", 128, "gaussian", 25, 1000, 48, v, "ablation")
                for v in ("full", "asymmetric", "no-consistency", "no-residual")]
    if mode == "extensions":
        return [("23", 128, "gaussian", 25, 1000, w, "full", "width") for w in (8, 16, 24, 48)] + [
            (s, 128, kind, 25, 1000, 48, "full", "correlation")
            for s in ("04", "23") for kind in ("gaussian", "correlated")]
    raise ValueError(mode)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--mode", choices=["hero", "reproduction", "noise", "benchmark", "ablation", "extensions", "all", "gpu-study"], default="all")
    parser.add_argument("--threads", type=int, default=4)
    parser.add_argument("--device", default="auto", help="auto, cpu, cuda or cuda:N")
    args = parser.parse_args()
    torch.set_num_threads(args.threads)
    torch.set_num_interop_threads(1)
    device = torch.device("cuda" if torch.cuda.is_available() else "cpu") if args.device == "auto" else torch.device(args.device)
    print(f"Running on {torch.cuda.get_device_name(device) if device.type == 'cuda' else 'CPU'}", flush=True)
    OUTPUT.mkdir(parents=True, exist_ok=True)
    if args.mode == "gpu-study":
        modes = ["hero", "noise", "ablation", "extensions", "benchmark"]
    elif args.mode == "all":
        modes = ["hero", "noise", "ablation", "extensions", "reproduction"]
    else:
        modes = [args.mode]
    for mode in modes:
        for case in plan(mode):
            s, size, kind, level, steps, width, variant, group = case
            key = f"{group}-{s}-{kind}-{level}-{size}-{width}-{variant}-{steps}"
            if not (OUTPUT / key / "result.json").exists():
                run_case(*case, device)
            publish()


if __name__ == "__main__":
    main()
