import { expect, test } from 'vitest';

import cyrillicToLatin from './index.js';

test('Should handle empty string', () => {
  const input = '';
  const result = cyrillicToLatin(input);
  expect(result).toBe(input);
});

test('Should not transliterate Latin script', () => {
  const input = 'De finibus bonorum et malorum';
  const result = cyrillicToLatin(input);
  expect(result).toBe(input);
});

test('Should return transliteration for ALA-LC romanization for Russian', () => {
  const result = cyrillicToLatin('Лёша на полке клопа нашёл', 'alalc');
  expect(result).toBe('Lësha na polke klopa nashël');
});

test('Should return transliteration for Azerbaijani lanuage', () => {
  const result = cyrillicToLatin('Эй гәһрәман өвладын шанлы Вәтәни', 'aze');
  expect(result).toBe('Ey qəhrəman övladın şanlı Vətəni');
});

test('Should return transliteration for Bulgarian lanuage', () => {
  const result = cyrillicToLatin('Свети просветители Методий и Кирил', 'bul');
  expect(result).toBe('Sveti prosvetiteli Metodiy i Kiril');
});

test('Should return transliteration for Bulgarian lanuage with -ia exeption', () => {
  const result = cyrillicToLatin('Светия просветиятели Методий и Кирил', 'bul');
  expect(result).toBe('Svetia prosvetiyateli Metodiy i Kiril');
});

test('Should return transliteration for Ukrainian lanuage', () => {
  const result = cyrillicToLatin('Бджола мала, а й та працює', 'ukr');
  expect(result).toBe('Bdzhola mala, a y ta pratsiuie');
});

test('Should return transliteration for Ukrainian lanuage with -zgh exeptions', () => {
  const result = cyrillicToLatin('Згорани розгон', 'ukr');
  expect(result).toBe('Zghorany rozghon');
});

test('Should return transliteration for Uzbek lanuage', () => {
  const result = cyrillicToLatin('Ҳунарли киши оч қолмас', 'uzb');
  expect(result).toBe('Hunarli kişi oc qolmas');
});

test('Should return transliteration for Montenegrin lanuage', () => {
  const result = cyrillicToLatin('З́ је 10 слово у црногорској азбуци', 'cnr');
  expect(result).toBe('Ź je 10 slovo u crnogorskoj azbuci');
});

test('Should return transliteration for Kazakh language', () => {
  const result = cyrillicToLatin('Жортар аттың тоғы игі', 'kaz');
  expect(result).toBe('Jortar attyñ toğy иgı');
});

test('Should return transliteration for Makedonian lanuage', () => {
  const result = cyrillicToLatin('Бев ѓакон во мојата црква', 'mkd');
  expect(result).toBe('Bev gjakon vo mojata crkva');
});

test('Should return transliteration for Mongolian lanuage', () => {
  const result = cyrillicToLatin('Ерөнхий хэл шинжлэл эдгээр болно', 'mon');
  expect(result).toBe('Yerönkhii khel shinjlel edgeer bolno');
});

test('Should return transliteration for Russian lanuage', () => {
  const result = cyrillicToLatin('Всяк кулик своё болото хвалит', 'rus');
  expect(result).toBe('Vsyak kulik svoyo boloto xvalit');
});

test('Should return transliteration for Russian lanuage with -C exeption', () => {
  const result = cyrillicToLatin('Цыплят по осени считают', 'rus');
  expect(result).toBe('Cyplyat po oseni schitayut');
});

test('Should return transliteration for Belarusian lanuage as for Russian lanuage', () => {
  const result = cyrillicToLatin('Всяк кулик своё болото хвалит', 'bel');
  expect(result).toBe('Vsyak kulik svoyo boloto xvalit');
});

test('Should return transliteration for Serbian lanuage', () => {
  const result = cyrillicToLatin('Овај веб сајт користи колачиће', 'srp');
  expect(result).toBe('Ovaj veb sajt koristi kolačiće');
});

test('Should return transliteration for Tatar language', () => {
  const result = cyrillicToLatin(
    'Дөньядан шагыйрь икәнеңне яшер, дустым, яшер',
    'tat',
  );
  expect(result).toBe('Dönyadan şağıyr ikäneñne yaşer, dustım, yaşer');
});

test('Should return transliteration for Tatar language with disambiguations', () => {
  const result = cyrillicToLatin('Вәгъдә пакь', 'tat');
  expect(result).toBe('Wäğdä pak');
});

test('Should return transliteration for Turkmen lanuage', () => {
  const result = cyrillicToLatin(
    'Хемме адамлар өз мертебеси ве хукуклары боюнча дең ягдайда дүнйә инйәрлер',
    'tuk',
  );
  expect(result).toBe(
    'Hemme adamlar öz mertebesi we hukuklary boýunça deň ýagdaýda dünýä inýärler',
  );
});

test('Should return transliteration for Interslavic language', () => {
  const result = cyrillicToLatin(
    'Боли мнє срдце, когда виджу, како чловєк владаје коњами',
    'isv',
  );
  expect(result).toBe(
    'Boli mně srdce, kogda vidžu, kako člověk vladaje konjami',
  );
});

test('Should return transliteration for ISO 9 standard', () => {
  const result = cyrillicToLatin(
    'Ћирилица је изведена из грчког унцијала',
    'iso9',
  );
  expect(result).toBe('Ćirilica ǰe izvedena iz grčkog unciǰala');
});

test('Should return transliteration for Bashkir lanuage as ISO 9 standard', () => {
  const result = cyrillicToLatin('Беҙҙең баҡсала төрлө сәскәләр үҫә');
  expect(result).toBe('Bez̧z̧eņ baǩsala tôrlô sa̋ska̋la̋r ùşa̋');
});
