"use strict";

const $ = (id) => document.getElementById(id);
const data = window.EXPERIMENTS || { cases: [], settings: {} };
const cases = data.cases;
const hero = cases.find((c) => c.group === "hero");
const fmt = (value, n = 2) => Number.isFinite(value) ? value.toFixed(n) : "—";
const mean = (values) => values.length ? values.reduce((a, b) => a + b, 0) / values.length : null;
const models = ["Noisy", "Gaussian blur", "Median", "Non-local means", "ZS-N2N"];
const imageKeys = { "Noisy": "noisy", "Gaussian blur": "gaussian-blur", "Median": "median", "Non-local means": "non-local-means", "Clean": "clean" };
const colors = { teal: "#207c69", orange: "#e78a51", gray: "#889b8e", navy: "#6477a3", grid: "#e1e8e0", muted: "#64716c", ink: "#192a28" };
const noiseLabel = (c) => c.noise === "poisson" ? `Poisson λ = ${c.level}` : `${c.noise === "correlated" ? "Correlated Gaussian" : "Gaussian"} σ = ${c.level}`;
const titleCase = (s) => s[0].toUpperCase() + s.slice(1);

function setImage(id, path) {
  if (path) $(id).src = path;
}

function populate(select, values, selected) {
  select.replaceChildren(...values.map(([value, label]) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = label;
    return option;
  }));
  if (values.some(([value]) => String(value) === String(selected))) select.value = selected;
}

document.querySelectorAll(".comparison").forEach((element) => {
  const range = element.querySelector("input");
  range.addEventListener("input", () => element.style.setProperty("--split", `${range.value}%`));
  range.addEventListener("pointerdown", (event) => {
    const rect = range.getBoundingClientRect();
    range.value = Math.max(0, Math.min(100, (event.clientX - rect.left) / rect.width * 100));
    range.dispatchEvent(new Event("input"));
  });
});

function initHero() {
  if (!hero) return;
  const before = hero.scores.Noisy.psnr;
  const after = hero.scores["ZS-N2N"].psnr;
  $("hero-input-score").textContent = `${fmt(before, 1)} dB`;
  $("hero-output-score").textContent = `${fmt(after, 1)} dB`;
  $("hero-gain").textContent = `+${fmt(after - before, 1)} dB`;
  $("hero-params").textContent = `${fmt(hero.params / 1000, 1)}k`;
  $("hero-time").textContent = `${fmt(hero.seconds, 1)}s`;
  $("hero-device").textContent = hero.device?.includes("V100") ? "V100S optimization" : "CPU optimization";
  setImage("hero-before", hero.images.noisy);
  setImage("hero-after", hero.images.denoised);
  setImage("method-input", hero.images.noisy);
  setImage("method-output", hero.images.denoised);
  $("compute-device").textContent = hero.device || "CPU";
  if (data.cpuReference && hero.device?.includes("V100")) {
    const speedup = data.cpuReference.seconds / hero.seconds;
    $("hardware-comparison").hidden = false;
    $("hardware-speed").textContent = `${fmt(speedup, 1)}× (${fmt(data.cpuReference.seconds, 1)}s vs ${fmt(hero.seconds, 1)}s)`;
  }
}

let noiseSamples = [-.61, 1.18, -.94, .39];
const cleanPatch = [119, 124, 127, 132];
function updatePatch() {
  const sigma = Number($("pixel-sigma").value);
  const pixels = cleanPatch.map((value, i) => Math.max(0, Math.min(255, Math.round(value + noiseSamples[i] * sigma))));
  Array.from($("pixel-grid").children).forEach((cell, index) => {
    const value = pixels[index];
    cell.style.background = `rgb(${value}, ${value}, ${value})`;
    cell.style.color = value > 143 ? "#1c3227" : "#fff";
    cell.innerHTML = `${value}<small>${["a", "b", "c", "d"][index]}</small>`;
  });
  const d1 = (pixels[1] + pixels[2]) / 2;
  const d2 = (pixels[0] + pixels[3]) / 2;
  $("pixel-sigma-value").textContent = sigma;
  $("pixel-d1").textContent = fmt(d1, 1);
  $("pixel-d2").textContent = fmt(d2, 1);
  $("pixel-mean").textContent = fmt(mean(cleanPatch), 1);
  $("pair-average").textContent = fmt((d1 + d2) / 2, 1);
}
$("pixel-sigma").addEventListener("input", updatePatch);
$("new-patch").addEventListener("click", () => {
  noiseSamples = cleanPatch.map(() => Math.sqrt(-2 * Math.log(Math.max(Math.random(), 1e-9))) * Math.cos(2 * Math.PI * Math.random()));
  updatePatch();
});

const galleryCases = cases.filter((c) => ["hero", "benchmark", "noise", "reproduction"].includes(c.group) && c.images?.denoised);
const sceneOrder = ["23", "04", "13", "20"];
const groupedGallery = new Map();
galleryCases.sort((a, b) => (b.group === "benchmark") - (a.group === "benchmark") || b.size - a.size || b.steps - a.steps);
for (const c of galleryCases) {
  const key = `${c.scene}-${c.noise}-${c.level}`;
  if (!groupedGallery.has(key)) groupedGallery.set(key, c);
}
let selectedCase;
function unique(values) { return [...new Set(values)]; }

function updateGalleryOptions() {
  const scene = $("gallery-scene").value;
  const subset = [...groupedGallery.values()].filter((c) => c.scene === scene);
  const noises = unique(subset.map((c) => c.noise));
  populate($("gallery-noise"), noises.map((n) => [n, titleCase(n)]), $("gallery-noise").value || "gaussian");
  const noise = $("gallery-noise").value;
  const levels = unique(subset.filter((c) => c.noise === noise).map((c) => c.level)).sort((a,b) => a - b);
  populate($("gallery-level"), levels.map((n) => [n, `${noise === "poisson" ? "λ" : "σ"} = ${n}`]), $("gallery-level").value || 25);
  updateGallery();
}

function updateGallery() {
  selectedCase = groupedGallery.get(`${$("gallery-scene").value}-${$("gallery-noise").value}-${$("gallery-level").value}`);
  if (!selectedCase) return;
  const c = selectedCase;
  const method = $("gallery-method").value;
  setImage("gallery-before", c.images[imageKeys[method]]);
  setImage("gallery-after", c.images.denoised);
  $("gallery-before-label").textContent = method === "Clean" ? "GROUND TRUTH" : method.toUpperCase();
  $("case-label").textContent = `KODAK24 / IMAGE ${c.scene}`;
  $("case-title").textContent = c.name;
  $("case-description").textContent = `${noiseLabel(c)} · ${c.size} × ${c.size} RGB crop.`;
  $("case-psnr").textContent = fmt(c.scores["ZS-N2N"].psnr);
  $("case-ssim").textContent = fmt(c.scores["ZS-N2N"].ssim, 3);
  $("case-meta").textContent = `${c.steps.toLocaleString()} steps · ${fmt(c.seconds, 1)}s · ${c.device || "CPU"}`;
  setImage("clean-thumbnail", c.images.clean);
  setImage("error-thumbnail", c.images.error);
  const high = Math.max(...models.map((m) => c.scores[m]?.psnr || 0), 30);
  $("baseline-bars").replaceChildren(...models.map((m) => barRow(m, c.scores[m]?.psnr, high, "baseline-row", m === "ZS-N2N" ? "current" : "")));
}

function barRow(label, score, high, className, modifier = "") {
  const row = document.createElement("div");
  row.className = `${className} ${modifier}`;
  const labelEl = document.createElement("span"); labelEl.textContent = label;
  const track = document.createElement("div"); track.className = "bar-track";
  const bar = document.createElement("i"); bar.className = "bar-fill"; bar.style.width = `${Math.max(0, (score || 0) / high * 100)}%`;
  track.append(bar);
  const value = document.createElement("strong"); value.textContent = fmt(score, 2);
  row.append(labelEl, track, value);
  return row;
}

function initGallery() {
  const scenes = unique([...groupedGallery.values()].map((c) => c.scene)).sort((a,b) => sceneOrder.indexOf(a) - sceneOrder.indexOf(b));
  populate($("gallery-scene"), scenes.map((s) => [s, `${[...groupedGallery.values()].find((c) => c.scene === s).name} · ${s}`]), "23");
  $("gallery-scene").addEventListener("change", updateGalleryOptions);
  $("gallery-noise").addEventListener("change", updateGalleryOptions);
  $("gallery-level").addEventListener("change", updateGallery);
  $("gallery-method").addEventListener("change", updateGallery);
  $("reset-comparison").addEventListener("click", () => {
    const range = $("gallery-comparison").querySelector("input"); range.value = 50; range.dispatchEvent(new Event("input"));
  });
  updateGalleryOptions();
  $("show-clean").addEventListener("click", () => showImage(selectedCase?.images.clean, "Held-out clean reference"));
  $("show-error").addEventListener("click", () => showImage(selectedCase?.images.error, "Per-pixel mean absolute RGB error ×5, clipped for display"));
}

function showImage(path, caption) {
  if (!path) return;
  setImage("dialog-image", path); $("dialog-caption").textContent = caption; $("image-dialog").showModal();
}
$("close-dialog").addEventListener("click", () => $("image-dialog").close());
$("image-dialog").addEventListener("click", (event) => { if (event.target === $("image-dialog")) $("image-dialog").close(); });

function drawChart(canvas, xValues, series, options = {}) {
  const rect = canvas.getBoundingClientRect();
  const width = Math.max(260, rect.width), height = Math.max(180, rect.height);
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(width * ratio); canvas.height = Math.round(height * ratio);
  const ctx = canvas.getContext("2d"); ctx.scale(ratio, ratio);
  const margin = { left: 44, right: 18, top: 17, bottom: 37 };
  const innerW = width - margin.left - margin.right, innerH = height - margin.top - margin.bottom;
  const finite = series.flatMap((s) => s.values).filter(Number.isFinite);
  if (!finite.length) {
    ctx.fillStyle = colors.muted; ctx.font = "13px Segoe UI, sans-serif"; ctx.textAlign = "center";
    ctx.fillText("Experimental data is being generated.", width / 2, height / 2); return;
  }
  const range = Math.max(1, Math.max(...finite) - Math.min(...finite));
  const tickStep = range > 10 ? 5 : range > 4 ? 2 : range > 1.5 ? 1 : .5;
  const yMin = Math.floor((Math.min(...finite) - .15) / tickStep) * tickStep;
  const yMax = Math.ceil((Math.max(...finite) + .15) / tickStep) * tickStep;
  const xMin = Math.min(...xValues), xMax = Math.max(...xValues);
  const x = (value) => margin.left + (xMax === xMin ? .5 : (value - xMin) / (xMax - xMin)) * innerW;
  const y = (value) => margin.top + (yMax - value) / (yMax - yMin) * innerH;
  ctx.font = "11px Segoe UI, sans-serif"; ctx.textAlign = "right"; ctx.textBaseline = "middle";
  for (let tick = yMin; tick <= yMax + .001; tick += tickStep) {
    ctx.strokeStyle = colors.grid; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(margin.left, y(tick)); ctx.lineTo(width - margin.right, y(tick)); ctx.stroke();
    ctx.fillStyle = colors.muted; ctx.fillText(fmt(tick, tickStep < 1 ? 1 : 0), margin.left - 7, y(tick));
  }
  ctx.textAlign = "center"; ctx.textBaseline = "top";
  const ticks = options.xTicks || xValues;
  ticks.forEach((value, i) => {
    ctx.fillStyle = colors.muted; ctx.fillText(options.xLabels?.[i] || String(value), x(value), height - margin.bottom + 8);
  });
  series.forEach((s) => {
    ctx.strokeStyle = s.color; ctx.fillStyle = s.color; ctx.lineWidth = s.width || 2.5; ctx.setLineDash(s.dash ? [7, 5] : []); ctx.beginPath();
    let previous = false;
    s.values.forEach((value, i) => {
      if (!Number.isFinite(value)) { previous = false; return; }
      if (previous) ctx.lineTo(x(xValues[i]), y(value)); else ctx.moveTo(x(xValues[i]), y(value));
      previous = true;
    });
    ctx.stroke(); ctx.setLineDash([]);
    s.values.forEach((value, i) => {
      if (!Number.isFinite(value)) return;
      ctx.beginPath(); ctx.arc(x(xValues[i]), y(value), 4, 0, Math.PI * 2); ctx.fill();
      if (options.valueLabels) {
        ctx.font = "10px Segoe UI, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "bottom";
        ctx.fillText(fmt(value, 1), x(xValues[i]), y(value) - 7);
      }
    });
  });
  if (Number.isInteger(options.selected) && Number.isFinite(series[0].values[options.selected])) {
    const i = options.selected; const px = x(xValues[i]); const py = y(series[0].values[i]);
    ctx.strokeStyle = colors.orange; ctx.lineWidth = 1; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(px, margin.top); ctx.lineTo(px, height - margin.bottom); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = colors.orange; ctx.strokeStyle = "#fff"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(px, py, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }
  canvas.chartPositions = xValues.map(x);
}

let trainingIndex = 0;
let timer = null;
const history = hero?.history || [];
function updateTraining(index) {
  if (!history.length) return;
  trainingIndex = index;
  const frame = history[index];
  setImage("training-frame", frame.image || hero.images.noisy);
  $("training-slider").value = index; $("training-step").textContent = frame.step.toLocaleString();
  $("training-tag").textContent = `STEP ${frame.step.toLocaleString()}`;
  $("training-psnr").textContent = `${fmt(frame.psnr)} dB`;
  $("training-ssim").textContent = fmt(frame.ssim, 3);
  $("training-time").textContent = `${fmt(frame.seconds, 1)}s`;
  drawTrainingChart();
}
function drawTrainingChart() {
  if (!history.length) return;
  drawChart($("training-chart"), history.map((r) => r.step), [{ values: history.map((r) => r.psnr), color: colors.teal }], { xTicks: [0, 1000, 2000, 3000], selected: trainingIndex });
}
function stopPlayback() { clearInterval(timer); timer = null; $("play-training").textContent = "▶ Play"; }
function initTraining() {
  if (!history.length) return;
  $("training-slider").max = history.length - 1;
  $("training-slider").addEventListener("input", () => { stopPlayback(); updateTraining(Number($("training-slider").value)); });
  $("play-training").addEventListener("click", () => {
    if (timer) { stopPlayback(); return; }
    if (trainingIndex === history.length - 1) updateTraining(0);
    $("play-training").textContent = "Ⅱ Pause";
    timer = setInterval(() => {
      if (trainingIndex >= history.length - 1) { stopPlayback(); return; }
      updateTraining(trainingIndex + 1);
    }, 650);
  });
  $("training-chart").addEventListener("click", (event) => {
    const pos = $("training-chart").chartPositions || [];
    if (!pos.length) return;
    const x = event.clientX - $("training-chart").getBoundingClientRect().left;
    const index = pos.reduce((best, value, i) => Math.abs(x - value) < Math.abs(x - pos[best]) ? i : best, 0);
    stopPlayback(); updateTraining(index);
  });
  const final = history.at(-1);
  $("training-observation").textContent = `The held-out PSNR rises from ${fmt(history[0].psnr)} dB to ${fmt(final.psnr)} dB in ${final.step.toLocaleString()} steps. The clean reference is used for evaluation only.`;
  updateTraining(0);
}

const reference = { gaussian: { 10: 33.69, 25: 29.07, 50: 24.81 }, poisson: { 50: 29.45, 25: 27.52, 10: 24.92 } };
const benchmarkCases = cases.filter((c) => c.group === "benchmark");
const benchmarkRows = [];
for (const [kind, levels] of [["gaussian", [10, 25, 50]], ["poisson", [50, 25, 10]]]) {
  for (const level of levels) {
    const subset = benchmarkCases.filter((c) => c.noise === kind && c.level === level);
    const scores = Object.fromEntries(models.map((m) => [m, mean(subset.map((c) => c.scores[m].psnr))]));
    benchmarkRows.push({ kind, level, n: subset.length, scores, paper: reference[kind][level], ssim: mean(subset.map((c) => c.scores["ZS-N2N"].ssim)), seconds: mean(subset.map((c) => c.seconds)) });
  }
}
function initBenchmark() {
  $("benchmark-count").textContent = `${benchmarkCases.length}/144`;
  $("benchmark-table").replaceChildren(...benchmarkRows.map((row) => {
    const tr = document.createElement("tr");
    const values = [titleCase(row.kind), `${row.kind === "gaussian" ? "σ" : "λ"} ${row.level}`, row.n, ...models.map((m) => fmt(row.scores[m])), fmt(row.paper), fmt(row.ssim, 3), Number.isFinite(row.seconds) ? `${fmt(row.seconds, 1)}s` : "—"];
    values.forEach((value, i) => { const td = document.createElement("td"); td.textContent = value; if (i === 7) td.className = "highlight"; tr.append(td); });
    return tr;
  }));
  $("benchmark-note").textContent = benchmarkCases.length === 144 ? "Complete Kodak24 benchmark · 24 images per corruption setting." : `${benchmarkCases.length} of 144 planned runs complete; averages use the available images.`;
  if (benchmarkCases.length === 144) {
    const deviation = mean(benchmarkRows.map((r) => Math.abs(r.scores["ZS-N2N"] - r.paper)));
    const worst = Math.max(...benchmarkRows.map((r) => Math.abs(r.scores["ZS-N2N"] - r.paper)));
    $("benchmark-observation").textContent = `Our mean absolute deviation from the paper's six Kodak24 PSNR values is ${fmt(deviation)} dB, with a maximum of ${fmt(worst)} dB. At the strongest Gaussian corruption, non-local means slightly exceeds ZS-N2N, while ZS-N2N achieves higher mean PSNR than NLM in all three Poisson settings.`;
  }
  $("download-csv").addEventListener("click", () => {
    const columns = ["group", "scene", "noise", "level", "size", "steps", "width", "variant", "params", "device", "seconds", "noisy_psnr", "gaussian_psnr", "median_psnr", "nlm_psnr", "zs_n2n_psnr", "zs_n2n_ssim"];
    const lines = [columns.join(","), ...cases.map((c) => [c.group, c.scene, c.noise, c.level, c.size, c.steps, c.width, c.variant, c.params, c.device || "CPU", c.seconds, ...models.map((m) => c.scores[m]?.psnr), c.scores["ZS-N2N"].ssim].map((value) => `"${String(value ?? "").replaceAll('"', '""')}"`).join(","))];
    downloadText(lines.join("\n"), "zs-n2n-experiment-results.csv", "text/csv");
  });
  drawBenchmarkCharts();
}
function drawBenchmarkCharts() {
  for (const kind of ["gaussian", "poisson"]) {
    const rows = benchmarkRows.filter((r) => r.kind === kind);
    drawChart($(`${kind}-chart`), [0,1,2], [
      { values: rows.map((r) => r.scores["Noisy"]), color: colors.orange },
      { values: rows.map((r) => r.scores["Non-local means"]), color: colors.navy },
      { values: rows.map((r) => r.paper), color: colors.gray, dash: true },
      { values: rows.map((r) => r.scores["ZS-N2N"]), color: colors.teal, width: 3 },
    ], { xLabels: rows.map((r) => `${kind === "gaussian" ? "σ" : "λ"} ${r.level}`) });
  }
}

const ablations = cases.filter((c) => c.group === "ablation");
const widths = cases.filter((c) => c.group === "width").sort((a,b) => a.params - b.params);
function initExtensions() {
  const names = { full: "Full objective", asymmetric: "w/o symmetry", "no-consistency": "w/o consistency", "no-residual": "w/o residual" };
  const ordered = Object.keys(names).map((variant) => ablations.find((c) => c.variant === variant)).filter(Boolean);
  const maxValue = Math.max(30, ...ordered.map((c) => c.scores["ZS-N2N"].psnr));
  $("ablation-bars").replaceChildren(...ordered.map((c) => barRow(names[c.variant], c.scores["ZS-N2N"].psnr, maxValue, "ablation-row", c.variant)));
  const full = ablations.find((c) => c.variant === "full"), noCons = ablations.find((c) => c.variant === "no-consistency"), noRes = ablations.find((c) => c.variant === "no-residual");
  if (full && noCons && noRes) $("ablation-observation").textContent = `On this 128 × 128 crop, the full objective reaches ${fmt(full.scores["ZS-N2N"].psnr)} dB. Removing consistency changes PSNR by ${fmt(noCons.scores["ZS-N2N"].psnr - full.scores["ZS-N2N"].psnr)} dB, and removing the residual objective changes it by ${fmt(noRes.scores["ZS-N2N"].psnr - full.scores["ZS-N2N"].psnr)} dB.`;
  if (widths.length > 1) {
    const small = widths[0], large = widths.at(-1);
    $("width-observation").textContent = `A width-${small.width} network uses ${small.params.toLocaleString()} parameters and reaches ${fmt(small.scores["ZS-N2N"].psnr)} dB. Width ${large.width} uses ${large.params.toLocaleString()} parameters for ${fmt(large.scores["ZS-N2N"].psnr)} dB. These results use the same crop and 1,000 steps.`;
  }
  drawWidthChart();
  const correlation = cases.filter((c) => c.group === "correlation");
  const scenes = unique(correlation.map((c) => c.scene));
  populate($("correlation-scene"), scenes.map((s) => [s, correlation.find((c) => c.scene === s).name]), "23");
  $("correlation-scene").addEventListener("change", () => updateCorrelation(correlation));
  updateCorrelation(correlation);
}
function drawWidthChart() {
  if (!widths.length) return;
  drawChart($("width-chart"), widths.map((c) => c.params), [{ values: widths.map((c) => c.scores["ZS-N2N"].psnr), color: colors.teal }], { xLabels: widths.map((c) => `${fmt(c.params / 1000, 1)}k`), valueLabels: true });
}
function updateCorrelation(correlation) {
  const scene = $("correlation-scene").value;
  const examples = ["gaussian", "correlated"].map((kind) => correlation.find((c) => c.scene === scene && c.noise === kind)).filter(Boolean);
  $("correlation-panels").replaceChildren(...examples.map((c) => {
    const panel = document.createElement("div"); panel.className = "correlation-panel";
    panel.innerHTML = `<h4>${c.noise === "gaussian" ? "Independent noise" : "Spatially correlated noise"}<strong>${fmt(c.scores["ZS-N2N"].psnr)} dB</strong></h4><div class="correlation-images"><div><img src="${c.images.noisy}" alt="Noisy ${c.name}"><span>Input · ${fmt(c.scores.Noisy.psnr)} dB</span></div><div><img src="${c.images.denoised}" alt="Denoised ${c.name}"><span>ZS-N2N · ${fmt(c.scores["ZS-N2N"].psnr)} dB</span></div></div>`;
    return panel;
  }));
  if (examples.length === 2) {
    const gains = examples.map((c) => c.scores["ZS-N2N"].psnr - c.scores.Noisy.psnr);
    $("correlation-observation").textContent = `Independent noise yields a ${fmt(gains[0])} dB PSNR gain. Correlated noise yields a ${fmt(gains[1])} dB gain on the same crop. Correlation reduces the independence of the downsampled views, weakening the self-supervised training signal.`;
  }
}

function downloadText(text, name, type) {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const anchor = document.createElement("a"); anchor.href = url; anchor.download = name; anchor.click();
  setTimeout(() => URL.revokeObjectURL(url), 500);
}
$("copy-citation").addEventListener("click", async () => {
  const bibtex = $("bibtex").textContent;
  try { await navigator.clipboard.writeText(bibtex); } catch { downloadText(bibtex, "Mansour_2023_CVPR.bib", "text/plain"); }
  $("copy-citation").textContent = "Copied";
  setTimeout(() => $("copy-citation").textContent = "Copy BibTeX", 1800);
});

initHero(); updatePatch(); initGallery(); initTraining(); initBenchmark(); initExtensions();
let resizeTimer;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => { drawTrainingChart(); drawBenchmarkCharts(); drawWidthChart(); }, 100);
});
