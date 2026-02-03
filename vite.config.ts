import path from "path"
import react from "@vitejs/plugin-react"  // ← 保留这行！
import { defineConfig } from "vite"

export default defineConfig({
  base: './',
  plugins: [react()],  // ← 只保留 react()，删除 inspectAttr()
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
