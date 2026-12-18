// Shared bridge write for Twinspot Atelier: lets a partner site's assistant request one
// studio difference, made only after the visitor confirms in a window on this site.
// Adapted from the skill's templates/bridge/write-window.js (MIT / Apache-2.0 starter).
import { AtelierStore, SCENE_IDS, KINDS, TARGETS } from "../src/atelier-store.js";

const ALL_TARGET_IDS = [...new Set(Object.values(TARGETS).flat().map((t) => t.id))];

export class AddDifferenceWindow {
  // Exact sites allowed to make this write: local Curator's Eye origin(s) and the
  // deployed Curator's Eye origin on GitHub Pages. Never "*".
  static CALLERS = [
    "http://127.0.0.1:18082",
    "http://localhost:18082",
    "https://luiscorinthiano.github.io",
  ];

  static definition() {
    return {
      name: "add_difference_from_partner",
      description: "Ask Twinspot Atelier to add one studio difference. Call website_get_scene_summary first and use a targetId and supported kind from its targets; only call after the visitor explicitly agrees to request the change. A confirmation window opens on the Atelier site where the visitor approves or cancels, so never ask for details here. Returns the receipt and what changed once the visitor confirms, or ok false with the reason, including when the visitor cancels.",
      effect: "write",
      availability: "bridge",
      callerOrigins: AddDifferenceWindow.CALLERS,
      confirmsInWindow: true,
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["kind", "targetId"],
        properties: {
          sceneId: { type: "string", enum: SCENE_IDS, description: "Scene to change in the confirmation window; defaults to bazaar." },
          kind: { type: "string", enum: KINDS, description: "How the target changes: recolor, flip, move or remove. Must be one the target supports." },
          targetId: { type: "string", enum: ALL_TARGET_IDS, description: "Target id from the partner's scene summary." },
        },
      },
      execute: AddDifferenceWindow.start,
    };
  }

  static start(args, context) {
    const sceneId = args.sceneId || "bazaar";
    const store = new AtelierStore(sceneId);
    const added = store.addDifference(args.kind, args.targetId);
    if (!added.ok) {
      return { ok: false, reason: added.reason };
    }
    const state = { store, request: args, receipt: added.receipt, caller: AddDifferenceWindow.hostOf(context?.callerOrigin), done: false };
    return new Promise(AddDifferenceWindow.show.bind(null, state));
  }

  static show(state, resolve) {
    state.resolve = resolve;
    document.title = "Twinspot Atelier";
    AddDifferenceWindow.addStyles();
    const main = AddDifferenceWindow.el("main", "", "bridge-window");
    main.style.cssText = "max-width: 640px; margin: 2rem auto; padding: 1.4rem; font-family: 'Trebuchet MS', sans-serif; color: #f6eedb;";
    const title = AddDifferenceWindow.el("h1", "Confirm a studio difference");
    const intro = AddDifferenceWindow.el(
      "p",
      `The assistant on ${state.caller} asked Twinspot Atelier to add one difference to "${state.store.scene().title}". Nothing has been saved to your Atelier page: this window holds its own fresh copy of the scene.`,
    );
    const card = AddDifferenceWindow.el("section", "", "panel");
    card.style.cssText = "background:#141c3c; border:1px solid #2c3a72; border-radius:14px; padding:1rem; margin:1rem 0;";
    card.append(
      AddDifferenceWindow.el("p", `Scene: ${state.store.scene().title}`),
      AddDifferenceWindow.el("p", `Change: ${state.receipt.label}`),
      AddDifferenceWindow.el("p", `Kind: ${state.receipt.kind} · Target: ${state.receipt.targetId}`),
    );
    const actions = AddDifferenceWindow.el("div", "");
    actions.style.cssText = "display:flex; gap:.6rem; flex-wrap:wrap;";
    const confirm = AddDifferenceWindow.el("button", "Add this difference", "btn");
    confirm.type = "button";
    const cancel = AddDifferenceWindow.el("button", "Cancel", "btn ghost");
    cancel.type = "button";
    confirm.addEventListener("click", () => AddDifferenceWindow.finish(state, main, true));
    cancel.addEventListener("click", () => AddDifferenceWindow.finish(state, main, false));
    actions.append(confirm, cancel);
    main.append(title, intro, card, actions);
    document.body.append(main);
    confirm.focus();
  }

  static finish(state, main, approved) {
    if (state.done) return;
    state.done = true;
    main.replaceChildren();
    const heading = AddDifferenceWindow.el("h1", approved ? "Difference added in this window" : "Cancelled");
    const text = approved
      ? `Reference ${AddDifferenceWindow.reference(state)}: ${state.receipt.label} on ${state.store.scene().title}. The partner's chat receives this reference and what changed, not the saved state of your Atelier page.`
      : "Nothing was changed. The partner's chat is told the visitor cancelled.";
    main.append(heading, AddDifferenceWindow.el("p", text));
    state.resolve(
      approved
        ? {
            ok: true,
            reference: AddDifferenceWindow.reference(state),
            summary: `${state.receipt.label} on ${state.store.scene().title}`,
            receipt: {
              sceneId: state.receipt.sceneId,
              sceneTitle: state.store.scene().title,
              kind: state.receipt.kind,
              targetId: state.receipt.targetId,
              differenceId: state.receipt.id,
              label: state.receipt.label,
            },
            note: "The visitor confirmed in Twinspot Atelier's own window. That window keeps its own fresh scene copy; the chat receives only this receipt.",
          }
        : { ok: false, reason: "The visitor cancelled in Twinspot Atelier's confirmation window. Nothing was changed." },
    );
  }

  static reference(state) {
    return `AT-${state.receipt.sceneId}-${state.receipt.kind}-${state.receipt.targetId}`;
  }

  static addStyles() {
    const sheet = document.createElement("link");
    sheet.rel = "stylesheet";
    sheet.href = new URL("../styles.css", import.meta.url).href;
    document.head.append(sheet);
  }

  static hostOf(origin) {
    try {
      return new URL(origin).host;
    } catch {
      return "another site";
    }
  }

  static el(tag, text, className = "") {
    const element = document.createElement(tag);
    element.textContent = text;
    if (className) element.className = className;
    return element;
  }
}
