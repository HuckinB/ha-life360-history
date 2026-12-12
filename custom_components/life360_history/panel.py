"""Registers the admin-only Life360 History sidebar panel."""

from __future__ import annotations

from pathlib import Path

from homeassistant.components import panel_custom
from homeassistant.components.http import StaticPathConfig
from homeassistant.core import HomeAssistant

from .const import DOMAIN

PANEL_URL = "life360-history"
WEBCOMPONENT = "life360-history-panel"
STATIC_URL = f"/{DOMAIN}_static"
BUNDLE = "life360-history-panel.js"


async def async_register_panel(hass: HomeAssistant, version: str) -> None:
    if PANEL_URL in hass.data.get("frontend_panels", {}):
        return
    folder = Path(__file__).parent / "frontend"
    await hass.http.async_register_static_paths(
        [StaticPathConfig(STATIC_URL, str(folder), cache_headers=False)]
    )
    await panel_custom.async_register_panel(
        hass,
        webcomponent_name=WEBCOMPONENT,
        frontend_url_path=PANEL_URL,
        module_url=f"{STATIC_URL}/{BUNDLE}?v={version}",
        sidebar_title="Life360 History",
        sidebar_icon="mdi:map-clock",
        require_admin=True,
        config={},
    )


def async_remove_panel(hass: HomeAssistant) -> None:
    from homeassistant.components import frontend

    frontend.async_remove_panel(hass, PANEL_URL)
