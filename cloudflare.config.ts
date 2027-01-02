import { bindings, defineConfig } from "cf/config";

export default defineConfig({
    worker: {
        name: "website",
        compatibilityDate: "2026-10-01",
        compatibilityFlags: ["nodejs_als"],
        domains: ["lemonyte.com"],
        observability: { enabled: true },
        env: {
            ASSETS: bindings.assets(),
            GITHUB_TOKEN: bindings.secret(),
            MEDIA: bindings.r2({ name: "website-media" }),
        },
    },
});
