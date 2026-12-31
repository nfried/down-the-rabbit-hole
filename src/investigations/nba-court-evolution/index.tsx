import { useState } from "react";
import { Investigation, Figure } from "../../Investigation";
import metadata from "./metadata";
import { courts, layers, type Layer, type Court } from "./courts";
import { Floor } from "./Floor";
import "./courts.css";
const available = (Object.keys(layers) as Layer[]).filter(
  (k) => k !== "broadcast",
);
function View({ court, visible }: { court: Court; visible: Layer[] }) {
  const marks = court.marks.filter(
    (m) =>
      visible.includes(m.kind) && (m.kind === "arena" || m.kind === "partner"),
  );
  const inside = marks.filter(
    (m) => m.x >= 0 && m.x <= 940 && m.y >= 0 && m.y <= 500,
  ).length;
  return (
    <div className="court-view">
      <h3>
        {court.season} &middot;{" "}
        {court.year >= 2007 && court.year < 2014 ? "Bobcats" : "Hornets"}
      </h3>
      <Floor key={court.year} court={court} visible={visible} />
      <div aria-live="polite" className="counts">
        <b>{inside}</b> in bounds <b>{marks.length - inside}</b> on apron
      </div>
      <details className="mb-4">
        <summary className="cursor-pointer text-pine">
          Visible labels by layer
        </summary>
        <dl>
          {available
            .filter((k) => k !== "floor" && visible.includes(k))
            .map((k) => {
              const labels = court.marks
                .filter((m) => m.kind === k)
                .map((m) => m.label);
              return (
                <div key={k}>
                  <dt className="font-semibold">{layers[k]}</dt>
                  <dd>
                    {k === "team" ? "Center emblem. " : ""}
                    {[...new Set(labels)]
                      .map(
                        (label) =>
                          label +
                          " (" +
                          labels.filter((t) => t === label).length +
                          ")",
                      )
                      .join(", ") || "None drawn"}
                  </dd>
                </div>
              );
            })}
        </dl>
        {visible.every((k) => k === "floor") && "All label layers are hidden."}
      </details>
      <p>
        {court.note}{" "}
        <a href={court.source} aria-label={"Reference for " + court.season}>
          Reference
        </a>
      </p>
    </div>
  );
}
function Explorer() {
  const [selected, setSelected] = useState(1);
  const [compare, setCompare] = useState<number | null>(null);
  const [visible, setVisible] = useState<Layer[]>(available);
  return (
    <Figure caption="Counts cover visible arena names and other sponsors in these diagrams only. The apron is the strip outside the playing lines. A zero means no such marks are shown.">
      <div className="courts">
        <fieldset>
          <legend>Choose a Charlotte floor</legend>
          <div className="seasons">
            {courts.map((c, i) => (
              <button
                key={c.year}
                aria-pressed={selected === i}
                onClick={() => {
                  if (i === compare) setCompare(selected);
                  setSelected(i);
                }}
              >
                {c.season}
              </button>
            ))}
          </div>
        </fieldset>
        <div className="compare-row">
          <label>
            Compare with{" "}
            <select
              value={compare ?? ""}
              onChange={(e) =>
                setCompare(
                  e.target.value === "" ? null : Number(e.target.value),
                )
              }
            >
              <option value="">Single court</option>
              {courts.map((c, i) => (
                <option disabled={selected === i} key={c.year} value={i}>
                  {c.season}
                </option>
              ))}
            </select>
          </label>
          <button
            onClick={() => {
              setSelected(2);
              setCompare(3);
              setVisible(available);
            }}
          >
            Compare the Bobcats floors
          </button>
        </div>
        <div className={compare === null ? "single" : "paired"}>
          <View court={courts[selected]} visible={visible} />
          {compare !== null && (
            <View court={courts[compare]} visible={visible} />
          )}
        </div>
        <fieldset>
          <legend>Show on the floor</legend>
          <div className="layer-list">
            {available.map((k) => (
              <label key={k}>
                <input
                  type="checkbox"
                  checked={visible.includes(k)}
                  onChange={() =>
                    setVisible(
                      visible.includes(k)
                        ? visible.filter((x) => x !== k)
                        : [...visible, k],
                    )
                  }
                />
                {layers[k]}
              </label>
            ))}
          </div>
        </fieldset>
        <div className="presets">
          <button onClick={() => setVisible(["floor", "arena", "partner"])}>
            Isolate venue and sponsor marks
          </button>
          <button onClick={() => setVisible(available)}>Show all</button>
        </div>
        <small>
          Broadcast ads are unverified and excluded from every view.
        </small>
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
            I drew each floor on the same 94-by-50-foot grid. The lettering and
            emblems are shorthand for the graphics in each reference. Positions,
            color and scale are approximate. These drawings cannot measure the
            percentage of floor covered by advertising.
          </p>
          <p>
            I count each repeated venue name or sponsor separately. A building
            name can appear without a corporate sponsor, as in the Charlotte
            Coliseum example. Team names, team websites and NBA marks are
            excluded. The counts describe selected designs and cannot establish
            when a mark first appeared.
          </p>
        </>
      }
      sources={
        <p>
          The early floors follow the{" "}
          <a href={courts[0].source}>Bring Back the Buzz gallery</a>. The four
          2007 to 2014 examples link to individual reconstructions by Kodrinsky.
          For 2020 I used the{" "}
          <a href={courts[6].source}>primary court reveal</a>. The{" "}
          <a href="https://www.nba.com/hornets/hornets-unveil-city-edition-court-design-2020-21-season">
            City Edition floor
          </a>{" "}
          is a separate design.
        </p>
      }
    >
      <p>
        Try looking at the 1997 floor first. There are basketballs at the
        free-throw lines and a purple trail curling across midcourt. Now hide
        the team artwork. How much of that bustle came from advertising?
      </p>
      <Explorer />
      <h2>Two names on the hardwood</h2>
      <p>
        Compare the Bobcats floors from 2007 and 2008. The team already had its
        web address around the edges. In the later drawing, the words Time
        Warner Cable Arena sit well inside the sidelines, once on either side of
        midcourt.
      </p>
      <p>
        The{" "}
        <a href="https://www.nexttv.com/news/charlotte-bobcats-tip-fsn-south-time-warner-cable-27757">
          naming agreement
        </a>{" "}
        helps explain the change. The drawings narrow down where to look in game
        footage. They don&rsquo;t tell us the first night those letters were
        there.
      </p>
      <h2>What counts as the court?</h2>
      <p>
        In 2014, Charlotte brought back the Hornets name. Its{" "}
        <a href="https://www.nba.com/hornets/charlotte-hornets-unveil-new-court">
          court announcement
        </a>{" "}
        describes two arena names and a pair of Novant Health marks by the
        benches. Count the entire floor and you get four placements. Stop at the
        sideline and you get two.
      </p>
      <h2>What did I see on TV?</h2>
      <p>
        The Spurs game that started this question is still an open case. To
        separate paint from broadcast graphics, I need a dated frame and an
        independent view of the same floor, ideally at the same moment. Until
        then, the 2025-26 broadcast stays out of the comparison.
      </p>
    </Investigation>
  );
}
