"use client";

import { Printer } from "lucide-react";
import type { CSSProperties } from "react";
import { buttonVariants } from "@/components/ui/button";
import { careerUi } from "@/data/career-i18n";
import type { Locale } from "@/lib/i18n";

// 인쇄 창을 열어요. 거기서 'PDF로 저장'을 고르면 A4 1장이 됩니다.
export function PrintButton({ lang, style, variant = "solid" }: { lang: Locale; style?: CSSProperties; variant?: "solid" | "quiet" }) {
  return (
    <button type="button" onClick={() => window.print()} className={buttonVariants({ size: "lg", variant })} style={style}>
      <Printer aria-hidden /> {careerUi.pdf[lang]}
    </button>
  );
}
