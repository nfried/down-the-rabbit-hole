import { useState, useEffect, useRef } from "react";
import { Figure, Investigation } from "../../Investigation";
import metadata from "./metadata";
import seasons from "./data/seasons.json";
import "./threes.css";

const data = Object.entries(seasons);
const original = new Set(seasons["2000"].map((t) => t.school));
const colors = [
  "#ad482b",
  "#415fa2",
  "#85568c",
  "#99701c",
  "#007987",
  "#b42555",
  "#5c7220",
];
const source = (year: string) =>
  "https://www.sports-reference.com/cbb/conferences/big-ten/men/" +
  year +
  ".html";
const label = (year: string) => Number(year) - 1 + "-" + year.slice(-2);
function summarize(share: boolean, fixed: boolean) {
  return data.map(([year, teams]) => {
    const rows = teams
      .filter((t) => !fixed || original.has(t.school))
      .map((t) => ({
        ...t,
        value: share ? (100 * t.threes) / t.shots : t.threes,
      }))
      .sort((a, b) => b.value - a.value);
    return {
      year,
      rows,
      mean: rows.reduce((sum, t) => sum + t.value, 0) / rows.length,
    };
  });
}

function Trends() {
  const [share, setShare] = useState(true);
  const [fixed, setFixed] = useState(false);
  const [index, setIndex] = useState(data.length - 1);
  const [pins, setPins] = useState<string[]>([]);
  const [preview, setPreview] = useState("");
  const svg = useRef<SVGSVGElement>(null);
  const [width, setWidth] = useState(680);
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) =>
      setWidth(Math.max(250, Math.round(entry.contentRect.width))),
    );
    observer.observe(svg.current!);
    return () => observer.disconnect();
  }, []);
  const series = summarize(share, fixed);
  const first = series[0],
    last = series[series.length - 1],
    current = series[index];
  const names = last.rows.map((t) => t.school);
  const active = preview && !pins.includes(preview) ? [...pins, preview] : pins;
  const format = (value: number) => value.toFixed(1) + (share ? "%" : "");
  const color = (school: string) =>
    colors[active.indexOf(school) % colors.length];
  const h = width < 500 ? 290 : 390;
  const x = (i: number) => 42 + ((width - 62) * i) / (series.length - 1);
  const y = (v: number) =>
    h - 32 - ((v - (share ? 10 : 5)) * (h - 52)) / (share ? 45 : 30);
  function selectYear(svg: SVGSVGElement, clientX: number) {
    const px = clientX - svg.getBoundingClientRect().left;
    setIndex(
      Math.max(
        0,
        Math.min(
          series.length - 1,
          Math.round(((px - 42) / (width - 62)) * (series.length - 1)),
        ),
      ),
    );
  }
  function line(name?: string) {
    const bold = !name || active.includes(name);
    const stroke = !name ? "#245442" : bold ? color(name) : "#8d9692";
    const values = series.map((t) =>
      name ? t.rows.find((r) => r.school === name)?.value : t.mean,
    );
    const points = values
      .map((v, i) => (v === undefined ? "" : x(i) + "," + y(v)))
      .join(" ");
    const v = values[index];
    return (
      <g key={name ?? "mean"} opacity={bold ? 1 : active.length ? 0.2 : 0.46}>
        {bold && <polyline points={points} stroke="#faf9f6" strokeWidth="6" />}
        <polyline
          points={points}
          stroke={stroke}
          strokeWidth={bold ? 3.2 : 1.3}
          strokeLinejoin="round"
        />
        {v !== undefined && (
          <circle
            cx={x(index)}
            cy={y(v)}
            r={bold ? 5 : 2.5}
            fill={stroke}
            stroke="#faf9f6"
          />
        )}
      </g>
    );
  }
  const toggle = (name: string) => {
    setPreview("");
    setPins(
      pins.includes(name) ? pins.filter((n) => n !== name) : [...pins, name],
    );
  };
  return (
    <Figure caption="Years on the axis mark season ends. Each thin line follows one school during its years in the Big Ten. The dark green line gives each team equal weight.">
      <div className="threes">
        <div className="three-controls">
          <label>
            Measure
            <select
              value={share ? "share" : "attempts"}
              onChange={(e) => setShare(e.target.value === "share")}
            >
              <option value="share">Share of field goal attempts</option>
              <option value="attempts">Three-point attempts per game</option>
            </select>
          </label>
          <label>
            Membership
            <select
              value={fixed ? "fixed" : "all"}
              onChange={(e) => {
                setFixed(e.target.value === "fixed");
                setPins([]);
                setPreview("");
              }}
            >
              <option value="all">Members each season</option>
              <option value="fixed">Same 11 schools throughout</option>
            </select>
          </label>
        </div>
        <div className="three-grid">
          <div>
            <div className="three-summary">
              <span>1999-00 to 2025-26</span>
              <h3>
                {format(first.mean)} &rarr; {format(last.mean)}
              </h3>
              <strong>
                +
                {share
                  ? (last.mean - first.mean).toFixed(1) + " percentage points"
                  : Math.round(100 * (last.mean / first.mean - 1)) +
                    "% in attempts per game"}
              </strong>
            </div>
            <div className="three-key">
              <b>Team average</b>
              {active.map((n) => (
                <button
                  key={n}
                  style={{ color: color(n) }}
                  onClick={() => toggle(n)}
                  aria-label={(pins.includes(n) ? "Remove " : "Add ") + n}
                >
                  {n} {pins.includes(n) ? "\u00d7" : ""}
                </button>
              ))}
            </div>
            <svg
              ref={svg}
              viewBox={`0 0 ${width} ${h}`}
              style={{ height: h, width: "100%", touchAction: "pan-y" }}
              fill="none"
              role="img"
              aria-label={`Team average by season, from ${format(first.mean)} to ${format(last.mean)}. Full values in season table below.`}
              onPointerMove={(e) => {
                if (e.pointerType === "mouse" || e.buttons)
                  selectYear(e.currentTarget, e.clientX);
              }}
              onPointerDown={(e) => selectYear(e.currentTarget, e.clientX)}
            >
              {Array.from(
                { length: share ? 10 : 7 },
                (_, i) => (share ? 10 : 5) + i * 5,
              ).map((v) => (
                <g key={v}>
                  <path
                    d={`M42 ${y(v)}H${width - 20}`}
                    stroke={share && v === 50 ? "#a04e2f" : "#d8dad3"}
                    strokeDasharray={share && v === 50 ? "5 4" : undefined}
                  />
                  <text x="35" textAnchor="end" y={y(v) + 4}>
                    {v}
                    {share ? "%" : ""}
                  </text>
                </g>
              ))}
              {series.map((s, i) =>
                (i % (width < 480 ? 10 : 5) === 0 && i < 25) || i === 26 ? (
                  <text key={s.year} x={x(i)} y={h - 7} textAnchor="middle">
                    {s.year}
                  </text>
                ) : null,
              )}
              <path
                stroke="#746857"
                strokeDasharray="4 4"
                d={`M${x(index)} 16V${h - 32}`}
              />
              {names.filter((n) => !active.includes(n)).map(line)}
              {line()}
              {active.map(line)}
            </svg>
            <label className="three-slider">
              Season <b>{label(current.year)}</b>
              <input
                type="range"
                min="0"
                max={series.length - 1}
                value={index}
                aria-valuetext={label(current.year)}
                onChange={(e) => setIndex(+e.target.value)}
              />
            </label>
            <div className="three-help">
              {share &&
                "The dashed horizontal line marks an equal split between twos and threes. "}
              Select schools in the ranking to compare their paths.{" "}
              <button
                onClick={() => {
                  setPins([]);
                  setPreview("");
                }}
              >
                Clear selection
              </button>
            </div>
            <details>
              <summary>Season averages and selected schools</summary>
              <div className="three-table">
                <table>
                  <thead>
                    <tr>
                      <th>Season</th>
                      <th>Mean</th>
                      {pins.map((n) => (
                        <th key={n}>{n}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {series.map((s) => (
                      <tr key={s.year}>
                        <th>{label(s.year)}</th>
                        <td>{format(s.mean)}</td>
                        {pins.map((n) => {
                          const r = s.rows.find((t) => t.school === n);
                          return <td key={n}>{r ? format(r.value) : "-"}</td>;
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </details>
          </div>
          <div className="three-rank">
            <div>
              <h3>{label(current.year)}</h3>
              <a href={source(current.year)}>Source</a>
            </div>
            <div className="three-mean" aria-live="polite">
              <b>Team average</b>
              <b>{format(current.mean)}</b>
            </div>
            {current.rows.map((t, i) => (
              <button
                key={t.school}
                aria-pressed={pins.includes(t.school)}
                onClick={() => toggle(t.school)}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") setPreview(t.school);
                }}
                onPointerLeave={() => setPreview("")}
                style={{
                  color: active.includes(t.school)
                    ? color(t.school)
                    : undefined,
                }}
              >
                <span>{i + 1}</span>
                <strong>{t.school}</strong>
                <b>{format(t.value)}</b>
              </button>
            ))}
          </div>
        </div>
      </div>
    </Figure>
  );
}

export default function Article() {
  return (
    <Investigation
      entry={metadata}
      methodology={
        <>
          <p>
            For each school, I divided three-point attempts per game by all
            field goal attempts per game. Both inputs are rounded to one decimal
            place, so the percentages are estimates. Free throws are excluded. A
            shot counts whether it went in or missed.
          </p>
          <p>
            Every school gets one vote in the season average. The supplied
            figures cover all games, including postseason play and overtime,
            without adjusting for pace. The fixed group includes the 11 schools
            present in every season of this sample.
          </p>
        </>
      }
      sources={
        <p>
          The supplied CSV and companion chart attribute the figures to Sports
          Reference&rsquo;s men&rsquo;s Big Ten season tables, from{" "}
          <a href={source("2000")}>1999-00</a> through{" "}
          <a href={source("2026")}>2025-26</a>. Each ranking links to its
          season. I matched all 344 records across the two files. The underlying
          game logs have not been independently verified.
        </p>
      }
    >
      <p>
        For 26 seasons, no Big Ten men&rsquo;s team in this dataset took more
        threes than twos. In 2025-26, three teams did. Wisconsin took an
        estimated 52.1% of its shots from beyond the arc, Nebraska 51.2% and
        Indiana 50.5%.
      </p>
      <p>
        Illinois nearly made it four. An estimated 49.8% of its attempts were
        threes.
      </p>
      <Trends />
      <h2>Northwestern was there early</h2>
      <p>
        Slide back to 2009-10 and select Northwestern. The Wildcats were already
        taking 48.8% of their shots from three. The average team that season
        took 36.0%. In fact, Northwestern led the league in three-point share in
        each of the first five seasons covered here.
      </p>
      <h2>What if the conference stayed the same?</h2>
      <p>
        The Big Ten grew from 11 teams in this sample to 18. Switch to the same
        11 schools throughout and the 2025-26 average rises from 41.8% to 43.0%.
        Even within that group, the share climbed more than 13 percentage points
        from 1999-00.
      </p>
      <p>
        That climb had long pauses. The conference average in 2023-24 was
        actually lower than in 2007-08. The last two seasons stand out even
        against a quarter century of change.
      </p>
    </Investigation>
  );
}
