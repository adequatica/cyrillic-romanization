# Cyrillic Romanization

[![Run tests](https://github.com/adequatica/cyrillic-romanization/actions/workflows/run-tests.yaml/badge.svg?branch=main)](https://github.com/adequatica/cyrillic-romanization/actions/workflows/run-tests.yaml)

Convert Cyrillic characters to Latin characters (transliteration).

Default transliteration works according to **[ISO 9:1995](https://en.wikipedia.org/wiki/ISO_9)** regardless of the language.

The package also supports language-specific [romanization](https://en.wikipedia.org/wiki/Romanization) systems and conversion to established or proposed Latin-script orthographies:

- **Serbian** and **Montenegrin** Cyrillic texts are converted into their corresponding Latin-script orthographies based on [Gaj's Latin alphabet](https://en.wikipedia.org/wiki/Gaj%27s_Latin_alphabet).
- **Macedonian** romanization follows an adapted version of Gaj's Latin alphabet.
- **Azerbaijani** Cyrillic texts are converted into the modern Latin alphabet, which uses the letter [Ə (schwa)](<https://en.wikipedia.org/wiki/Schwa_(letter)>) instead of Ä (A with diaeresis), following the 1992 revision.
- **Bulgarian** romanization incorporates the orthographic rule according to which word-final _-ия_ is rendered as _-ia_ rather than _-iya_.
- **Interslavic** (medžuslovjansky) Cyrillic texts are converted into Latin script according to the letter correspondences defined in the [official orthography](http://steen.free.fr/interslavic/orthography.html).
- **Kazakh** romanization follows the 2021 proposal for the Latin alphabet, developed as part of the script reform initiated by the [Presidential Decree No. 569 of October 26, 2017](https://academy-gp.kz/?p=9661&lang=en).
- **Mongolian** romanization follows the [MNS 5217:2012](https://fr.wikipedia.org/wiki/MNS_5217:2012) national standard.
- **Russian** and **Belarusian** romanization follows [GOST 7.79-2000, System B](https://en.wikipedia.org/wiki/GOST_7.79-2000).
- An additional [ALA-LC romanization system](https://en.wikipedia.org/wiki/ALA-LC_romanization_for_Russian) is available for **Russian**.
- **Turkmen** Cyrillic texts are converted into the modern Latin alphabet, following the 1999 revision.
- **Tatar** romanization follows the letter correspondences established by the 2012 Law on the Use of the Tatar Language as the State Language of the Republic of Tatarstan.
- **Ukrainian** romanization follows the Ukrainian national romanization system, adopted by [BGN/PCGN in 2019](https://en.wikipedia.org/wiki/BGN/PCGN_romanization).
- **Uzbek** romanization follows the proposed 2023 revision of the [Latin-based Uzbek alphabet](https://en.wikipedia.org/wiki/Uzbek_alphabet#Modern_Latin_alphabet).

For languages written in Cyrillic that do not have a dedicated, language-specific option, such as **Bashkir**, **Tajik** and **Kyrgyz**, the general-purpose ISO 9 transliteration system can be used instead.

Please note that these romanization rules are not suitable for transliterating geographical names.

### Installation

```
npm install cyrillic-romanization
```

### Usage

```javascript
import cyrillicToLatin from 'cyrillic-romanization';

// ISO 9 by default
cyrillicToLatin('Ћирилица је изведена из грчког унцијала');
// => Ćirilica ǰe izvedena iz grčkog unciǰala

// Convert Serbian Cyrillic alphabet to Gaj's Latin alphabet
cyrillicToLatin('Овај веб сајт користи колачиће', 'srp');
// => Ovaj veb sajt koristi kolačiće

// Convert Russian into GOST 7.79-2000 System B
cyrillicToLatin(
  'Широкая электрификация южных губерний даст мощный толчок подъёму сельского хозяйства',
  'rus',
);
// => Shirokaya elektrifikaciya yuzhnyx gubernij dast moshhnyj tolchok podʺyomu selʹskogo xozyajstva
```

#### Language parameter values

1. `iso9` — ISO 9, default (optional);
2. `alalc` — ALA-LC romanization for Russian;
3. `aze` — Azerbaijani language;
4. `bel` — Belarusian language;
5. `bul` — Bulgarian language;
6. `cnr` — Montenegrin language;
7. `isv` — Interslavic language;
8. `kaz` — Kazakh language;
9. `mkd` — Macedonian language;
10. `mon` — Mongolian language;
11. `rus` — Russian language;
12. `srp` — Serbian language;
13. `tat` — Tatar language;
14. `tuk` — Turkmen language;
15. `ukr` — Ukrainian language;
16. `uzb` — Uzbek language.
