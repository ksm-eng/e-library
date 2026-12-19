// 로그인 없는 버전(공개 링크용) 빌드: npm run build:local → dist-local/
import { defineConfig } from "vite";
import path from "node:path";
export default defineConfig({
  root: "local",
  base: "./",
  publicDir: path.resolve("public"),
  build: { outDir: path.resolve("dist-local"), emptyOutDir: true, assetsDir: "assets" },
});
