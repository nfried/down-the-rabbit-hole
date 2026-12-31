"""Rebuild the small article extract using the local Aradi audit and two releases."""
from collections import Counter
import csv
import json
from math import asin, cos, radians, sin, sqrt
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT.parents[1] / "src/investigations/roman-inscriptions/evidence.json"
CASES = [
    ("Ceres", "EDCS-16700085", "EDCS-24501013", "HD033150"),
    ("Caelestis", "EDCS-16700084", "EDCS-24501012", "HD033147"),
    ("Imperial dedication", "EDCS-16700003", "EDCS-24501003", "HD064248"),
]


def split(i):
    return {3: "Test", 4: "Validation"}.get(i % 10, "Training")


def distance(a, b):
    lat, lon = map(radians, a)
    other, east = map(radians, b)
    h = sin((other-lat)/2)**2 + cos(lat)*cos(other)*sin((east-lon)/2)**2
    return round(12742 * asin(sqrt(h)), 1)


def extract(path, wanted):
    # The release is a large compact array. Decode only the selected objects.
    decoder = json.JSONDecoder()
    found = {}
    marker = re.compile(rb'\{"EDCS-ID":"(EDCS-[0-9]+)"')
    with open(path, "rb") as source:
        tail = b""
        while block := source.read(1024*1024):
            chunk = tail + block
            for m in marker.finditer(chunk):
                key = m[1].decode()
                if key in wanted and key not in found:
                    try:
                        found[key] = decoder.raw_decode(chunk[m.start():m.start()+65536].decode(errors="ignore"))[0]
                    except json.JSONDecodeError:
                        continue  # Retry across the next block boundary.
            if found.keys() == wanted:
                return found
            tail = chunk[-65536:]
    raise ValueError(f"Missing records: {wanted - found.keys()}")


def point(row):
    return [float(row[k]) for k in ("latitude", "longitude")]


def normalize(text):
    return re.sub("[^a-z]", "", text.lower()).replace("v", "u").replace("j", "i")


def overlap(train, test, key):
    counts = Counter(key(t) for t in train)
    matches = [counts[k] for t in test if (k := key(t))]
    return dict(records=sum(n > 0 for n in matches), pairs=sum(matches))


def main(edcs, led):
    with (ROOT / "raw/Aradi-downstream-audit.csv").open(encoding="utf-8-sig") as stream:
        audit = list(csv.DictReader(stream))
    ids = {r["EDCS-ID"] for r in audit}
    records = extract(edcs, ids | {c[2] for c in CASES})
    origin = [36.3510552, 9.6241481]
    if len(ids) != len(audit) or len(ids) != 157 or any(
        point(records[k]) != origin or records[k]["place"] != "Sidi Jdidi / Aradi" for k in ids
    ):
        raise ValueError("Aradi sample differs from the audited snapshot")
    with open(led) as stream:
        rows = json.load(stream)
    lookup = {r["record_number"]: r for r in rows}
    totals = Counter(split(r["id"]) for r in rows)
    train = [r["text"] for r in rows if split(r["id"]) == "Training"]
    test = [r["text"] for r in rows if split(r["id"]) == "Test"]
    results = {"literal": overlap(train, test, lambda s: s),
               "letters": overlap(train, test, lambda s: re.sub("[^a-z]", "", s.lower())),
               "latin": overlap(train, test, normalize)}
    cases = []
    for title, a, b, hd in CASES:
        sides = []
        for key, name in [(a, hd), (b, b)]:
            item, text = records[key], lookup[name]
            sides.append(dict(edcs=key, reference=item["publication"].split(" = ")[0],
                              place=item["place"], coords=point(item), record=name,
                              id=text["id"], group=split(text["id"]), text=text["text"]))
        cases.append(dict(title=title, sides=sides,
                          km=distance(point(records[a]), point(records[b])),
                          same=normalize(sides[0]["text"]) == normalize(sides[1]["text"])))
    if len(rows) != 180205 or len(test) != 17990 or results["latin"]["records"] != 173:
        raise ValueError("Check release and article before replacing results")
    OUT.write_text(json.dumps(dict(sample=len(ids), cases=cases, total=len(rows),
                                   groups=totals, results=results), indent=2) + "\n")
    print(totals, results, cases[0]["km"])


if __name__ == "__main__":
    main(*sys.argv[1:])
