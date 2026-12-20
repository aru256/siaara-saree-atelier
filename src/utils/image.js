/**
 * Lightweight Unsplash image URL optimizer.
 * Keeps photos razor-sharp while drastically reducing mobile payload weight.
 */
export const FALLBACK_ARCH_IMG =
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=75';

export function optImg(url, width = 900, quality = 76) {
  if (!url || typeof url !== 'string') return FALLBACK_ARCH_IMG;
  if (!url.includes('images.unsplash.com')) return url;
  try {
    const parsed = new URL(url);
    parsed.searchParams.set('auto', 'format');
    parsed.searchParams.set('fit', 'crop');
    parsed.searchParams.set('w', String(width));
    parsed.searchParams.set('q', String(quality));
    return parsed.toString();
  } catch {
    return url;
  }
}

