# Big Ten men's basketball

The supplied Big-Ten-threes.csv and Big-Ten-threes.html are preserved in ignored raw storage. Both attribute the numbers to Sports Reference season tables. They agree but are not independent sources. Original collection date and redistribution terms were not included. Review these before publication.

From the repository root run `python3 research/big-ten-three-pointers/scripts/prepare.py`. This reads the embedded JSON without executing the HTML, checks the CSV against it, and exports per-game inputs. The script checks unique teams, year labels, membership continuity, links, row counts and estimated shares to rounding tolerance.

The article reproduces the HTML's equal-team averages and computes shot shares from rounded per-game values before averaging. Season labels use the ending year. All games, including postseason and overtime, are included according to the supplied HTML. No adjustment for pace or opponents. The consistent cohort is the 11 schools in the first season. A larger share describes shot selection, not shooting success.
