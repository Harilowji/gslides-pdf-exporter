(() => {
  function sanitizeFilename(title) {
    const cleaned = String(title || 'Google_Slides_Presentation')
      .replace(/[/\\?%*:|"<>]/g, '_')
      .trim();
    return cleaned || 'Google_Slides_Presentation';
  }

  function normalizeSlideRange(startSlide, endSlide, totalSlides) {
    const total = Math.max(1, parseInt(totalSlides, 10) || 1);
    const start = Math.min(total, Math.max(1, parseInt(startSlide, 10) || 1));
    const parsedEnd = parseInt(endSlide, 10);
    const end = !parsedEnd ? total : Math.min(total, Math.max(start, parsedEnd));
    return { startSlide: start, endSlide: end, totalSlides: total };
  }

  function clampCaptureRect(rect, tabDpr, imgWidth, imgHeight) {
    const dpr = Number(tabDpr) > 0 ? Number(tabDpr) : 1;
    const rawSx = Math.round((rect.left || 0) * dpr);
    const rawSy = Math.round((rect.top || 0) * dpr);
    const rawEx = Math.round(((rect.left || 0) + (rect.width || 0)) * dpr);
    const rawEy = Math.round(((rect.top || 0) + (rect.height || 0)) * dpr);

    const sx = Math.max(0, Math.min(imgWidth, rawSx));
    const sy = Math.max(0, Math.min(imgHeight, rawSy));
    const ex = Math.max(sx, Math.min(imgWidth, rawEx));
    const ey = Math.max(sy, Math.min(imgHeight, rawEy));

    return {
      sx,
      sy,
      sw: ex - sx,
      sh: ey - sy
    };
  }

  const api = { sanitizeFilename, normalizeSlideRange, clampCaptureRect };
  globalThis.__gslidesUtils = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})();
