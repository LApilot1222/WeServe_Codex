import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import eslint from "@nabla/vite-plugin-eslint";

export default defineConfig({
  plugins: [
    react({
      // 👇 This is the fix!
      jsxRuntime: "classic"
    }),
    eslint({
      lintOnStart: true,
      emitWarning: true,
      emitError: true,
    }),
  ],
});
