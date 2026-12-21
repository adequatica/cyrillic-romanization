import { mappingAlphabet } from './mapping.js';
export default function cyrillicToLatin(input, language) {
    var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q;
    let newString = '';
    if (language === 'bul') {
        input = input.replace(/ия(?=$|[\s.,])/gi, 'ia');
    }
    if (language === 'ukr') {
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
        input = input.replace(/Зг/g, 'Zgh');
        input = input.replace(/зг/g, 'zgh');
    }
    if (language === 'uzb') {
        input = input.replace(/(?<!\S)Е/g, 'Ye');
        input = input.replace(/(?<!\S)е/g, 'ye');
    }
    if (language === 'tat') {
        input = input.replace(/[А-Яа-яӘәӨөҮүҖҗҢңҺһ]+/g, (word) => {
            const hasBackVowel = /[АаОоУуЫыЯяЮю]/.test(word);
            const hasFrontVowel = /[ӘәЕеЁёИиӨөҮүЭэ]/.test(word);
            const hasHardConsonants = hasBackVowel && !hasFrontVowel;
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
            newString += (_a = mappingAlphabet.alalc[char]) !== null && _a !== void 0 ? _a : char;
        }
        else if (language === 'aze') {
            newString += (_b = mappingAlphabet.azerbaijani[char]) !== null && _b !== void 0 ? _b : char;
        }
        else if (language === 'bul') {
            newString += (_c = mappingAlphabet.bulgarian[char]) !== null && _c !== void 0 ? _c : char;
        }
        else if (language === 'cnr') {
            newString += (_d = mappingAlphabet.montenegrin[char]) !== null && _d !== void 0 ? _d : char;
        }
        else if (language === 'isv') {
            newString += (_e = mappingAlphabet.interslavic[char]) !== null && _e !== void 0 ? _e : char;
        }
        else if (language === 'kaz') {
            newString += (_f = mappingAlphabet.kazakh[char]) !== null && _f !== void 0 ? _f : char;
        }
        else if (language === 'mkd') {
            newString += (_g = mappingAlphabet.macedonian[char]) !== null && _g !== void 0 ? _g : char;
        }
        else if (language === 'mon') {
            newString += (_h = mappingAlphabet.mongolian[char]) !== null && _h !== void 0 ? _h : char;
        }
        else if (language === 'rus' || language === 'bel') {
            newString += (_j = mappingAlphabet.russian[char]) !== null && _j !== void 0 ? _j : char;
        }
        else if (language === 'srp') {
            newString += (_k = mappingAlphabet.serbian[char]) !== null && _k !== void 0 ? _k : char;
        }
        else if (language === 'tat') {
            newString += (_l = mappingAlphabet.tatar[char]) !== null && _l !== void 0 ? _l : char;
        }
        else if (language === 'tuk') {
            newString += (_m = mappingAlphabet.turkmen[char]) !== null && _m !== void 0 ? _m : char;
        }
        else if (language === 'ukr') {
            newString += (_o = mappingAlphabet.ukrainian[char]) !== null && _o !== void 0 ? _o : char;
        }
        else if (language === 'uzb') {
            newString += (_p = mappingAlphabet.uzbek[char]) !== null && _p !== void 0 ? _p : char;
        }
        else {
            newString += (_q = mappingAlphabet.iso9[char]) !== null && _q !== void 0 ? _q : char;
        }
    }
    if (language === 'rus' || language === 'bel') {
        newString = newString.replace(/[C]z([ieyj])/g, `C${'$1'}`);
        newString = newString.replace(/[c]z([ieyj])/g, `c${'$1'}`);
    }
    return newString;
}
