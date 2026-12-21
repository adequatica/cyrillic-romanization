import { mappingAlphabet } from './mapping.js';

export default function cyrillicToLatin(
  input: string,
  // Code names of languages according to ISO 639-3
  language?:
    | 'iso9'
    | 'alalc'
    | 'aze'
    | 'bel'
    | 'bul'
    | 'cnr'
    | 'isv'
    | 'kaz'
    | 'mkd'
    | 'mon'
    | 'rus'
    | 'srp'
    | 'tat'
    | 'tuk'
    | 'ukr'
    | 'uzb',
): string {
  let newString = '';

  // Bulgarian exception according to https://bg.wikisource.org/wiki/Закон_за_транслитерацията
  // The letter combination "-ия" at the end of a word is spelled and transliterated by "-ia"
  if (language === 'bul') {
    // It's impossible to use simple regexp (/ия\b/gi, 'ia'),
    // because word boundary \b doesn't work for non-latin alphabets
    input = input.replace(/ия(?=$|[\s.,])/gi, 'ia');
  }

  // Ukrainian exceptions according to https://czo.gov.ua/en/translit
  if (language === 'ukr') {
    // Є, Ї, Й, Ю and Я at the beginning of words are used as "Ye", "Yi", "Y", "Yu" and "Ya"
    input = input.replace(/(?<!\S)Є/g, 'Ye');
    input = input.replace(/(?<!\S)є/g, 'ye');
    input = input.replace(/(?<!\S)Ї/g, 'Yi');
    input = input.replace(/(?<!\S)ї/g, 'yi');
    input = input.replace(/(?<!\S)Й/g, 'Y');
    input = input.replace(/(?<!\S)й/g, 'y');
    input = input.replace(/(?<!\S)Ю/g, 'Yu');
    input = input.replace(/(?<!\S)ю/g, 'yu');
    input = input.replace(/(?<!\S)Я/g, 'Ya');
    input = input.replace(/(?<!\S)я/g, 'ya');

    // The letter combination "-зг" is reproduced in Latin as "-zgh" in contrast to "zh" - the counterpart of the letter "ж"
    input = input.replace(/Зг/g, 'Zgh');
    input = input.replace(/зг/g, 'zgh');
  }

  if (language === 'uzb') {
    // Е at the beginning of words are used as "Ye"
    input = input.replace(/(?<!\S)Е/g, 'Ye');
    input = input.replace(/(?<!\S)е/g, 'ye');
  }

  if (language === 'tat') {
    input = input.replace(/[А-Яа-яӘәӨөҮүҖҗҢңҺһ]+/g, (word) => {
      const hasBackVowel = /[АаОоУуЫыЯяЮю]/.test(word);
      const hasFrontVowel = /[ӘәЕеЁёИиӨөҮүЭэ]/.test(word);
      const hasHardConsonants = hasBackVowel && !hasFrontVowel;

      // Cyrillic does not distinguish g/ğ and k/q. The Latin alphabet does:
      // native Tatar words with back vowels use ğ and q, while words with
      // front vowels use g and k. Ъ and Ь explicitly override this rule.
      let transliteratedWord = word
        .replace(/Г(?=[Ьь])/g, 'G')
        .replace(/г(?=[Ьь])/g, 'g')
        .replace(/К(?=[Ьь])/g, 'K')
        .replace(/к(?=[Ьь])/g, 'k')
        .replace(/Г(?=[Ъъ])/g, 'Ğ')
        .replace(/г(?=[Ъъ])/g, 'ğ')
        .replace(/К(?=[Ъъ])/g, 'Q')
        .replace(/к(?=[Ъъ])/g, 'q');

      if (hasHardConsonants) {
        transliteratedWord = transliteratedWord
          .replace(/Г/g, 'Ğ')
          .replace(/г/g, 'ğ')
          .replace(/К/g, 'Q')
          .replace(/к/g, 'q');
      }

      return transliteratedWord;
    });
  }

  for (const char of input) {
    if (language === 'alalc') {
      newString += mappingAlphabet.alalc[char] ?? char;
    } else if (language === 'aze') {
      newString += mappingAlphabet.azerbaijani[char] ?? char;
    } else if (language === 'bul') {
      // "-ия" exception was replaced with "-ia" in the previous condition;
      // thus, Latin characters are not affected by this transformation
      newString += mappingAlphabet.bulgarian[char] ?? char;
    } else if (language === 'cnr') {
      newString += mappingAlphabet.montenegrin[char] ?? char;
    } else if (language === 'isv') {
      newString += mappingAlphabet.interslavic[char] ?? char;
    } else if (language === 'kaz') {
      newString += mappingAlphabet.kazakh[char] ?? char;
    } else if (language === 'mkd') {
      newString += mappingAlphabet.macedonian[char] ?? char;
    } else if (language === 'mon') {
      newString += mappingAlphabet.mongolian[char] ?? char;
    } else if (language === 'rus' || language === 'bel') {
      newString += mappingAlphabet.russian[char] ?? char;
    } else if (language === 'srp') {
      newString += mappingAlphabet.serbian[char] ?? char;
    } else if (language === 'tat') {
      newString += mappingAlphabet.tatar[char] ?? char;
    } else if (language === 'tuk') {
      newString += mappingAlphabet.turkmen[char] ?? char;
    } else if (language === 'ukr') {
      newString += mappingAlphabet.ukrainian[char] ?? char;
    } else if (language === 'uzb') {
      newString += mappingAlphabet.uzbek[char] ?? char;
    } else {
      newString += mappingAlphabet.iso9[char] ?? char;
    }
  }

  if (language === 'rus' || language === 'bel') {
    // GOST recommends to use C before the letters I, E, Y and J
    newString = newString.replace(/[C]z([ieyj])/g, `C${'$1'}`);
    newString = newString.replace(/[c]z([ieyj])/g, `c${'$1'}`);
  }

  return newString;
}
