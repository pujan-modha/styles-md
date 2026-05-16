import { createMarkdownCss } from "./css";
import { materializePreset } from "./options";
import { decodePreset } from "./preset-code";
import { getPreset } from "./presets";
import type { OutputMode, Template } from "./types";

export function createRegistryItem(item: string) {
  const generated = parseGeneratedRegistryItem(item);

  if (generated) {
    const basePreset = getPreset();
    const materialized = materializePreset(basePreset, generated.config);
    const css = createMarkdownCss(
      materialized.tokens,
      generated.config.mode,
      generated.config,
    );
    const name = generated.presetCode;

    return registryItemPayload({
      css,
      description: `${basePreset.description} Uses marked for Markdown and Shiki for code highlighting.`,
      mode: generated.config.mode,
      name,
      shikiTheme: materialized.shikiTheme,
      template: generated.config.template,
      title: `${basePreset.name} Markdown`,
    });
  }

  return null;
}

function parseGeneratedRegistryItem(item: string) {
  const name = item.replace(/\.json$/, "");
  const config = decodePreset(name);

  if (!config) {
    return null;
  }

  return { config, presetCode: name };
}

function registryItemPayload({
  css,
  description,
  mode,
  name,
  shikiTheme,
  template,
  title,
}: {
  css: string;
  description: string;
  mode: OutputMode;
  name: string;
  shikiTheme: string;
  template: Template;
  title: string;
}) {
  const files = [
    ...pageFiles(template),
    {
      path: "components/markdown/markdown-renderer.tsx",
      type: "registry:component",
      target: "@components/markdown/markdown-renderer.tsx",
      content: rendererSource(shikiTheme),
    },
    {
      path: "components/markdown/markdown-demo.tsx",
      type: "registry:component",
      target: "@components/markdown/markdown-demo.tsx",
      content: demoSource(),
    },
    {
      path: "components/markdown/markdown.css",
      type: "registry:file",
      target: "@components/markdown/markdown.css",
      content: css,
    },
    {
      path: "lib/markdown/sample-content.ts",
      type: "registry:file",
      target: "@lib/markdown/sample-content.ts",
      content: sampleSource(),
    },
  ];

  return {
    "$schema": "https://ui.shadcn.com/schema/registry-item.json",
    name,
    type: "registry:block",
    title,
    description,
    dependencies: ["marked", "shiki"],
    files,
    docs: [
      "The renderer imports `./markdown.css`; shadcn installs it beside the renderer under your configured components directory.",
      "Render trusted Markdown content with `MarkdownRenderer`.",
      "`marked` output is not sanitized. Add a sanitizer before rendering untrusted user content.",
      "Import `MarkdownRenderer` from your component tree. The renderer is a client component for React portability.",
      `Output mode: ${mode}.`,
    ].join("\n"),
  };
}

function pageFiles(template: Template) {
  switch (template) {
    case "next":
      return [
        {
          path: "app/page.tsx",
          type: "registry:page",
          target: "app/page.tsx",
          content: nextPageSource(),
        },
      ];
    case "vite":
      return [
        {
          path: "src/App.tsx",
          type: "registry:page",
          target: "src/App.tsx",
          content: vitePageSource(),
        },
      ];
    case "tanstack-start":
      return [
        {
          path: "app/routes/index.tsx",
          type: "registry:page",
          target: "app/routes/index.tsx",
          content: tanstackPageSource(),
        },
      ];
    case "react-router":
      return [
        {
          path: "app/routes/home.tsx",
          type: "registry:page",
          target: "app/routes/home.tsx",
          content: reactRouterPageSource(),
        },
      ];
  }
}

function nextPageSource() {
  return `import { MarkdownDemo } from "@/components/markdown/markdown-demo";

export default function Page() {
  return (
    <main className="min-h-screen bg-background px-5 py-8 text-foreground md:px-8">
      <MarkdownDemo />
    </main>
  );
}
`;
}

function vitePageSource() {
  return `import { MarkdownDemo } from "@/components/markdown/markdown-demo";

export default function App() {
  return (
    <main className="min-h-screen bg-background px-5 py-8 text-foreground md:px-8">
      <MarkdownDemo />
    </main>
  );
}
`;
}

function tanstackPageSource() {
  return `import { createFileRoute } from "@tanstack/react-router";
import { MarkdownDemo } from "@/components/markdown/markdown-demo";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return (
    <main className="min-h-screen bg-background px-5 py-8 text-foreground md:px-8">
      <MarkdownDemo />
    </main>
  );
}
`;
}

function reactRouterPageSource() {
  return `import { MarkdownDemo } from "@/components/markdown/markdown-demo";

export default function Home() {
  return (
    <main className="min-h-screen bg-background px-5 py-8 text-foreground md:px-8">
      <MarkdownDemo />
    </main>
  );
}
`;
}

function rendererSource(theme: string) {
  return `"use client";

import { Marked, Renderer, type Tokens } from "marked";
import { codeToHtml } from "shiki";
import { useEffect, useState } from "react";
import "./markdown.css";

type MarkdownRendererProps = {
  content: string;
  className?: string;
};

export function MarkdownRenderer({
  content,
  className = "",
}: MarkdownRendererProps) {
  const [html, setHtml] = useState("");

  useEffect(() => {
    let active = true;

    async function render() {
      const marked = new Marked({ gfm: true });
      const tokens = marked.lexer(content);
      const highlighted = new Map<string, string>();

      await Promise.all(
        marked.walkTokens(tokens, async (token) => {
          if (token.type !== "code") {
            return;
          }

          const codeToken = token as Tokens.Code;
          highlighted.set(
            codeToken.raw,
            await codeToHtml(codeToken.text, {
              lang: codeToken.lang || "text",
              theme: "${theme}",
            }),
          );
        }),
      );

      const renderer = new Renderer();
      const defaultCodeRenderer = renderer.code.bind(renderer);
      renderer.code = (token) => highlighted.get(token.raw) ?? defaultCodeRenderer(token);
      const nextHtml = marked.parser(tokens, { gfm: true, renderer });

      if (active) {
        setHtml(nextHtml);
      }
    }

    render().catch((error: unknown) => {
      if (active) {
        setHtml(\`<pre><code>\${String(error).replaceAll("<", "&lt;")}</code></pre>\`);
      }
    });

    return () => {
      active = false;
    };
  }, [content]);

  return (
    <article
      className={["styles-md", className].filter(Boolean).join(" ")}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
`;
}

function demoSource() {
  return `import { sampleMarkdown } from "@/lib/markdown/sample-content";
import { MarkdownRenderer } from "./markdown-renderer";

export function MarkdownDemo() {
  return <MarkdownRenderer content={sampleMarkdown} />;
}
`;
}

function sampleSource() {
  return `export const sampleMarkdown = \`# Markdown demo

Render docs, changelogs, and support content with one local component.

## Code

\\\`\\\`\\\`tsx
export function Example() {
  return <MarkdownRenderer content={markdown} />
}
\\\`\\\`\\\`

## Table

| Feature | Status |
| --- | --- |
| marked parser | ready |
| Shiki highlighting | ready |
| scoped CSS | ready |
\`;
`;
}
