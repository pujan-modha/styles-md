import type { MarkdownPreset } from "./types";

const baseTokens = {
  fontBody:
    '-apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif',
  fontHeading:
    '-apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif',
  fontMono:
    'ui-monospace, SFMono-Regular, "SF Mono", Consolas, "Liberation Mono", Menlo, monospace',
  fontImports: [],
  foreground: "#24292f",
  muted: "#57606a",
  border: "#d0d7de",
  link: "#0969da",
  surface: "#ffffff",
  codeBackground: "#afb8c133",
  preBackground: "#f6f8fa",
  accent: "#0969da",
};

export const githubPreset: MarkdownPreset = {
  id: "github",
  name: "GitHub Flavored Markdown",
  description: "README-style Markdown with heading dividers, task lists, and grid tables.",
  commandName: "github",
  shikiTheme: "github-light",
  tokens: {
    ...baseTokens,
    contentWidth: 820,
    baseSize: 16,
    lineHeight: 1.6,
    headingWeight: 600,
    radius: 6,
    blockGap: 16,
  },
};

export function getPreset(): MarkdownPreset {
  return githubPreset;
}
