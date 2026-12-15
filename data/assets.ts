/**
 * Asset slots.
 *
 * The user asked to skip real assets for now, so every slot below is a
 * clearly marked placeholder. Replace `slot` values with real URLs or
 * `public/` file paths when assets are supplied (headshot, project
 * screenshots, live demo URLs, IEEE paper link). Never invent a URL.
 */
export interface AssetSlot {
  kind: 'abstract' | 'image';
  slot: string; // e.g. 'HEADSHOT_URL' — replace with real asset
  alt: string;
}

export const assets = {
  avatar: { kind: 'abstract', slot: 'HEADSHOT_URL', alt: 'Portrait of Saif Sayyad' },
  despion: { kind: 'abstract', slot: 'DESPION_SCREENSHOT_OR_DEMO_URL', alt: 'Despion AI interface' },
  healthbridge: { kind: 'abstract', slot: 'HEALTHBRIDGE_SCREENSHOT_OR_DEMO_URL', alt: 'HealthBridge AI interface' },
  ieee: { kind: 'abstract', slot: 'IEEE_PROJECT_VISUAL', alt: 'Skin Tone Detection project' },
} as const;
