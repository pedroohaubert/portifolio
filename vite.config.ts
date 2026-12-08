import babel from "@rolldown/plugin-babel";
import tailwindcss from "@tailwindcss/vite";
import { redact } from "@tanstack/redact/vite";
import { tanstackRouter } from "@tanstack/router-plugin/vite";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const useReactDom = process.env.VITE_RENDERER === "react-dom";

export default defineConfig({
  plugins: [
    tanstackRouter({
      target: "react",
      autoCodeSplitting: true,
    }),
    tailwindcss(),
    react(),
    babel({
      presets: [reactCompilerPreset()],
    }),
    ...(useReactDom ? [] : [redact()]),
  ],
  build: {
    manifest: true,
    target: "esnext",
  },
});
