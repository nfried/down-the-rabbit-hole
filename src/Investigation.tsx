import type { ReactNode } from "react";
import catalog from "virtual:catalog";
import type { Metadata } from "./types";
import { Entries, Label } from "./Entries";
type Props = {
  entry: Metadata;
  subtitle?: string;
  introduction?: ReactNode;
  children?: ReactNode;
  methodology?: ReactNode;
  sources?: ReactNode;
};
export function Figure({
  children,
  caption,
}: {
  children: ReactNode;
  caption: ReactNode;
}) {
  return (
    <figure className="my-12">
      {children}
      <figcaption className="mt-3 text-base">{caption}</figcaption>
    </figure>
  );
}
export function Investigation({
  entry: e,
  subtitle,
  introduction,
  children,
  methodology,
  sources,
}: Props) {
  const related = catalog.filter(
    (item) =>
      item.slug !== e.slug && item.topics.some((t) => e.topics.includes(t)),
  );
  return (
    <article>
      <Label entry={e} />
      <h1>{e.title}</h1>
      <p className="lead">{subtitle ?? e.description}</p>
      <div className="flex flex-wrap gap-4 text-base">
        {e.publicationDate && <time>Published {e.publicationDate}</time>}
        {e.lastUpdated && <time>Updated {e.lastUpdated}</time>}
        {e.readingMinutes && <span>{e.readingMinutes} min read</span>}
      </div>
      {introduction}
      {children}
      {methodology && (
        <section>
          <h2>Methodology</h2>
          {methodology}
        </section>
      )}
      {sources && (
        <section>
          <h2>Sources and references</h2>
          {sources}
        </section>
      )}
      {related.length > 0 && (
        <section>
          <h2>Related investigations</h2>
          <Entries items={related} />
        </section>
      )}
    </article>
  );
}
