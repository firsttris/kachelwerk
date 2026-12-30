/** What the website says about itself, for astro.config.ts, the content collection and the check. */
export const SITE = "https://firsttris.github.io/kachelwerk";
export const REPO = "https://github.com/firsttris/kachelwerk";
export const RELEASE = `${REPO}/releases/latest`;

export const LANGUAGES = { en: "English", de: "Deutsch" };

export const DESCRIPTION =
  "Kachelwerk is a set of 22 Lovelace cards for Home Assistant that feel like an app: shutters you drag like a window, lamps that cast their light into the tile, a thermostat dial, a Ferraris meter.";

/** https://schema.org/SoftwareApplication on the start page: Kachelwerk as a free application */
const application = (lang: string, description: string, requirement: string) => ({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Kachelwerk",
  url: `${SITE}/${lang === "en" ? "" : `${lang}/`}`,
  description,
  applicationCategory: "UtilitiesApplication",
  applicationSubCategory: "Home Assistant Lovelace cards",
  operatingSystem: requirement,
  inLanguage: lang,
  isAccessibleForFree: true,
  license: "https://www.gnu.org/licenses/agpl-3.0.html",
  downloadUrl: RELEASE,
  installUrl: `${SITE}/installation.html`,
  offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
});

export const structuredData = {
  en: application("en", DESCRIPTION, "Home Assistant 2025.1 or later"),
  de: application(
    "de",
    "Kachelwerk sind 22 Lovelace-Karten für Home Assistant, die sich wie eine App anfühlen: Rollläden, die du wie ein Fenster ziehst, Lampen mit Lichtkegel, ein Thermostat-Drehrad, ein Ferraris-Zähler.",
    "Home Assistant 2025.1 oder neuer",
  ),
};
