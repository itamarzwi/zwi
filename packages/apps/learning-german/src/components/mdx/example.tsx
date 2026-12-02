import { createContext, type ReactNode, useContext } from "react";
import { renderRich } from "./rich-text.tsx";

const InExampleListContext = createContext(false);

type ExampleProps = ({ de: string; en?: string } | { de?: string; en: string }) & { note?: ReactNode };

/** A German sentence with its English translation; either one may be left out. `**word**` is bolded, `*word*` is italic and `verb(word)` is bold and coloured. Usage: <Example de="Ich heiße **Anna**." en="My name is **Anna**." /> */
export function Example({ de, en, note }: ExampleProps) {
  const inList = useContext(InExampleListContext);
  return (
    <div className={inList ? "px-4 py-3" : "not-prose my-3 rounded-xl border bg-card px-4 py-3"}>
      {de && <p className="font-medium">{renderRich(de)}</p>}
      {en && <p className={de ? "text-sm text-muted-foreground" : "font-medium"}>{renderRich(en)}</p>}
      {note && <p className="mt-1 text-xs text-muted-foreground">{note}</p>}
    </div>
  );
}

/** One card holding several <Example>s separated by thin dividers. */
export function ExampleList({ children }: { children: ReactNode }) {
  return (
    <InExampleListContext.Provider value={true}>
      <div className="not-prose my-3 divide-y overflow-hidden rounded-xl border bg-card">{children}</div>
    </InExampleListContext.Provider>
  );
}
