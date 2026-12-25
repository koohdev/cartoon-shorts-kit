import React from "react";
import { renderShot5PreviewArtwork } from "./SotrShot5PreviewArtwork";
import { renderShot6PreviewArtwork } from "./SotrShot6PreviewArtwork";
import { renderShot7PreviewArtwork } from "./SotrShot7PreviewArtwork";
import { renderShot8PreviewArtwork } from "./SotrShot8PreviewArtwork";
import { renderShot9PreviewArtwork } from "./SotrShot9PreviewArtwork";
import { renderShot10PreviewArtwork } from "./SotrShot10PreviewArtwork";
import { renderShot11PreviewArtwork } from "./SotrShot11PreviewArtwork";
import { renderShot12PreviewArtwork } from "./SotrShot12PreviewArtwork";
import { renderShot13PreviewArtwork } from "./SotrShot13PreviewArtwork";
import { renderShot14PreviewArtwork } from "./SotrShot14PreviewArtwork";
import { renderShot15PreviewArtwork } from "./SotrShot15PreviewArtwork";
import { renderShot16PreviewArtwork } from "./SotrShot16PreviewArtwork";
import { renderShot17PreviewArtwork } from "./SotrShot17PreviewArtwork";
import { renderShot18PreviewArtwork } from "./SotrShot18PreviewArtwork";
import { renderShot19PreviewArtwork } from "./SotrShot19PreviewArtwork";
import { renderShot20PreviewArtwork } from "./SotrShot20PreviewArtwork";
import { renderShot21PreviewArtwork } from "./SotrShot21PreviewArtwork";
import { renderShot22PreviewArtwork } from "./SotrShot22PreviewArtwork";
import { renderShot23PreviewArtwork } from "./SotrShot23PreviewArtwork";
import { renderShot24PreviewArtwork } from "./SotrShot24PreviewArtwork";
import { renderShot25PreviewArtwork } from "./SotrShot25PreviewArtwork";
import { renderShot26PreviewArtwork } from "./SotrShot26PreviewArtwork";
import { renderShot27PreviewArtwork } from "./SotrShot27PreviewArtwork";
import { renderShot28PreviewArtwork } from "./SotrShot28PreviewArtwork";
import { renderShot29PreviewArtwork } from "./SotrShot29PreviewArtwork";
import { renderShot30PreviewArtwork } from "./SotrShot30PreviewArtwork";
import { renderShot31PreviewArtwork } from "./SotrShot31PreviewArtwork";
import { renderShot32PreviewArtwork } from "./SotrShot32PreviewArtwork";
import { renderShot33To40PreviewArtwork } from "./SotrShot33To40Previews";
import { renderShot41To50PreviewArtwork } from "./SotrShot41To50Previews";
import { renderShot61To66PreviewArtwork } from "./SotrShot61To66Previews";
import { renderShot67To82PreviewArtwork } from "./SotrShot67To82Previews";
import { renderShot55To60PreviewArtwork } from "./SotrShot55To60Previews";
import { renderShot90PreviewArtwork } from "./SotrShot90Previews";

const PREVIEW_RENDERERS = [
  renderShot5PreviewArtwork,
  renderShot6PreviewArtwork,
  renderShot7PreviewArtwork,
  renderShot8PreviewArtwork,
  renderShot9PreviewArtwork,
  renderShot10PreviewArtwork,
  renderShot11PreviewArtwork,
  renderShot12PreviewArtwork,
  renderShot13PreviewArtwork,
  renderShot14PreviewArtwork,
  renderShot15PreviewArtwork,
  renderShot16PreviewArtwork,
  renderShot17PreviewArtwork,
  renderShot18PreviewArtwork,
  renderShot19PreviewArtwork,
  renderShot20PreviewArtwork,
  renderShot21PreviewArtwork,
  renderShot22PreviewArtwork,
  renderShot23PreviewArtwork,
  renderShot24PreviewArtwork,
  renderShot25PreviewArtwork,
  renderShot26PreviewArtwork,
  renderShot27PreviewArtwork,
  renderShot28PreviewArtwork,
  renderShot29PreviewArtwork,
  renderShot30PreviewArtwork,
  renderShot31PreviewArtwork,
  renderShot32PreviewArtwork,
  renderShot33To40PreviewArtwork,
  renderShot41To50PreviewArtwork,
  renderShot55To60PreviewArtwork,
  renderShot61To66PreviewArtwork,
  renderShot67To82PreviewArtwork,
  renderShot90PreviewArtwork,
];

export function renderExtendedShotPreview(itemId: string, idPrefix: string): React.ReactNode | null {
  for (const render of PREVIEW_RENDERERS) {
    const out = render(itemId, idPrefix);
    if (out) return out;
  }
  return null;
}
