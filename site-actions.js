// Registers Twinspot Atelier's studio operations with the agent runtime.
// agent-manifest.json loads this module through "actions.module". Only the names in
// "actions.agentTools" become model tools, called website_<name>.
// Each action wraps the same AtelierPage method the page's own buttons call.
import { App } from "./src/atelier-app.js";
import { KINDS, SCENE_IDS, TARGETS } from "./src/atelier-store.js";

const ALL_TARGET_IDS = [...new Set(Object.values(TARGETS).flat().map((t) => t.id))];

class SiteActions {
  static registerActions(actions) {
    actions.register(SiteActions.summaryAction());
    actions.register(SiteActions.listAction());
    actions.register(SiteActions.addAction());
    actions.register(SiteActions.removeAction());
    actions.register(SiteActions.swapAction());
    actions.register(SiteActions.resetAction());
  }

  static summaryAction() {
    return {
      name: "get_scene_summary",
      description: "Read the current Twinspot Atelier scene: scene id and title, difference count, found count, featured differences, every difference id/kind/status, and the valid studio targets with the kinds each supports. Call it before answering about the scene or its differences, and again in each turn that needs current state: the visitor can also click the page.",
      effect: "read",
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: () => App.page.getSceneSummary(),
    };
  }

  static listAction() {
    return {
      name: "list_differences",
      description: "List every active difference on the current scene as id, type, kind, status (found or not-found), label and targetId when it is a studio difference. Changes nothing. Call it before removing a difference or answering which ones are present.",
      effect: "read",
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: () => App.page.listDifferences(),
    };
  }

  static addAction() {
    return {
      name: "add_difference",
      description: "Call it only when the visitor asks. Add one studio difference to the copy of the current scene. Pick targetId from website_get_scene_summary targets for the current scene and a kind that target lists (recolor, flip, move or remove). Returns ok true with a receipt and updated state, or ok false with the site's reason. Does not change scenes.",
      effect: "write",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["kind", "targetId"],
        properties: {
          kind: { type: "string", enum: KINDS, description: "How the target changes: recolor, flip, move or remove. Must be one this target supports." },
          targetId: { type: "string", enum: ALL_TARGET_IDS, description: "A target id from website_get_scene_summary for the current scene." },
        },
      },
      execute: (args) => App.page.addDifference(args.kind, args.targetId),
    };
  }

  static removeAction() {
    return {
      name: "remove_difference",
      description: "Call it only when the visitor asks. Remove one active difference from the current scene by id, from website_list_differences or website_get_scene_summary. A default difference can be restored and the whole scene reset with website_reset_scene. Returns ok true with a receipt and updated state, or ok false with the site's reason.",
      effect: "write",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["id"],
        properties: {
          id: { type: "string", minLength: 1, maxLength: 80, description: "Difference id from website_list_differences, such as moon-flip or studio-recolor-palace-dome." },
        },
      },
      execute: (args) => App.page.removeDifference(args.id),
    };
  }

  static swapAction() {
    return {
      name: "swap_scene",
      description: "Call it only when the visitor asks. Switch the studio to another of the three painted scenes. Returns ok true with a receipt and updated state, or ok false when the scene id is unknown or already showing.",
      effect: "write",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["sceneId"],
        properties: {
          sceneId: { type: "string", enum: SCENE_IDS, description: "Scene id: bazaar, greenhouse or menagerie." },
        },
      },
      execute: (args) => App.page.swapScene(args.sceneId),
    };
  }

  static resetAction() {
    return {
      name: "reset_scene",
      description: "Call it only when the visitor asks. Reset the current scene to its default differences: restore removed default differences, delete studio-added differences and clear found marks. Returns ok true with the restored count and updated state.",
      effect: "write",
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: () => App.page.resetScene(),
    };
  }
}

export const registerActions = SiteActions.registerActions;
