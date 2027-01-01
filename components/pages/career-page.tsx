import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { careers, careerUi } from "@/data/career-i18n";
import { getProject } from "@/data/projects";
import { site } from "@/data/site";
import { prefix, type Locale } from "@/lib/i18n";
import { SiteFooter } from "@/components/site-footer";
import { buttonVariants } from "@/components/ui/button";
import { PrintButton } from "@/components/career/print-button";
import { ResumeSheet } from "@/components/career/resume-sheet";

// 뮤즈 목업 '가 전시도록형'(2026-12-27)의 치수를 그대로 옮겼어요. 폭 992px, 구역 사이는 2px 굵은 선, 경험 사이는 1px 얇은 선.
const PLATE = "/career/experience.png";
const onPaper = { ["--btn-bg" as string]: "var(--career-accent)", ["--btn-ink" as string]: "var(--bg)" };
const tag = "text-[0.8125rem] font-bold leading-[1.4] tracking-[0.06em] text-[var(--career-accent)]";
const text = "text-[1rem] leading-[1.7] text-[var(--career-text)]";
const link = "inline-flex items-center gap-1 font-semibold underline underline-offset-4";

function Heading({ n, id, children }: { n: string; id: string; children: string }) {
  return (
    <h2 id={id} className="flex items-baseline gap-[1.4rem] text-[1.75rem] font-bold leading-[1.3] tracking-[-0.02em] md:text-[2.25rem]">
      <span aria-hidden className="tabular w-[1.4rem] text-[0.8125rem] tracking-normal text-[var(--career-accent)]">
        {n}
      </span>
      {children}
    </h2>
  );
}

const section = "border-t-2 border-ink pb-[3.5rem] pt-[4rem] md:pb-[4.25rem] md:pt-[5.5rem]";

// 취업용 페이지: 작품보다 사람과 경험이 먼저. 채용 담당자가 이 화면 하나만 열어도 되게 만들어요.
export function CareerPage({ lang }: { lang: Locale }) {
  const career = careers[lang];
  const base = prefix(lang);
  const items = career.experience.flatMap((g) => g.items.map((e) => ({ ...e, year: g.year })));
  const [first, ...rest] = career.cases;
  return (
    <>
      <div className={`career-${lang}`}>
        <div className="mx-auto max-w-[65rem] px-6">
          <div className="flex justify-between gap-6 border-b-2 border-ink pb-5 pt-8 text-[0.8125rem] tracking-[0.04em] text-muted md:pt-14">
            <p>{careerUi.kind[lang]}</p>
            <p className="text-right">{careerUi.fields[lang]}</p>
          </div>

          {/* 소개 */}
          <section aria-labelledby="career-title" className="pb-[3rem] pt-[3.25rem] md:pb-[4.5rem] md:pt-[5.5rem]">
            <p className={tag}>{careerUi.intro[lang]}</p>
            <h1 id="career-title" className="mt-5 text-[3.25rem] font-bold leading-[1.15] tracking-[-0.03em] md:mt-6 md:text-[5.5rem]">
              {career.name}
            </h1>
            {lang !== "ko" && <p className="mt-1 text-muted">{career.nameSub}</p>}
            <p className="mt-6 max-w-[47rem] text-[1.25rem] leading-[1.55] md:mt-7 md:text-[1.625rem] md:leading-[1.6]">{career.lead}</p>
            <p className="mt-6 text-[0.9375rem] font-bold leading-[1.65] text-[var(--career-accent)] md:mt-8">{career.seeking}</p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a href={`mailto:${career.email}`} className={buttonVariants({ size: "lg" })} style={onPaper}>
                <Mail aria-hidden /> {careerUi.mail[lang]}
              </a>
              <PrintButton lang={lang} variant="quiet" style={{ ...onPaper, ["--btn-quiet-ink" as string]: "var(--career-accent)" }} />
            </div>
          </section>

          {/* 01 할 수 있는 일 */}
          <section aria-labelledby="career-strengths" className={section}>
            <Heading n="01" id="career-strengths">
              {careerUi.sheetStrengths[lang]}
            </Heading>
            <ul className="mt-12 grid gap-10 md:grid-cols-3 md:gap-12">
              {career.strengths.map((s, i) => (
                <li key={s.title}>
                  <span aria-hidden className="tabular block text-[0.8125rem] font-bold leading-none text-[var(--career-accent)]">
                    0{i + 1}
                  </span>
                  <h3 className="mt-5 text-[1.375rem] font-bold leading-[1.4] tracking-[-0.01em]">{s.title}</h3>
                  <p className={`mt-2 ${text}`}>{s.body}</p>
                </li>
              ))}
            </ul>
          </section>

          {/* 02 경험: 그림 한 장, 그 아래 최근 것부터 */}
          <section aria-labelledby="career-experience" className={section}>
            <Heading n="02" id="career-experience">
              {careerUi.sheetExperience[lang]}
            </Heading>
            <div role="presentation" className="career-plate mt-12" style={{ ["--plate" as string]: `url(${PLATE})` }} />
            <ol className="mt-[4rem]">
              {items.map((e, i) => (
                <li key={e.org} className="grid grid-cols-[4.25rem_minmax(0,1fr)] border-t border-[var(--career-hair)] pb-[1.9rem] pt-[1.8rem] md:grid-cols-[6.0625rem_minmax(0,1fr)_auto]">
                  <span aria-hidden className="tabular pt-[0.6rem] text-[0.875rem] font-bold leading-none text-[var(--career-accent)]">
                    0{i + 1}
                  </span>
                  <div className="col-start-2 md:row-start-1">
                    <h3 className="text-[1.25rem] font-bold leading-[1.4] tracking-[-0.01em] md:text-[1.5rem]">{e.org}</h3>
                    <p className={`mt-1 ${text}`}>
                      {e.period}
                      {careerUi.comma[lang]}
                      {e.role}
                    </p>
                    <p className={`mt-1 max-w-[42rem] ${text}`}>{e.body}</p>
                  </div>
                  <p className="tabular col-start-2 row-start-1 mb-1 text-[0.8125rem] text-muted md:col-start-3 md:mb-0 md:pl-8 md:pt-[0.45rem]">{e.year}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* 03 대표 경험: 하나는 크게, 둘은 나란히 */}
          <section aria-labelledby="career-cases" className={`${section} !pb-0`}>
            <Heading n="03" id="career-cases">
              {careerUi.cases[lang]}
            </Heading>
            <article className="mt-11">
              <p className={tag}>{first.where}</p>
              <h3 className="mt-2 text-[1.75rem] font-bold leading-[1.35] tracking-[-0.02em] text-balance md:text-[2.5rem]">{first.title}</h3>
              <dl className="mt-4 grid gap-5 md:grid-cols-3 md:gap-12">
                {first.parts.map((p) => (
                  <div key={p.label}>
                    <dt className="font-bold">{p.label}</dt>
                    <dd className={`mt-1 ${text}`}>{p.body}</dd>
                  </div>
                ))}
              </dl>
            </article>
            <div className="mt-14 grid gap-14 md:grid-cols-2 md:gap-16">
              {rest.map((c) => (
                <article key={c.id}>
                  <p className={tag}>{c.where}</p>
                  <h3 className="mt-2 text-[1.625rem] font-bold leading-[1.4] tracking-[-0.02em] text-balance">{c.title}</h3>
                  <dl className="mt-3 grid gap-4">
                    {c.parts.map((p) => (
                      <div key={p.label}>
                        <dt className="font-bold">{p.label}</dt>
                        <dd className={`mt-1 ${text}`}>{p.body}</dd>
                      </div>
                    ))}
                  </dl>
                </article>
              ))}
            </div>

            {/* 직접 만든 서비스: 옅은 회색 띠, PC에서는 양옆으로 64px 넓게 */}
            <div className="-mx-6 mt-16 bg-surface px-6 pb-12 pt-14 xl:-mx-16 xl:px-16">
              <h3 className={tag}>{careerUi.services[lang]}</h3>
              <div className="mt-8 grid gap-10 md:grid-cols-2 md:gap-16">
                {career.projects.map((c) => {
                  const p = getProject(c.id);
                  return (
                    <article key={c.id}>
                      <h4 className="text-[1.125rem] font-bold leading-[1.4]">{c.name}</h4>
                      <p className="mt-1 text-[0.9375rem] leading-[1.65] text-muted">{c.what}</p>
                      <p className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-[0.9375rem]">
                        {p?.url && (
                          <a href={p.url} target="_blank" rel="noopener noreferrer" className={link}>
                            {careerUi.open[lang].replace("{name}", c.name)} <ArrowUpRight aria-hidden className="size-4" />
                            <span className="sr-only">{careerUi.newTab[lang]}</span>
                          </a>
                        )}
                        <Link href={`${base}/project/${c.id}`} className={link}>
                          {careerUi.story[lang]}
                        </Link>
                      </p>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 04 학력과 자격 */}
          <section aria-labelledby="career-background" className={section}>
            <Heading n="04" id="career-background">
              {careerUi.background[lang]}
            </Heading>
            <dl className="mt-12 grid gap-10 md:grid-cols-2 md:gap-x-16">
              {career.background.map((b) => (
                <div key={b.label}>
                  <dt className="text-[1.125rem] font-bold leading-[1.4]">{b.label}</dt>
                  <dd className={`mt-2 ${text}`}>
                    {b.lines.map((l) => (
                      <span key={l} className="block">
                        {l}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <div className="flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-[var(--career-hair)] pb-16 pt-5 text-[0.8125rem] text-muted">
            <p>
              {career.name}
              {careerUi.comma[lang]}
              {careerUi.kind[lang]}
            </p>
            <p className="flex gap-5">
              <a href={`mailto:${career.email}`} className="underline underline-offset-4">
                {career.email}
              </a>
              <a href={site.contact.github} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                GitHub<span className="sr-only"> {careerUi.newTab[lang]}</span>
              </a>
            </p>
          </div>
        </div>
        <SiteFooter lang={lang} />
      </div>
      <ResumeSheet lang={lang} />
    </>
  );
}
