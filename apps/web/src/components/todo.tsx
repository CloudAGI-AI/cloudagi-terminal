/** A visible gap that only Arya can fill. Renders as "TODO-ARYA: ...". */
export function Todo({ children }: { children: string }) {
  return <span className="todo">TODO-ARYA: {children}</span>;
}
