# The typefaces of Naqsh

The web files in `site/fonts/` are the files of these packages, byte for byte, with the hash of their content in the name.
They were copied from the packages on the build machine; nothing was downloaded. Each face is under the SIL Open Font
License 1.1; its licence text stands beside this file.

| Face | Package | Version | Licence |
|---|---|---|---|
| Merriweather | @fontsource/merriweather | 6.0.0 | OFL-Merriweather.txt |
| Noto Nastaliq Urdu | @fontsource/noto-nastaliq-urdu | 6.0.0 | OFL-NotoNastaliqUrdu.txt |
| Lateef | @fontsource/lateef | 6.0.0 | OFL-Lateef.txt |
| Noto Sans Gurmukhi | @fontsource/noto-sans-gurmukhi | 6.0.0 | OFL-NotoSansGurmukhi.txt |

The packages hold each face only in web files that are cut by Unicode range; they hold no uncut file. The museum serves the
cuts that its pages use: for Merriweather the basic and the extended Latin range, for the other faces the range of their
script.
