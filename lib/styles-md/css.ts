import type { MarkdownTokens, OutputMode, StylesMdPresetConfig } from "./types";

export function createMarkdownCss(
  tokens: MarkdownTokens,
  mode: OutputMode,
  config?: Pick<
    StylesMdPresetConfig,
    "headings" | "links" | "lists" | "quotes" | "tables" | "images" | "codeBlock"
  >,
): string {
  const styles = {
    codeBlock: config?.codeBlock ?? "plain",
    headings: config?.headings ?? "divider",
    images: config?.images ?? "fluid",
    links: config?.links ?? "clean",
    lists: config?.lists ?? "default",
    quotes: config?.quotes ?? "bar",
    tables: config?.tables ?? "grid",
  };
  const themeBlock =
    mode === "tailwind-v4"
      ? `@theme inline {
  --color-smd-fg: var(--smd-fg);
  --color-smd-muted: var(--smd-muted);
  --color-smd-border: var(--smd-border);
  --color-smd-link: var(--smd-link);
  --font-smd-body: var(--smd-font-body);
  --font-smd-heading: var(--smd-font-heading);
  --font-smd-mono: var(--smd-font-mono);
}

`
      : "";
  const fontImports =
    tokens.fontImports.length > 0
      ? `${tokens.fontImports.map((url) => `@import url("${url}");`).join("\n")}\n\n`
      : "";

  return `${fontImports}${themeBlock}.styles-md {
  --smd-font-body: ${tokens.fontBody};
  --smd-font-heading: ${tokens.fontHeading};
  --smd-font-mono: ${tokens.fontMono};
  --smd-fg: ${tokens.foreground};
  --smd-muted: ${tokens.muted};
  --smd-border: ${tokens.border};
  --smd-link: ${tokens.link};
  --smd-surface: ${tokens.surface};
  --smd-code-bg: ${tokens.codeBackground};
  --smd-pre-bg: ${tokens.preBackground};
  --smd-accent: ${tokens.accent};
  --smd-radius: ${tokens.radius}px;
  max-width: ${tokens.contentWidth}px;
  color: var(--smd-fg);
  background: var(--smd-surface);
  font-family: var(--smd-font-body);
  font-size: ${tokens.baseSize}px;
  line-height: ${tokens.lineHeight};
}

.styles-md > * + * {
  margin-top: ${tokens.blockGap}px;
}

.styles-md h1,
.styles-md h2,
.styles-md h3,
.styles-md h4,
.styles-md h5,
.styles-md h6 {
  color: var(--smd-fg);
  font-family: var(--smd-font-heading);
  font-weight: ${tokens.headingWeight};
  line-height: 1.2;
  letter-spacing: 0;
}

.styles-md h1 {
  font-size: 2em;
  ${headingRule(styles.headings, "h1")}
}

.styles-md h2 {
  font-size: 1.5em;
  ${headingRule(styles.headings, "h2")}
}

.styles-md h3 {
  font-size: 1.25em;
}

.styles-md a {
  color: var(--smd-link);
  ${linkRule(styles.links)}
}

.styles-md a:hover {
  text-decoration: underline;
}

.styles-md p,
.styles-md li {
  color: var(--smd-fg);
}

.styles-md ul,
.styles-md ol {
  padding-left: 1.5em;
  ${styles.lists === "spacious" ? "display: grid;\n  gap: 0.45em;" : ""}
}

.styles-md li + li {
  ${styles.lists === "spacious" ? "margin-top: 0.25em;" : ""}
}

.styles-md li:has(> input[type="checkbox"]) {
  list-style: none;
  ${styles.lists === "boxed-tasks" ? "margin-left: -1.5em;\n  border: 1px solid var(--smd-border);\n  border-radius: var(--smd-radius);\n  background: color-mix(in srgb, var(--smd-code-bg) 70%, transparent);\n  padding: 0.45em 0.65em;" : ""}
}

.styles-md blockquote {
  margin-left: 0;
  color: var(--smd-muted);
  ${quoteRule(styles.quotes)}
}

.styles-md code:not(pre code) {
  border-radius: calc(var(--smd-radius) * 0.65);
  background: var(--smd-code-bg);
  padding: 0.15em 0.35em;
  font-family: var(--smd-font-mono);
  font-size: 0.9em;
}

.styles-md pre {
  overflow-x: auto;
  ${codeBlockRule(styles.codeBlock)}
  background: var(--smd-pre-bg);
  padding: ${styles.codeBlock === "window" ? "2.4em 1em 1em" : "1em"};
}

.styles-md pre::before {
  ${styles.codeBlock === "window" ? "content: \"\";\n  position: absolute;\n  top: 0.8em;\n  left: 1em;\n  width: 0.65em;\n  height: 0.65em;\n  border-radius: 999px;\n  background: #ff5f57;\n  box-shadow: 1.05em 0 #ffbd2e, 2.1em 0 #28c840;" : "content: none;"}
}

.styles-md pre code {
  font-family: var(--smd-font-mono);
  font-size: 0.9em;
}

.styles-md table {
  display: block;
  width: 100%;
  overflow: auto;
  ${tableShellRule(styles.tables)}
  ${styles.tables === "compact" ? "font-size: 0.9em;" : ""}
}

.styles-md table {
  min-width: 100%;
}

.styles-md th,
.styles-md td {
  ${tableCellBorderRule(styles.tables)}
  padding: ${styles.tables === "compact" ? "0.35em 0.55em" : "0.55em 0.8em"};
}

.styles-md th {
  font-weight: 600;
  background: ${styles.tables === "compact" ? "transparent" : "var(--smd-code-bg)"};
}

.styles-md tr:nth-child(even) td {
  ${styles.tables === "striped" ? "background: color-mix(in srgb, var(--smd-code-bg) 60%, transparent);" : ""}
}

.styles-md hr {
  height: 1px;
  border: 0;
  background: var(--smd-border);
}

.styles-md img {
  max-width: 100%;
  ${imageRule(styles.images)}
}`;
}

function tableShellRule(style: string) {
  if (style === "grid") {
    return "border-collapse: collapse;";
  }

  return `border: 1px solid var(--smd-border);
  border-collapse: separate;
  border-spacing: 0;
  border-radius: var(--smd-radius);`;
}

function tableCellBorderRule(style: string) {
  if (style === "grid") {
    return "border: 1px solid var(--smd-border);";
  }

  return `border-right: 1px solid var(--smd-border);
  border-bottom: 1px solid var(--smd-border);`;
}

function headingRule(style: string, level: "h1" | "h2") {
  if (style === "display") {
    return level === "h1"
      ? "font-size: 2.35em;\n  margin-bottom: 0.5em;"
      : "margin-top: 1.6em;";
  }

  if (style === "anchor") {
    return "position: relative;\n  scroll-margin-top: 6rem;";
  }

  if (style === "plain") {
    return "";
  }

  return "padding-bottom: 0.32em;\n  border-bottom: 1px solid var(--smd-border);";
}

function linkRule(style: string) {
  if (style === "underline") {
    return "text-decoration: underline;\n  text-underline-offset: 0.18em;";
  }

  if (style === "accent") {
    return "border-radius: 0.25em;\n  background: color-mix(in srgb, var(--smd-link) 10%, transparent);\n  padding: 0.05em 0.18em;\n  text-decoration: none;";
  }

  return "text-decoration: none;";
}

function quoteRule(style: string) {
  if (style === "card") {
    return "border: 1px solid var(--smd-border);\n  border-left: 0.35em solid var(--smd-accent);\n  border-radius: var(--smd-radius);\n  background: color-mix(in srgb, var(--smd-code-bg) 72%, transparent);\n  padding: 0.85em 1em;";
  }

  if (style === "pull") {
    return "border-inline: 0;\n  padding: 0.6em 1.2em;\n  color: var(--smd-fg);\n  font-size: 1.2em;\n  font-style: italic;\n  text-align: center;";
  }

  return "padding: 0.15em 1em;\n  border-left: 0.25em solid var(--smd-border);";
}

function imageRule(style: string) {
  if (style === "framed") {
    return "display: block;\n  border: 1px solid var(--smd-border);\n  border-radius: var(--smd-radius);\n  background: var(--smd-surface);\n  padding: 0.35em;\n  box-shadow: 0 1px 2px color-mix(in srgb, var(--smd-fg) 12%, transparent);";
  }

  if (style === "rounded") {
    return "border-radius: var(--smd-radius);";
  }

  return "height: auto;";
}

function codeBlockRule(style: string) {
  if (style === "window") {
    return "position: relative;\n  border: 1px solid var(--smd-border);\n  border-radius: var(--smd-radius);\n  box-shadow: inset 0 1.9em 0 color-mix(in srgb, var(--smd-code-bg) 80%, transparent);";
  }

  if (style === "minimal") {
    return "border: 0;\n  border-radius: calc(var(--smd-radius) * 0.75);";
  }

  return "border: 1px solid var(--smd-border);\n  border-radius: var(--smd-radius);";
}
