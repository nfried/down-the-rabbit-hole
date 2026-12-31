import { defineConfig } from "vite";
import tailwind from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { existsSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import type { Metadata } from "./src/types";

function validDate(value: string) {
  return (
    /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    Number.isFinite(Date.parse(value)) &&
    new Date(value).toISOString().startsWith(value)
  );
}
function validate(m: Metadata, slug: string, dir: string) {
  if (
    !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) ||
    slug !== m.slug ||
    !m.title.trim() ||
    !m.description.trim() ||
    !m.topics.length ||
    [...m.tags, ...m.topics].some((t) => !t.trim()) ||
    !["Published", "Archived", "Draft", "In progress"].includes(m.status) ||
    typeof m.featured !== "boolean" ||
    !existsSync(dir + "/index.tsx")
  )
    throw Error("Invalid metadata or missing article: " + slug);
  if (
    (m.status === "Published" && !m.publicationDate) ||
    [m.lastUpdated, m.publicationDate].some(
      (d) => d !== undefined && !validDate(d),
    ) ||
    (m.lastUpdated && m.publicationDate && m.lastUpdated < m.publicationDate)
  )
    throw Error("Invalid dates: " + slug);
  if (
    m.coverImage &&
    (!/^[\w-]+\.(svg|png|webp|jpg)$/.test(m.coverImage) ||
      !existsSync(dir + "/" + m.coverImage))
  )
    throw Error("Invalid cover: " + slug);
}
export default defineConfig(({ command }) => ({
  base: "./",
  plugins: [
    react(),
    tailwind(),
    {
      name: "investigation-catalog",
      resolveId(id) {
        if (id === "virtual:catalog") return "\0" + id;
      },
      configureServer(server) {
        server.watcher.on("all", (event, file) => {
          if (
            /\/investigations\/[^/]+\/metadata\.ts$/.test(file) ||
            (event !== "change" && file.endsWith("/index.tsx"))
          )
            void server.restart();
        });
      },
      async load(id) {
        if (id !== "\0virtual:catalog") return;
        const root = resolve("src/investigations");
        const entries: string[] = [];
        let imports = "";
        for (const folder of readdirSync(root, { withFileTypes: true })) {
          if (!folder.isDirectory()) continue;
          const slug = folder.name;
          const dir = root + "/" + slug;
          const url = pathToFileURL(dir + "/metadata.ts");
          url.searchParams.set("version", String(Date.now()));
          const m: Metadata = (await import(/* @vite-ignore */ url.href))
            .default;
          validate(m, slug, dir);
          if (
            command === "build" &&
            m.status !== "Published" &&
            m.status !== "Archived" &&
            !(m.status === "In progress" && m.publicPreview === true)
          )
            continue;
          const path = "/src/investigations/" + slug + "/";
          const cover: string = m.coverImage
            ? "coverImage:cover" + entries.length + ","
            : "";
          if (m.coverImage)
            imports +=
              "import cover" +
              entries.length +
              ' from "' +
              path +
              m.coverImage +
              '";';
          entries.push(
            "{..." +
              JSON.stringify(m) +
              "," +
              cover +
              'Article:lazy(()=>import("' +
              path +
              'index.tsx"))}',
          );
        }
        return (
          imports +
          'import {lazy} from "react"; export default [' +
          entries.join(",") +
          "]"
        );
      },
    },
  ],
}));
