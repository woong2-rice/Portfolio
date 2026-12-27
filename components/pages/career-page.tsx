import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, Mail } from "lucide-react";
import { career } from "@/data/career";
import { getProject } from "@/data/projects";
import { site } from "@/data/site";
import { SiteFooter } from "@/components/site-footer";
import { IphoneFrame } from "@/components/device/iphone-frame";
import { buttonVariants } from "@/components/ui/button";
import { PrintButton } from "@/components/career/print-button";
import { ResumeSheet } from "@/components/career/resume-sheet";

const delay = (d: number) => ({ ["--d" as string]: d });
const section = "frame py-[clamp(5rem,9vw,8.5rem)]";
const split = "mx-auto grid max-w-[72rem] gap-10 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:gap-[6%]";
const onField = { ["--btn-bg" as string]: "var(--career-field-ink)", ["--btn-ink" as string]: "var(--career-field)" };

// 취업용 페이지: 작품보다 사람과 경험이 먼저. 채용 담당자가 이 화면 하나만 열어도 되게 만들어요.
export function CareerPage() {
  return (
    <>
      {/* 첫 화면: 누구이고, 무엇을 해 봤고, 어디로 연락하는지 */}
      <section aria-labelledby="career-title" className="frame bg-[var(--career-field)] py-[clamp(4rem,8vw,7.5rem)] text-[var(--career-field-ink)]">
        <div className="mx-auto grid max-w-[72rem] gap-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-[8%]">
          <div>
            <h1 id="career-title" className="text-[clamp(4rem,2rem+9vw,9.5rem)] font-bold leading-none tracking-[-0.05em]">
              {career.name}
            </h1>
            <p className="lead mt-8 max-w-[30ch]">{career.lead}</p>
            <p className="mt-4 max-w-[42ch]">{career.seeking}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href={`mailto:${career.email}`} className={buttonVariants({ size: "lg" })} style={onField}>
                <Mail aria-hidden /> 메일 보내기
              </a>
              <PrintButton variant="quiet" style={{ ...onField, ["--btn-quiet-ink" as string]: "var(--career-field-ink)" }} />
            </div>
            <p className="mt-5">{career.email}</p>
          </div>
          <ul className="grid content-end gap-9">
            {career.strengths.map((s) => (
              <li key={s.title}>
                <h2 className="text-[1.5rem] font-bold leading-snug tracking-[-0.025em]">{s.title}</h2>
                <p className="mt-2 max-w-[38ch]">{s.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 경험: 최근 것부터 */}
      <section aria-labelledby="career-experience" className={section}>
        <div className="mx-auto max-w-[72rem]">
          <h2 id="career-experience" data-r className="head">
            일해 본 곳
          </h2>
          <div className="mt-14 grid gap-16">
            {career.experience.map((g) => (
              <div key={g.year} className="grid gap-6 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:gap-[6%]">
                <h3 data-r className="head tabular text-[var(--career-accent)]">
                  {g.year}
                </h3>
                <ul className="grid gap-10">
                  {g.items.map((e, i) => (
                    <li key={e.org} data-r style={delay(i)}>
                      <h4 className="text-[1.5rem] font-bold leading-snug tracking-[-0.02em]">{e.org}</h4>
                      <p className="mt-1 text-muted">
                        {e.role}, {e.period}
                      </p>
                      <p className="mt-3 max-w-[52ch]">{e.body}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 대표 경험 세 가지: 눌러서 자세히 */}
      <section aria-labelledby="career-cases" className={`${section} bg-surface`}>
        <div className="mx-auto max-w-[72rem]">
          <h2 id="career-cases" data-r className="head">
            대표 경험 세 가지
          </h2>
          <div className="mt-12 grid gap-3">
            {career.cases.map((c, i) => (
              <details key={c.id} id={c.id} open={i === 0} data-r style={delay(i)} className="group bg-bg">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 p-[clamp(1.25rem,3vw,2.25rem)] [&::-webkit-details-marker]:hidden">
                  <div>
                    <h3 className="text-[clamp(1.25rem,0.98rem+1.15vw,1.875rem)] font-bold leading-snug tracking-[-0.025em]">{c.title}</h3>
                    <span className="mt-1 block text-muted">{c.where}</span>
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
            일하는 방식
          </h2>
          <ul className="grid gap-12">
            {career.ways.map((w, i) => (
              <li key={w.title} data-r style={delay(i)}>
                <h3 className="text-[clamp(1.375rem,1.1rem+1vw,1.875rem)] font-bold leading-snug tracking-[-0.025em]">{w.title}</h3>
                <p className="mt-3 max-w-[52ch]">{w.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 직접 해 본 프로젝트: 문제, 판단, 결과 */}
      <section aria-labelledby="career-projects" className={`${section} bg-surface`}>
        <div className="mx-auto max-w-[72rem]">
          <h2 id="career-projects" data-r className="head">
            직접 해 본 프로젝트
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
                        alt={p.screen.alt.ko}
                        width={p.screen.width}
                        height={p.screen.height}
                        sizes="240px"
                        className="h-full w-full object-cover object-top"
                      />
                    </IphoneFrame>
                  </div>
                  <div data-r style={delay(1)}>
                    <h3 className="text-[clamp(1.375rem,1.1rem+1vw,1.875rem)] font-bold leading-snug tracking-[-0.025em]">{c.name}</h3>
                    <p className="mt-3 max-w-[52ch]">{c.what}</p>
                    <dl className="mt-8 grid gap-5">
                      {c.parts.map((x) => (
                        <div key={x.label} className="grid gap-1 sm:grid-cols-[4rem_1fr] sm:gap-4">
                          <dt className="font-bold text-[var(--career-accent)]">{x.label}</dt>
                          <dd className="max-w-[48ch]">{x.body}</dd>
                        </div>
                      ))}
                    </dl>
                    <p className="mt-8 flex flex-wrap gap-x-6 gap-y-3 font-semibold">
                      {p.url && (
                        <a href={p.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 underline underline-offset-4">
                          {c.name} 열어 보기 <ArrowUpRight aria-hidden className="size-4" />
                          <span className="sr-only">(새 창)</span>
                        </a>
                      )}
                      <Link href={`/project/${c.id}`} className="underline underline-offset-4">
                        만든 이야기 보기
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
            학력과 자격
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
        <div className="mx-auto grid max-w-[72rem] gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-[8%]">
          <h2 id="career-contact" data-r className="head">
            함께 일할 이야기를 기다려요
          </h2>
          <div>
            <p data-r style={delay(1)} className="text-[clamp(1.375rem,1.1rem+1vw,1.875rem)] font-bold tracking-[-0.02em]">
              <a href={`mailto:${career.email}`} className="underline underline-offset-[0.25em]">
                {career.email}
              </a>
            </p>
            <div data-r style={delay(2)} className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
              <PrintButton style={onField} />
              <a href={site.contact.github} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4">
                GitHub<span className="sr-only"> (새 창)</span>
              </a>
              <Link href="/" className="font-semibold underline underline-offset-4">
                만든 작품 모두 보기
              </Link>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter lang="ko" />
      <ResumeSheet />
    </>
  );
}
