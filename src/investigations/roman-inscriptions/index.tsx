import { useState } from "react";
import { Figure, Investigation } from "../../Investigation";
import metadata from "./metadata";
import evidence from "./evidence.json";
import "./inscriptions.css";

const edh = "https://edh.ub.uni-heidelberg.de/edh/inschrift/";
const release = "https://zenodo.org/records/7072337";
const loader =
  "https://github.com/google-deepmind/predictingthepast/blob/8b48686423fb68dc0f1e21476669c1b10bfddd57/train/dataloader.py#L162-L174";
const fmt = (value: number) => value.toLocaleString("en-US");
const phrases = [
  "templum a solo de suo voto aedificaverunt",
  "salute L Annioleni Albani voto fecit",
  "cur r p castelli Biracsaccarensium",
];
const findings = [
  "The two readings share a pledge to build a temple from the ground up. One begins Cer and the other Cereri. Those differences survive normalization. This is the pair that spans training and testing.",
  "Both versions name Annioleni Albani. The opening spellings differ. One ID belongs to validation, the other to training. Neither belongs to the test group.",
  "The versions share a reference to the Biracsaccarensium community. Both IDs fall in the test group, so this pair alone cannot carry a reading from training into testing.",
];
function PairReader() {
  const [index, select] = useState(0);
  const pair = evidence.cases[index];
  const [a, b] = pair.sides;
  const [lat, lon] = a.coords;
  const dx = (b.coords[1] - lon) * Math.cos((lat * Math.PI) / 180);
  const rise = ((b.coords[0] - lat) / dx) * 420;
  return (
    <Figure caption="North is up. The diagram connects the coordinates in the 2022 export. All three pairs share these two catalogue points. The line represents separation, not a journey.">
      <div className="epigraphy">
        <div
          className="choices"
          role="group"
          aria-label="Choose a candidate pair"
        >
          {evidence.cases.map((c, i) => (
            <button
              key={c.title}
              aria-pressed={index === i}
              onClick={() => select(i)}
            >
              {c.title}
            </button>
          ))}
        </div>
        <svg
          viewBox="0 0 600 152"
          role="img"
          aria-label={
            a.place + " to " + b.place + ", " + pair.km + " kilometres apart"
          }
        >
          {[30, 60, 90, 120].map((y) => (
            <path key={y} d={"M10 " + y + "H590"} stroke="#dad9ce" />
          ))}
          {Array.from({ length: 10 }, (_, i) => (
            <path
              key={i}
              d={"M" + (30 + 60 * i) + " 10v132"}
              stroke="#dad9ce"
            />
          ))}
          <path
            d={`M90 103L510 ${103 - rise}`}
            stroke="#8d5843"
            strokeWidth="2"
            strokeDasharray="5 4"
          />
          <circle cx="90" cy="103" r="8" fill="#245442" />
          <circle cx="510" cy={103 - rise} r="8" fill="#a24d2e" />
          <g textAnchor="middle" fontSize="20" fontWeight="600">
            <text x="90" y="84" fill="#245442">
              Aradi
            </text>
            <text x="510" y={135 - rise} fill="#984529">
              El Fahs
            </text>
            <rect x="241" y="56" width="118" height="38" fill="#faf9f6" />
            <text x="300" y="82" fontSize="25">
              {pair.km} km
            </text>
          </g>
        </svg>
        <div className="editions">
          {pair.sides.map((side, i) => {
            const [before, after] = side.text.split(phrases[index]);
            return (
              <div key={side.id}>
                <div className="folio">
                  {i ? "B" : "A"} &middot; {side.reference}
                </div>
                <h3>{side.place}</h3>
                <div className="folio">{side.edcs}</div>
                <blockquote lang="la">
                  {before}
                  <mark>{phrases[index]}</mark>
                  {after}
                </blockquote>
                <div className="partition">
                  <span>
                    {i ? (
                      side.record
                    ) : (
                      <a href={edh + side.record}>{side.record}</a>
                    )}
                    <br />
                    LED {side.id}
                  </span>
                  <b>{side.group}</b>
                </div>
              </div>
            );
          })}
        </div>
        <p aria-live="polite">{findings[index]}</p>
        <small>
          Highlighted words are a shared passage. Underscores follow the
          released texts. The left or first reading comes from Heidelberg,
          linked here by publication reference.
        </small>
      </div>
    </Figure>
  );
}
const rules = [
  ["literal", "Verbatim", "Compare each full text field exactly as released."],
  [
    "letters",
    "Letters only",
    "Lowercase both readings and keep only the letters a through z, removing spaces, punctuation and gap markers.",
  ],
  [
    "latin",
    "Latin variants",
    "Start with letters only, then treat V as U and J as I.",
  ],
] as const;
function Matches() {
  const [selected, set] = useState(2);
  const [key, , note] = rules[selected];
  const { records, pairs } = evidence.results[key];
  const total = evidence.groups.Test;
  return (
    <Figure caption="Each square represents one test ID. The grid groups matches first for readability. A test ID can match several training IDs.">
      <div className="epigraphy">
        <div role="group" aria-label="Text comparison rule" className="choices">
          {rules.map(([k, title], i) => (
            <button
              key={k}
              aria-pressed={selected === i}
              onClick={() => set(i)}
            >
              {title}
            </button>
          ))}
        </div>
        <p>{note}</p>
        <div className="match-total" aria-live="polite">
          <h3>
            {records} of {fmt(total)} test IDs
          </h3>
          <span>
            {((100 * records) / total).toFixed(2)}% &middot; {pairs} matching
            pairs
          </span>
        </div>
        <svg viewBox="0 0 1250 360" aria-hidden="true">
          <defs>
            <pattern
              id="inscription-dot"
              width="5"
              height="5"
              patternUnits="userSpaceOnUse"
            >
              <rect width="3.7" height="3.7" fill="#c8cbc0" />
            </pattern>
            <pattern
              id="match-dot"
              width="5"
              height="5"
              patternUnits="userSpaceOnUse"
            >
              <rect width="4.4" height="4.4" fill="#9b4221" />
            </pattern>
          </defs>
          <path d="M0 0H1250V355H1200V360H0Z" fill="url(#inscription-dot)" />
          <rect width={records * 5} height="5" fill="url(#match-dot)" />
        </svg>
        <small>
          Rust marks test IDs with at least one training match. These are text
          matches. How many represent the same physical object remains unknown.
        </small>
      </div>
    </Figure>
  );
}
const flags = [
  {
    name: "Temple of Minerva",
    detail:
      "The dedication names Apisa Minus, associated with the Bou Arada region. A community name is a clue to origin, though stone can travel.",
    distance: 183,
  },
  {
    name: "Epitaph of Aufidia",
    detail:
      "The catalogue gives a tentative locality. The findspot remains uncertain.",
    distance: 179,
  },
  {
    name: "Epitaph of Perellia Fortunata",
    detail:
      "The same tentative locality appears here. The two epitaphs share that uncertainty.",
    distance: 179,
  },
];
function CityCount() {
  const [excluded, change] = useState<number[]>([0, 1, 2]);
  return (
    <Figure caption="Sensitivity test based on my earlier reconstruction of the five-kilometre selection. Distances are approximate discrepancies reported in the audit. The squares represent records, not their positions.">
      <div className="epigraphy city-count">
        <div className="folio">Thelepte &middot; Five-kilometre radius</div>
        <div className="match-total" aria-live="polite">
          <h3>{10 - excluded.length} of 10 records retained</h3>
          <span>
            {excluded.length
              ? excluded.length * 10 + "% fewer"
              : "Original selection"}
          </span>
        </div>
        <div className="tally" aria-hidden="true">
          {Array.from({ length: 10 }, (_, i) => (
            <i key={i} className={excluded.includes(i - 7) ? "removed" : ""} />
          ))}
        </div>
        <fieldset>
          <legend>Choose which records to set aside</legend>
          {flags.map((f, i) => (
            <label key={f.name}>
              <input
                type="checkbox"
                checked={excluded.includes(i)}
                onChange={() =>
                  change(
                    excluded.includes(i)
                      ? excluded.filter((n) => n !== i)
                      : [...excluded, i],
                  )
                }
              />
              <span>
                <b>{f.name}</b> &middot; {f.distance} km
                <small>{f.detail}</small>
              </span>
            </label>
          ))}
        </fieldset>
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
            I matched the 157 IDs in an earlier Aradi audit to the September
            2022 Clauss-Slaby export. For each candidate I checked the
            publication references, compared the Latin readings and measured the
            great-circle distance between database points. The Ceres and
            Caelestis links follow the concordance in my earlier audit. I have
            not rechecked the original objects. The imperial pairing remains a
            candidate. The Thelepte example uses the earlier audit's recorded
            selection. Its three exclusions are hypothetical. I did not repeat
            the spatial query for this revision.
          </p>
          <p>
            I applied the default Aeneas ID rule to all {fmt(evidence.total)}{" "}
            released rows. IDs ending in 3 go to testing, 4 to validation and
            the rest to training. That yields {fmt(evidence.groups.Training)}{" "}
            training, {fmt(evidence.groups.Validation)} validation and{" "}
            {fmt(evidence.groups.Test)} test IDs. I excluded empty comparison
            strings. This audit precedes task-specific filters, including
            minimum text length. I did not run the model.
          </p>
        </>
      }
      sources={
        <>
          <p>
            <a href={release}>SDAM&rsquo;s 2022 EDCS export</a> supplies the
            coordinates and publication references. The Heidelberg records
            linked above provide independent catalogue entries. AE and CIL refer
            to two publication series,{" "}
            <i>L&rsquo;Ann&eacute;e &eacute;pigraphique</i> and{" "}
            <i>Corpus Inscriptionum Latinarum</i>.
          </p>
          <p>
            For Aeneas I used the{" "}
            <a href="https://www.nature.com/articles/s41586-025-09292-5">
              Nature paper
            </a>
            , the{" "}
            <a href="https://github.com/google-deepmind/predictingthepast">
              released Latin Epigraphic Dataset (LED)
            </a>{" "}
            and the <a href={loader}>default split function</a>.
          </p>
        </>
      }
    >
      <div className="roman-copy">
        <p>
          Somewhere in what is now Tunisia, two people named Pudens and Iulia
          helped build a temple to the goddess Ceres. The Latin inscription
          commemorating their gift says they built it from the ground up, in
          fulfilment of a vow.
        </p>
        <p>
          It&rsquo;s the sort of detail that made me want to put Roman
          inscriptions on a map. A gravestone might tell you what someone did
          for a living. A dedication like this one might tell you who paid for a
          building and which god the community honoured. Put enough of those
          stories together and you can start asking how life differed from one
          town to the next.
        </p>
        <p>But where, exactly, should I put that temple?</p>
        <h2>From a stone to a spreadsheet</h2>
        <p>
          My starting point was a{" "}
          <a href={release}>
            public download of 537,262 Latin inscription records
          </a>
          . In September 2022, researchers at the Social Dynamics in the Ancient
          Mediterranean project collected and cleaned entries from the
          Epigraphic Database Clauss-Slaby, usually shortened to EDCS. That
          snapshot is the version I used here.
        </p>
        <p>
          What I got was a collection of scholars&rsquo; readings. Imagine a
          researcher finding a damaged stone, copying the letters that survive
          and publishing a description of where it turned up. A later editor
          might expand an abbreviation or suggest what the missing letters said.
          The database brings those readings together with references to the
          publications and, where available, coordinates.
        </p>
        <p>
          Here&rsquo;s what that looks like for the dedication to Ceres.
          I&rsquo;ve pulled out five fields from one entry.
        </p>
        <figure className="record-example">
          <figcaption>One record from the 2022 EDCS download</figcaption>
          <dl>
            <dt>Record number</dt>
            <dd>EDCS-16700085</dd>
            <dt>Latin excerpt</dt>
            <dd lang="la">
              <i>templum a solo de suo / voto aedificaverunt</i>
            </dd>
            <dt>Publication</dt>
            <dd>AE 1904, 58</dd>
            <dt>Place</dt>
            <dd>Sidi Jdidi / Aradi</dd>
            <dt>Coordinates</dt>
            <dd>36.3510552&deg; N, 9.6241481&deg; E</dd>
          </dl>
        </figure>
        <p>
          The slash marks a line break on the inscription. The publication field
          points to entry 58 in the 1904 volume of{" "}
          <i>L&rsquo;Ann&eacute;e &eacute;pigraphique</i>, an annual catalogue
          of inscriptions. That&rsquo;s the date on a modern reference. The
          temple is much older.
        </p>
        <p>
          To draw a dot, I needed only the last line. To work out whether the
          dot belonged there, I needed the rest.
        </p>
        <h2>One point in Tunisia, 157 records</h2>
        <p>
          When I looked up the coordinates of the Ceres dedication, I found{" "}
          {evidence.sample - 1} other entries at precisely the same point. All
          carried the same place label, Sidi Jdidi / Aradi. A single pin could
          stand in for a town when nobody knows the exact spot where a stone was
          found. So I started checking the publication numbers against a second
          collection, the Epigraphic Database Heidelberg.
        </p>
        <p>
          Two entries took me across a national border. The Clauss-Slaby
          download placed entries 124 and 125 from the 1940 volume of the same
          annual catalogue at that point in Tunisia. Heidelberg lists{" "}
          <a href={edh + "HD020967"}>124</a> and{" "}
          <a href={edh + "HD020970"}>125</a> at Bourada in Algeria.
        </p>
        <p>
          That left me with two questions. What happens when researchers use
          those coordinates to decide which town an inscription belongs to? And
          what happens if two scholars publish the same stone and a database
          gives each reading a separate number?
        </p>
        <h2>When a map pin becomes evidence</h2>
        <p>
          A{" "}
          <a href="https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0269869">
            2022 study in <i>PLOS ONE</i>
          </a>{" "}
          used inscriptions to investigate how work was divided among Roman
          cities. To decide which inscriptions belonged to a city, the
          researchers drew a circle five kilometres around it. A record just
          inside the circle could contribute evidence about local occupations.
          One just outside would disappear from that city&rsquo;s sample.
        </p>
        <p>
          The authors worked with{" "}
          <a href="https://zenodo.org/records/5776109">LIRE 1.2</a>, a
          collection of Latin inscriptions released in 2021. It predates the
          download I started with. To check the effect of place assignments on
          their method, I used their data and repeated the five-kilometre search
          around Thelepte, a different Roman town in present-day Tunisia.
        </p>
        <p>
          In my earlier audit I counted ten records inside that circle. Three
          stood out. One commemorated a temple to Minerva and named a community
          associated with a place roughly 183 kilometres away. The other two
          were epitaphs, the words written in memory of people who had died.
          Their possible origins were almost as far away, but much less certain.
        </p>
      </div>
      <CityCount />
      <div className="roman-copy">
        <p>
          Start with the temple alone. Setting it aside takes the count from ten
          to nine. The two epitaphs make the difference between a 10% drop and a
          30% drop, and their origins are the least certain.
        </p>
        <p>
          Those are my counts from the earlier audit. The paper didn&rsquo;t
          report a 30% error. I haven&rsquo;t established whether any of these
          three texts contributed an occupational term to the analysis or
          changed the authors&rsquo; conclusions.
        </p>
        <h2>How one inscription became two records</h2>
        <p>
          That still left the temple of Ceres. The names Pudens and Iulia
          appeared in another entry, followed by the same long phrase about
          building a temple from the ground up. The two database pins were 25.7
          kilometres apart. I followed the citations.
        </p>
        <p>
          One entry cited AE 1904, 58, the reference we saw at the start. The
          other cited inscription 23859 in volume eight of a second collection,
          the <i>Corpus Inscriptionum Latinarum</i> (CIL). My earlier audit
          traced both readings back to the same find in{" "}
          <a href="https://books.google.com/books?id=ZPH4rOAi2V4C&pg=PA563">
            Gauckler&rsquo;s 1903 report
          </a>{" "}
          near Oued Remil.
        </p>
        <p>
          The neighbouring inscription gave me another way to check. My notes
          from Gauckler place a dedication to Caelestis near kilometre 38.2 of
          the railway and the Ceres find nearby. The two appear together, in the
          same order, in both catalogues.
        </p>
        <div className="concordance">
          <table>
            <caption>Two finds in one report, each catalogued twice</caption>
            <thead>
              <tr>
                <th>Dedication</th>
                <th>AE 1904</th>
                <th>CIL VIII</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th>Caelestis</th>
                <td>57</td>
                <td>23858</td>
              </tr>
              <tr>
                <th>Ceres</th>
                <td>58</td>
                <td>23859</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          That combination of wording, find context and publication history is
          why I treated each pair as two editions of one inscription. A search
          for identical text would have missed both. A search around either map
          pin would have missed the other edition.
        </p>
        <h2>One reading to learn from, another to be tested on</h2>
        <p>
          Suppose part of a stone has broken away. Could a computer suggest what
          once filled the gap? Google DeepMind and its collaborators built an AI
          system called{" "}
          <a href="https://www.nature.com/articles/s41586-025-09292-5">
            Aeneas
          </a>{" "}
          to help historians answer questions like that. I followed the
          catalogue numbers into the collection of texts they released, the
          Latin Epigraphic Dataset (LED). The researchers describe removing
          duplicates before dividing their material. That matters because a test
          is supposed to measure how well the model handles unfamiliar
          inscriptions. I found both readings of the Ceres dedication in the
          release.
        </p>
        <p>
          The Heidelberg reading has ID <b>201095</b>. Under the published
          default rule it goes into training. The parallel reading has ID{" "}
          <b>24501013</b>. Its last digit sends it to the test set. If both
          entries passed the later training and evaluation filters, the model
          could be tested on a reading of an inscription it had already
          encountered. Compare the passages in gold, then try the other two
          cases.
        </p>
      </div>
      <PairReader />
      <div className="roman-copy">
        <p>
          Only Ceres crosses directly from training to testing among these three
          pairs. Caelestis links training and validation. Both versions of the
          imperial dedication fall in testing. The same cataloguing problem has
          different consequences depending on where the records land.
        </p>
        <h2>How often does the wording repeat?</h2>
        <p>
          I compared each of the 17,990 test texts with all 144,265 training
          texts in the default split. Even without changing a letter, 105 test
          records had a match. Try removing punctuation and treating Latin
          spelling variants alike.
        </p>
      </div>
      <Matches />
      <div className="roman-copy">
        <p>
          The 173 matches under the most permissive rule include the 105
          verbatim matches. They still miss Ceres. And two separate stones can
          carry exactly the same formula. That makes 0.96% a measure of textual
          overlap, not an estimate of how much the model&rsquo;s scores changed.
        </p>
        <p>
          For Thelepte, I needed to know why a particular inscription belonged
          inside a circle. For Aeneas, I needed to know whether two readings
          belonged to the same stone. In both cases, the answer lay in a part of
          the record that the calculation couldn&rsquo;t settle on its own. I
          had to follow the publication trail back to the find.
        </p>
      </div>
    </Investigation>
  );
}
