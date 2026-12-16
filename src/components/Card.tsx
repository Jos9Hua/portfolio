import type { TextBlock } from "@/content/types";

type Props = TextBlock & { as?: "article" | "li"; approval?: boolean };

export function Card({ title, text, as: Tag = "article", approval = false }: Props) {
  return (
    <Tag className={approval ? "card approval" : "card"}>
      <h3>{title}</h3>
      <p>{text}</p>
    </Tag>
  );
}
