"""Create the method diagram images and video from recorded experiment checkpoints."""

import json
from pathlib import Path

import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont


ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / "assets"
DATA = json.loads((ASSETS / "generated" / "results.json").read_text(encoding="utf-8"))
HERO = next(case for case in DATA["cases"] if case["group"] == "hero")


def font(size, bold=False):
    names = ["seguisb.ttf" if bold else "segoeui.ttf", "DejaVuSans-Bold.ttf" if bold else "DejaVuSans.ttf"]
    for name in names:
        for path in (Path("C:/Windows/Fonts") / name, Path(name)):
            try:
                return ImageFont.truetype(str(path), size)
            except OSError:
                pass
    return ImageFont.load_default()


def save_downsamples():
    pixels = np.asarray(Image.open(ROOT / HERO["images"]["noisy"]), dtype=np.float32)
    pairs = [(pixels[0::2, 1::2] + pixels[1::2, 0::2]) / 2,
             (pixels[0::2, 0::2] + pixels[1::2, 1::2]) / 2]
    target = ASSETS / "method"
    target.mkdir(exist_ok=True)
    for index, pair in enumerate(pairs, 1):
        Image.fromarray(np.round(pair).astype(np.uint8)).save(target / f"d{index}.png")


def video_frame(checkpoint, progress):
    frame = Image.new("RGB", (960, 540), "#173b32")
    image = Image.open(ROOT / checkpoint["image"]).convert("RGB").resize((456, 456), Image.Resampling.LANCZOS)
    frame.paste(image, (42, 42))
    draw = ImageDraw.Draw(frame)
    draw.text((534, 56), "ZERO-SHOT NOISE2NOISE", font=font(18, True), fill="#a7ccb1")
    draw.text((534, 116), f"Step {checkpoint['step']:,}", font=font(43, True), fill="#ffffff")
    draw.text((534, 194), "Reconstruction PSNR", font=font(21), fill="#cedccf")
    draw.text((534, 223), f"{checkpoint['psnr']:.2f} dB", font=font(44, True), fill="#f1b783")
    draw.text((534, 305), f"SSIM  {checkpoint['ssim']:.3f}", font=font(23), fill="#e6f1e3")
    draw.text((534, 345), f"Elapsed  {checkpoint['seconds']:.1f} s", font=font(23), fill="#e6f1e3")
    draw.rounded_rectangle((534, 410, 910, 420), 5, fill="#6b8d7e")
    draw.rounded_rectangle((534, 410, 534 + max(10, 376 * progress), 420), 5, fill="#e78a51")
    draw.text((534, 444), "Kodak24 • Gaussian σ = 25", font=font(17), fill="#cedccf")
    draw.text((534, 475), "Saved experimental checkpoints", font=font(17), fill="#cedccf")
    return cv2.cvtColor(np.asarray(frame), cv2.COLOR_RGB2BGR)


def save_video():
    path = ASSETS / "training-replay.webm"
    fps = 24
    writer = cv2.VideoWriter(str(path), cv2.VideoWriter_fourcc(*"VP80"), fps, (960, 540))
    if not writer.isOpened():
        raise RuntimeError("OpenCV needs an FFmpeg build with VP8 encoding support.")
    for index, checkpoint in enumerate(HERO["history"]):
        frame = video_frame(checkpoint, checkpoint["step"] / HERO["steps"])
        duration = 1.8 if index in (0, len(HERO["history"]) - 1) else 1.0
        for _ in range(round(fps * duration)):
            writer.write(frame)
    writer.release()
    capture = cv2.VideoCapture(str(path))
    if not capture.isOpened() or not capture.read()[0]:
        raise RuntimeError("The generated video could not be decoded.")
    capture.release()


if __name__ == "__main__":
    save_downsamples()
    save_video()
