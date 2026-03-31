import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(async () => {
  // const prerender = (await import("vite-plugin-prerender")).default;

  // const contributors = getAllContributors();

  // const routes = [
  //   "/",
  //   ...contributors.map((c) => `/contributors/${c.slug}`),
  // ];

  return {
    plugins: [
      react(),
      // prerender({
      //   routes,
      //   staticDir: "dist",
      // }),
    ],
  };
});