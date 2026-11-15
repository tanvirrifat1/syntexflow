import type { Block } from "../data/posts";

/**
 * Tiny authoring format for blog posts (what the dashboard editor uses):
 *   ## Heading        -> h2
 *   - item            -> bullet list (consecutive lines)
 *   > text            -> pull quote
 *   ```...```         -> code block
 *   anything else     -> paragraph (blank line separates paragraphs)
 */
export function parseBody(text: string): Block[] {
  const lines = text.replace(/\r\n/g, "\n").split("\n");
  const out: Block[] = [];
  let para: string[] = [];
  let list: string[] = [];
  let code: string[] | null = null;

  const flushPara = () => {
    if (para.length) out.push({ type: "p", text: para.join(" ").trim() });
    para = [];
  };
  const flushList = () => {
    if (list.length) out.push({ type: "ul", items: list });
    list = [];
  };

  for (const line of lines) {
    if (code) {
      if (line.trim().startsWith("```")) {
        out.push({ type: "code", text: code.join("\n") });
        code = null;
      } else code.push(line);
      continue;
    }
    if (line.trim().startsWith("```")) {
      flushPara();
      flushList();
      code = [];
    } else if (!line.trim()) {
      flushPara();
      flushList();
    } else if (line.startsWith("## ")) {
      flushPara();
      flushList();
      out.push({ type: "h2", text: line.slice(3).trim() });
    } else if (/^[-*] /.test(line)) {
      flushPara();
      list.push(line.slice(2).trim());
    } else if (line.startsWith("> ")) {
      flushPara();
      flushList();
      out.push({ type: "quote", text: line.slice(2).trim() });
    } else {
      flushList();
      para.push(line.trim());
    }
  }
  if (code) out.push({ type: "code", text: code.join("\n") });
  flushPara();
  flushList();
  return out.filter((b) => (b.type === "ul" ? b.items.length : b.text.length));
}

export function stringifyBody(blocks: Block[]): string {
  return blocks
    .map((b) => {
      switch (b.type) {
        case "h2":
          return `## ${b.text}`;
        case "p":
          return b.text;
        case "ul":
          return b.items.map((i) => `- ${i}`).join("\n");
        case "quote":
          return `> ${b.text}`;
        case "code":
          return "```\n" + b.text + "\n```";
      }
    })
    .join("\n\n");
}
