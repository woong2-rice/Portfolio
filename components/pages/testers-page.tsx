import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { ui } from "@/data/site";
import { testerApps, type TesterApp } from "@/data/testers";
import { getProject, type Project } from "@/data/projects";
import { prefix, type Locale } from "@/lib/i18n";
import { SiteFooter } from "@/components/site-footer";
import { Device } from "@/components/project-screen";
import { Tilt } from "@/components/device/tilt";
import { IphoneFrame } from "@/components/device/iphone-frame";
import { buttonVariants } from "@/components/ui/button";
import { TesterSteps, type StepView } from "@/components/testers/tester-steps";

const fallbackColor = { field: "#1d1d1f", ink: "#f5f5f7", accent: "#f5f5f7", soft: "#2a2a2d" };

// 플레이스토어 비공개 테스터 모집. 작품 상세 페이지처럼 그 앱의 색 위에서,
// 아래로 내리면서 한 단계씩 따라오게 만든 안내 페이지예요.
export function TestersPage({ lang }: { lang: Locale }) {
  return (
    <>
      {testerApps.map((app, i) => (
        <AppGuide key={app.name} app={app} lang={lang} index={i} />
      ))}
      <SiteFooter lang={lang} />
    </>
  );
}

function AppGuide({ app, lang, index }: { app: TesterApp; lang: Locale; index: number }) {
  const t = ui.testers;
  const p: Project | undefined = app.projectId ? getProject(app.projectId) : undefined;
  const name = p?.name[lang] ?? app.name;
  const color = p?.color ?? fallbackColor;
  const released = app.status === "released";
  const key = app.projectId ?? `app-${index}`;
  // 첫 앱의 제목이 페이지의 h1
  const Heading = index === 0 ? "h1" : "h2";
  const groupName = app.groupUrl.split("/").filter(Boolean).pop() ?? name;

  const hrefs = [app.groupUrl, app.testingUrl, app.storeUrl];
  const kinds = ["group", "testing", "store"] as const;
  const mockTitles = [groupName, name, name];
  const steps: StepView[] = t.steps.map((s, i) => ({
    id: `${key}-step-${i + 1}`,
    title: s.title[lang],
    body: s.body[lang],
    note: "note" in s ? s.note?.[lang] : undefined,
    action: s.action[lang],
    href: hrefs[i],
    tap: s.tap[lang],
    screen: s.screen[lang],
    mockTitle: mockTitles[i],
    kind: kinds[i],
  }));

  const rooms = p?.features.slice(1, 4).filter((f) => f.shot) ?? [];

  return (
    <>
      {/* 첫 화면: 앱의 색 위에 제목, 한 문장, 따라가기 버튼, 오른쪽에 앱 화면 */}
      <section
        aria-labelledby={`${key}-title`}
        className="frame grid min-h-[calc(100svh-4rem)] items-center gap-12 py-16 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-[6%]"
        style={{ backgroundColor: color.field, color: color.ink }}
      >
        <div className="lg:pl-[6%]">
          <Heading id={`${key}-title`} data-r className="display max-w-[18ch]">
            {t.heroTitle[lang].replace("{app}", name)}
          </Heading>
          <p data-r style={{ ["--d" as string]: 2 }} className="lead mt-6 max-w-[34ch]">
            {released ? t.releasedBody[lang] : t.heroBody[lang]}
          </p>
          <div data-r style={{ ["--d" as string]: 3 }} className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            {released ? (
              <a
                href={app.storeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonVariants({ size: "lg" })}
                style={{ ["--btn-bg" as string]: color.accent, ["--btn-ink" as string]: color.field }}
              >
                {t.steps[2].action[lang]} <ArrowUpRight aria-hidden />
              </a>
            ) : (
              <a
                href={`#${steps[0].id}`}
                className={buttonVariants({ size: "lg" })}
                style={{ ["--btn-bg" as string]: color.accent, ["--btn-ink" as string]: color.field }}
              >
                {t.start[lang]} <ArrowDown aria-hidden />
              </a>
            )}
            <p className="text-[0.9375rem]">{t.needs[lang]}</p>
          </div>
        </div>
        {p && (
          <div data-r style={{ ["--d" as string]: 2 }} className="flex justify-center">
            <Tilt className="w-[min(68vw,20rem)] lg:w-[min(24vw,calc(76svh*9/19.5))]">
              <Device kind="phone" screen={p.screen} lang={lang} priority={index === 0} sizes="(min-width:1024px) 26vw, 68vw" />
            </Tilt>
          </div>
        )}
      </section>

      {!released && (
        <>
          <TesterSteps
            storageKey={`testers:${key}`}
            steps={steps}
            color={color}
            heading={t.stepsTitle[lang]}
            headingId={`${key}-steps`}
            progress={t.progress[lang]}
            markDone={t.markDone[lang]}
            markUndo={t.markUndo[lang]}
            markUndoLabel={t.markUndoLabel[lang]}
            account={t.account[lang]}
          />

          {/* 그다음: 14일 동안 남겨 두기. 오른쪽에 앱 안의 방들 */}
          <section aria-labelledby={`${key}-stay`} className="frame bg-surface py-[clamp(6rem,10vw,9rem)]">
            <div className="mx-auto grid max-w-[72rem] items-center gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-[8%]">
              <div>
                <h2 id={`${key}-stay`} data-r className="head">
                  {t.stayTitle[lang]}
                </h2>
                <p data-r style={{ ["--d" as string]: 1 }} className="mt-6 max-w-[40ch] text-[1.0625rem] leading-relaxed">
                  {t.stayBody[lang]}
                </p>
                <Link
                  data-r
                  style={{ ["--d" as string]: 2 }}
                  href={`${prefix(lang)}/feedback`}
                  className="mt-8 inline-block text-[1.0625rem] font-semibold underline underline-offset-4"
                >
                  {t.feedback[lang]} →
                </Link>
              </div>
              {rooms.length > 0 && (
                <ul className="grid grid-cols-3 gap-3">
                  {rooms.map((f, i) => (
                    <li key={f.title.en} data-r style={{ ["--d" as string]: i + 1 }} className="h-[clamp(14rem,32vw,24rem)] overflow-hidden">
                      <IphoneFrame>
                        <Image
                          src={f.shot!.src}
                          alt={f.shot!.alt[lang]}
                          width={f.shot!.width}
                          height={f.shot!.height}
                          sizes="(min-width: 768px) 16vw, 30vw"
                          className="h-full w-full object-cover object-top"
                        />
                      </IphoneFrame>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>

          {/* 잘 안 될 때 */}
          <section aria-labelledby={`${key}-help`} className="frame py-[clamp(6rem,10vw,9rem)]">
            <div className="mx-auto grid max-w-[72rem] gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-[8%]">
              <h2 id={`${key}-help`} data-r className="head">
                {t.helpTitle[lang]}
              </h2>
              <dl className="grid gap-10">
                {t.help.map((h, i) => (
                  <div key={h.q.en} data-r style={{ ["--d" as string]: i + 1 }}>
                    <dt className="text-[1.25rem] font-bold tracking-[-0.02em]">{h.q[lang]}</dt>
                    <dd className="mt-3 max-w-[48ch] text-[1.0625rem] leading-relaxed">
                      {h.a[lang]}
                      {"link" in h && p?.url && (
                        <>
                          {" "}
                          <a href={p.url} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4">
                            {h.link?.[lang]}
                          </a>
                        </>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>
        </>
      )}
    </>
  );
}
