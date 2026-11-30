import { build, defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { pathToFileURL } from "node:url";
import { componentTagger } from "lovable-tagger";

function prerender(): Plugin {
  let projectRoot: string;
  let outputDirectory: string;
  return {
    name: "building-clarity-prerender",
    apply: "build",
    configResolved(config) {
      projectRoot = config.root;
      outputDirectory = path.resolve(config.root, config.build.outDir);
    },
    async closeBundle() {
      const temporaryDirectory = await mkdtemp(path.join(tmpdir(), "building-clarity-ssr-"));
      try {
        const shell = await readFile(path.join(outputDirectory, "index.html"), "utf8");
        await build({
          configFile: false,
          root: projectRoot,
          mode: "production",
          plugins: [react()],
          resolve: { alias: { "@": path.resolve(projectRoot, "src") } },
          // Bundle Helmet so Vite converts its CommonJS exports for the Node ESM renderer.
          ssr: { noExternal: ["react-helmet-async"] },
          define: { "process.env.NODE_ENV": JSON.stringify("production") },
          esbuild: { jsx: "automatic", jsxDev: false },
          build: {
            ssr: path.resolve(projectRoot, "src/entry-server.tsx"),
            outDir: temporaryDirectory,
            emptyOutDir: true,
            rollupOptions: { output: { format: "es", entryFileNames: "entry-server.mjs" } },
          },
        });
        // The temporary bundle must resolve its external dependencies from this project.
        // Keeping the bundle in a temp directory requires explicit node module resolution.
        const { symlink } = await import("node:fs/promises");
        await symlink(path.join(projectRoot, "node_modules"), path.join(temporaryDirectory, "node_modules"), "dir");
        const server = await import(/* @vite-ignore */ pathToFileURL(path.join(temporaryDirectory, "entry-server.mjs")).href);
        const pages: { route: string; document: string }[] = [];
        for (const route of server.routes as string[]) {
          const { html, helmet } = server.render(route);
          if (!html?.trim() || !/<(?:main|h1)[\s>]/.test(html)) {
            throw new Error(`Pre-render failed: ${route} rendered empty page content.`);
          }
          if (!helmet || html.includes("data-lov-id")) {
            throw new Error(`Pre-render failed: ${route} has missing Helmet data or development attributes.`);
          }
          // Only replace Helmet-owned tags; preserve every other head and body line.
          const head = helmet.title.toString() + helmet.meta.toString() + helmet.link.toString() + helmet.script.toString();
          const document = shell
            .replace(/<title\b[^>]*>[\s\S]*?<\/title>/gi, "")
            .replace(/<meta\b[^>]*\bdata-rh="true"[^>]*\/?\s*>/gi, "")
            .replace("</head>", `${head}\n  </head>`)
            .replace('<div id="root"></div>', `<div id="root" data-prerendered-route="${route}">${html}</div>`);
          if (!document.includes(`data-prerendered-route="${route}"`)) {
            throw new Error(`Pre-render failed: root placeholder missing for ${route}.`);
          }
          pages.push({ route, document });
        }
        // Save the untouched client-rendered shell before replacing the home document.
        await mkdir(path.join(outputDirectory, "request-assessment"), { recursive: true });
        await writeFile(path.join(outputDirectory, "request-assessment/index.html"), shell);
        for (const { route, document } of pages) {
          const directory = route === "/" ? outputDirectory : path.join(outputDirectory, route.slice(1));
          await mkdir(directory, { recursive: true });
          await writeFile(path.join(directory, "index.html"), document);
          console.log(`Pre-rendered ${route}`);
        }
      } catch (error) {
        throw new Error(`Building Clarity Pack pre-render failed: ${error instanceof Error ? error.message : String(error)}`);
      } finally {
        await rm(temporaryDirectory, { recursive: true, force: true });
      }
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react(), mode === "development" && componentTagger(), prerender()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
