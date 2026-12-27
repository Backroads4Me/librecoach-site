// @ts-check
import { execFileSync } from "node:child_process";
import { defineConfig } from "astro/config";
import Icons from "starlight-plugin-icons";
import UnoCSS from "unocss/astro";
import starlightThemeSix from "@six-tech/starlight-theme-six";

import sitemap from "@astrojs/sitemap";

/**
 * Build a map from doc URL pathname to its latest git commit ISO timestamp so
 * `@astrojs/sitemap` emits accurate `<lastmod>` entries.
 * @returns {Map<string, string>}
 */
function getDocLastModMap() {
  /** @type {Map<string, string>} */
  const map = new Map();
  try {
    const raw = execFileSync(
      "git",
      ["log", "--format=t:%cI", "--name-only", "-z", "--", "src/content/docs"],
      { encoding: "utf-8", maxBuffer: 10 * 1024 * 1024 },
    );
    let currentDate = "";
    for (const chunk of raw.split("\0")) {
      const entry = chunk.replace(/^\n/, "");
      if (!entry) continue;
      if (entry.startsWith("t:")) {
        currentDate = entry.slice(2);
        continue;
      }
      if (!currentDate) continue;
      const rel = entry
        .replace(/^src\/content\/docs\//, "")
        .replace(/\.(md|mdx)$/, "");
      const pathname =
        rel === "index"
          ? "/"
          : rel.endsWith("/index")
            ? `/${rel.slice(0, -"/index".length)}/`
            : `/${rel}/`;
      if (!map.has(pathname)) {
        map.set(pathname, currentDate);
      }
    }
  } catch {
    // Skip lastmod enrichment if git history is unavailable.
  }
  return map;
}

const docLastModMap = getDocLastModMap();

// @six-tech/starlight-theme-six (latest as of 1.0.16) ships an invalid
// selector in styles/base.css: `:after :before` where it intends the
// pseudo-element reset `*::before, *::after`. lightningcss (Vite's CSS
// minifier) rejects it and fails the build, so correct the rule before it
// reaches the minifier. Remove this once fixed upstream.
/** @returns {import("vite").Plugin} */
function fixThemeSixBaseCss() {
  return {
    name: "fix-theme-six-base-css",
    enforce: "pre",
    /**
     * @param {string} code
     * @param {string} id
     */
    transform(code, id) {
      if (!id.includes("starlight-theme-six") || !id.endsWith("base.css")) {
        return;
      }
      if (!code.includes(":after :before")) {
        return;
      }
      return {
        code: code.replace(/:after\s+:before/g, "*::before,\n  *::after"),
        map: null,
      };
    },
  };
}

// https://astro.build/config
export default defineConfig({
  site: "https://LibreCoach.com",
  output: "static",
  image: {
    layout: "constrained",
    responsiveStyles: true,
  },
  vite: {
    plugins: [fixThemeSixBaseCss()],
  },

  integrations: [
    sitemap({
      serialize(item) {
        const pathname = new URL(item.url).pathname;
        const lastmod = docLastModMap.get(pathname);
        return lastmod ? { ...item, lastmod } : item;
      },
    }),
    UnoCSS(),
    Icons({
      starlight: {
        title: "LibreCoach",
        head: [
          {
            tag: "meta",
            attrs: {
              property: "og:image",
              content: "https://LibreCoach.com/og-default.png",
            },
          },
          {
            tag: "meta",
            attrs: {
              name: "twitter:image",
              content: "https://LibreCoach.com/og-default.png",
            },
          },
          {
            tag: "meta",
            attrs: {
              name: "norton-safeweb-site-verification",
              content:
                "2CAFY2-JTFV318TRCA6HVVHXGVUKGXHZFW01BAVPJQXC4XQM-G31G3WKGL1MI-4FXXQNWN1BS41PYTT86QXOWS1IKORDUX990EUUDKXZ-XFZKZ6KW2T95YN9DL9J9LRM",
            },
          },
          {
            tag: "link",
            attrs: { rel: "sitemap", href: "/sitemap-index.xml" },
          },
        ],
        plugins: [
          starlightThemeSix({
            //optional
            footerText:
              'LibreCoach - Take Your RV Further • <a href="/community/about/">About</a> • <a href="/community/disclaimer/">Disclaimer</a> • <a href="/community/privacy/" target="_blank" rel="noopener">Privacy Policy</a>',
          }),
        ],
        customCss: ["./src/styles/custom.css"],
        routeMiddleware: "./src/routeData.ts",
        components: {
          Sidebar: "./src/components/starlight/Sidebar.astro",
        },
        favicon: "/icons/favicon-64.png",
        logo: {
          src: "./public/logo.svg",
          replacesTitle: false,
        },
        lastUpdated: true,
        disable404Route: true,
        editLink: {
          baseUrl: "https://github.com/backroads4me/librecoach-site/edit/main/",
        },
        social: [
          {
            icon: "github",
            label: "GitHub",
            href: "https://github.com/Backroads4Me/ha-addons",
          },
          {
            icon: "facebook",
            label: "Facebook",
            href: "https://www.facebook.com/groups/librecoach/",
          },
          {
            icon: "discord",
            label: "Discord",
            href: "https://discord.gg/VZCAESHn2h",
          },
        ],
        // starlight-plugin-icons types `sidebar` against an older Starlight
        // schema that requires `label` on autogenerate entries. Starlight
        // itself accepts this shape and rejects a labeled one.
        sidebar: /** @type {any} */ ([
          {
            label: "Start Here",
            items: [{ autogenerate: { directory: "start-here" } }],
          },
          {
            label: "Build",
            items: [
              { autogenerate: { directory: "build" } },
              {
                label: "Raspberry Pi + CAN HAT",
                items: [{ autogenerate: { directory: "build-pi" } }],
              },
            ],
          },
          {
            label: "Configuration",
            items: [{ autogenerate: { directory: "configuration" } }],
          },
          {
            label: "Advanced Setup",
            items: [{ autogenerate: { directory: "advanced-setup" } }],
          },
          {
            label: "Community",
            items: [{ autogenerate: { directory: "community" } }],
          },
          {
            label: "Reference",
            items: [{ autogenerate: { directory: "reference" } }],
          },
        ]),
      },
    }),
  ],

});
