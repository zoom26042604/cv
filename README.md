# CV de Nathan FERRE

Étudiant en Bachelor 3 Infrastructure & Réseaux à Ynov Campus Toulouse.

| Version | PDF | En ligne |
|---|---|---|
| Stage | [Nathan_FERRE_CV_Stage.pdf](Nathan_FERRE_CV_Stage.pdf) | [cv.nathan-ferre.fr](https://cv.nathan-ferre.fr) |
| Alternance | [Nathan_FERRE_CV_Alternance.pdf](Nathan_FERRE_CV_Alternance.pdf) | [cv.nathan-ferre.fr/alternance](https://cv.nathan-ferre.fr/alternance) |

## Comment c'est fait

Un seul fichier, `cv.typ`, écrit avec [Typst](https://typst.app), donne les deux PDF. `scripts/ats_check.sh` vérifie qu'ils restent lisibles par les logiciels de tri de CV : une page, texte extractible, sections standards, aucune image.

```bash
make          # compile les deux PDF et les vérifie
make watch    # recompile à chaque modification
```

Il faut [mise](https://mise.jdx.dev), qui installe Typst, `poppler-utils` pour la vérification et la police Liberation Sans.

## Le site

Le code de cv.nathan-ferre.fr est sur la branche [`site`](https://github.com/zoom26042604/cv/tree/site).
