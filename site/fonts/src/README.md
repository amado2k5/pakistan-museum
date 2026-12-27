# The typefaces of Naqsh

The folders here hold files of these packages, byte for byte. `museum fonts:subset` cuts the served files in
`site/fonts/text/` from them (`site/fonts/sources.json` lists each). Each face is under the SIL Open Font License 1.1; its
licence text stands beside this file. The licences of Merriweather and of Lateef keep their names for the unchanged font, so
the cut files have names of the museum's own.

| Face | Package | Version | Licence |
|---|---|---|---|
| Merriweather | @fontsource/merriweather | 6.0.0 | OFL-Merriweather.txt |
| Noto Nastaliq Urdu | @fontsource/noto-nastaliq-urdu | 6.0.0 | OFL-NotoNastaliqUrdu.txt |
| Lateef | @fontsource/lateef | 6.0.0 | OFL-Lateef.txt |
| Noto Sans Gurmukhi | @fontsource/noto-sans-gurmukhi | 6.0.0 | OFL-NotoSansGurmukhi.txt |

The packages hold each face only in web files that are cut by Unicode range; they hold no uncut file. Here
stand the ranges that the museum uses: for Merriweather the basic and the extended Latin range, for the other faces the range of their
script.
