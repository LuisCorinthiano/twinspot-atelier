// Twinspot Atelier page controller: draws the twin canvases and wires the page UI to
// the same store methods the agent actions call. Original code, MIT License.
import { AtelierStore, SCENES } from "./atelier-store.js";

const W = 900;
const H = 620;

function makeCanvas() {
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  return c;
}

// Apply one studio difference to the copy canvas by transforming the matching region.
function applyStudio(ctx, diff) {
  const { kind, x, y, r } = diff;
  const snap = makeCanvas();
  const sctx = snap.getContext("2d");
  sctx.drawImage(ctx.canvas, 0, 0);
  const radius = Math.max(14, r * 0.86);
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.clip();
  if (kind === "recolor") {
    ctx.filter = "hue-rotate(135deg) saturate(1.7)";
    ctx.drawImage(snap, 0, 0);
  } else if (kind === "flip") {
    ctx.translate(x, y);
    ctx.scale(-1, 1);
    ctx.translate(-x, -y);
    ctx.drawImage(snap, 0, 0);
  } else if (kind === "move") {
    const dx = 22;
    const dy = 10;
    ctx.drawImage(snap, x - radius + dx, y - radius + dy, radius * 2, radius * 2, x - radius, y - radius, radius * 2, radius * 2);
  } else if (kind === "remove") {
    let rr = 0;
    let gg = 0;
    let bb = 0;
    let n = 0;
    try {
      for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        const px = Math.max(0, Math.min(W - 1, Math.round(x + Math.cos(a) * (radius + 8))));
        const py = Math.max(0, Math.min(H - 1, Math.round(y + Math.sin(a) * (radius + 8))));
        const p = sctx.getImageData(px, py, 1, 1).data;
        rr += p[0];
        gg += p[1];
        bb += p[2];
        n += 1;
      }
      ctx.fillStyle = n ? `rgb(${Math.round(rr / n)}, ${Math.round(gg / n)}, ${Math.round(bb / n)})` : "#1a1f2e";
    } catch {
      ctx.fillStyle = "#1a1f2e";
    }
    ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
  }
  ctx.restore();
  ctx.filter = "none";
}

/**
 * Page object exported as App.page. The page's buttons and the assistant's website_*
 * tools both call these methods, so they follow one set of rules.
 */
export class AtelierPage {
  constructor(store = new AtelierStore()) {
    this.store = store;
    this.bound = false;
    this.els = {};
  }

  // ---- Operations (shared by UI handlers and site-actions.js) ----

  getState() {
    return this.store.getState();
  }

  getSceneSummary() {
    return this.store.getSceneSummary();
  }

  listDifferences() {
    return this.store.listDifferences();
  }

  addDifference(kind, targetId) {
    const result = this.store.addDifference(kind, targetId);
    return this.#after(result, result.ok ? `Added: ${result.receipt.label}.` : result.reason);
  }

  removeDifference(id) {
    const result = this.store.removeDifference(id);
    return this.#after(result, result.ok ? `Removed: ${result.receipt.label}. Use Reset scene to restore defaults.` : result.reason);
  }

  swapScene(sceneId) {
    const result = this.store.swapScene(sceneId);
    return this.#after(result, result.ok ? `Now showing ${result.receipt.title}.` : result.reason);
  }

  resetScene() {
    const result = this.store.resetScene();
    return this.#after(result, result.ok ? `Scene reset to its ${result.receipt.restored} default differences.` : result.reason);
  }

  #after(result, message) {
    this.render();
    if (!result.ok) {
      this.setStatus(message, true);
    } else {
      this.setStatus(message, false);
    }
    return result;
  }

  // ---- Browser wiring ----

  boot() {
    if (this.bound || typeof document === "undefined" || !document.getElementById("copy-canvas")) return;
    this.bound = true;
    const $ = (id) => document.getElementById(id);
    this.els = {
      original: $("original-canvas"),
      copy: $("copy-canvas"),
      picker: $("scene-picker"),
      title: $("scene-title"),
      blurb: $("scene-blurb"),
      count: $("found-count"),
      list: $("diff-list"),
      status: $("atelier-status"),
      addForm: $("studio-form"),
      kind: $("studio-kind"),
      target: $("studio-target"),
      reset: $("reset-scene"),
      remaining: $("remaining-count"),
    };
    this.els.picker.addEventListener("change", () => {
      const result = this.swapScene(this.els.picker.value);
      if (!result.ok) this.els.picker.value = this.store.sceneId;
    });
    this.els.target.addEventListener("change", () => this.render());
    this.els.addForm.addEventListener("submit", (event) => {
      event.preventDefault();
      this.addDifference(this.els.kind.value, this.els.target.value);
    });
    this.els.reset.addEventListener("click", () => this.resetScene());
    this.els.copy.addEventListener("click", (event) => {
      const rect = this.els.copy.getBoundingClientRect();
      const x = ((event.clientX - rect.left) * W) / rect.width;
      const y = ((event.clientY - rect.top) * H) / rect.height;
      const hit = this.store.markFoundAt(x, y);
      if (hit) {
        this.render();
        this.setStatus(`Found: ${hit.label}.`, false);
      } else {
        this.setStatus("No new difference there. Compare the copy against the original.", true);
      }
    });
    this.render();
  }

  setStatus(message, bad) {
    if (!this.bound || !this.els.status) return;
    this.els.status.textContent = message;
    this.els.status.classList.toggle("bad", !!bad);
  }

  render() {
    if (!this.bound || typeof document === "undefined" || !this.els.copy) return;
    const state = this.store.getState();
    const scene = this.store.scene();
    this.els.title.textContent = state.title;
    this.els.blurb.textContent = state.blurb;
    this.els.count.textContent = `${state.counts.found} of ${state.counts.total} found`;
    this.els.remaining.textContent = state.counts.total
      ? `${state.counts.remaining} left to find. Click the differences on the copy.`
      : "No differences in this scene. Add one with the studio tools below.";
    this.els.picker.innerHTML = "";
    for (const s of state.scenes) {
      const opt = document.createElement("option");
      opt.value = s.id;
      opt.textContent = s.title;
      if (s.id === state.sceneId) opt.selected = true;
      this.els.picker.append(opt);
    }
    // Studio form: target options and supported kinds for the selected target.
    const target = state.targets.find((t) => t.id === this.els.target.value) || state.targets[0];
    this.els.target.innerHTML = "";
    for (const t of state.targets) {
      const opt = document.createElement("option");
      opt.value = t.id;
      opt.textContent = t.label;
      if (target && t.id === target.id) opt.selected = true;
      this.els.target.append(opt);
    }
    const kinds = target ? target.kinds : [];
    const prevKind = this.els.kind.value;
    const kindLabels = { recolor: "Recolor", flip: "Mirror", move: "Shift", remove: "Remove" };
    this.els.kind.innerHTML = "";
    for (const k of kinds) {
      const opt = document.createElement("option");
      opt.value = k;
      opt.textContent = kindLabels[k] || k;
      if (k === prevKind) opt.selected = true;
      this.els.kind.append(opt);
    }
    // Difference list.
    this.els.list.innerHTML = "";
    for (const d of state.differences) {
      const li = document.createElement("li");
      li.className = d.status === "found" ? "diff found" : "diff";
      const tag = document.createElement("span");
      tag.className = "diff-tag";
      tag.textContent = d.status === "found" ? "Found" : d.source === "studio" ? "Studio" : "Open";
      const label = document.createElement("span");
      label.className = "diff-label";
      label.textContent = d.label;
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "diff-remove";
      remove.textContent = "Remove";
      remove.setAttribute("aria-label", `Remove: ${d.label}`);
      remove.addEventListener("click", () => this.removeDifference(d.id));
      li.append(tag, label, remove);
      this.els.list.append(li);
    }
    this.drawScene(this.els.original, false);
    this.drawScene(this.els.copy, true);
  }

  // Paint one canvas. The left shows the original; the right shows the copy with only
  // the active default differences switched on, then studio differences applied.
  drawScene(canvas, alt) {
    if (!canvas || typeof canvas.getContext !== "function") return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const scene = this.store.scene();
    const state = this.store.getState();
    const activeDefaults = new Set(
      state.differences.filter((d) => d.source === "default").map((d) => d.id),
    );
    ctx.clearRect(0, 0, W, H);
    ctx.save();
    try {
      scene.draw(ctx, (id) => alt && activeDefaults.has(id), scene.seed);
      if (alt) {
        for (const d of state.differences) {
          if (d.source === "studio") applyStudio(ctx, d);
        }
        // Found markers: a gold ring and check so the find reads clearly on the copy.
        for (const d of state.differences) {
          if (d.status !== "found") continue;
          ctx.save();
          ctx.strokeStyle = "rgba(245,196,81,0.95)";
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.arc(d.x, d.y, Math.max(18, d.r * 0.72), 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
      }
    } catch (error) {
      console.error("Scene draw failed", error);
    }
    ctx.restore();
  }
}

// The site's single page object. Created on import; boot() binds to the DOM in a browser.
export class App {
  static page = new AtelierPage();
}

if (typeof window !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => App.page.boot());
  } else {
    App.page.boot();
  }
}

export { SCENES };
