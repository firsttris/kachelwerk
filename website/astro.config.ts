// docs/ as a website at https://firsttris.github.io/kachelwerk/; most of it comes from
// @speicherstadt/docs (Speicherstadt/bausteine). .github/workflows/docs.yml publishes it.
import { docsConfig } from "@speicherstadt/docs";
import { defineConfig } from "astro/config";
import { footer } from "./src/footer.ts";
import { nav } from "./src/nav.ts";
import { DESCRIPTION, LANGUAGES, REPO, SITE, structuredData } from "./src/site.ts";

// The preview picture of a shared link (docs/screenshots/hero.png, bun run screenshots)
const preview = [
  ["og:image:width", "1044"],
  ["og:image:height", "831"],
  [
    "og:image:alt",
    "Kachelwerk: Lovelace cards for lights, a thermostat, a media player, a shutter, the weather and more",
  ],
] as const;

export default defineConfig(
  docsConfig({
    site: SITE,
    title: "Kachelwerk",
    description: DESCRIPTION,
    languages: LANGUAGES,
    // The teal of the logo (docs/assets/logo.svg); as text 5.5:1 on white, 14:1 on black
    accent: { light: "#0f766e", dark: "#5eead4" },
    repo: REPO,
    nav,
    footer,
    // What the old site served from docs/
    files: ["screenshots/*.png", "animations/*.webp", "assets/logo.svg"],
    previewImage: "screenshots/hero.png",
    structuredData,
    starlight: {
      logo: { src: "../docs/assets/logo.svg" },
      head: preview.map(([property, content]) => ({ tag: "meta", attrs: { property, content } })),
      customCss: ["./src/styles/start.css"],
    },
  }),
);
