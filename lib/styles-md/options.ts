import type {
  CodeBlockPreset,
  CodePreset,
  DensityPreset,
  FontPreset,
  HeadingPreset,
  ImagePreset,
  LinkPreset,
  ListPreset,
  MarkdownPreset,
  MarkdownTokens,
  PalettePreset,
  QuotePreset,
  RadiusPreset,
  StylesMdPresetConfig,
  TablePreset,
} from "./types";

type ColorTokens = Pick<
  MarkdownTokens,
  "foreground" | "muted" | "border" | "link" | "surface" | "codeBackground" | "preBackground" | "accent"
>;

export const fontOptions: Array<{
  id: FontPreset;
  label: string;
  category: "Sans" | "Serif" | "Mono";
  family: string;
  googleFamily?: string;
  baseSize: number;
  lineHeight: number;
  headingWeight: number;
}> = [
  { id: "system", label: "System UI", category: "Sans", family: '-apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif', baseSize: 16, lineHeight: 1.6, headingWeight: 600 },
  { id: "geist", label: "Geist", category: "Sans", family: 'Geist, ui-sans-serif, system-ui, sans-serif', googleFamily: "Geist", baseSize: 16, lineHeight: 1.65, headingWeight: 650 },
  { id: "inter", label: "Inter", category: "Sans", family: 'Inter, ui-sans-serif, system-ui, sans-serif', googleFamily: "Inter", baseSize: 16, lineHeight: 1.65, headingWeight: 650 },
  { id: "noto-sans", label: "Noto Sans", category: "Sans", family: '"Noto Sans", ui-sans-serif, system-ui, sans-serif', googleFamily: "Noto Sans", baseSize: 16, lineHeight: 1.65, headingWeight: 650 },
  { id: "nunito-sans", label: "Nunito Sans", category: "Sans", family: '"Nunito Sans", ui-sans-serif, system-ui, sans-serif', googleFamily: "Nunito Sans", baseSize: 16, lineHeight: 1.7, headingWeight: 700 },
  { id: "figtree", label: "Figtree", category: "Sans", family: 'Figtree, ui-sans-serif, system-ui, sans-serif', googleFamily: "Figtree", baseSize: 16, lineHeight: 1.65, headingWeight: 650 },
  { id: "roboto", label: "Roboto", category: "Sans", family: 'Roboto, ui-sans-serif, system-ui, sans-serif', googleFamily: "Roboto", baseSize: 16, lineHeight: 1.65, headingWeight: 600 },
  { id: "raleway", label: "Raleway", category: "Sans", family: 'Raleway, ui-sans-serif, system-ui, sans-serif', googleFamily: "Raleway", baseSize: 16, lineHeight: 1.7, headingWeight: 700 },
  { id: "dm-sans", label: "DM Sans", category: "Sans", family: '"DM Sans", ui-sans-serif, system-ui, sans-serif', googleFamily: "DM Sans", baseSize: 16, lineHeight: 1.65, headingWeight: 650 },
  { id: "public-sans", label: "Public Sans", category: "Sans", family: '"Public Sans", ui-sans-serif, system-ui, sans-serif', googleFamily: "Public Sans", baseSize: 16, lineHeight: 1.65, headingWeight: 650 },
  { id: "outfit", label: "Outfit", category: "Sans", family: 'Outfit, ui-sans-serif, system-ui, sans-serif', googleFamily: "Outfit", baseSize: 16, lineHeight: 1.65, headingWeight: 650 },
  { id: "manrope", label: "Manrope", category: "Sans", family: 'Manrope, ui-sans-serif, system-ui, sans-serif', googleFamily: "Manrope", baseSize: 16, lineHeight: 1.7, headingWeight: 700 },
  { id: "space-grotesk", label: "Space Grotesk", category: "Sans", family: '"Space Grotesk", ui-sans-serif, system-ui, sans-serif', googleFamily: "Space Grotesk", baseSize: 16, lineHeight: 1.65, headingWeight: 700 },
  { id: "ibm-plex-sans", label: "IBM Plex Sans", category: "Sans", family: '"IBM Plex Sans", ui-sans-serif, system-ui, sans-serif', googleFamily: "IBM Plex Sans", baseSize: 16, lineHeight: 1.65, headingWeight: 650 },
  { id: "source-sans-3", label: "Source Sans 3", category: "Sans", family: '"Source Sans 3", ui-sans-serif, system-ui, sans-serif', googleFamily: "Source Sans 3", baseSize: 16, lineHeight: 1.65, headingWeight: 650 },
  { id: "instrument-sans", label: "Instrument Sans", category: "Sans", family: '"Instrument Sans", ui-sans-serif, system-ui, sans-serif', googleFamily: "Instrument Sans", baseSize: 16, lineHeight: 1.65, headingWeight: 650 },
  { id: "noto-serif", label: "Noto Serif", category: "Serif", family: '"Noto Serif", Georgia, ui-serif, serif', googleFamily: "Noto Serif", baseSize: 17, lineHeight: 1.75, headingWeight: 700 },
  { id: "roboto-slab", label: "Roboto Slab", category: "Serif", family: '"Roboto Slab", Georgia, ui-serif, serif', googleFamily: "Roboto Slab", baseSize: 16, lineHeight: 1.7, headingWeight: 700 },
  { id: "merriweather", label: "Merriweather", category: "Serif", family: 'Merriweather, Georgia, ui-serif, serif', googleFamily: "Merriweather", baseSize: 17, lineHeight: 1.75, headingWeight: 700 },
  { id: "lora", label: "Lora", category: "Serif", family: 'Lora, Georgia, ui-serif, serif', googleFamily: "Lora", baseSize: 17, lineHeight: 1.75, headingWeight: 700 },
  { id: "playfair-display", label: "Playfair Display", category: "Serif", family: '"Playfair Display", Georgia, ui-serif, serif', googleFamily: "Playfair Display", baseSize: 17, lineHeight: 1.72, headingWeight: 700 },
  { id: "eb-garamond", label: "EB Garamond", category: "Serif", family: '"EB Garamond", Garamond, Georgia, ui-serif, serif', googleFamily: "EB Garamond", baseSize: 18, lineHeight: 1.72, headingWeight: 700 },
  { id: "instrument-serif", label: "Instrument Serif", category: "Serif", family: '"Instrument Serif", Georgia, ui-serif, serif', googleFamily: "Instrument Serif", baseSize: 18, lineHeight: 1.7, headingWeight: 650 },
  { id: "georgia", label: "Georgia", category: "Serif", family: 'Georgia, "Times New Roman", ui-serif, serif', baseSize: 17, lineHeight: 1.75, headingWeight: 700 },
  { id: "geist-mono", label: "Geist Mono", category: "Mono", family: '"Geist Mono", ui-monospace, SFMono-Regular, monospace', googleFamily: "Geist Mono", baseSize: 15, lineHeight: 1.7, headingWeight: 650 },
  { id: "jetbrains-mono", label: "JetBrains Mono", category: "Mono", family: '"JetBrains Mono", ui-monospace, SFMono-Regular, monospace', googleFamily: "JetBrains Mono", baseSize: 15, lineHeight: 1.7, headingWeight: 650 },
  { id: "ibm-plex-mono", label: "IBM Plex Mono", category: "Mono", family: '"IBM Plex Mono", ui-monospace, SFMono-Regular, monospace', googleFamily: "IBM Plex Mono", baseSize: 15, lineHeight: 1.7, headingWeight: 650 },
  { id: "source-code-pro", label: "Source Code Pro", category: "Mono", family: '"Source Code Pro", ui-monospace, SFMono-Regular, monospace', googleFamily: "Source Code Pro", baseSize: 15, lineHeight: 1.7, headingWeight: 650 },
];

export const radiusOptions: Array<{ id: RadiusPreset; label: string; value: number }> = [
  { id: "none", label: "None", value: 0 },
  { id: "sm", label: "Small", value: 4 },
  { id: "md", label: "Medium", value: 8 },
  { id: "lg", label: "Large", value: 12 },
];

export const densityOptions: Array<{ id: DensityPreset; label: string; blockGap: number; contentWidth: number }> = [
  { id: "tight", label: "Tight", blockGap: 10, contentWidth: 720 },
  { id: "compact", label: "Compact", blockGap: 13, contentWidth: 760 },
  { id: "default", label: "Default", blockGap: 16, contentWidth: 820 },
  { id: "comfortable", label: "Comfortable", blockGap: 20, contentWidth: 880 },
  { id: "loose", label: "Loose", blockGap: 24, contentWidth: 940 },
];

export const codeOptions: Array<{ id: CodePreset; label: string; shikiTheme: string }> = [
  { id: "github-light", label: "GitHub Light", shikiTheme: "github-light" },
  { id: "github-dark", label: "GitHub Dark", shikiTheme: "github-dark" },
  { id: "catppuccin-latte", label: "Catppuccin Latte", shikiTheme: "catppuccin-latte" },
  { id: "catppuccin-frappe", label: "Catppuccin Frappe", shikiTheme: "catppuccin-frappe" },
  { id: "catppuccin-macchiato", label: "Catppuccin Macchiato", shikiTheme: "catppuccin-macchiato" },
  { id: "catppuccin-mocha", label: "Catppuccin Mocha", shikiTheme: "catppuccin-mocha" },
  { id: "one-light", label: "One Light", shikiTheme: "one-light" },
  { id: "one-dark-pro", label: "One Dark Pro", shikiTheme: "one-dark-pro" },
  { id: "dracula", label: "Dracula", shikiTheme: "dracula" },
  { id: "nord", label: "Nord", shikiTheme: "nord" },
  { id: "tokyo-night", label: "Tokyo Night", shikiTheme: "tokyo-night" },
  { id: "vitesse-light", label: "Vitesse Light", shikiTheme: "vitesse-light" },
  { id: "vitesse-dark", label: "Vitesse Dark", shikiTheme: "vitesse-dark" },
];

export const paletteOptions: Array<{ id: PalettePreset; label: string; description: string; tokens: ColorTokens }> = [
  { id: "github-light", label: "GitHub Light", description: "GitHub README colors.", tokens: { foreground: "#24292f", muted: "#57606a", border: "#d0d7de", link: "#0969da", surface: "#ffffff", codeBackground: "#afb8c133", preBackground: "#f6f8fa", accent: "#0969da" } },
  { id: "github-dark", label: "GitHub Dark", description: "GitHub dark mode colors.", tokens: { foreground: "#e6edf3", muted: "#8b949e", border: "#30363d", link: "#2f81f7", surface: "#0d1117", codeBackground: "#6e768166", preBackground: "#161b22", accent: "#2f81f7" } },
  { id: "neutral", label: "Neutral", description: "Plain black, gray, and blue.", tokens: { foreground: "#24292f", muted: "#57606a", border: "#d0d7de", link: "#0969da", surface: "#ffffff", codeBackground: "#afb8c133", preBackground: "#f6f8fa", accent: "#0969da" } },
  { id: "slate", label: "Slate", description: "Quiet product documentation palette.", tokens: { foreground: "#18181b", muted: "#71717a", border: "#e4e4e7", link: "#2563eb", surface: "#ffffff", codeBackground: "#f4f4f5", preBackground: "#18181b", accent: "#3b82f6" } },
  { id: "catppuccin-latte", label: "Catppuccin Latte", description: "Catppuccin light flavor.", tokens: { foreground: "#4c4f69", muted: "#6c6f85", border: "#bcc0cc", link: "#1e66f5", surface: "#eff1f5", codeBackground: "#ccd0da", preBackground: "#e6e9ef", accent: "#8839ef" } },
  { id: "catppuccin-frappe", label: "Catppuccin Frappe", description: "Catppuccin medium-dark flavor.", tokens: { foreground: "#c6d0f5", muted: "#a5adce", border: "#626880", link: "#8caaee", surface: "#303446", codeBackground: "#414559", preBackground: "#292c3c", accent: "#ca9ee6" } },
  { id: "catppuccin-macchiato", label: "Catppuccin Macchiato", description: "Catppuccin dark flavor.", tokens: { foreground: "#cad3f5", muted: "#a5adcb", border: "#5b6078", link: "#8aadf4", surface: "#24273a", codeBackground: "#363a4f", preBackground: "#1e2030", accent: "#c6a0f6" } },
  { id: "catppuccin-mocha", label: "Catppuccin Mocha", description: "Catppuccin darkest flavor.", tokens: { foreground: "#cdd6f4", muted: "#a6adc8", border: "#585b70", link: "#89b4fa", surface: "#1e1e2e", codeBackground: "#313244", preBackground: "#181825", accent: "#cba6f7" } },
  { id: "nord", label: "Nord", description: "Cool arctic docs palette.", tokens: { foreground: "#d8dee9", muted: "#a3b1c2", border: "#4c566a", link: "#88c0d0", surface: "#2e3440", codeBackground: "#3b4252", preBackground: "#242933", accent: "#81a1c1" } },
  { id: "rose-pine", label: "Rose Pine", description: "Muted rose and pine palette.", tokens: { foreground: "#e0def4", muted: "#908caa", border: "#403d52", link: "#c4a7e7", surface: "#191724", codeBackground: "#26233a", preBackground: "#1f1d2e", accent: "#ebbcba" } },
  { id: "solarized-light", label: "Solarized Light", description: "Low-contrast warm light palette.", tokens: { foreground: "#586e75", muted: "#657b83", border: "#eee8d5", link: "#268bd2", surface: "#fdf6e3", codeBackground: "#eee8d5", preBackground: "#eee8d5", accent: "#2aa198" } },
  { id: "solarized-dark", label: "Solarized Dark", description: "Low-contrast dark terminal palette.", tokens: { foreground: "#839496", muted: "#93a1a1", border: "#073642", link: "#268bd2", surface: "#002b36", codeBackground: "#073642", preBackground: "#073642", accent: "#2aa198" } },
  { id: "gruvbox-light", label: "Gruvbox Light", description: "Warm retro light palette.", tokens: { foreground: "#3c3836", muted: "#7c6f64", border: "#d5c4a1", link: "#076678", surface: "#fbf1c7", codeBackground: "#ebdbb2", preBackground: "#f2e5bc", accent: "#b57614" } },
  { id: "gruvbox-dark", label: "Gruvbox Dark", description: "Warm retro dark palette.", tokens: { foreground: "#ebdbb2", muted: "#a89984", border: "#504945", link: "#83a598", surface: "#282828", codeBackground: "#3c3836", preBackground: "#1d2021", accent: "#d3869b" } },
  { id: "dracula", label: "Dracula", description: "High-contrast purple dark palette.", tokens: { foreground: "#f8f8f2", muted: "#bfbfbf", border: "#44475a", link: "#8be9fd", surface: "#282a36", codeBackground: "#44475a", preBackground: "#1e1f29", accent: "#bd93f9" } },
  { id: "mint", label: "Mint", description: "Fresh docs palette with green links.", tokens: { foreground: "#17201b", muted: "#5f6f66", border: "#d7e3dc", link: "#047857", surface: "#fbfffc", codeBackground: "#eaf6ef", preBackground: "#0b1f17", accent: "#10b981" } },
];

export const headingOptions: Array<{ id: HeadingPreset; label: string; description: string }> = [
  { id: "divider", label: "Divider Rules", description: "H1/H2 bottom borders, like GitHub READMEs." },
  { id: "plain", label: "Plain Hierarchy", description: "Clean headings without rules or anchors." },
  { id: "anchor", label: "Anchor Sections", description: "Headings with scroll-margin for anchored links." },
  { id: "display", label: "Display Scale", description: "Larger long-form headings." },
];

export const linkOptions: Array<{ id: LinkPreset; label: string; description: string }> = [
  { id: "clean", label: "Clean", description: "No underline until hover." },
  { id: "underline", label: "Underline", description: "Always visible links." },
  { id: "accent", label: "Accent Highlight", description: "Subtle accent background and rounded hover." },
];

export const listOptions: Array<{ id: ListPreset; label: string; description: string }> = [
  { id: "default", label: "Default", description: "Simple nested bullets and ordered lists." },
  { id: "spacious", label: "Spacious", description: "More scan-friendly list spacing." },
  { id: "boxed-tasks", label: "Boxed Tasks", description: "Task lists get soft row treatment." },
];

export const quoteOptions: Array<{ id: QuotePreset; label: string; description: string }> = [
  { id: "bar", label: "Left Bar", description: "Classic left border quote." },
  { id: "card", label: "Note Card", description: "Inset note-style blockquote." },
  { id: "pull", label: "Pull Quote", description: "Oversized centered quote treatment." },
];

export const tableOptions: Array<{ id: TablePreset; label: string; description: string }> = [
  { id: "grid", label: "Grid", description: "Full borders for dense content." },
  { id: "striped", label: "Striped", description: "Alternating rows for scanning." },
  { id: "compact", label: "Compact", description: "Small padding and no row fill." },
];

export const imageOptions: Array<{ id: ImagePreset; label: string; description: string }> = [
  { id: "fluid", label: "Fluid", description: "Images scale naturally." },
  { id: "rounded", label: "Rounded", description: "Soft corners for product screenshots." },
  { id: "framed", label: "Framed", description: "Bordered figure-like treatment." },
];

export const codeBlockOptions: Array<{ id: CodeBlockPreset; label: string; description: string }> = [
  { id: "plain", label: "Plain", description: "Standard highlighted code block." },
  { id: "window", label: "Window", description: "Header dots for code samples." },
  { id: "minimal", label: "Minimal", description: "Flat block with low chrome." },
];

export function materializePreset(
  basePreset: MarkdownPreset,
  config: StylesMdPresetConfig,
) {
  const bodyFont = fontOptions.find((item) => item.id === config.bodyFont) ?? fontOptions[0];
  const headingFont = fontOptions.find((item) => item.id === config.headingFont) ?? bodyFont;
  const monoFont = fontOptions.find((item) => item.id === "geist-mono") ?? bodyFont;
  const radius = radiusOptions.find((item) => item.id === config.radius) ?? radiusOptions[2];
  const density = densityOptions.find((item) => item.id === config.density) ?? densityOptions[2];
  const code = codeOptions.find((item) => item.id === config.code) ?? codeOptions[0];
  const palette = paletteOptions.find((item) => item.id === config.palette) ?? paletteOptions[0];
  const fontImports = [bodyFont.googleFamily, headingFont.googleFamily, monoFont.googleFamily]
    .filter((family): family is string => Boolean(family))
    .filter((family, index, families) => families.indexOf(family) === index)
    .map(
      (family) =>
        `https://fonts.googleapis.com/css2?family=${family.replaceAll(" ", "+")}:wght@400;500;600;700&display=swap`,
    );

  return {
    shikiTheme: code.shikiTheme,
    tokens: {
      ...basePreset.tokens,
      ...palette.tokens,
      fontBody: bodyFont.family,
      fontHeading: headingFont.family,
      fontMono: monoFont.family,
      fontImports,
      baseSize: bodyFont.baseSize,
      lineHeight: bodyFont.lineHeight,
      headingWeight: headingFont.headingWeight,
      radius: radius.value,
      blockGap: density.blockGap,
      contentWidth: density.contentWidth,
    },
  };
}
