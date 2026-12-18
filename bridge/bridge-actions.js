// The actions Twinspot Atelier shares with other agent sites, through its action bridge.
// The build names this file in bridge/agent-manifest.json. A partner's assistant calls
// these in a hidden frame on this site's origin or in a window here, never on the page.
import { AtelierStore } from "../src/atelier-store.js";
import { AddDifferenceWindow } from "./add-difference-window.js";

class BridgeActions {
  // Exact origins allowed to call this site's shared read and write:
  // local Curator's Eye (127.0.0.1:18082 or localhost:18082) and deployed Curator's Eye.
  static CALLERS = [
    "http://127.0.0.1:18082",
    "http://localhost:18082",
    "https://luiscorinthiano.github.io",
  ];

  static registerActions(actions) {
    actions.register(BridgeActions.readSummaryAction());
    actions.register(AddDifferenceWindow.definition());
  }

  static readSummaryAction() {
    return {
      name: "get_scene_summary",
      description: "Read Twinspot Atelier's public scene summary: scene id and title, difference count, found count, featured differences, every difference id/kind/status/label, and the studio targets with the kinds each supports. This bridge read uses a fresh copy of the default Lantern Bazaar scene, so it cannot see changes made on a visitor's Atelier page. Changes nothing. Call it before answering about the scene or choosing a target for a shared write.",
      effect: "read",
      availability: "bridge",
      callerOrigins: BridgeActions.CALLERS,
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: () => new AtelierStore().getSceneSummary(),
    };
  }
}

export const registerActions = BridgeActions.registerActions;
