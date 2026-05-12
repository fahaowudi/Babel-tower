"use client";

import { ReactNode } from "react";

interface CognateHighlightProps {
  groupId: number;
  children: ReactNode;
}

export function CognateHighlight({ children }: CognateHighlightProps) {
  return <span className="inline-block">{children}</span>;
}
