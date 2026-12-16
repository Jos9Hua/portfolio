/** Decorative: the same information is always given in text next to it. */
export function Stamp({ children }: { children: string }) {
  return <span className="stamp" aria-hidden="true">{children}</span>;
}
