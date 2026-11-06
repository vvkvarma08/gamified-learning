/**
 * Video URL Overrides for LearnPulse modules.
 * Format of key: `${moduleId}:${Lang}` where Lang is 'en' | 'te'.
 * Any key present here will override the default search URL.
 */

export const videoOverrides: Record<string, string> = {
  // Python course has hardcoded official links specified in the curriculum,
  // but can also be overridden here if needed.
};

/**
 * Returns the override video URL if present, otherwise null.
 */
export function getVideoOverride(moduleId: string, lang: 'en' | 'te'): string | null {
  const key = `${moduleId}:${lang}`;
  return videoOverrides[key] || null;
}

export function getVideoUrl(modDef: { id: string; videos: Record<'en' | 'te', string>; title?: Record<'en' | 'te', string> }, lang: 'en' | 'te' = 'en'): string {
  const override = getVideoOverride(modDef.id, lang);
  if (override && !override.includes('0k1W6K6_kS0')) return override;
  const v = modDef.videos?.[lang] || modDef.videos?.en;
  if (v && !v.includes('0k1W6K6_kS0')) return v;
  const title = modDef.title?.en || modDef.id;
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(`${title} for kids class 6`)}`;
}

