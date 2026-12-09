import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // На GitHub Pages сайт живёт в подпапке /<repo>/, путь передаёт workflow.
  // Локально и на Vercel — корень "/".
  base: process.env.BASE_PATH ?? "/",
});
