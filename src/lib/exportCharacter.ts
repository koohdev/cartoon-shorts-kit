/** Exports an inline <svg> element as a standalone .svg or high-resolution .png file preserving viewBox aspect ratio */
function getSvgAspect(svgEl: SVGSVGElement): { w: number; h: number } {
  const vb = svgEl.getAttribute("viewBox");
  if (vb) {
    const parts = vb.trim().split(/[\s,]+/).map(Number);
    if (parts.length === 4 && parts[2] > 0 && parts[3] > 0) {
      return { w: parts[2], h: parts[3] };
    }
  }
  return { w: 380, h: 500 };
}

export function downloadSvgElement(svgEl: SVGSVGElement, fileName: string) {
  const { w, h } = getSvgAspect(svgEl);
  const scale = 1200 / Math.max(w, h);
  const clone = svgEl.cloneNode(true) as SVGSVGElement;
  clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  clone.setAttribute("width", String(Math.round(w * scale)));
  clone.setAttribute("height", String(Math.round(h * scale)));
  const serialized = new XMLSerializer().serializeToString(clone);
  const blob = new Blob([`<?xml version="1.0" encoding="UTF-8"?>\n${serialized}`], {
    type: "image/svg+xml;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${fileName}.svg`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function loadSvgImage(svgEl: SVGSVGElement, width: number, height: number): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const clone = svgEl.cloneNode(true) as SVGSVGElement;
    clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    clone.setAttribute("width", String(width));
    clone.setAttribute("height", String(height));
    const serialized = new XMLSerializer().serializeToString(clone);
    const svgBlob = new Blob([serialized], {
      type: "image/svg+xml;charset=utf-8",
    });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = (err) => {
      URL.revokeObjectURL(url);
      reject(err);
    };
    img.src = url;
  });
}

function triggerCanvasDownload(canvas: HTMLCanvasElement, fileName: string) {
  canvas.toBlob((blob) => {
    if (!blob) return;
    const pngUrl = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = pngUrl;
    a.download = `${fileName}.png`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(pngUrl), 1000);
  }, "image/png");
}

export async function downloadSvgAsPng(
  svgEl: SVGSVGElement,
  fileName: string,
  withGridBackground: boolean
) {
  const { w, h } = getSvgAspect(svgEl);
  const targetH = 1440;
  const width = Math.round((w / h) * targetH);
  const height = targetH;
  const img = await loadSvgImage(svgEl, width, height);

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  if (withGridBackground) {
    ctx.fillStyle = "#161824";
    ctx.fillRect(0, 0, width, height);
    ctx.strokeStyle = "rgba(148, 163, 218, 0.14)";
    ctx.lineWidth = 1;
    for (let x = 0; x <= width; x += 48) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y <= height; y += 48) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }
  }

  ctx.drawImage(img, 0, 0, width, height);
  triggerCanvasDownload(canvas, fileName);
}

/** Composite a 16:9 widescreen scene PNG combining backdrop SVG + left-foreground hero character SVG */
export async function downloadSceneAsPng(
  backdropSvg: SVGSVGElement,
  charSvg: SVGSVGElement,
  fileName: string
) {
  const width = 1920;
  const height = 1080;
  const { w, h } = getSvgAspect(charSvg);
  const charH = Math.round(height * 0.98);
  const charW = Math.round((w / h) * charH);

  const [bgImg, charImg] = await Promise.all([
    loadSvgImage(backdropSvg, width, height),
    loadSvgImage(charSvg, charW, charH),
  ]);

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  ctx.drawImage(bgImg, 0, 0, width, height);
  ctx.drawImage(charImg, Math.round(width * 0.015), height - charH + 14, charW, charH);
  triggerCanvasDownload(canvas, fileName);
}

/** Composite multi-layer stage PNG: optional HDRI sky canvas + SVG backdrop + live GLSL WebGL canvas + foreground SVG */
export async function downloadCompositeStageAsPng(
  backdropSvg: SVGSVGElement,
  fireCanvas: HTMLCanvasElement | null,
  foregroundSvg: SVGSVGElement,
  fileName: string,
  shaderFirst = false,
  skyCanvas: HTMLCanvasElement | null = null
) {
  const { w, h } = getSvgAspect(backdropSvg);
  const targetH = 1440;
  const width = Math.round((w / h) * targetH);
  const height = targetH;

  const [bgImg, fgImg] = await Promise.all([
    loadSvgImage(backdropSvg, width, height),
    loadSvgImage(foregroundSvg, width, height),
  ]);

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  if (skyCanvas && skyCanvas.width > 0 && skyCanvas.height > 0) {
    ctx.drawImage(skyCanvas, 0, 0, width, height);
  }

  if (shaderFirst) {
    if (fireCanvas && fireCanvas.width > 0 && fireCanvas.height > 0) {
      ctx.drawImage(fireCanvas, 0, 0, width, height);
    }
    ctx.drawImage(bgImg, 0, 0, width, height);
  } else {
    ctx.drawImage(bgImg, 0, 0, width, height);
    if (fireCanvas && fireCanvas.width > 0 && fireCanvas.height > 0) {
      ctx.drawImage(fireCanvas, 0, 0, width, height);
    }
  }
  ctx.drawImage(fgImg, 0, 0, width, height);
  triggerCanvasDownload(canvas, fileName);
}

