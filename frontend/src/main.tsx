import { createRoot, type Root } from "react-dom/client";
import { config, dom } from "@fortawesome/fontawesome-svg-core";
import App from "./App";

config.autoAddCss = false;
import type { Hass } from "./types";
import appCss from "./styles.css?inline";
import leafletCss from "leaflet/dist/leaflet.css?inline";

class Life360HistoryPanel extends HTMLElement {
  private _hass?: Hass;
  private root?: Root;
  private mounted = false;

  set hass(value: Hass) {
    this._hass = value;
    if (!this.mounted) this.mount();
  }
  // Home Assistant also sets these on custom panels; the panel does not use them.
  set narrow(_: boolean) {}
  set route(_: unknown) {}
  set panel(_: unknown) {}

  private mount() {
    this.mounted = true;
    const shadow = this.shadowRoot ?? this.attachShadow({ mode: "open" });
    shadow.replaceChildren();
    const style = document.createElement("style");
    // Tailwind v4 emits @property rules, which are ignored inside shadow roots, so also hoist them.
    style.textContent = leafletCss + dom.css() + appCss;
    const host = document.createElement("div");
    host.style.height = "100%";
    shadow.append(style, host);
    const global = document.createElement("style");
    global.textContent = (appCss.match(/@property[^{]+\{[^}]*\}/g) ?? []).join("\n");
    document.head.appendChild(global);
    this.style.display = "block";
    this.style.height = "calc(100vh - var(--header-height, 56px))";
    this.style.overflow = "auto";
    this.root = createRoot(host);
    // callWS is read through a getter so the app always uses the latest connection.
    const proxy: Hass = {
      callWS: (msg) => this._hass!.callWS(msg),
      get themes() { return outer._hass?.themes; },
    };
    const outer = this;
    this.root.render(<App hass={proxy} />);
  }

  disconnectedCallback() { this.root?.unmount(); this.mounted = false; }
}

if (!customElements.get("life360-history-panel")) customElements.define("life360-history-panel", Life360HistoryPanel);
