import type { MDXComponents } from "mdx/types";
import { FillBlank } from "#/components/quiz/fill-blank.tsx";
import { MultipleChoice } from "#/components/quiz/multiple-choice.tsx";
import { Callout } from "./callout.tsx";
import { Example, ExampleList } from "./example.tsx";
import { Footnote } from "./footnote.tsx";
import { LessonPage, LessonPages } from "./lesson-pages.tsx";
import { RichListItem, RichParagraph } from "./rich-text.tsx";
import { GenderedTable, GridTable, ScrollableTable } from "./table.tsx";

const components: MDXComponents = {
  Example,
  ExampleList,
  Callout,
  Footnote,
  MultipleChoice,
  FillBlank,
  table: ScrollableTable,
  GridTable,
  GenderedTable,
  LessonPages,
  LessonPage,
  p: RichParagraph,
  li: RichListItem,
};

/** Referenced by @mdx-js/rollup (providerImportSource) so every .mdx file gets these components. */
export const useMDXComponents = (): MDXComponents => components;
