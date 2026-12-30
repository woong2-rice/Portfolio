import { careers, careerUi } from "@/data/career-i18n";
import { site } from "@/data/site";
import { prefix, type Locale } from "@/lib/i18n";

// 화면에는 보이지 않고, 인쇄할 때만 나오는 A4 1장. 모양은 globals.css의 '인쇄' 부분에 있어요.
export function ResumeSheet({ lang }: { lang: Locale }) {
  const career = careers[lang];
  return (
    <div className={`resume-sheet rs-${lang}`}>
      <div className="rs-top">
        <p className="rs-name">
          {career.name} <span>{career.nameSub}</span>
        </p>
        <p className="rs-contact">
          {career.email}
          <br />
          {site.url.replace("https://", "")}
          {prefix(lang)}/career
        </p>
      </div>
      <p className="rs-lead">
        {career.lead}
        {careerUi.gap[lang]}
        {career.seeking}
      </p>

      <h2>{careerUi.sheetStrengths[lang]}</h2>
      <div className="rs-cols">
        {career.strengths.map((s) => (
          <div key={s.title}>
            <p>
              <b>{s.title}</b>
            </p>
            <p>{s.body}</p>
          </div>
        ))}
      </div>

      <h2>{careerUi.sheetExperience[lang]}</h2>
      {career.experience.flatMap((g) =>
        g.items.map((e) => (
          <div key={e.org} className="rs-row">
            <p className="rs-when">{e.when ?? (e.period.startsWith("20") ? e.period : `${g.year}년 ${e.period}`)}</p>
            <p>
              <b className="rs-org">{e.org}</b> {e.role}
              <br />
              {e.print}
            </p>
          </div>
        )),
      )}

      <h2>{careerUi.projects[lang]}</h2>
      {career.projects.map((p) => (
        <div key={p.id} className="rs-row">
          <p>
            <b>{p.name}</b>
          </p>
          <p>{p.print}</p>
        </div>
      ))}

      <h2>{careerUi.background[lang]}</h2>
      {career.background.map((b) => (
        <div key={b.label} className="rs-row">
          <p>{b.label}</p>
          <p>
            {b.lines.map((l) => (
              <span key={l} className="rs-line">
                {l}
              </span>
            ))}
          </p>
        </div>
      ))}
    </div>
  );
}
