export type OutputMode = "css" | "tailwind-v4";

export type Template = "next" | "vite" | "tanstack-start" | "react-router";

export type RadiusPreset = "none" | "sm" | "md" | "lg";

export type DensityPreset = "tight" | "compact" | "default" | "comfortable" | "loose";

export type FontPreset =
  | "system"
  | "geist"
  | "inter"
  | "noto-sans"
  | "nunito-sans"
  | "figtree"
  | "roboto"
  | "raleway"
  | "dm-sans"
  | "public-sans"
  | "outfit"
  | "manrope"
  | "space-grotesk"
  | "ibm-plex-sans"
  | "source-sans-3"
  | "instrument-sans"
  | "geist-mono"
  | "jetbrains-mono"
  | "ibm-plex-mono"
  | "source-code-pro"
  | "noto-serif"
  | "roboto-slab"
  | "merriweather"
  | "lora"
  | "playfair-display"
  | "eb-garamond"
  | "instrument-serif"
  | "georgia";

export type CodePreset =
  | "github-light"
  | "github-dark"
  | "catppuccin-latte"
  | "catppuccin-frappe"
  | "catppuccin-macchiato"
  | "catppuccin-mocha"
  | "dracula"
  | "one-light"
  | "one-dark-pro"
  | "nord"
  | "tokyo-night"
  | "vitesse-light"
  | "vitesse-dark";

export type PalettePreset =
  | "github-light"
  | "github-dark"
  | "neutral"
  | "slate"
  | "catppuccin-latte"
  | "catppuccin-frappe"
  | "catppuccin-macchiato"
  | "catppuccin-mocha"
  | "nord"
  | "rose-pine"
  | "solarized-light"
  | "solarized-dark"
  | "gruvbox-light"
  | "gruvbox-dark"
  | "dracula"
  | "mint";

export type HeadingPreset = "divider" | "plain" | "anchor" | "display";

export type LinkPreset = "clean" | "underline" | "accent";

export type ListPreset = "default" | "spacious" | "boxed-tasks";

export type QuotePreset = "bar" | "card" | "pull";

export type TablePreset = "grid" | "striped" | "compact";

export type ImagePreset = "fluid" | "rounded" | "framed";

export type CodeBlockPreset = "plain" | "window" | "minimal";

export type MarkdownTokens = {
  fontBody: string;
  fontHeading: string;
  fontMono: string;
  fontImports: string[];
  foreground: string;
  muted: string;
  border: string;
  link: string;
  surface: string;
  codeBackground: string;
  preBackground: string;
  accent: string;
  contentWidth: number;
  baseSize: number;
  lineHeight: number;
  headingWeight: number;
  radius: number;
  blockGap: number;
};

export type MarkdownPreset = {
  id: string;
  name: string;
  description: string;
  commandName: string;
  shikiTheme: string;
  tokens: MarkdownTokens;
};

export type StylesMdPresetConfig = {
  version: 1;
  template: Template;
  palette: PalettePreset;
  bodyFont: FontPreset;
  headingFont: FontPreset;
  radius: RadiusPreset;
  density: DensityPreset;
  code: CodePreset;
  headings: HeadingPreset;
  links: LinkPreset;
  lists: ListPreset;
  quotes: QuotePreset;
  tables: TablePreset;
  images: ImagePreset;
  codeBlock: CodeBlockPreset;
  mode: OutputMode;
};
