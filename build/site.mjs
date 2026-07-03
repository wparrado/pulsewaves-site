export const SITE_URL = "https://wparrado.github.io/pulsewaves-site";
export const PLAY_URL = "https://play.google.com/store/apps/details?id=co.nativepulse.pulsewaves";
export const YOUTUBE_ID = "voQB8b-Nbaw";

// order controls the language switcher + sitemap order. "" = repo root (English, x-default).
export const LANG_ORDER = ["en", "es", "fr", "pt", "it", "de", "ja", "ko"];

export const LANG_NAMES = {
  en: "English",
  es: "Español",
  fr: "Français",
  pt: "Português",
  it: "Italiano",
  de: "Deutsch",
  ja: "日本語",
  ko: "한국어",
};

export function urlFor(path) {
  return path ? `${SITE_URL}/${path}` : `${SITE_URL}/`;
}
