export const sampleMarkdown = `# styles-md

Render project docs, changelogs, READMEs, product notes, and support content with one installed Markdown renderer.

Intro paragraph with **bold text**, *italic text*, ***bold italic text***, ~~strikethrough~~, inline \`code\`, a [normal link](https://example.com), and an autolink: https://github.com.

---

## Heading levels

### H3 section

#### H4 section

##### H5 section

###### H6 section

## Lists

- Unordered item
- Unordered item with a nested list:
  - Nested bullet
  - Nested bullet with \`inline code\`
- Final unordered item

1. Ordered item
2. Ordered item
   1. Nested ordered item
   2. Nested ordered item
3. Final ordered item

## Task list

- [x] GitHub-style task item
- [x] Tables
- [x] Code blocks
- [ ] Pending registry install test

## Blockquote

> A blockquote can hold a short note.
>
> It can also include **formatting**, links, and multiple paragraphs.

## Code

Inline code should look distinct: \`const enabled = true\`.

\`\`\`tsx
import { MarkdownRenderer } from "@/components/markdown/markdown-renderer"

type DocsPageProps = {
  markdown: string
}

export function DocsPage({ markdown }: DocsPageProps) {
  return <MarkdownRenderer content={markdown} />
}
\`\`\`

\`\`\`bash
bunx --bun shadcn@latest init https://your-domain.com/r/example.json --template next
\`\`\`

## Table

| Package | Purpose | Status |
| --- | --- | --- |
| marked | Markdown parsing | Ready |
| shiki | Syntax highlighting | Ready |
| styles-md | Scoped CSS output | In progress |

| Align left | Align center | Align right |
| :--- | :---: | ---: |
| Alpha | Beta | 100 |
| Gamma | Delta | 2,400 |

## Image

![Markdown preview placeholder](https://placehold.co/960x420/f6f8fa/57606a/png?text=Markdown+image+preview)

## HTML passthrough

<details>
  <summary>Expandable details</summary>

  This checks raw HTML passthrough from the Markdown parser.
</details>

## Definition-like content

Term
: Definition text if the parser supports definition lists; otherwise this remains plain text.

## Escaping

Use a backslash to escape Markdown syntax: \\*not italic\\* and \\[not a link\\].
`;
