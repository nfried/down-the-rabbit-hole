"""Validate the supplied exports and build the article's compact data file."""
import csv
import json
from pathlib import Path

root = Path(__file__).resolve().parents[1]
raw = root / "raw"
target = root.parents[1] / "src/investigations/big-ten-three-pointers/data/seasons.json"
html = (raw / "Big-Ten-threes.html").read_text(encoding="utf-8")
reference, _ = json.JSONDecoder().raw_decode(html.split("const D=", 1)[1])
seasons = {}
with (raw / "Big-Ten-threes.csv").open(encoding="utf-8-sig", newline="") as source:
    rows = csv.reader(source)
    next(rows)
    for year, season, school, games, threes, shots, share, link in rows:
        end = int(year)
        a, f = float(threes), float(shots)
        url = f"https://www.sports-reference.com/cbb/conferences/big-ten/men/{year}.html"
        teams = seasons.setdefault(year, [])
        if (season != f"{end-1}-{year[-2:]}" or link != url or int(games) <= 0
                or not 0 <= a <= f or f <= 0 or abs(100*a/f - float(share)) > .005001
                or any(t["school"] == school for t in teams)
                or [school, games, threes, shots] not in reference[year]):
            raise ValueError(f"Check {school} {year}")
        teams.append(dict(school=school, games=int(games), threes=a, shots=f))

if set(map(int, seasons)) != set(range(2000, 2027)) or set(reference) != set(seasons):
    raise ValueError("Unexpected season coverage")
previous = set()
for year, teams in sorted(seasons.items()):
    current = {t["school"] for t in teams}
    if len(teams) != len(reference[year]) or not previous <= current:
        raise ValueError(f"Check membership in {year}")
    previous = current
if len(seasons["2000"]) != 11 or sum(map(len, seasons.values())) != 344:
    raise ValueError("Unexpected sample size")
target.parent.mkdir(exist_ok=True)
target.write_text(json.dumps(seasons, separators=(",", ":")) + "\n", encoding="utf-8")
print("Validated 344 team-seasons against both files.")
