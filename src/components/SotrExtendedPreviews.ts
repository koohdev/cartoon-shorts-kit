import React from "react";
import { renderShot5PreviewArtwork } from "./SotrShot5PreviewArtwork";
import { renderShot6PreviewArtwork } from "./SotrShot6PreviewArtwork";
import { renderShot7PreviewArtwork } from "./SotrShot7PreviewArtwork";
import { renderShot8PreviewArtwork } from "./SotrShot8PreviewArtwork";
import { renderShot9PreviewArtwork } from "./SotrShot9PreviewArtwork";
import { renderShot10PreviewArtwork } from "./SotrShot10PreviewArtwork";
import { renderShot11PreviewArtwork } from "./SotrShot11PreviewArtwork";
import { renderShot12PreviewArtwork } from "./SotrShot12PreviewArtwork";
import { renderShot16PreviewArtwork } from "./SotrShot16PreviewArtwork";
import { renderShot17PreviewArtwork } from "./SotrShot17PreviewArtwork";
import { renderShot18PreviewArtwork } from "./SotrShot18PreviewArtwork";
import { renderShot19PreviewArtwork } from "./SotrShot19PreviewArtwork";
import { renderShot20PreviewArtwork } from "./SotrShot20PreviewArtwork";

const PREVIEW_RENDERERS = [
  renderShot5PreviewArtwork,
  renderShot6PreviewArtwork,
  renderShot7PreviewArtwork,
  renderShot8PreviewArtwork,
  renderShot9PreviewArtwork,
  renderShot10PreviewArtwork,
  renderShot11PreviewArtwork,
  renderShot12PreviewArtwork,
  renderShot16PreviewArtwork,
  renderShot17PreviewArtwork,
  renderShot18PreviewArtwork,
  renderShot19PreviewArtwork,
  renderShot20PreviewArtwork,
];

export function renderExtendedShotPreview(itemId: string, idPrefix: string): React.ReactNode | null {
  for (const render of PREVIEW_RENDERERS) {
    const out = render(itemId, idPrefix);
    if (out) return out;
  }
  return null;
}
