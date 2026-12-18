// Tiny DOM stand-in for testing the bridge write window without a browser. It supports
// the element creation, tree, text, focus, click and listener calls the window uses.
export class MiniElement {
  constructor(tag) {
    this.tagName = String(tag).toUpperCase();
    this.children = [];
    this.parent = null;
    this.attributes = {};
    this.listeners = {};
    this.style = {};
    this.className = "";
    this.id = "";
    this.textContent = "";
    this.type = "";
    this.rel = "";
    this.href = "";
    this.tabIndex = 0;
    this.focused = false;
  }

  append(...nodes) {
    for (const node of nodes) {
      if (node) {
        node.parent = this;
        this.children.push(node);
      }
    }
  }

  replaceChildren(...nodes) {
    this.children = [];
    this.textContent = "";
    this.append(...nodes);
  }

  setAttribute(name, value) {
    this.attributes[name] = String(value);
    if (name === "id") this.id = String(value);
  }

  addEventListener(type, handler) {
    (this.listeners[type] ||= []).push(handler);
  }

  click() {
    for (const handler of this.listeners.click || []) handler({ target: this, preventDefault() {} });
  }

  focus() {
    this.focused = true;
    if (this.ownerDocument) this.ownerDocument.activeElement = this;
  }

  remove() {
    if (this.parent) this.parent.children = this.parent.children.filter((c) => c !== this);
  }

  // All descendant elements whose textContent includes the given text.
  findAll(predicate, out = []) {
    for (const child of this.children) {
      if (predicate(child)) out.push(child);
      child.findAll(predicate, out);
    }
    return out;
  }
}

export class MiniDocument {
  constructor() {
    this.body = new MiniElement("body");
    this.head = new MiniElement("head");
    this.title = "";
    this.activeElement = null;
    for (const el of [this.body, this.head]) el.ownerDocument = this;
  }

  createElement(tag) {
    const el = new MiniElement(tag);
    el.ownerDocument = this;
    return el;
  }
}

export function installMiniDocument() {
  const doc = new MiniDocument();
  globalThis.document = doc;
  return doc;
}
