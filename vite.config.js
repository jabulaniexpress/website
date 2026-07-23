import { defineConfig } from "vite";
import { fileURLToPath } from "node:url";

export default defineConfig({
    base: "/",
    build: {
        rollupOptions: {
            input: {
                main: fileURLToPath(new URL("./index.html", import.meta.url)),
                simGuide: fileURLToPath(
                    new URL(
                        "./lla-physical-sim-guide/index.html",
                        import.meta.url,
                    ),
                ),
                partners: fileURLToPath(
                    new URL("./partners/index.html", import.meta.url),
                ),
            },
        },
    },
});
