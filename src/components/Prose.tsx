import type { TextSection } from "@/content/types";

export const sectionId = (index: number) => `section-${index + 1}`;

export function Prose({ sections }: { sections: TextSection[] }) {
  return (
    <div className="prose">
      {sections.map(({ title, paragraphs }, index) => (
        <div className="prose-block" key={title} id={sectionId(index)}>
          <h2>{title}</h2>
          <div>{paragraphs.map((text) => <p key={text}>{text}</p>)}</div>
        </div>
      ))}
    </div>
  );
}
