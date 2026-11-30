"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { IphoneFrame } from "@/components/device/iphone-frame";
import { StepMock } from "./step-mock";

export type StepView = {
  id: string;
  title: string;
  body: string;
  note?: string;
  action: string;
  href: string;
  tap: string;
  screen: string;
  mockTitle: string;
  kind: "group" | "testing" | "store";
};

type Color = { field: string; ink: string; accent: string; soft: string };

// 세 단계를 화면 하나씩. 링크를 누르면 그 단계에 '완료'가 표시되고,
// 새 탭에서 돌아와도 어디까지 했는지 보이게 이 브라우저에만 기억해 둬요.
export function TesterSteps({
  storageKey,
  steps,
  color,
  heading,
  headingId,
  progress,
  markDone,
  markUndo,
  markUndoLabel,
  account,
}: {
  storageKey: string;
  steps: StepView[];
  color: Color;
  heading: string;
  headingId: string;
  progress: string;
  markDone: string;
  markUndo: string;
  markUndoLabel: string;
  account: string;
}) {
  const [done, setDone] = useState<boolean[]>(() => steps.map(() => false));

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) ?? "null");
      if (Array.isArray(saved)) setDone(steps.map((_, i) => saved[i] === true));
    } catch {}
  }, [storageKey, steps]);

  const set = (i: number, v: boolean) =>
    setDone((prev) => {
      const next = prev.map((x, j) => (j === i ? v : x));
      try {
        localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {}
      return next;
    });

  const count = done.filter(Boolean).length;
  const tones = [color.soft, color.field];

  return (
    <section aria-labelledby={headingId} style={{ color: color.ink }}>
      <div className="frame flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 pb-12 pt-[clamp(6rem,10vw,9rem)]" style={{ backgroundColor: color.field }}>
        <h2 id={headingId} data-r className="head">
          {heading}
        </h2>
        <p data-r aria-live="polite" className="text-[1.0625rem] font-semibold tabular-nums" style={{ color: color.accent }}>
          {progress.replace("{n}", String(count))}
        </p>
      </div>

      <ol>
        {steps.map((s, i) => (
          <li
            key={s.id}
            id={s.id}
            className="frame scroll-mt-16 py-[clamp(4rem,8vw,7rem)]"
            style={{ backgroundColor: tones[i % 2] }}
          >
            <div className="mx-auto grid max-w-[72rem] items-center gap-12 md:grid-cols-2 md:gap-[8%]">
              <div className={i % 2 ? "md:order-2" : undefined}>
                <p
                  data-r
                  aria-hidden
                  className="text-[clamp(5rem,4rem+6vw,10rem)] font-bold leading-[0.85] tracking-[-0.05em] tabular-nums"
                  style={{ color: color.accent }}
                >
                  {i + 1}
                </p>
                <h3 data-r style={{ ["--d" as string]: 1 }} className="mt-6 text-[clamp(1.75rem,1.3rem+1.6vw,2.75rem)] font-bold leading-[1.1] tracking-[-0.03em]">
                  {s.title}
                </h3>
                <p data-r style={{ ["--d" as string]: 2 }} className="mt-5 max-w-[38ch] text-[1.0625rem] leading-relaxed">
                  {s.body}
                </p>
                <div data-r style={{ ["--d" as string]: 3 }} className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-4">
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => set(i, true)}
                    className={buttonVariants({ size: "lg" })}
                    style={{ ["--btn-bg" as string]: color.accent, ["--btn-ink" as string]: color.field }}
                  >
                    {s.action} <ArrowUpRight aria-hidden />
                  </a>
                  <button
                    type="button"
                    aria-pressed={done[i]}
                    aria-label={done[i] ? markUndoLabel : undefined}
                    onClick={() => set(i, !done[i])}
                    className="inline-flex min-h-11 items-center gap-2 text-[1rem] font-semibold underline-offset-4 transition-opacity hover:underline focus-visible:underline"
                    style={{ opacity: done[i] ? 1 : 0.75, color: done[i] ? color.accent : color.ink }}
                  >
                    {done[i] && <Check aria-hidden className="size-5" />}
                    {done[i] ? markUndo : markDone}
                  </button>
                </div>
                {s.note && (
                  <p data-r style={{ ["--d" as string]: 4 }} className="mt-4 text-[0.875rem] opacity-70">
                    {s.note}
                  </p>
                )}
              </div>
              <div data-r style={{ ["--d" as string]: 2 }} className="flex justify-center">
                <div className="h-[clamp(24rem,60svh,34rem)] w-[min(64vw,17rem)] overflow-hidden">
                  <IphoneFrame>
                    <StepMock kind={s.kind} screen={s.screen} title={s.mockTitle} tap={s.tap} color={color} />
                  </IphoneFrame>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ol>

      <p className="frame pb-[clamp(4rem,8vw,6rem)] pt-2 text-center text-[0.9375rem] opacity-70" style={{ backgroundColor: tones[steps.length % 2] }}>
        {account}
      </p>
    </section>
  );
}
