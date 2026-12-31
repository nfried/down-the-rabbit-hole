# Aradi and Aeneas audit

Reviewed 2026-12-31. The earlier conversation provided leads. It is excluded from the repository. The candidate pairings come from the local Aradi-downstream-audit.csv, not a new search for pairs.

## Inputs and reproduction

Place the prior audit CSV in research/roman-inscriptions/raw/. Download the [2022 EDCS snapshot](https://zenodo.org/records/7072337/files/EDCS_text_cleaned_2022-09-12.json?download=1) and [LED release](https://storage.googleapis.com/ithaca-resources/models/led.json) outside the source tree. From the repository root run

```sh
python3 research/roman-inscriptions/scripts/check.py /path/to/edcs.json /path/to/led.json
```

SHA-256 at review

- CSV a3b399357c460dd958fcb6c6b16045af0dbf71975fca9c9b04919d7513f2f9d0
- EDCS 05ecdb22311eb48c4d522212896cc828905f959c766ae57c89f49e069b5899d2a
- LED e9508b3bceed08fcf94c657afeffc284f003c23f4be720b1eb4bce6a0fe3b4bd

The script exports only the six comparison records and summary counts. Check reuse terms for the edited texts and database fields before publication. The paper, source code and datasets may have different terms.

## Geographic checks

The 157 distinct EDCS IDs in the audit all carry one point. The CSV's proposed reassignments have not been validated wholesale. A coordinate is not a surveyed findspot.

EDCS-15700170 and EDCS-15700171 have references AE 1940, 124 and 125. The corresponding Heidelberg pages [HD020967](https://edh.ub.uni-heidelberg.de/edh/inschrift/HD020967) and [HD020970](https://edh.ub.uni-heidelberg.de/edh/inschrift/HD020970) both give Bourada in Algeria. Use the country and locality fields, not the default map center.

For Ceres, Caelestis and the imperial dedication, check the AE references on [HD033150](https://edh.ub.uni-heidelberg.de/edh/inschrift/HD033150), [HD033147](https://edh.ub.uni-heidelberg.de/edh/inschrift/HD033147) and [HD064248](https://edh.ub.uni-heidelberg.de/edh/inschrift/HD064248). The parallel CIL VIII entries 23859, 23858 and 23849 have similar readings but different locality labels. The 25.7 km measurement compares EDCS points, not LED or Heidelberg coordinates. Consult the excavation accounts and CIL apparatus before asserting identity.

## Evaluation limits

[Default loader](https://github.com/google-deepmind/predictingthepast/blob/8b48686423fb68dc0f1e21476669c1b10bfddd57/train/dataloader.py#L162-L174) and [paper](https://www.nature.com/articles/s41586-025-09292-5). Counts are ID assignments before task filters or allow lists. All 180,205 released IDs and record numbers were distinct. One test record may have multiple matches. The 173 normalized matches include 105 literal matches. Neither figure estimates model leakage or score inflation.

[Thelepte study](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0269869) used [LIRE 1.2](https://zenodo.org/records/5776109). The earlier transcript reports 10 records and three flags (Minerva, Aufidia and Perellia Fortunata). The local CSV identifies two nearest-city links, EDCS-08500628 and EDCS-08500643. This is insufficient to reconstruct buffer membership. Keep the hypothetical 10 to 7 example separate from the EDCS audit. Do not infer changes to the paper's results.
