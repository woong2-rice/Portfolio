import { cn } from "@/lib/utils";

// 도록의 도판 자리. 실제 장소를 다르게 보여 줄 수 있는 그림 대신, 옆 글에 이미 있는 낱말 하나를 크게 놓아요.
// 로마자는 글자 폭이 한글·한자의 반쯤이라 그만큼 크게 놓습니다.
const widthOf = (word: string) => [...word].reduce((n, c) => n + (c.charCodeAt(0) < 0x250 ? 0.64 : 1), 0);

// 같은 낱말이 본문에 있으므로 화면 읽기 프로그램에는 읽히지 않게 둡니다.
export type PlateShape = "wide" | "tall" | "band";

const shapes: Record<PlateShape, string> = {
  wide: "aspect-[3/2] md:aspect-[5/2]",
  tall: "aspect-[4/3] md:aspect-square",
  band: "aspect-[2/1] md:aspect-[3/2]",
};

export function Plate({ word, shape, tone }: { word: string; shape: PlateShape; tone: "field" | "quiet" }) {
  return (
    <div
      aria-hidden
      className={cn(
        "flex w-full items-end overflow-hidden [container-type:size]",
        shapes[shape],
        tone === "field" ? "bg-[var(--career-field)] text-[var(--career-field-ink)]" : "bg-surface-2 text-[var(--career-accent)]",
      )}
    >
      {/* 글자 수에 맞춰 너비를 채우되, 높이를 넘어 잘리지는 않게 합니다 */}
      <span
        className="block whitespace-nowrap px-[5cqw] pb-[4cqw] font-bold leading-none tracking-[-0.06em]"
        style={{ fontSize: `min(${Math.round(94 / widthOf(word))}cqw, 78cqh)` }}
      >
        {word}
      </span>
    </div>
  );
}
