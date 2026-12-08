import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom", // a fake browser, so tests can render React
    setupFiles: ["./src/setupTests.js"], // runs before every test file
  },
});
