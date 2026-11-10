export const DEFAULT_JEWELRY_IMAGE =
  'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80';

/**
 * Resolves any image URL (absolute, data URI, or relative /uploads path)
 * ensuring it points to the correct origin and never produces broken references.
 */
export function resolveImageUrl(url) {
  if (!url || typeof url !== 'string' || !url.trim()) {
    return DEFAULT_JEWELRY_IMAGE;
  }

  const cleanUrl = url.trim();

  // Data URIs, absolute URLs, or blob URLs are already fully resolved
  if (
    cleanUrl.startsWith('data:') ||
    cleanUrl.startsWith('http://') ||
    cleanUrl.startsWith('https://') ||
    cleanUrl.startsWith('blob:')
  ) {
    return cleanUrl;
  }

  // Handle local /uploads relative paths
  if (cleanUrl.startsWith('/uploads')) {
    const rawApi = import.meta.env.VITE_API_URL || '';
    if (rawApi) {
      const backendOrigin = rawApi.replace(/\/api\/?$/, '').replace(/\/$/, '');
      return `${backendOrigin}${cleanUrl}`;
    }
  }

  return cleanUrl;
}

/**
 * Image onError handler to gracefully fall back to default luxury image
 * so users never see a broken image box.
 */
export function handleImageError(event, fallback = DEFAULT_JEWELRY_IMAGE) {
  if (event && event.currentTarget) {
    event.currentTarget.onerror = null;
    event.currentTarget.src = fallback;
  }
}

/**
 * Client-side image compression and resizing using HTML5 Canvas.
 * Converts high-res smartphone/camera photos (up to 20MB) into lightweight,
 * high-quality Data URIs (~80KB - 180KB) that display instantly and save reliably.
 */
export function compressImageFile(file, maxWidth = 1200, maxHeight = 1200, quality = 0.85) {
  return new Promise((resolve, reject) => {
    if (!file) {
      return reject(new Error('No file provided for compression'));
    }

    const reader = new FileReader();

    reader.onload = (readerEvent) => {
      const img = new Image();

      img.onload = () => {
        let width = img.width;
        let height = img.height;

        if (width > maxWidth || height > maxHeight) {
          const ratio = Math.min(maxWidth / width, maxHeight / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          return resolve(readerEvent.target.result);
        }

        // Fill white background in case of transparent PNGs converted to JPEG
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);

        // Convert to compact JPEG data URI
        const dataUri = canvas.toDataURL('image/jpeg', quality);
        resolve(dataUri);
      };

      img.onerror = () => {
        // Fallback to raw data URI if image decoding fails
        resolve(readerEvent.target.result);
      };

      img.src = readerEvent.target.result;
    };

    reader.onerror = (err) => reject(err);
    reader.readAsDataURL(file);
  });
}
