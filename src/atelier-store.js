// Twinspot Atelier state and scene operations. Pure logic: no DOM, no canvas.
// Original TWINSPOT scene code (c) 2026 Luis Corinthiano, MIT License.
// The three painted scenes are reused unchanged from the MIT-licensed TWINSPOT v3 game.
import bazaar from "./scenes/bazaar.js";
import greenhouse from "./scenes/greenhouse.js";
import menagerie from "./scenes/menagerie.js";

export const SCENES = [bazaar, greenhouse, menagerie];
export const SCENE_IDS = SCENES.map((s) => s.name);
export const KINDS = ["recolor", "flip", "move", "remove"];

// Studio targets are named regions of each painting that visitors may alter with the
// studio tools. They sit away from the default differences so each marker is its own click.
export const TARGETS = {
  bazaar: [
    { id: "palace-dome", label: "the palace dome", x: 630, y: 270, r: 46, kinds: ["recolor", "move"] },
    { id: "quay-lantern", label: "the floating lantern", x: 590, y: 556, r: 22, kinds: ["recolor", "move"] },
    { id: "potted-palm", label: "the potted palm", x: 872, y: 562, r: 34, kinds: ["recolor", "flip"] },
    { id: "minaret-turret", label: "the minaret turret", x: 143, y: 135, r: 28, kinds: ["recolor", "flip"] },
  ],
  greenhouse: [
    { id: "flytrap-pot", label: "the flytrap", x: 130, y: 474, r: 42, kinds: ["recolor", "remove", "move"] },
    { id: "specimen-hutch", label: "the specimen hutch", x: 780, y: 356, r: 48, kinds: ["recolor", "flip"] },
    { id: "cauldron", label: "the cauldron", x: 548, y: 472, r: 40, kinds: ["recolor", "flip", "move"] },
    { id: "fern-pot", label: "the fern pot", x: 74, y: 540, r: 40, kinds: ["recolor", "flip", "move"] },
  ],
  menagerie: [
    { id: "elephant", label: "the elephant", x: 152, y: 440, r: 54, kinds: ["recolor", "flip", "move"] },
    { id: "tent-wall-left", label: "the left tent wall", x: 160, y: 170, r: 44, kinds: ["recolor", "flip"] },
    { id: "tent-wall-right", label: "the right tent wall", x: 760, y: 160, r: 44, kinds: ["recolor", "flip"] },
    { id: "sawdust-ring", label: "the sawdust ring", x: 450, y: 540, r: 54, kinds: ["recolor", "move"] },
  ],
};

const KIND_LABELS = {
  recolor: "recolored",
  flip: "mirrored",
  move: "shifted",
  remove: "removed",
};

function sceneById(sceneId) {
  return SCENES.find((s) => s.name === sceneId) || null;
}

function targetById(sceneId, targetId) {
  return (TARGETS[sceneId] || []).find((t) => t.id === targetId) || null;
}

/**
 * Pure Twinspot Atelier store. One instance holds the visitor's scene selection,
 * which default differences are still present, studio-added differences and found marks.
 */
export class AtelierStore {
  constructor(sceneId = SCENE_IDS[0]) {
    this.sceneId = sceneById(sceneId) ? sceneId : SCENE_IDS[0];
    this.version = 0;
    this.removedDefaults = { bazaar: new Set(), greenhouse: new Set(), menagerie: new Set() };
    this.studio = { bazaar: [], greenhouse: [], menagerie: [] };
    this.found = { bazaar: new Set(), greenhouse: new Set(), menagerie: new Set() };
    this.studioCounter = 0;
    this.lastAction = null;
  }

  scene() {
    return sceneById(this.sceneId);
  }

  // All active differences on the current scene: native TWINSPOT differences still
  // present, then studio differences in the order they were added.
  activeDifferences() {
    const scene = this.scene();
    const removed = this.removedDefaults[this.sceneId];
    const found = this.found[this.sceneId];
    const native = scene.diffs
      .filter((d) => !removed.has(d.id))
      .map((d) => ({
        id: d.id,
        label: d.label,
        kind: "native",
        type: "native",
        source: "default",
        status: found.has(d.id) ? "found" : "not-found",
        x: d.x,
        y: d.y,
        r: d.r,
      }));
    const studio = this.studio[this.sceneId].map((d) => ({
      id: d.id,
      label: d.label,
      kind: d.kind,
      type: d.kind,
      targetId: d.targetId,
      source: "studio",
      status: found.has(d.id) ? "found" : "not-found",
      x: d.x,
      y: d.y,
      r: d.r,
    }));
    return [...native, ...studio];
  }

  getState() {
    const scene = this.scene();
    const differences = this.activeDifferences();
    const foundCount = differences.filter((d) => d.status === "found").length;
    const targets = TARGETS[this.sceneId];
    return {
      sceneId: this.sceneId,
      title: scene.title,
      blurb: scene.blurb,
      version: this.version,
      scenes: SCENES.map((s) => ({ id: s.name, title: s.title, blurb: s.blurb })),
      kinds: [...KINDS],
      targets: targets.map((t) => ({ id: t.id, label: t.label, kinds: [...t.kinds] })),
      differences,
      counts: {
        total: differences.length,
        found: foundCount,
        remaining: differences.length - foundCount,
      },
      lastAction: this.lastAction,
      facts: {
        totalScenes: SCENES.length,
        studioKinds: KINDS.join(", "),
      },
    };
  }

  // Handoff API: public scene summary.
  getSceneSummary() {
    const state = this.getState();
    return {
      sceneId: state.sceneId,
      title: state.title,
      blurb: state.blurb,
      differenceCount: state.counts.total,
      foundCount: state.counts.found,
      remainingCount: state.counts.remaining,
      featured: state.differences.slice(0, 3).map((d) => ({ id: d.id, label: d.label, status: d.status })),
      kinds: state.kinds,
      targets: state.targets,
      differences: state.differences.map((d) => ({
        id: d.id,
        kind: d.kind,
        status: d.status,
        label: d.label,
      })),
      version: state.version,
    };
  }

  // Handoff API: id/type/status/label for every difference.
  listDifferences() {
    return this.activeDifferences().map((d) => ({
      id: d.id,
      type: d.type,
      kind: d.kind,
      status: d.status,
      label: d.label,
      targetId: d.targetId || null,
    }));
  }

  #touch(action, result) {
    this.version += 1;
    this.lastAction = { action, ...result };
    return this.getState();
  }

  // Handoff API: add a valid studio difference. kind is one of KINDS; targetId comes
  // from TARGETS for the current scene and must support that kind.
  addDifference(kind, targetId) {
    if (typeof kind !== "string" || !KINDS.includes(kind)) {
      return { ok: false, reason: `Kind must be one of: ${KINDS.join(", ")}.`, field: "kind" };
    }
    const target = targetById(this.sceneId, targetId);
    if (!target) {
      const valid = TARGETS[this.sceneId].map((t) => t.id).join(", ");
      return { ok: false, reason: `Unknown target "${targetId}" on this scene. Valid targets: ${valid}.`, field: "targetId" };
    }
    if (!target.kinds.includes(kind)) {
      return { ok: false, reason: `The ${target.label} cannot be ${KIND_LABELS[kind]} here. Supported kinds for it: ${target.kinds.join(", ")}.`, field: "kind" };
    }
    const exists = this.studio[this.sceneId].some((d) => d.kind === kind && d.targetId === targetId);
    if (exists) {
      return { ok: false, reason: `A "${kind}" difference already exists on ${target.label} in this scene. Remove it first or pick another target.`, field: "targetId" };
    }
    const id = `studio-${kind}-${targetId}`;
    const label = `${target.label} is ${KIND_LABELS[kind]}`;
    const entry = { id, kind, targetId, label, x: target.x, y: target.y, r: target.r };
    this.studio[this.sceneId].push(entry);
    const state = this.#touch("addDifference", { ok: true, receipt: { id, kind, targetId, label, sceneId: this.sceneId } });
    return { ok: true, receipt: { id, kind, targetId, label, sceneId: this.sceneId }, state };
  }

  // Handoff API: remove one active difference, default or studio. Undoable via resetScene()
  // or by adding a studio difference of the same kind and target again.
  removeDifference(id) {
    if (typeof id !== "string" || !id) {
      return { ok: false, reason: "Pass the id of a difference from website_list_differences.", field: "id" };
    }
    const scene = this.scene();
    const native = scene.diffs.find((d) => d.id === id);
    if (native) {
      if (this.removedDefaults[this.sceneId].has(id)) {
        return { ok: false, reason: `"${native.label}" is already removed from this scene.`, field: "id" };
      }
      this.removedDefaults[this.sceneId].add(id);
      this.found[this.sceneId].delete(id);
      const receipt = { id, label: native.label, sceneId: this.sceneId, source: "default" };
      const state = this.#touch("removeDifference", { ok: true, receipt });
      return { ok: true, receipt, state };
    }
    const index = this.studio[this.sceneId].findIndex((d) => d.id === id);
    if (index === -1) {
      const valid = this.activeDifferences().map((d) => d.id).join(", ");
      return { ok: false, reason: `No active difference has id "${id}" on this scene. Active ids: ${valid}.`, field: "id" };
    }
    const [removed] = this.studio[this.sceneId].splice(index, 1);
    this.found[this.sceneId].delete(id);
    const receipt = { id, label: removed.label, kind: removed.kind, targetId: removed.targetId, sceneId: this.sceneId, source: "studio" };
    const state = this.#touch("removeDifference", { ok: true, receipt });
    return { ok: true, receipt, state };
  }

  // Handoff API: switch among the three scenes.
  swapScene(sceneId) {
    if (!sceneById(sceneId)) {
      return { ok: false, reason: `Unknown scene "${sceneId}". Scenes: ${SCENE_IDS.join(", ")}.`, field: "sceneId" };
    }
    if (sceneId === this.sceneId) {
      return { ok: false, reason: `Already showing "${this.scene().title}".`, field: "sceneId" };
    }
    this.sceneId = sceneId;
    const state = this.#touch("swapScene", { ok: true, receipt: { sceneId, title: this.scene().title } });
    return { ok: true, receipt: { sceneId, title: this.scene().title }, state };
  }

  // Handoff API: reset the current scene to its default differences and clear found marks.
  resetScene() {
    this.removedDefaults[this.sceneId] = new Set();
    this.studio[this.sceneId] = [];
    this.found[this.sceneId] = new Set();
    const state = this.#touch("resetScene", { ok: true, receipt: { sceneId: this.sceneId, restored: this.scene().diffs.length } });
    return { ok: true, receipt: { sceneId: this.sceneId, restored: this.scene().diffs.length }, state };
  }

  // UI helper: mark a difference found when the visitor clicks the copy canvas near it.
  // Returns the hit difference, or null. Prefers the nearest active unfound difference.
  markFoundAt(x, y) {
    let best = null;
    let bestDist = Infinity;
    for (const d of this.activeDifferences()) {
      if (d.status === "found") continue;
      const dist = Math.hypot(x - d.x, y - d.y);
      if (dist <= d.r && dist < bestDist) {
        best = d;
        bestDist = dist;
      }
    }
    if (!best) return null;
    this.found[this.sceneId].add(best.id);
    this.version += 1;
    return best;
  }
}
