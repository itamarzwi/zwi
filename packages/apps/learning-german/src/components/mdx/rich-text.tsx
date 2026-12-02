import { Children, type ComponentProps, type ReactNode } from "react";

const colorClasses = {
  verb: "text-rose-700 dark:text-rose-300",
  noun: "text-blue-700 dark:text-blue-300",
  adjective: "text-amber-700 dark:text-amber-300",
  possessive: "text-fuchsia-700 dark:text-fuchsia-300",
  adverb: "text-teal-700 dark:text-teal-300",
  timeplace: "text-violet-700 dark:text-violet-300",
  // Case colors (Nominativ/Akkusativ/Dativ), not word classes.
  green: "text-green-700 dark:text-green-400",
  blue: "text-blue-700 dark:text-blue-400",
  orange: "text-orange-700 dark:text-orange-400",
  nominativ: "text-green-700 dark:text-green-400", // Same as green/blue/orange
  akkusativ: "text-blue-700 dark:text-blue-400", // Same as green/blue/orange
  dativ: "text-orange-700 dark:text-orange-400", // Same as green/blue/orange
  nom: "text-green-700 dark:text-green-400", // Same as nominativ/akkusativ/dativ
  akk: "text-blue-700 dark:text-blue-400", // Same as nominativ/akkusativ/dativ
  dat: "text-orange-700 dark:text-orange-400", // Same as nominativ/akkusativ/dativ
} as const;


const colorNames = Object.keys(colorClasses).join("|");
const markupStart = new RegExp(`\\*\\*.+?\\*\\*|\\*[^*]+\\*|_[^_]+_|(${colorNames})\\(`, "g");

/** Index of the `)` closing the `(` just before `from`, or -1. */
const findClose = (text: string, from: number) => {
  let depth = 1;
  for (let i = from; i < text.length; i++) {
    if (text[i] === "(") depth++;
    else if (text[i] === ")" && --depth === 0) return i;
  }
  return -1;
};

/**
 * Renders light markup in a plain string: `**bold**`, `*italic*` (or `_italic_`) and `verb(...)`, `noun(...)`, `adjective(...)`, `possessive(...)`, `adverb(...)`, `timeplace(...)` (bold coloured word classes), plus `green(...)`/`blue(...)`/`orange(...)` for cases.
 * Coloured markup can be nested, e.g. `green(Der adjective(große) Hund)`; the inner colour wins.
 */
export const renderRich = (text: string): ReactNode[] => {
  const out: ReactNode[] = [];
  let pos = 0;
  for (const m of text.matchAll(markupStart)) {
    if (m.index < pos) continue;
    const color = m[1] as keyof typeof colorClasses | undefined;
    if (color) {
      const start = m.index + m[0].length;
      const end = findClose(text, start);
      if (end === -1) continue;
      out.push(text.slice(pos, m.index));
      out.push(
        <strong key={m.index} className={colorClasses[color]}>
          {renderRich(text.slice(start, end))}
        </strong>,
      );
      pos = end + 1;
      continue;
    }
    const bold = m[0].match(/^\*\*(.+)\*\*$/);
    const italic = m[0].match(/^\*([^*]+)\*$|^_([^_]+)_$/);
    if (bold) {
      out.push(text.slice(pos, m.index), <strong key={m.index}>{bold[1]}</strong>);
    } else if (italic) {
      out.push(text.slice(pos, m.index), <em key={m.index}>{italic[1] ?? italic[2]}</em>);
    } else continue;
    pos = m.index + m[0].length;
  }
  out.push(text.slice(pos));
  return out;
};

/** Runs the light markup over the plain text parts of a block, leaving other elements alone. */
const richChildren = (children: ReactNode) =>
  Children.map(children, (child) => (typeof child === "string" ? renderRich(child) : child));

/** Paragraphs in lesson prose, so `green(...)`/`blue(...)`/`orange(...)` work outside <Example>. */
export function RichParagraph(props: ComponentProps<"p">) {
  return <p {...props}>{richChildren(props.children)}</p>;
}

/** List items in lesson prose, with the same markup as paragraphs. */
export function RichListItem(props: ComponentProps<"li">) {
  return <li {...props}>{richChildren(props.children)}</li>;
}
