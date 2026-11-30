// 각 단계에서 폰에 보일 화면을 단순하게 그린 그림. 눌러야 할 버튼 하나만 작품 색으로 강조하고 살짝 숨 쉬게 해요.
// 실제 화면 그대로가 아니라 "어디를 누르면 되는지" 알려 주는 약도예요.
export function StepMock({
  kind,
  screen,
  title,
  tap,
  color,
}: {
  kind: "group" | "testing" | "store";
  screen: string;
  title: string;
  tap: string;
  color: { field: string; accent: string };
}) {
  const accent = color.accent;
  return (
    <div data-ui aria-hidden className="flex h-full w-full flex-col bg-white px-[9%] pt-[22%] text-[#202124]">
      <p className="text-[0.75rem] font-medium text-[#5f6368]">{screen}</p>
      {kind === "store" ? (
        <div className="mt-6 flex items-center gap-4">
          <span
            className="grid size-16 shrink-0 place-items-center rounded-[22%] text-[1.75rem] font-bold"
            style={{ backgroundColor: color.field, color: accent }}
          >
            {title.slice(0, 1)}
          </span>
          <p className="text-[1.375rem] font-bold leading-tight tracking-[-0.02em]">{title}</p>
        </div>
      ) : (
        <p className="mt-3 text-[1.5rem] font-bold leading-tight tracking-[-0.02em]">{title}</p>
      )}
      <div className="mt-8">
        <span className="relative block">
          <span className="tap-pulse absolute inset-0 rounded-full" style={{ backgroundColor: accent }} />
          <span
            className="relative block rounded-full px-5 py-3 text-center text-[0.9375rem] font-semibold text-[#121417]"
            style={{ backgroundColor: accent }}
          >
            {tap}
          </span>
        </span>
      </div>
    </div>
  );
}
