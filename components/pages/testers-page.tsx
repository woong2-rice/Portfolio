import { ArrowUpRight } from "lucide-react";
import { ui } from "@/data/site";
import { testerApps } from "@/data/testers";
import type { Locale } from "@/lib/i18n";
import { SiteFooter } from "@/components/site-footer";

// 플레이스토어 비공개 테스터 모집. 피드백 페이지와 같은 틀, 설명 문구 없이 단계만.
export function TestersPage({ lang }: { lang: Locale }) {
  const t = ui.testers;
  return (
    <>
      <section aria-labelledby="testers-title" className="frame py-[clamp(4rem,10vw,8rem)]">
        <div className="mx-auto max-w-[40rem]">
          <h1 id="testers-title" className="display">
            {t.title[lang]}
          </h1>

          <div className="mt-12 grid gap-14">
            {testerApps.map((app) => {
              const steps =
                app.status === "released"
                  ? [{ label: t.install[lang], href: app.storeUrl }]
                  : [
                      { label: t.group[lang], href: app.groupUrl },
                      { label: t.testing[lang], href: app.testingUrl, note: t.retry[lang] },
                      { label: t.install[lang], href: app.storeUrl },
                    ];
              return (
                <div key={app.name}>
                  <h2 className="text-[1.375rem] font-semibold">
                    {app.name} · {app.platform}
                  </h2>
                  <ol className="mt-6 grid gap-5">
                    {steps.map((s, i) => (
                      <li key={s.href} className="flex flex-wrap items-baseline gap-x-5 gap-y-1">
                        {steps.length > 1 && (
                          <span aria-hidden className="w-4 text-muted tabular-nums">
                            {i + 1}
                          </span>
                        )}
                        <a
                          href={s.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[1.125rem] font-semibold underline underline-offset-4"
                        >
                          {s.label} <ArrowUpRight aria-hidden className="size-4" />
                        </a>
                        {"note" in s && s.note && <span className="text-[0.8125rem] text-muted">{s.note}</span>}
                      </li>
                    ))}
                  </ol>
                </div>
              );
            })}
          </div>

          <p className="mt-14 text-[0.875rem] text-muted">{t.account[lang]}</p>
        </div>
      </section>
      <SiteFooter lang={lang} />
    </>
  );
}
