// Converts between the site's plain paragraphs (string[]) and Payload's rich text (Lexical JSON).

type LexicalNode = { type?: string; text?: string; children?: LexicalNode[] };
export type LexicalValue = { root: LexicalNode } | null | undefined;

export function paragraphsToLexical(paragraphs: string[]) {
  return {
    root: {
      type: "root",
      format: "",
      indent: 0,
      version: 1,
      direction: "ltr",
      children: paragraphs.map((text) => ({
        type: "paragraph",
        format: "",
        indent: 0,
        version: 1,
        direction: "ltr",
        textFormat: 0,
        textStyle: "",
        children: [{ type: "text", text, format: 0, style: "", mode: "normal", detail: 0, version: 1 }],
      })),
    },
  } as const;
}

function textOf(node: LexicalNode): string {
  if (node.type === "linebreak") return "\n";
  if (typeof node.text === "string") return node.text;
  return (node.children ?? []).map(textOf).join("");
}

/**
 * One string per paragraph, heading or list item. Formatting (bold, links) is dropped because the
 * current pages render plain paragraphs.
 */
export function lexicalToParagraphs(value: LexicalValue): string[] {
  const blocks = value?.root?.children ?? [];
  const out: string[] = [];
  for (const block of blocks) {
    if (block.type === "list") for (const item of block.children ?? []) out.push(textOf(item));
    else out.push(textOf(block));
  }
  return out.map((t) => t.trim()).filter(Boolean);
}
