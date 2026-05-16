# styles-md Plan

## Goal

Build a "shadcn create, but for Markdown styles" product.

User flow:

1. User opens web app.
2. User picks Markdown style preset, for example GitHub Flavored Markdown, Catppuccin, docs-style, blog-style.
3. User tweaks individual style controls: typography, spacing, borders, tables, blockquotes, links, lists, code blocks, inline code, syntax theme.
4. User chooses output mode: raw CSS or Tailwind v4 CSS.
5. User copies a shadcn CLI command.
6. Command installs Markdown renderer, style files, dependencies, and one example render block into user's React project.

Initial supported project targets:

- Next.js
- Vite React
- TanStack Start
- Remix / React Router

## Research Notes

shadcn CLI facts verified from official docs and local `npx shadcn@latest --help` on 2026-05-15:

- `shadcn create` is an alias for `shadcn init`.
- `shadcn init|create` can initialize a project and accepts `components...` arguments as names, URLs, or local paths.
- `shadcn add` installs registry items into an existing project and accepts names, URLs, or local paths.
- `shadcn build` reads `registry.json` and emits built registry item JSON files to `public/r` by default.
- Custom registries use a root `registry.json` plus individual registry item JSON payloads.
- Registry items can declare `dependencies`, `devDependencies`, `registryDependencies`, `files`, `cssVars`, `css`, and install docs.
- Registry item file `target` can write arbitrary files with `registry:file`, and files can map through project aliases such as `@components/` and `@lib/`.
- The registry system is framework-agnostic, but our generated files will target React first.

Key docs:

- CLI: https://ui.shadcn.com/docs/cli
- Registry intro: https://ui.shadcn.com/docs/registry
- Registry getting started: https://ui.shadcn.com/docs/registry/getting-started
- `registry.json`: https://ui.shadcn.com/docs/registry/registry-json
- `registry-item.json`: https://ui.shadcn.com/docs/registry/registry-item-json
- Registry examples: https://ui.shadcn.com/docs/registry/examples
- Namespaces: https://ui.shadcn.com/docs/registry/namespace

## Command Model

Primary product command:

```bash
bunx --bun shadcn@latest init https://styles-md.dev/r/4Jp8aQfZ.json --template next
```

styles-md preset IDs are compact base62 encoded configuration values, similar in spirit to shadcn preset codes. The code includes Markdown style, palette, typography, radius, density, output mode, Shiki code theme, and element treatments.

Framework/template is intentionally not encoded in the preset. It is passed only to `shadcn init`:

```bash
bunx --bun shadcn@latest init https://styles-md.dev/r/4Jp8aQfZ.json --template vite
```

The generated code maps directly to a registry item URL:

```bash
https://styles-md.dev/r/4Jp8aQfZ.json
```

V1 uses direct registry item URLs. No `@styles-md` namespace or shadcn registry index entry is required for install.

## Product Scope

### V1 Website

Single app with actual builder as first screen:

- Preset list.
- Live Markdown preview.
- Style inspector.
- Syntax theme selector.
- Output mode selector: raw CSS or Tailwind v4.
- Template selector: Next.js, Vite, TanStack Start, Remix / React Router.
- Generated command panel.
- "View generated files" panel.

### V1 Registry

Each installable item should add:

- Markdown renderer component.
- Markdown stylesheet.
- Syntax highlighting stylesheet or theme mapping.
- Example Markdown render block.
- Minimal README/docs shown via registry `docs`.
- Required npm dependencies.

### V1 Runtime Package Shape

Prefer source-installed files through shadcn registry, not a runtime package, because shadcn users expect editable local code.

Generated files should look like:

```text
components/
  markdown/
    markdown-renderer.tsx
    markdown-demo.tsx
    markdown.css
lib/
  markdown/
    sample-content.ts
```

For Next.js App Router, the example page can target:

```text
app/markdown-demo/page.tsx
```

For Vite, TanStack Start, Remix / React Router, install only reusable components plus a demo component by default. Avoid writing route files until template routing conventions are handled carefully.

## Markdown Stack

Default libraries:

- `marked`: Markdown parser/compiler. This is the only Markdown parser for V1.
- `shiki`: default syntax highlighter for fenced code blocks.

Use https://github.com/markedjs/marked as the rendering foundation. Use Shiki for code highlighting because it gives high-quality VS Code-compatible themes. Do not add `react-markdown`, `remark`, `rehype`, `unified`, `mdast`, or similar Markdown pipeline libraries unless a specific feature cannot be implemented reasonably with `marked`.

Default dependency set:

```json
{
  "dependencies": ["marked", "shiki"]
}
```

Security rule:

- `marked` does not sanitize output.
- V1 renderer must treat user-provided Markdown as trusted content unless a sanitizer is explicitly added.
- If untrusted Markdown support becomes a product requirement, add a sanitizer only for that requirement and document the tradeoff.

Code highlighting rule:

- V1 should use Shiki by default for fenced code blocks.
- CSS still owns code block layout, padding, radius, borders, and scroll behavior.
- Shiki owns token colors and theme selection.

## Style System

Use CSS custom properties as canonical style tokens. Generate raw CSS and Tailwind v4 from same preset model.

Core token groups:

- Font families: body, heading, mono.
- Type scale: h1-h6, paragraph, small, code.
- Line heights.
- Content width.
- Spacing: paragraph gap, heading margins, list indentation, table cell padding.
- Colors: foreground, muted, border, link, code foreground/background, pre foreground/background.
- Radius: inline code, code block, table, callout.
- Borders: blockquote, table, hr.
- Code block: theme, padding, tab size, line numbers, copy button support later.

Canonical selector:

```css
.styles-md {
  --smd-fg: ...;
  --smd-muted: ...;
  --smd-border: ...;
  --smd-link: ...;
  --smd-code-bg: ...;
  --smd-pre-bg: ...;
}
```

Raw CSS output:

```css
.styles-md h1 { ... }
.styles-md p { ... }
.styles-md pre { ... }
```

Tailwind v4 output:

```css
@theme inline {
  --color-smd-fg: var(--smd-fg);
  --font-smd-body: var(--smd-font-body);
}

@utility prose-smd {
  color: var(--smd-fg);
}
```

Use raw CSS as V1 source of truth. Tailwind v4 mode can still emit CSS with `@theme inline`, `@utility`, and component-layer selectors. Avoid Tailwind v3 until after V1.

## Preset Data Model

Store presets as JSON or TypeScript data:

```ts
type MarkdownStylePreset = {
  id: string
  title: string
  description: string
  mode: "css" | "tailwind-v4"
  template: "next" | "vite" | "tanstack-start" | "react-router"
  tokens: MarkdownTokens
  syntaxTheme: {
    light: string
    dark: string
  }
  features: {
    gfm: true
    headingAnchors: boolean
    sanitizeHtml: false
    lineNumbers: boolean
  }
}
```

Generated registry item names:

```text
{encodedPresetId}
```

Examples:

```text
4Jp8aQfZ
1FT9ck2L
```

## Registry Architecture

Suggested repo layout:

```text
app/
  page.tsx
  api/
    registry/
      [item]/
        route.ts
lib/
  presets/
    github.ts
    catppuccin.ts
    index.ts
  registry/
    build-item.ts
    css.ts
    tailwind-v4.ts
public/
  r/
    registry.json
    [generated-preset-code].json
```

Serving approach:

- Dynamic registry route returns `registry-item.json` from the generated preset code.
- The preset code is the only item name: `4Jp8aQfZ`.
- Framework/template is never part of the item name. It is passed to shadcn only as `--template next`, `--template vite`, `--template tanstack-start`, or `--template react-router`.

## Registry Item Shape

Example item:

```json
{
  "$schema": "https://ui.shadcn.com/schema/registry-item.json",
  "name": "4Jp8aQfZ",
  "type": "registry:block",
  "title": "styles-md Markdown renderer",
  "description": "Generated Markdown renderer and scoped CSS from a styles-md preset code.",
  "dependencies": ["marked", "shiki"],
  "files": [
    {
      "path": "components/markdown/markdown-renderer.tsx",
      "type": "registry:component",
      "target": "@components/markdown/markdown-renderer.tsx"
    },
    {
      "path": "components/markdown/markdown-demo.tsx",
      "type": "registry:component",
      "target": "@components/markdown/markdown-demo.tsx"
    },
    {
      "path": "lib/markdown/sample-content.ts",
      "type": "registry:file",
      "target": "@lib/markdown/sample-content.ts"
    }
  ],
  "docs": "Import MarkdownRenderer from your configured components directory and render trusted Markdown content."
}
```

Important constraint: generated component files must avoid template-specific imports in V1.

## Renderer Design

Core component API:

```tsx
import { Marked } from "marked"
import { codeToHtml } from "shiki"

type MarkdownRendererProps = {
  content: string
  className?: string
}

const marked = new Marked({
  async: true,
  gfm: true,
})

export async function MarkdownRenderer({ content, className }: MarkdownRendererProps) {
  marked.use({
    async: true,
    extensions: [
      {
        name: "code",
        level: "block",
        renderer(token) {
          return codeToHtml(token.text, {
            lang: token.lang || "text",
            theme: "github-dark-default",
          })
        },
      },
    ],
  })

  const html = await marked.parse(content)

  return (
    <article
      className={cn("styles-md", className)}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
```

Renderer notes:

- `dangerouslySetInnerHTML` is expected because `marked` returns HTML.
- Document trusted-content assumption clearly in setup guide.
- Heading anchors can be added with a small `marked.use({ renderer })` extension, without adding another Markdown library.
- Tables, task lists, strikethrough, and common GitHub-style syntax come from `marked` GFM mode.
- Shiki highlighting is async. V1 ships one portable React client renderer; server variants can come later as separate registry items if needed.

Syntax highlighting:

- Default: Shiki.
- Website builder exposes Shiki theme selection.
- Registry item writes chosen light/dark Shiki theme config.
- Style `pre`, `code`, line numbers, captions, and overflow with generated CSS.

## Website Builder Architecture

State:

- `presetId`
- `mode`
- `template`
- `tokens`
- `syntaxTheme`
- `features`

Computed:

- preview CSS text
- registry item URL
- shadcn command
- file preview list

Preview:

- Use same `MarkdownRenderer` as installed output.
- Apply generated CSS in a scoped `<style>` tag.
- Include sample Markdown with headings, paragraphs, links, lists, table, blockquote, inline code, fenced code, task list.

Controls:

- Preset select.
- Mode segmented control.
- Template segmented control.
- Typography controls.
- Color swatches.
- Spacing sliders.
- Code theme selector.
- Reset to preset.

## Build Phases

### Phase 0: Project Scaffold

- Create app, likely Next.js because it can host website and static registry files well.
- Add TypeScript, Tailwind v4, shadcn/ui for builder UI.
- Add base preset data and CSS generator.

Deliverable:

- Local website with preset switcher and live preview.

### Phase 1: Generated Registry MVP

- Add registry metadata at `/r/registry.json`.
- Add generated item route at `/r/[preset-code].json`.
- Decode preset code into renderer, sample content, and scoped CSS files.
- Verify `bunx --bun shadcn@latest init https://styles-md.dev/r/4Jp8aQfZ.json --template next` from a scratch Next project.

Deliverable:

- Generated registry item installs into a React project.

### Phase 2: Website Command Generation

- Generate copyable commands for selected preset/mode/template.
- Show exact URL and expected files.
- Add generated `/r/{preset-code}.json` hosting.

Deliverable:

- Website produces usable commands.

### Phase 3: More Presets

- Add GitHub Flavored Markdown.
- Add Catppuccin Latte/Mocha.
- Add minimal docs preset.
- Add editorial/blog preset.

Deliverable:

- Four useful presets, same token model.

### Phase 4: Syntax Highlighting

- Decide Shiki default vs optional item.
- Add code theme controls.
- Add line numbers option.
- Add copy-code optional component.

Deliverable:

- Code blocks match selected syntax theme.

### Phase 5: Template-Specific Polish

- Keep generated registry item name template-agnostic.
- Let `shadcn init --template <template>` create the project shape.
- Add only cross-React renderer files in V1.
- Add optional template-specific demo route files later only if shadcn registry supports template-conditioned file targets cleanly.

Deliverable:

- Commands feel native per shadcn template.

## Validation Plan

For each registry item:

1. Build registry:

```bash
curl http://localhost:3000/r/4Jp8aQfZ.json
```

2. Create scratch target:

```bash
bunx --bun shadcn@latest init https://styles-md.dev/r/4Jp8aQfZ.json --template vite
```

3. Install into Next template:

```bash
bunx --bun shadcn@latest init https://styles-md.dev/r/4Jp8aQfZ.json --template next
```

4. Run target app typecheck/build.
5. Open demo page/component in browser.
6. Verify Markdown output: headings, lists, tables, blockquote, inline code, fenced code, dark mode.

## Open Decisions

1. Use Next.js for this repo, or keep registry generator framework-neutral with separate website app?
2. Should we add optional sanitizer support for untrusted Markdown?
3. Should Tailwind v4 mode generate a utility class only, or also inject component selectors under `.styles-md`?
4. Should template-specific route files exist later, or should V1 stay reusable-component-only?
5. Should freeform custom CSS be encoded later, or should V1 stay discrete-option-only?

Recommended answers:

- Use Next.js app.
- Use `marked` for parsing and Shiki for highlighting by default; add sanitizer only when untrusted content support is in scope.
- Tailwind v4 mode should still inject `.styles-md` selectors so user gets working output immediately.
- V1 installs reusable components only; no route files.
- V1 supports encoded preset IDs for valid discrete choices; freeform custom CSS can come after registry format stabilizes.

## Risks

- shadcn registry item `css` merge behavior may not be enough for large Markdown CSS. Mitigation: also install `markdown.css` as a file and import it from demo/renderer docs.
- Template route conventions vary. Mitigation: avoid route writes in V1; install reusable renderer, demo component, CSS, and sample content only.
- `marked` output is HTML and not sanitized by default. Mitigation: document trusted-content assumption and add sanitizer only if needed.
- Shiki is async and may affect client/server component design. Mitigation: ship portable client renderer first; add server renderer variants only when the registry naming model is settled.
- Tailwind v4 projects differ in global CSS location. Mitigation: rely on shadcn CLI CSS insertion and local `markdown.css`.
- User projects may not use shadcn yet. Mitigation: docs command should say run `npx shadcn@latest init` first if needed; investigate whether `add URL` gives useful error without `components.json`.

## Next Implementation Step

Scaffold Next.js app in this repo, then implement:

- preset data model
- CSS generator
- live Markdown preview
- registry metadata route
- generated registry item route
- renderer component templates

After that, verify install into scratch Vite and Next.js projects.
