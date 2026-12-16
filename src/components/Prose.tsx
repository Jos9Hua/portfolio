import type { TextSection } from "@/content/types";

export function Prose({ sections }: { sections: TextSection[] }) {
  return (
    <div className="prose">
      {sections.map(({ title, paragraphs }) => (
        <div key={title}>
          <h2>{title}</h2>
          {paragraphs.map((text) => <p key={text}>{text}</p>)}
        </div>
      ))}
    </div>
  );
}
