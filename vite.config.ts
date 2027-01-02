import { anchors } from "@mdsvex/plugin-anchors";
import { callouts } from "@mdsvex/plugin-callouts";
import { references } from "@mdsvex/plugin-references";
import adapter from "@sveltejs/adapter-cloudflare";
import { sveltekit } from "@sveltejs/kit/vite";
import { vitePreprocess } from "@sveltejs/vite-plugin-svelte";
import tailwindcss from "@tailwindcss/vite";
import { mdsvex } from "mdsvex";
import { defineConfig } from "vite";

export default defineConfig({
    plugins: [
        tailwindcss(),
        mdsvex({
            heading_ids: true,
            smart_punctuation: true,
            // shortcut: twinkleplop has no Lua, and SQL shares its `--` comments. Remove the alias when it ships one.
            highlight: { languages: { lua: "sql" } },
            plugins: [
                anchors({ position: "prepend", attrs: { class: "icon-link" } }),
                callouts(),
                references({ repo: "lemonyte/website" }),
            ],
        }),
        sveltekit({
            extensions: [".svelte", ".svx"],
            preprocess: vitePreprocess(),
            adapter: adapter(),
        }),
    ],
});
