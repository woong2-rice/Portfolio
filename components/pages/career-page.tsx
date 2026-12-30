import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, Mail } from "lucide-react";
import type { CareerExperience } from "@/data/career";
import { careers, careerUi } from "@/data/career-i18n";
import { getProject } from "@/data/projects";
import { site } from "@/data/site";
import { prefix, type Locale } from "@/lib/i18n";
import { SiteFooter } from "@/components/site-footer";
import { IphoneFrame } from "@/components/device/iphone-frame";
import { buttonVariants } from "@/components/ui/button";
import { Plate } from "@/components/career/plate";
import { PrintButton } from "@/components/career/print-button";
import { ResumeSheet } from "@/components/career/resume-sheet";

const delay = (d: number) => ({ ["--d" as string]: d });
const wide = "mx-auto max-w-[80rem]";
const section = "frame py-[clamp(5rem,10vw,10rem)]";
const title = "text-[clamp(1.625rem,1.1rem+2vw,2.75rem)] font-bold leading-[1.15] tracking-[-0.035em] text-balance";
const split = "mx-auto grid max-w-[80rem] gap-10 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:gap-[6%]";

// 표지의 이름: 글자 수가 달라 언어마다 크기를 따로 정해요. 로마자 이름은 폰에서 두 줄.
const nameSize: Record<Locale, string> = {
  ko: "text-[clamp(6rem,33vw,11rem)] md:text-[clamp(11rem,22vw,21rem)]",
  en: "text-[clamp(4rem,23vw,8rem)] md:text-[clamp(7rem,15vw,14rem)]",
  ja: "text-[clamp(3rem,17vw,8rem)] md:text-[clamp(7.5rem,16vw,14rem)]",
  zh: "text-[clamp(4rem,23vw,8rem)] md:text-[clamp(7rem,15vw,14rem)]",
};
const onPaper = { ["--btn-bg" as string]: "var(--career-accent)", ["--btn-ink" as string]: "var(--bg)" };
const onField = { ["--btn-bg" as string]: "var(--career-field-ink)", ["--btn-ink" as string]: "var(--career-field)" };

// 경험 하나 = 도록의 한 쪽. 도판이 있으면 모양에 따라 글 자리가 달라지고, 짧은 경험은 글만 넉넉히 놓아요.
function CataloguePage({ e, lang }: { e: CareerExperience; lang: Locale }) {
  const { plate } = e;
  const head = (
    <>
      <h4 className={title}>{e.org}</h4>
      <p className="mt-3 text-muted">
        {e.role}
        {careerUi.comma[lang]}
        {e.period}
      </p>
    </>
  );
  const body = <p className="max-w-[46ch] text-[clamp(1.0625rem,1rem+0.4vw,1.3125rem)] leading-[1.65]">{e.body}</p>;

  if (!plate || plate.shape === "wide") {
    return (
      <article>
        {plate && (
          <div data-r className="mb-[clamp(1.5rem,3vw,2.75rem)]">
            <Plate {...plate} />
          </div>
        )}
        <div className="grid gap-5 md:grid-cols-2 md:gap-[6%]">
          <div data-r>{head}</div>
          <div data-r style={delay(1)}>
            {body}
          </div>
        </div>
      </article>
    );
  }
  const tall = plate.shape === "tall";
  return (
    <article className={`grid gap-7 md:items-end md:gap-[6%] ${tall ? "md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]" : "md:grid-cols-[minmax(0,5fr)_minmax(0,8fr)]"}`}>
      <div data-r className={tall ? undefined : "md:order-2"}>
        <Plate {...plate} />
      </div>
      <div data-r style={delay(1)}>
        {head}
        <div className="mt-6">{body}</div>
      </div>
    </article>
  );
}

// 취업용 페이지: 작품보다 사람과 경험이 먼저. 채용 담당자가 이 화면 하나만 열어도 되게 만들어요.
export function CareerPage({ lang }: { lang: Locale }) {
  const career = careers[lang];
  const base = prefix(lang);
  return (
    <>
      <div className={`career-${lang}`}>
      {/* 도록의 표지: 큰 이름, 그 아래 누구이고 어디로 연락하는지 */}
      <section aria-labelledby="career-title" className="frame pb-[clamp(4rem,8vw,8rem)] pt-[clamp(2rem,3vw,3rem)]">
        <div className={wide}>
          <h1 id="career-title" className={`-ml-[0.04em] font-bold leading-[0.95] tracking-[-0.06em] text-[var(--career-accent)] ${nameSize[lang]}`}>
            {career.name}
          </h1>
          <div className="mt-[clamp(2rem,3vw,3rem)] grid gap-10 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:gap-[6%]">
            <div>
              <p className="lead max-w-[32ch] font-semibold">{career.lead}</p>
              <p className="mt-4 max-w-[42ch]">{career.seeking}</p>
            </div>
            <div className="md:justify-self-end">
              <div className="flex flex-wrap gap-3">
                <a href={`mailto:${career.email}`} className={buttonVariants({ size: "lg" })} style={onPaper}>
                  <Mail aria-hidden /> {careerUi.mail[lang]}
                </a>
                <PrintButton lang={lang} variant="quiet" style={{ ...onPaper, ["--btn-quiet-ink" as string]: "var(--career-accent)" }} />
              </div>
              <p className="mt-5">{career.email}</p>
            </div>
          </div>
          <ul className="mt-[clamp(3.5rem,5vw,5rem)] grid gap-10 md:grid-cols-3 md:gap-[5%]">
            {career.strengths.map((s) => (
              <li key={s.title}>
                <h2 className="text-[clamp(1.5rem,1.2rem+1vw,2rem)] font-bold leading-snug tracking-[-0.03em]">{s.title}</h2>
                <p className="mt-3 max-w-[36ch]">{s.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 경험: 최근 것부터. 하나하나가 도록의 한 쪽 */}
      <section aria-labelledby="career-experience" className={`${section} pt-0`}>
        <div className={wide}>
          <h2 id="career-experience" data-r className="head">
            {careerUi.experience[lang]}
          </h2>
          {career.experience.map((g) => (
            <div key={g.year} className="mt-[clamp(3rem,6vw,6rem)] [&+&]:mt-[clamp(6rem,12vw,12rem)]">
              <h3 data-r className="tabular text-[clamp(2.5rem,1.6rem+3.6vw,5rem)] font-bold leading-none tracking-[-0.045em] text-[var(--career-accent)]">
                {g.year}
              </h3>
              <ul className={`mt-[clamp(1.75rem,3vw,3rem)] grid ${g.items.some((e) => e.plate) ? "gap-[clamp(4rem,8vw,8rem)]" : "gap-[clamp(2.75rem,4.5vw,4.5rem)]"}`}>
                {g.items.map((e) => (
                  <li key={e.org}>
                    <CataloguePage e={e} lang={lang} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 대표 경험 세 가지: 눌러서 자세히 */}
      <section aria-labelledby="career-cases" className={`${section} bg-surface`}>
        <div className="mx-auto max-w-[80rem]">
          <h2 id="career-cases" data-r className="head">
            {careerUi.cases[lang]}
          </h2>
          <div className="mt-12 grid gap-3">
            {career.cases.map((c, i) => (
              <details key={c.id} id={c.id} open={i === 0} data-r style={delay(i)} className="group bg-bg">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 p-[clamp(1.25rem,3vw,2.25rem)] [&::-webkit-details-marker]:hidden">
                  <div>
                    <h3 className={title}>{c.title}</h3>
                    <span className="mt-2 block text-muted">{c.where}</span>
                  </div>
                  <ChevronDown aria-hidden className="size-7 shrink-0 text-[var(--career-accent)] transition-transform duration-300 group-open:rotate-180" />
                </summary>
                <dl className="grid gap-8 px-[clamp(1.25rem,3vw,2.25rem)] pb-[clamp(1.75rem,3.5vw,2.75rem)] pt-2 md:grid-cols-3 md:gap-10">
                  {c.parts.map((p) => (
                    <div key={p.label}>
                      <dt className="font-bold text-[var(--career-accent)]">{p.label}</dt>
                      <dd className="mt-2">{p.body}</dd>
                    </div>
                  ))}
                </dl>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 일하는 방식: 역량마다 실제 사례 하나 */}
      <section aria-labelledby="career-ways" className={section}>
        <div className={split}>
          <h2 id="career-ways" data-r className="head">
            {careerUi.ways[lang]}
          </h2>
          <ul className="grid gap-12">
            {career.ways.map((w, i) => (
              <li key={w.title} data-r style={delay(i)}>
                <h3 className={title}>{w.title}</h3>
                <p className="mt-3 max-w-[52ch]">{w.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 직접 해 본 프로젝트: 문제, 판단, 결과 */}
      <section aria-labelledby="career-projects" className={`${section} bg-surface`}>
        <div className="mx-auto max-w-[80rem]">
          <h2 id="career-projects" data-r className="head">
            {careerUi.projects[lang]}
          </h2>
          <div className="mt-14 grid gap-20">
            {career.projects.map((c) => {
              const p = getProject(c.id);
              if (!p || !("src" in p.screen)) return null;
              return (
                <article key={c.id} className="grid items-center gap-10 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:gap-[6%]">
                  <div data-r className="mx-auto w-[min(56vw,15rem)] md:mx-0">
                    <IphoneFrame>
                      <Image
                        src={p.screen.src}
                        alt={p.screen.alt[lang]}
                        width={p.screen.width}
                        height={p.screen.height}
                        sizes="240px"
                        className="h-full w-full object-cover object-top"
                      />
                    </IphoneFrame>
                  </div>
                  <div data-r style={delay(1)}>
                    <h3 className={title}>{c.name}</h3>
                    <p className="mt-3 max-w-[52ch]">{c.what}</p>
                    <dl className="mt-8 grid gap-5">
                      {c.parts.map((x) => (
                        <div key={x.label} className={`grid gap-1 sm:gap-4 ${lang === "en" ? "sm:grid-cols-[5.5rem_1fr]" : "sm:grid-cols-[4rem_1fr]"}`}>
                          <dt className="font-bold text-[var(--career-accent)]">{x.label}</dt>
                          <dd className="max-w-[48ch]">{x.body}</dd>
                        </div>
                      ))}
                    </dl>
                    <p className="mt-8 flex flex-wrap gap-x-6 gap-y-3 font-semibold">
                      {p.url && (
                        <a href={p.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 underline underline-offset-4">
                          {careerUi.open[lang].replace("{name}", c.name)} <ArrowUpRight aria-hidden className="size-4" />
                          <span className="sr-only">{careerUi.newTab[lang]}</span>
                        </a>
                      )}
                      <Link href={`${base}/project/${c.id}`} className="underline underline-offset-4">
                        {careerUi.story[lang]}
                      </Link>
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 학력, 논문, 자격, 병역 */}
      <section aria-labelledby="career-background" className={section}>
        <div className={split}>
          <h2 id="career-background" data-r className="head">
            {careerUi.background[lang]}
          </h2>
          <dl className="grid gap-9">
            {career.background.map((b, i) => (
              <div key={b.label} data-r style={delay(i)} className="grid gap-1 sm:grid-cols-[7rem_1fr] sm:gap-6">
                <dt className="font-bold text-[var(--career-accent)]">{b.label}</dt>
                <dd className="max-w-[46ch]">
                  {b.lines.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 연락 */}
      <section aria-labelledby="career-contact" className="frame bg-[var(--career-field)] py-[clamp(4.5rem,8vw,7rem)] text-[var(--career-field-ink)]">
        <div className="mx-auto grid max-w-[80rem] gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-[8%]">
          <h2 id="career-contact" data-r className="head">
            {careerUi.closing[lang]}
          </h2>
          <div>
            <p data-r style={delay(1)} className="text-[clamp(1.375rem,1.1rem+1vw,1.875rem)] font-bold tracking-[-0.02em]">
              <a href={`mailto:${career.email}`} className="underline underline-offset-[0.25em]">
                {career.email}
              </a>
            </p>
            <div data-r style={delay(2)} className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
              <PrintButton lang={lang} style={onField} />
              <a href={site.contact.github} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4">
                GitHub<span className="sr-only"> {careerUi.newTab[lang]}</span>
              </a>
              <Link href={base || "/"} className="font-semibold underline underline-offset-4">
                {careerUi.all[lang]}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter lang={lang} />
      </div>
      <ResumeSheet lang={lang} />
    </>
  );
}
