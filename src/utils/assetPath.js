/**
 * Resolves legacy Vanilla relative asset paths (e.g. "../assets/Loaded beef burger.jpg")
 * to canonical public/assets/ URLs with exact filename casing for case-sensitive builds.
 */
const ASSET_CASE_MAP = {
  'animal fries mess.jpg': 'Animal Fries Mess.jpg',
  'chicken karahi.jpg': 'Chicken Karahi.jpg',
  'fav.icon.png': 'fav.icon.png',
  'khalo_logo.png': 'khalo_logo.png',
  'khalo_logo_clean.png': 'khalo_logo_clean.png',
  'loaded beef burger.jpg': 'Loaded Beef Burger.jpg',
  'molten lava cake.jpg': 'Molten Lava Cake.jpg',
  'seekh & malai platter.jpg': 'Seekh & Malai Platter.jpg',
  'shahi dum biryani.jpg': 'Shahi Dum Biryani.jpg',
  'smashed double burger.jpg': 'Smashed Double Burger.jpg',
  'special shahi dum biryani.jpg': 'Special Shahi Dum Biryani.jpg',
};

export function resolveAssetPath(rawPath) {
  if (!rawPath) return '/assets/Shahi Dum Biryani.jpg';
  if (rawPath.startsWith('http://') || rawPath.startsWith('https://') || rawPath.startsWith('data:')) {
    return rawPath;
  }

  const cleaned = String(rawPath)
    .replace(/^(\.\.?\/|\/)+/, '')
    .replace(/^(assets\/)+/i, '');
  const canonical = ASSET_CASE_MAP[cleaned.toLowerCase()] || cleaned;
  return `/assets/${canonical}`;
}
