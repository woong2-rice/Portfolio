import { career } from "@/data/career";
import { site } from "@/data/site";

// 화면에는 보이지 않고, 인쇄할 때만 나오는 A4 1장. 모양은 globals.css의 '인쇄' 부분에 있어요.
export function ResumeSheet() {
  return (
    <div className="resume-sheet">
      <div className="rs-top">
        <p className="rs-name">
          {career.name} <span>{career.nameEn}</span>
        </p>
        <p className="rs-contact">
          {career.email}
          <br />
          {site.url.replace("https://", "")}/career
        </p>
      </div>
      <p className="rs-lead">
        {career.lead} {career.seeking}
      </p>

      <h2>할 수 있는 일</h2>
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

      <h2>경험</h2>
      {career.experience.flatMap((g) =>
        g.items.map((e) => (
          <div key={e.org} className="rs-row">
            <p className="rs-when">{e.period.startsWith("20") ? e.period : `${g.year}년 ${e.period}`}</p>
            <p>
              <b className="rs-org">{e.org}</b> {e.role}
              <br />
              {e.print}
            </p>
          </div>
        )),
      )}

      <h2>직접 해 본 프로젝트</h2>
      {career.projects.map((p) => (
        <div key={p.id} className="rs-row">
          <p>
            <b>{p.name}</b>
          </p>
          <p>{p.print}</p>
        </div>
      ))}

      <h2>학력과 자격</h2>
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
