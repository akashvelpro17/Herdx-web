import manifest from '../data/assets-manifest.json';

export interface AssetInfo {
  src: string;
  width: number;
  height: number;
  alt: string;
  bytes: number;
  source: string;
}

const typedManifest = manifest as Record<string, AssetInfo>;

export function getAsset(src: string, fallbackAlt = ''): AssetInfo {
  const entry = typedManifest[src];
  if (entry) return entry;
  return {
    src,
    width: 1200,
    height: 800,
    alt: fallbackAlt,
    bytes: 0,
    source: 'static',
  };
}
