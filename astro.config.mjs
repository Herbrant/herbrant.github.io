import { satteri } from "@astrojs/markdown-satteri";
import { defineConfig } from "astro/config";
import katex from "katex";

const math = (displayMode) => (node) => ({ type: "html", value: katex.renderToString(node.value, { displayMode }) });

export default defineConfig({
  site: "https://herbrant.github.io",
  trailingSlash: "ignore",
  markdown: {
    // $...$ and $$...$$ become KaTeX markup at build time.
    processor: satteri({
      features: { math: true },
      mdastPlugins: [{ name: "katex", math: math(true), inlineMath: math(false) }],
    }),
  },
});
