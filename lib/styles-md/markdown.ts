import { Marked, Renderer, type Tokens } from "marked";
import { codeToHtml } from "shiki";

export async function renderMarkdown(markdown: string, theme: string): Promise<string> {
  const marked = new Marked({ gfm: true });
  const tokens = marked.lexer(markdown);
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
          theme,
        }),
      );
    }),
  );

  const renderer = new Renderer();
  const defaultCodeRenderer = renderer.code.bind(renderer);
  renderer.code = (token) => highlighted.get(token.raw) ?? defaultCodeRenderer(token);

  return marked.parser(tokens, { gfm: true, renderer });
}
