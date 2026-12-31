import type { ReactNode } from "react";

export default function MaldoLayout({ children }: { children: ReactNode }) {
  return <section>{children}</section>;
}
