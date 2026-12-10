const CHAR_RAMP = ' .:-=+*#%@';

/**
 * Renders an image onto a canvas as a crisp, aspect-corrected ASCII portrait.
 */
export function renderAsciiPortrait(canvas, img, { isDark = false } = {}) {
  if (!canvas || !img || !img.complete || img.naturalWidth === 0) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  if (!w || !h) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  // Choose grid density responsive to container width
  const cols = w >= 360 ? 96 : 72;
  const cellW = w / cols;
  const cellH = cellW * 1.48;
  const rows = Math.ceil(h / cellH);

  // Draw source image using object-cover + object-top framing onto an offscreen sampler
  const sampler = document.createElement('canvas');
  sampler.width = cols;
  sampler.height = rows;
  const sCtx = sampler.getContext('2d', { willReadFrequently: true });
  if (!sCtx) return;

  const imgRatio = img.naturalWidth / img.naturalHeight;
  const boxRatio = w / h;
  let sx = 0;
  let sy = 0;
  let sw = img.naturalWidth;
  let sh = img.naturalHeight;

  if (imgRatio > boxRatio) {
    sw = img.naturalHeight * boxRatio;
    sx = (img.naturalWidth - sw) / 2;
  } else {
    sh = img.naturalWidth / boxRatio;
    sy = 0; // object-top framing
  }

  sCtx.drawImage(img, sx, sy, sw, sh, 0, 0, cols, rows);
  const { data } = sCtx.getImageData(0, 0, cols, rows);

  // Subtle contrast-tinted backdrop so the 80% split seam reads clearly
  ctx.fillStyle = isDark ? '#0c1512' : '#e8ece9';
  ctx.fillRect(0, 0, w, h);

  const fontSize = Math.max(6.5, cellH * 0.92);
  ctx.font = `600 ${fontSize.toFixed(1)}px "JetBrains Mono", monospace`;
  ctx.textBaseline = 'top';
  ctx.textAlign = 'center';

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const idx = (r * cols + c) * 4;
      const lum = (0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2]) / 255;

      // Boost midtone contrast for crisp facial features & suit contours
      const contrasted = Math.min(1, Math.max(0, (lum - 0.5) * 1.32 + 0.5));
      // Invert luminance on light paper (dark pixels = dense ink), keep direct on dark terminal
      const density = isDark ? 1 - contrasted * 0.85 : 1 - contrasted;
      const charIndex = Math.min(
        CHAR_RAMP.length - 1,
        Math.max(0, Math.round(density * (CHAR_RAMP.length - 1)))
      );
      const ch = CHAR_RAMP[charIndex];
      if (ch === ' ') continue;

      if (isDark) {
        ctx.fillStyle = density > 0.62 ? '#4cc38a' : density > 0.34 ? '#cde0d6' : '#587868';
      } else {
        ctx.fillStyle = density > 0.72 ? '#101114' : density > 0.42 ? '#1f6b4a' : '#5b6170';
      }

      ctx.fillText(ch, c * cellW + cellW / 2, r * cellH);
    }
  }
}
