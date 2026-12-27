"use client";

import { Printer } from "lucide-react";
import type { CSSProperties } from "react";
import { buttonVariants } from "@/components/ui/button";

// 인쇄 창을 열어요. 거기서 'PDF로 저장'을 고르면 A4 1장이 됩니다.
export function PrintButton({ style, variant = "solid" }: { style?: CSSProperties; variant?: "solid" | "quiet" }) {
  return (
    <button type="button" onClick={() => window.print()} className={buttonVariants({ size: "lg", variant })} style={style}>
      <Printer aria-hidden /> 1장 PDF로 저장
    </button>
  );
}
