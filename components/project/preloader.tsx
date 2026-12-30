"use client";

import { AnimatePresence, animate, motion, useReducedMotion } from "framer-motion";
import { CarFront, Check, Image as Photo, Plane, Stamp, Trophy } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Project } from "@/data/projects";
import type { Locale } from "@/lib/i18n";

// 작품에 들어갈 때 1초 남짓 나오는 장면. 작품마다 그 작품다운 움직임이 하나씩 있어요.
//   여행 기록장: 비행기가 점선을 그리며 날아가 화면을 떠남
//   Langsplit: 외국어 인사 카드가 좌우로 넘겨져 날아감
//   운세주막: 숯빛 바탕에 놋쇠 살이 든 문이 양쪽으로 열림
//   다이아몬드: 야구공이 포물선을 그리며 날아감
//   재능은 애매하지 않다: 종이에 휘갈긴 낙서를 구겨 던지면 트로피로 바뀜
//   삼국지 3부작: 칼과 창이 부딪히며 불꽃이 튀고, 그 자리에서 누런 새 하늘(황천)이 열림
//   세계 어딘가의 나: 도트 지구가 돌다가 위에서 화살표가 '툭' 떨어져 꽂히고, 그 자리에서 물결이 퍼짐
//   카와이즈: 차 두 대가 양쪽에서 들어와 나란히 서고, 한쪽에 확인 표시가 찍힘
//   팬심 연구소: 도장이 내려와 쾅 찍히고 붉은 자국이 남음
//   중복 분류기: 흩어진 사진 세 장이 한 장으로 겹치고 확인 표시가 붙음
//   같은 일 다른 말: 길이가 다른 제목 줄이 양쪽에서 들어와 한 줄에 맞춰 섬
const HOLD = 1150;
/** 종이 장면은 그리기·구기기·던지기 세 동작이라 조금 더 길게 */
const HOLD_PAPER = 1750;
/** 칼과 창이 부딪히고 → 빛이 갈라지며 새 하늘이 열림 */
const HOLD_CLASH = 1900;
/** 지구가 돌다 멈추고 → 화살표가 떨어져 꽂히고 → 물결이 퍼짐 */
const HOLD_EARTH = 1900;
const EASE = [0.76, 0, 0.24, 1] as const;

export function Preloader({ project: p, lang }: { project: Project; lang: Locale }) {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(true);

  useEffect(() => {
    if (reduce) return setShow(false);
    const t = setTimeout(() => setShow(false), p.id === "same-age" ? HOLD_PAPER : p.id === "sangokushi" ? HOLD_CLASH : p.id === "history-regression" ? HOLD_EARTH : HOLD);
    return () => clearTimeout(t);
  }, [reduce, p.id]);

  const name = p.name[lang];
  const doors = p.id === "unse-jumak";

  return (
    <AnimatePresence>
      {show && !reduce && (
        <motion.div
          aria-hidden
          className="preloader-failsafe fixed inset-0 z-50 overflow-hidden"
          style={{ color: p.color.ink, backgroundColor: doors ? "transparent" : p.color.field }}
          initial={{ clipPath: "inset(0 0 0 0)" }}
          exit={doors ? { opacity: 1, transition: { duration: 0.7 } } : { clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          {p.id === "travel-log" && <PlaneScene />}
          {p.id === "langsplit" && <CardScene color={p.color} />}
          {p.id === "unse-jumak" && <DoorScene color={p.color} name={name} />}
          {p.id === "diamond" && <BallScene />}
          {p.id === "same-age" && <PaperScene />}
          {p.id === "sangokushi" && <ClashScene />}
          {p.id === "history-regression" && <EarthScene />}
          {p.id === "kawise" && <CompareScene color={p.color} />}
          {p.id === "fan-lab" && <StampScene color={p.color} />}
          {p.id === "duplicate-sorter" && <MergeScene color={p.color} />}
          {p.id === "same-story" && <HeadlineScene color={p.color} />}
          {!doors && <Title name={name} latin={p.latin} />}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Title({ name, latin }: { name: string; latin: string }) {
  return (
    <motion.p
      className="absolute bottom-[10svh] left-[var(--margin)] right-[var(--margin)] text-[clamp(3rem,1.5rem+7vw,8rem)] font-bold leading-[0.95] tracking-[-0.045em]"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      {name}
      {!name.includes(latin) && <span className="block text-[0.3em] font-semibold tracking-[-0.02em] opacity-70">{latin}</span>}
    </motion.p>
  );
}

/** 여행 기록장: 왼쪽 아래에서 오른쪽 위로, 점선 항로를 그리며 날아가는 비행기 */
function PlaneScene() {
  const path = "M -40 620 C 260 600, 420 380, 640 300 S 1000 120, 1300 -60";
  return (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice">
      <motion.path
        d={path}
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeDasharray="3 16"
        vectorEffect="non-scaling-stroke"
        strokeLinecap="round"
        opacity={0.55}
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.1, ease: [0.5, 0, 0.3, 1] }}
      />
      <Follow d={path} duration={1.1} ease={[0.5, 0, 0.3, 1]} turn={45}>
        <Plane x={-28} y={-28} width={56} height={56} strokeWidth={1.6} fill="currentColor" />
      </Follow>
    </svg>
  );
}

/** 카와이즈: 차 두 대가 양쪽에서 들어와 나란히 서고, 한쪽에 확인 표시가 찍힘 */
function CompareScene({ color }: { color: Project["color"] }) {
  return (
    <div className="absolute inset-x-0 top-[26svh] flex justify-center gap-[clamp(1.5rem,6vw,5rem)]">
      {[-1, 1].map((side) => (
        <motion.div
          key={side}
          className="relative"
          initial={{ x: side * 420, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <CarFront className="size-[clamp(6rem,18vw,12rem)]" strokeWidth={1.2} />
          {side === 1 && (
            <motion.span
              className="absolute -right-3 -top-3 grid size-12 place-items-center rounded-full text-white"
              style={{ backgroundColor: color.accent }}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.55, duration: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
            >
              <Check className="size-7" strokeWidth={3} />
            </motion.span>
          )}
        </motion.div>
      ))}
    </div>
  );
}

/** 팬심 연구소: 도장이 위에서 내려와 찍히고, 떠난 자리에 둥근 자국이 남음 */
function StampScene({ color }: { color: Project["color"] }) {
  return (
    <div className="absolute inset-x-0 top-[24svh] flex justify-center">
      <div className="relative grid size-[clamp(9rem,24vw,15rem)] place-items-center">
        <motion.span
          className="absolute inset-0 rounded-full border-[0.5rem]"
          style={{ borderColor: color.accent, rotate: -12 }}
          initial={{ opacity: 0, scale: 1.12 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.42, duration: 0.14 }}
        />
        <motion.div
          initial={{ y: -320, rotate: -14 }}
          animate={{ y: [-320, 0, 0, -70], rotate: [-14, 0, 0, 6] }}
          transition={{ duration: 0.95, times: [0, 0.44, 0.6, 1], ease: "easeInOut" }}
        >
          <Stamp className="size-[clamp(5rem,14vw,9rem)]" strokeWidth={1.3} />
        </motion.div>
      </div>
    </div>
  );
}

/** 중복 분류기: 흩어진 사진 세 장이 가운데 한 장으로 겹치고 확인 표시가 붙음 */
function MergeScene({ color }: { color: Project["color"] }) {
  return (
    <div className="absolute inset-x-0 top-[26svh] flex justify-center">
      <div className="relative size-[clamp(8rem,20vw,13rem)]">
        {[-1, 1, 0].map((side) => (
          <motion.div
            key={side}
            className="absolute inset-0"
            initial={{ x: `${side * 105}%`, rotate: side * 9, opacity: 1 }}
            animate={{ x: 0, rotate: 0, opacity: side === 0 ? 1 : 0 }}
            transition={{ delay: 0.2, duration: 0.5, ease: EASE, opacity: { delay: 0.65, duration: 0.05 } }}
          >
            <Photo className="size-full" strokeWidth={1.1} />
          </motion.div>
        ))}
        <motion.span
          className="absolute right-0 top-0 grid size-12 place-items-center rounded-full text-white"
          style={{ backgroundColor: color.accent }}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.7, duration: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
        >
          <Check className="size-7" strokeWidth={3} />
        </motion.span>
      </div>
    </div>
  );
}

/** 같은 일 다른 말: 길이가 다른 제목 줄 넷이 양쪽에서 들어와 왼쪽 끝을 맞춤 */
function HeadlineScene({ color }: { color: Project["color"] }) {
  return (
    <div className="absolute inset-x-[var(--margin)] top-[24svh] mx-auto grid max-w-[36rem] gap-5">
      {[92, 64, 80, 48].map((width, i) => (
        <motion.span
          key={width}
          className="block h-[clamp(1.25rem,3svh,2rem)]"
          style={{ width: `${width}%`, backgroundColor: i === 0 ? color.accent : color.ink }}
          initial={{ x: i % 2 ? "110vw" : "-110vw" }}
          animate={{ x: 0 }}
          transition={{ delay: i * 0.1, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        />
      ))}
    </div>
  );
}

/** Langsplit: 인사 카드 세 장이 차례로 좌우로 넘겨져 날아감 */
function CardScene({ color }: { color: Project["color"] }) {
  const cards = ["你好", "こんにちは", "Hello"];
  return (
    <div className="absolute inset-0 grid place-items-center pb-[18svh]">
      <div className="relative h-[min(52svh,24rem)] w-[min(68vw,17rem)]">
        {cards.map((word, i) => {
          const order = cards.length - 1 - i; // 위에 있는 카드가 먼저 날아감
          const dir = order % 2 === 0 ? 1 : -1;
          return (
            <motion.div
              key={word}
              className="absolute inset-0 grid place-items-center rounded-[1.25rem] text-[clamp(2rem,1.4rem+3vw,3rem)] font-bold"
              style={{ backgroundColor: color.ink, color: color.field, zIndex: i }}
              initial={{ x: 0, rotate: (i - 1) * 3, opacity: 1 }}
              animate={order < 2 ? { x: dir * 520, rotate: dir * 24, opacity: 0 } : { y: [10, 0] }}
              transition={{ delay: 0.15 + order * 0.32, duration: 0.5, ease: [0.5, 0, 0.75, 0] }}
            >
              {word}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

/** 운세주막: 창호 문 두 짝이 가운데에서 맞닿아 있다가 양쪽으로 열림 */
function DoorScene({ color, name }: { color: Project["color"]; name: string }) {
  const lattice = <Lattice />;
  return (
    <>
      <motion.div
        className="absolute inset-y-0 left-0 w-1/2 overflow-hidden bg-[#1b1e22]"
        initial={{ x: 0 }}
        animate={{ x: 0 }}
        exit={{ x: "-100%" }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        {lattice}
      </motion.div>
      <motion.div
        className="absolute inset-y-0 right-0 w-1/2 overflow-hidden bg-[#1b1e22]"
        initial={{ x: 0 }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        {lattice}
      </motion.div>
      {/* 문 뒤에서 번지는 등불 */}
      <motion.div
        className="absolute left-1/2 top-1/2 size-[40vmin] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[60px]"
        style={{ backgroundColor: color.accent }}
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 0.55, scale: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.9 }}
      />
      <motion.p
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-xl bg-[#c8a45c] px-7 py-3 text-[clamp(1.75rem,1.2rem+2.5vw,3rem)] font-bold tracking-[-0.02em] text-[#121417]"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.45 }}
      >
        {name}
      </motion.p>
    </>
  );
}

/** 다이아몬드: 야구공이 포물선을 그리며 날아가 화면 밖으로 */
function BallScene() {
  const path = "M 80 640 Q 600 -80 1240 260";
  return (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice">
      <motion.path
        d={path}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        opacity={0.35}
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1, ease: [0.3, 0, 0.6, 1] }}
      />
      <Follow d={path} duration={1} ease={[0.3, 0, 0.6, 1]} spin={720}>
        <circle r="30" fill="#f8f6f0" />
        <path d="M -18 -22 Q -6 0 -18 22 M 18 -22 Q 6 0 18 22" fill="none" stroke="#d2373c" strokeWidth="3" strokeDasharray="3 4" />
      </Follow>
    </svg>
  );
}

/** 재능은 애매하지 않다: 종이에 낙서가 휘갈겨지고 → 구겨져 공이 되고 → 위로 던져지면 → 트로피로 바뀜 */
function PaperScene() {
  const D = 1.6; // 전체 길이(초)
  // 0 등장 · 0.06 펼침 · 0.34 낙서 끝 · 0.46 구김 · 0.6 던져서 꼭대기 · 0.63 사라짐 → 트로피가 남은 시간을 채움
  const times = [0, 0.06, 0.34, 0.46, 0.6, 0.63];
  const scribble =
    "M34 70 C70 38 96 92 128 58 S178 64 158 98 C132 128 64 104 50 138 S92 184 140 166 S186 164 168 204 C150 232 86 222 62 238";
  return (
    <div className="absolute inset-0 grid place-items-center pb-[16svh]">
      <div className="relative">
        {/* 종이 → 구겨진 공 */}
        <motion.div
          className="relative h-[min(40svh,17rem)] w-[min(56vw,13rem)] overflow-hidden bg-[#fffdf6]"
          initial={{ opacity: 0, scale: 0.86, rotate: -9, x: "0vw", y: "5svh", borderRadius: "2%" }}
          animate={{
            opacity: [0, 1, 1, 1, 1, 0],
            scale: [0.86, 1, 1, 0.3, 0.26, 0.2],
            rotate: [-9, -5, -5, 40, 250, 290],
            x: ["0vw", "0vw", "0vw", "0vw", "10vw", "11vw"],
            y: ["5svh", "0svh", "0svh", "2svh", "-24svh", "-25svh"],
            borderRadius: ["2%", "2%", "2%", "46%", "50%", "50%"],
          }}
          transition={{ duration: D, times, ease: "easeInOut" }}
        >
          <svg viewBox="0 0 200 260" className="absolute inset-0 h-full w-full" preserveAspectRatio="none" aria-hidden>
            {[52, 92, 132, 172, 212].map((y) => (
              <line key={y} x1="18" x2="182" y1={y} y2={y} stroke="#111" strokeOpacity="0.08" strokeWidth="1.5" />
            ))}
            <motion.path
              d={scribble}
              fill="none"
              stroke="#111"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: D * 0.06, duration: D * 0.26, ease: [0.4, 0, 0.6, 1] }}
            />
            {/* 구겨질 때 생기는 주름 */}
            <motion.path
              d="M20 40 L90 120 L60 200 M180 30 L110 130 L170 230 M30 150 L170 140"
              fill="none"
              stroke="#111"
              strokeOpacity="0.35"
              strokeWidth="3"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0, 1] }}
              transition={{ duration: D * 0.46, times: [0, 0.75, 1] }}
            />
          </svg>
        </motion.div>

        {/* 꼭대기에서 트로피로 */}
        <motion.div
          className="absolute left-1/2 top-1/2 -ml-[4rem] -mt-[4rem]"
          initial={{ opacity: 0, scale: 0.2, rotate: -25, x: "11vw", y: "-25svh" }}
          animate={{
            opacity: [0, 0, 1, 1],
            scale: [0.2, 0.2, 1.25, 1],
            rotate: [-25, -25, 6, 0],
            x: ["11vw", "11vw", "11vw", "11vw"],
            y: ["-25svh", "-25svh", "-25svh", "-25svh"],
          }}
          transition={{ duration: D, times: [0, 0.6, 0.7, 0.78], ease: "easeOut" }}
        >
          <Trophy size={128} strokeWidth={1.4} fill="#fffdf6" />
          {/* 반짝 */}
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <span key={deg} className="absolute left-1/2 top-1/2 size-0" style={{ transform: `rotate(${deg}deg)` }}>
              <motion.span
                className="absolute left-0 top-[-1.5px] h-[3px] w-6 rounded-full bg-current"
                initial={{ opacity: 0, x: 0 }}
                animate={{ opacity: [0, 0, 1, 0], x: [0, 0, 74, 100] }}
                transition={{ duration: D, times: [0, 0.62, 0.72, 0.86] }}
              />
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

/** 삼국지 3부작: 왼쪽 아래에서 칼, 오른쪽 아래에서 창이 들어와 한가운데서 부딪힘 →
 *  섬광과 불꽃 → 부딪힌 자리에서 금빛 해가 떠오르고 지평선이 양옆으로 갈라지며 새 하늘이 열림 */
function ClashScene() {
  const D = 1.8;
  const HIT = 0.3; // 부딪히는 순간(전체 대비)
  const GOLD = "#d8be7e";
  const STEEL = "#e9e4d6";
  // 두 무기가 겹치는 점이 화면의 (50%, 40%)
  const pivot = "absolute left-1/2 top-[40%] size-0";
  const enter = (from: string) => ({
    x: [from, "0vw", from.startsWith("-") ? "-1.6vw" : "1.6vw", "0vw", "0vw"],
    y: ["34vh", "0vh", "1vh", "0vh", "0vh"],
    opacity: [0, 1, 1, 1, 0.25],
  });
  const enterT = { duration: D, times: [0, HIT, HIT + 0.05, HIT + 0.12, 1], ease: "easeOut" as const };
  return (
    <motion.div
      className="absolute inset-0"
      initial={{ x: 0 }}
      animate={{ x: [0, 0, -9, 8, -4, 0] }}
      transition={{ duration: D, times: [0, HIT, HIT + 0.02, HIT + 0.04, HIT + 0.07, HIT + 0.1] }}
    >
      {/* 떠오르는 금빛 해 (흐린 원) */}
      <div className={pivot}>
        <motion.span
          className="absolute -left-[22vmin] -top-[22vmin] size-[44vmin] rounded-full blur-[48px]"
          style={{ backgroundColor: GOLD }}
          initial={{ opacity: 0, scale: 0.2 }}
          animate={{ opacity: [0, 0, 0.75, 0.85], scale: [0.2, 0.2, 1.25, 1.7] }}
          transition={{ duration: D, times: [0, HIT + 0.08, 0.7, 1], ease: "easeOut" }}
        />
      </div>

      {/* 갈라지는 지평선 */}
      <motion.span
        className="absolute left-0 right-0 top-[40%] h-[2px] origin-center"
        style={{ backgroundColor: GOLD }}
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: [0, 0, 1], opacity: [0, 1, 1] }}
        transition={{ duration: D, times: [0, HIT + 0.12, 0.72], ease: [0.65, 0, 0.35, 1] }}
      />

      {/* 칼: 끝이 오른쪽 위를 향하게 */}
      <div className={pivot}>
        <motion.div
          className="absolute -left-[2.6vmin] -top-[25vmin] h-[56vmin] w-[5.2vmin] origin-[50%_25vmin]"
          style={{ rotate: 38 }}
          initial={{ x: "-62vw", y: "34vh", opacity: 0 }}
          animate={enter("-62vw")}
          transition={enterT}
        >
          <svg viewBox="0 0 40 440" className="h-full w-full overflow-visible" aria-hidden>
            <path d="M20 0 L27 22 L27 300 L13 300 L13 22 Z" fill={STEEL} />
            <path d="M20 14 L20 296" stroke="#141a16" strokeOpacity="0.35" strokeWidth="2" />
            <rect x="0" y="300" width="40" height="11" rx="2" fill={GOLD} />
            <rect x="15" y="311" width="10" height="92" fill="#3b2a1d" />
            <circle cx="20" cy="412" r="9" fill={GOLD} />
          </svg>
        </motion.div>
      </div>

      {/* 창: 끝이 왼쪽 위를 향하게, 붉은 술 */}
      <div className={pivot}>
        <motion.div
          className="absolute -left-[2.6vmin] -top-[25vmin] h-[70vmin] w-[5.2vmin] origin-[50%_25vmin]"
          style={{ rotate: -38 }}
          initial={{ x: "62vw", y: "34vh", opacity: 0 }}
          animate={enter("62vw")}
          transition={enterT}
        >
          <svg viewBox="0 0 40 560" className="h-full w-full overflow-visible" aria-hidden>
            <path d="M20 0 C31 34 31 70 20 104 C9 70 9 34 20 0 Z" fill={STEEL} />
            <rect x="12" y="104" width="16" height="12" fill={GOLD} />
            <path d="M14 118 L6 168 M18 118 L14 176 M22 118 L26 176 M26 118 L34 168" stroke="#a82828" strokeWidth="4" strokeLinecap="round" />
            <rect x="17" y="116" width="6" height="444" fill="#7a5a3a" />
          </svg>
        </motion.div>
      </div>

      {/* 섬광과 불꽃 */}
      <div className={pivot}>
        <motion.span
          className="absolute -left-[9vmin] -top-[9vmin] size-[18vmin] rounded-full bg-white blur-[6px]"
          initial={{ opacity: 0, scale: 0.2 }}
          animate={{ opacity: [0, 0, 1, 0], scale: [0.2, 0.2, 1.5, 2.6] }}
          transition={{ duration: D, times: [0, HIT - 0.01, HIT + 0.03, HIT + 0.16] }}
        />
        {[0, 32, 70, 112, 150, 196, 236, 278, 318].map((deg, i) => (
          <span key={deg} className="absolute left-0 top-0 size-0" style={{ transform: `rotate(${deg}deg)` }}>
            <motion.span
              className="absolute left-0 top-[-1px] h-[2px] rounded-full"
              style={{ backgroundColor: i % 3 === 0 ? "#fff6d8" : GOLD, width: `${3 + (i % 3)}vmin` }}
              initial={{ opacity: 0, x: 0 }}
              animate={{ opacity: [0, 0, 1, 0], x: ["0vmin", "0vmin", `${10 + (i % 4) * 3}vmin`, `${16 + (i % 4) * 4}vmin`] }}
              transition={{ duration: D, times: [0, HIT, HIT + 0.06, HIT + 0.2], ease: "easeOut" }}
            />
          </span>
        ))}
      </div>

      {/* 새 하늘의 이름 */}
      <motion.p
        lang="zh-Hant"
        className="absolute left-1/2 top-[40%] -translate-x-1/2 -translate-y-1/2 font-serif text-[clamp(2.5rem,1.5rem+5vw,6rem)] font-bold tracking-[0.3em]"
        style={{ color: "#141a16" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0, 1] }}
        transition={{ duration: D, times: [0, 0.62, 0.82] }}
      >
        黃天
      </motion.p>
    </motion.div>
  );
}

/** 세계 어딘가의 나: 120×96 픽셀 캔버스에 코드로 그리는 도트 장면.
 *  지구가 돌다가 천천히 멈추고 → 위에서 화살표가 떨어져 한 점에 꽂히고(살짝 튕김) → 그 자리에서 물결과 반짝임이 퍼짐.
 *  "어디서 태어날지 모르는 나"가 세계 어딘가에 콕 찍히는 순간. */
const EW = 120, EH = 96;
// 아주 거친 세계 지도(경도 48칸 × 위도 24칸). [열 시작, 열 끝, 행 시작, 행 끝) 사각형을 이어 붙임
const LAND: [number, number, number, number][] = [
  [3, 15, 2, 4], [2, 14, 4, 6], [5, 15, 6, 8], [8, 13, 8, 9], [10, 12, 9, 11], // 북아메리카
  [17, 21, 1, 3], // 그린란드
  [13, 19, 11, 13], [14, 19, 13, 15], [15, 18, 15, 17], [15, 17, 17, 19], // 남아메리카
  [24, 26, 2, 3], [23, 29, 3, 6], // 유럽
  [22, 30, 7, 10], [23, 31, 10, 12], [25, 30, 12, 14], [25, 29, 14, 16], // 아프리카
  [29, 46, 2, 6], [29, 42, 6, 8], [30, 33, 8, 9], [33, 35, 8, 11], [37, 40, 8, 11], [43, 44, 5, 7], // 아시아
  [37, 42, 12, 13], [39, 44, 14, 17], // 인도네시아·오스트레일리아
  [0, 48, 21, 24], // 남극
];
function landMask() {
  const m = new Uint8Array(48 * 24);
  for (const [c0, c1, r0, r1] of LAND) for (let r = r0; r < r1; r++) for (let c = c0; c < c1; c++) m[r * 48 + c] = 1;
  return m;
}
// 아래를 가리키는 화살표(1 = 몸통, 2 = 밝은 면)
const ARROW = [
  "...212...",
  "...212...",
  "...212...",
  "...212...",
  "...212...",
  "...212...",
  "221111111",
  ".2211111.",
  "..21111..",
  "...211...",
  "....1....",
];
function EarthScene() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx) return;
    const land = landMask();
    const INK = "#2b2118", ACC = "#a8462a", ACC2 = "#d26a45";
    const SEA = ["#3f6f98", "#5b8fbb", "#8ab8da"], GROUND = ["#4f8a3e", "#6fa64e", "#95c46a"], ICE = ["#c9d6de", "#e6edf1", "#ffffff"];
    const cx = 60, cy = 56, R = 30;
    const hit = { x: 53, y: 40 }; // 화살표 끝이 닿는 자리(지구 앞면 위쪽)
    const D = 1700, FALL = 0.5; // 전체 길이(ms), 떨어지는 데 드는 비율
    // 들어올 때마다 화살표가 꽂히는 땅이 달라짐(북위 30도쯤: 한국·유럽·북아프리카·북아메리카·인도·중국)
    const TARGETS = [127, 12, 20, -98, 78, 108];
    const target = (TARGETS[Math.floor(Math.random() * TARGETS.length)] * Math.PI) / 180;
    const hitLon = Math.atan2((hit.x - cx) / R, Math.sqrt(Math.max(0, 1 - ((hit.x - cx) / R) ** 2 - ((hit.y - cy) / R) ** 2)));
    const rotEnd = target - hitLon;
    const t0 = performance.now();
    let raf = 0;
    const px = (x: number, y: number, c: string) => { ctx.fillStyle = c; ctx.fillRect(x, y, 1, 1); };

    const draw = (now: number) => {
      const k = Math.min(1, (now - t0) / D);
      ctx.clearRect(0, 0, EW, EH);
      // 별처럼 흩어진 점 몇 개
      [[12, 14], [104, 22], [20, 70], [98, 80], [88, 10], [30, 30]].forEach(([x, y], i) => {
        if ((Math.floor(now / 260) + i) % 3) px(x, y, "#c9b896");
      });
      // 지구: 처음엔 빠르게 돌다가 화살표가 닿을 때 멈춤
      const spin = Math.min(k / FALL, 1);
      const rot = rotEnd - 2.4 * (1 - spin) * (1 - spin);
      for (let y = -R; y <= R; y++) for (let x = -R; x <= R; x++) {
        const d2 = x * x + y * y;
        if (d2 > R * R) continue;
        const nx = x / R, ny = y / R, nz = Math.sqrt(Math.max(0, 1 - nx * nx - ny * ny));
        const lat = Math.asin(-ny), lon = Math.atan2(nx, nz) + rot;
        const col = (((Math.floor(((lon / (2 * Math.PI)) + 0.5) * 48) % 48) + 48) % 48);
        const row = Math.min(23, Math.max(0, Math.floor((0.5 - lat / Math.PI) * 24)));
        const isLand = land[row * 48 + col] === 1;
        const polar = row >= 21 || row <= 0;
        // 왼쪽 위에서 비치는 빛 → 3단계 명암
        const l = -0.55 * nx - 0.6 * ny + 0.58 * nz;
        const shadeI = l > 0.86 ? 2 : l > 0.2 ? 1 : 0;
        const pal = polar && isLand ? ICE : isLand ? GROUND : SEA;
        px(cx + x, cy + y, pal[shadeI]);
      }
      // 테두리(픽셀 원)
      for (let a = 0; a < 360; a += 1) {
        const r = (a * Math.PI) / 180;
        px(Math.round(cx + Math.cos(r) * (R + 0.6)), Math.round(cy + Math.sin(r) * (R + 0.6)), INK);
      }
      // 화살표: 위에서 떨어짐(가속) → 닿으면 2픽셀 튕김
      const fk = Math.min(k / FALL, 1);
      let ay = -14 + (hit.y - 11 + 14) * fk * fk;
      if (k > FALL) {
        const b = (k - FALL) / 0.14;
        if (b < 1) ay -= Math.round(Math.sin(b * Math.PI) * 3);
      }
      ay = Math.round(ay);
      const ax = hit.x - 4;
      // 떨어지는 동안 꼬리 잔상
      if (k < FALL) for (let i = 1; i <= 3; i++) for (let yy = 0; yy < 3; yy++) if ((yy + i) % 2) px(hit.x, ay - i * 4 + yy, "#c9b896");
      ARROW.forEach((row, yy) => row.split("").forEach((ch, xx) => {
        if (ch === ".") return;
        px(ax + xx, ay + yy, ch === "2" ? ACC2 : ACC);
      }));
      // 화살표 테두리(바깥 한 칸)
      const on = (xx: number, yy: number) => { const r2 = ARROW[yy]; return !!r2 && xx >= 0 && xx < r2.length && r2[xx] !== "."; };
      for (let yy = -1; yy <= ARROW.length; yy++) for (let xx = -1; xx <= 9; xx++) {
        if (on(xx, yy)) continue;
        if (on(xx + 1, yy) || on(xx - 1, yy) || on(xx, yy + 1) || on(xx, yy - 1)) px(ax + xx, ay + yy, INK);
      }
      // 닿은 뒤: 물결(점선 타원 두 겹)과 반짝임
      if (k > FALL) {
        const w = (k - FALL) / (1 - FALL);
        [0, 0.25].forEach((delay, i) => {
          const q = Math.max(0, Math.min(1, (w - delay) / 0.6));
          if (q <= 0 || q >= 1) return;
          const rx = 2 + q * 14, ry = rx * 0.4;
          for (let a = 0; a < 360; a += 8) {
            if (((a / 8) | 0) % 2 === i) continue;
            const r = (a * Math.PI) / 180;
            px(Math.round(hit.x + Math.cos(r) * rx), Math.round(hit.y + 1 + Math.sin(r) * ry), q < 0.6 ? "#fff6d8" : ACC2);
          }
        });
        if (w < 0.55) [[-9, -6], [9, -5], [-6, 5], [8, 6]].forEach(([dx, dy], i) => {
          const sx = hit.x + Math.round(dx * (0.6 + w)), sy = hit.y + Math.round(dy * (0.6 + w));
          const c = i % 2 ? "#e0b862" : "#fff6d8";
          px(sx, sy, c); px(sx - 1, sy, c); px(sx + 1, sy, c); px(sx, sy - 1, c); px(sx, sy + 1, c);
        });
      }
      if (k < 1) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <div className="absolute inset-0 grid place-items-center pb-[20svh]">
      <canvas
        ref={ref}
        width={EW}
        height={EH}
        className="h-auto w-[min(80vw,30rem)] [image-rendering:pixelated]"
        style={{ imageRendering: "pixelated" }}
      />
    </div>
  );
}

/** SVG 경로를 따라 자식을 움직입니다 (turn: 진행 방향에 더할 각도, spin: 전체 회전량) */
function Follow({
  d,
  duration,
  ease,
  turn,
  spin,
  children,
}: {
  d: string;
  duration: number;
  ease: [number, number, number, number];
  turn?: number;
  spin?: number;
  children: ReactNode;
}) {
  const pathRef = useRef<SVGPathElement>(null);
  const gRef = useRef<SVGGElement>(null);
  useEffect(() => {
    const path = pathRef.current, g = gRef.current;
    if (!path || !g) return;
    const len = path.getTotalLength();
    const place = (k: number) => {
      const p = path.getPointAtLength(k * len);
      let angle = 0;
      if (turn !== undefined) {
        const q = path.getPointAtLength(Math.min(len, k * len + 1));
        angle = (Math.atan2(q.y - p.y, q.x - p.x) * 180) / Math.PI + turn;
      }
      if (spin) angle = k * spin;
      g.setAttribute("transform", `translate(${p.x} ${p.y}) rotate(${angle})`);
    };
    place(0);
    const c = animate(0, 1, { duration, ease, onUpdate: place });
    return () => c.stop();
  }, [duration, ease, turn, spin]);
  return (
    <>
      <path ref={pathRef} d={d} fill="none" stroke="none" />
      <g ref={gRef}>{children}</g>
    </>
  );
}

/** 창호 격자: 나무 살(진한 갈색)과 한지(미색) */
function Lattice() {
  return (
    <svg className="absolute inset-0 h-full w-full" aria-hidden>
      <defs>
        <pattern id="shoji" width="96" height="120" patternUnits="userSpaceOnUse">
          <rect width="96" height="120" fill="#1b1e22" />
          <rect width="3" height="120" fill="#c8a45c" fillOpacity="0.45" />
          <rect width="96" height="3" fill="#c8a45c" fillOpacity="0.45" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#shoji)" />
      <rect width="100%" height="100%" fill="none" stroke="#24282d" strokeWidth="20" />
    </svg>
  );
}
