export const DEFAULT_IMAGE_COMPRESSION = Object.freeze({
  enabled: true,
  scale: 0.5,
  quality: 0.82,
  preferredMimeType: 'image/webp',
  fallbackMimeType: 'image/jpeg',
  preserveGif: true
});

export function isCompressibleImage(file) {
  if (!file || !file.type || !file.type.startsWith('image/')) return false;
  if (file.type === 'image/gif') return false;
  if (file.type === 'image/svg+xml') return false;
  return true;
}

function loadImageFromFile(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Gagal membaca gambar.'));
    };
    img.src = url;
  });
}

function canvasToBlob(canvas, type, quality) {
  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), type, quality);
  });
}

function supportsWebp(canvas) {
  try {
    return canvas.toDataURL('image/webp', 0.8).startsWith('data:image/webp');
  } catch (_) {
    return false;
  }
}

export async function compressImageFile(file, options = {}) {
  const opts = { ...DEFAULT_IMAGE_COMPRESSION, ...options };
  if (!opts.enabled || !isCompressibleImage(file)) {
    return {
      blob: file,
      file,
      changed: false,
      originalWidth: null,
      originalHeight: null,
      width: null,
      height: null,
      originalBytes: file?.size || 0,
      compressedBytes: file?.size || 0,
      mimeType: file?.type || 'application/octet-stream'
    };
  }

  const img = await loadImageFromFile(file);
  const originalWidth = img.naturalWidth || img.width;
  const originalHeight = img.naturalHeight || img.height;
  const scale = Math.max(0.1, Math.min(1, Number(opts.scale || 0.5)));
  const width = Math.max(1, Math.round(originalWidth * scale));
  const height = Math.max(1, Math.round(originalHeight * scale));

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d', { alpha: true });
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, 0, 0, width, height);

  const preferred = supportsWebp(canvas) ? opts.preferredMimeType : opts.fallbackMimeType;
  let blob = await canvasToBlob(canvas, preferred, Number(opts.quality || 0.82));
  if (!blob) blob = await canvasToBlob(canvas, opts.fallbackMimeType, Number(opts.quality || 0.82));
  if (!blob) throw new Error('Gagal kompres gambar.');

  const ext = preferred === 'image/webp' ? 'webp' : 'jpg';
  const name = (file.name || 'image').replace(/\.[^.]+$/, '') + `_50pct.${ext}`;
  const compressedFile = new File([blob], name, { type: blob.type || preferred, lastModified: Date.now() });

  return {
    blob,
    file: compressedFile,
    changed: true,
    originalWidth,
    originalHeight,
    width,
    height,
    originalBytes: file.size,
    compressedBytes: blob.size,
    mimeType: blob.type || preferred
  };
}

export async function compressImageFileToDataUrl(file, options = {}) {
  const result = await compressImageFile(file, options);
  const dataUrl = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Gagal mengubah gambar ke data URL.'));
    reader.readAsDataURL(result.file || result.blob);
  });
  return { ...result, dataUrl };
}
