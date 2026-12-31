const gallery =
  "https://bringbackthebuzz.net/2018/08/06/evolution-of-the-court-for-30-years-of-charlotte-nba/";
const archive = "https://www.flickr.com/photos/8179152@N02/";
export const layers = {
  floor: "Floor & lines",
  team: "Team artwork",
  league: "League",
  arena: "Arena names",
  partner: "Other sponsors",
  broadcast: "Broadcast ads",
};
export type Layer = keyof typeof layers;
export type Mark = {
  kind: Exclude<Layer, "floor" | "broadcast">;
  x: number;
  y: number;
  label: string;
  rotation?: number;
};
export interface Court {
  season: string;
  year: number;
  note: string;
  source: string;
  marks: Mark[];
}
function pair(
  kind: Mark["kind"],
  label: string,
  x: number,
  y: number,
  rotation = 0,
): Mark[] {
  return [
    { kind, label, x, y, rotation },
    { kind, label, x: 940 - x, y: 500 - y, rotation },
  ];
}
function ends(label: string, kind: Mark["kind"] = "team") {
  return pair(kind, label, -30, 250, -90).map((m, i) => ({
    ...m,
    rotation: i ? 90 : -90,
  }));
}
function sides(kind: Mark["kind"], label: string, x: number): Mark[] {
  return [-22, 522].map((y) => ({ kind, label, x, y }));
}
const nba = sides("league", "NBA", 470);
const bobcats = ends("CHARLOTTE BOBCATS");
const cable = "Time Warner Cable Arena";
export const courts: Court[] = [
  {
    year: 1988,
    season: "1988-92",
    source: gallery,
    note: "Look for the four small team wordmarks between the arcs. The center mark barely fills the jump circle.",
    marks: [
      ...pair("team", "Charlotte", 355, 405),
      ...pair("team", "Hornets", 585, 405),
    ].map((m) => ({ ...m, rotation: m.y < 250 ? 180 : 0 })),
  },
  {
    year: 1997,
    season: "1997-98",
    source: gallery,
    note: "Basketballs fill the free-throw circles. A sweeping trail links the center design to the sideline. Both venue names are on the apron.",
    marks: [
      ...ends("Charlotte Coliseum", "arena"),
      ...sides("team", "HORNETS", 470),
    ],
  },
  {
    year: 2007,
    season: "2007-08",
    source: archive + "13095937355/",
    note: "The Bobcats put their web address near all four corners. The apron blends into the floor.",
    marks: [
      ...bobcats,
      ...nba,
      ...sides("team", "Bobcats.com", 80),
      ...sides("team", "Bobcats.com", 860),
    ],
  },
  {
    year: 2008,
    season: "2008-09",
    source: archive + "13096237043/",
    note: "Two arena names enter the playing area in this sample. Look above the center mark on the right and below it on the left.",
    marks: [
      ...bobcats,
      ...nba,
      ...sides("team", "Bobcats.com", 80),
      ...sides("league", "NBA.com", 860),
      ...pair("arena", cable, 585, 78),
    ],
  },
  {
    year: 2013,
    season: "2013-14",
    source: archive + "13096220755/",
    note: "The venue names stay on the same diagonal. Two small team emblems appear near opposite corners.",
    marks: [
      ...bobcats,
      ...pair("team", "C", 100, 398),
      ...pair("arena", cable, 590, 64),
      { kind: "league", label: "NBA", x: 470, y: -22 },
      { kind: "team", label: "@bobcats", x: 220, y: -22 },
      { kind: "team", label: "bobcats.com", x: 720, y: -22 },
      { kind: "team", label: "CLT", x: 470, y: 522 },
    ],
  },
  {
    year: 2014,
    season: "2014-15",
    source: archive + "14767203824/",
    note: "The arena names switch diagonals. The two Novant Health placements sit just beyond the sideline in front of the benches.",
    marks: [
      ...ends("CHARLOTTE HORNETS"),
      ...pair("arena", cable, 325, 62),
      ...pair("team", "Buzz City", 100, 398),
      { kind: "league", label: "NBA", x: 470, y: -22 },
      { kind: "team", label: "CH", x: 470, y: 522 },
      ...[220, 720].map((x) => ({
        kind: "partner" as const,
        label: "Novant Health",
        x,
        y: -22,
      })),
    ],
  },
  {
    year: 2020,
    season: "2020-21",
    source:
      "https://buzzcityminted.com/2020/08/charlotte-hornets-unveil-new-home-court/",
    note: "The reveal shows two Spectrum Center marks and a new center design. The sponsor credit above the image is outside the court.",
    marks: [
      ...pair("arena", "Spectrum Center", 315, 62),
      ...pair("team", "H", 100, 398),
      { kind: "team", label: "CHARLOTTE", x: -30, y: 250, rotation: -90 },
      { kind: "team", label: "HORNETS", x: 970, y: 250, rotation: 90 },
      { kind: "team", label: "BUZZ CITY", x: 470, y: 522 },
      { kind: "team", label: "@hornets", x: 290, y: -22 },
      { kind: "team", label: "hornets.com", x: 650, y: -22 },
    ],
  },
];
