// Badanie neurologiczne: [id, nazwa, wynik prawidłowy]
const EXAM = [
  ['ogolne', 'Parametry życiowe', 'RR 128/78, tętno 74/min miarowe, temp. 36,6°C, saturacja 98%.'],
  ['swiad', 'Świadomość i mowa', 'Przytomny, zorientowany, GCS 15. Mowa płynna, rozumienie prawidłowe.'],
  ['nczaszk', 'Nerwy czaszkowe', 'Bez odchyleń. Źrenice równe, reaktywne, ruchy gałek pełne.'],
  ['dno', 'Dno oka i wzrok', 'Ostrość wzroku prawidłowa, tarcze nerwów o wyraźnych granicach.'],
  ['sila', 'Siła i napięcie', 'Siła 5/5 we wszystkich grupach, napięcie prawidłowe.'],
  ['odr', 'Odruchy', 'Żywe, symetryczne. Objaw Babińskiego ujemny obustronnie.'],
  ['czuc', 'Czucie', 'Czucie dotyku, bólu, wibracji i ułożenia zachowane.'],
  ['mozdz', 'Próby móżdżkowe', 'Próby palec-nos i pięta-kolano prawidłowe.'],
  ['chod', 'Chód', 'Chód sprawny, próba Romberga ujemna.'],
  ['opon', 'Objawy oponowe', 'Sztywność karku nieobecna.'],
  ['spec', 'Testy celowane', 'Testy celowane nie wnoszą nowych informacji.']
];
// Badania dodatkowe: [id, nazwa, minuty, wynik prawidłowy]
const TESTS = [
  ['gluk', 'Glukoza z palca', 1, '98 mg/dl.'],
  ['lab', 'Morfologia, CRP, OB, elektrolity', 40, 'Bez istotnych odchyleń.'],
  ['b12', 'TSH, witamina B12', 60, 'W normie.'],
  ['ekg', 'EKG', 5, 'Rytm zatokowy, bez zmian.'],
  ['tk', 'TK głowy bez kontrastu', 10, 'Bez krwawienia i ogniska niedokrwienia.'],
  ['cta', 'Angio-TK głowy i szyi', 10, 'Naczynia drożne, bez tętniaka.'],
  ['ven', 'Wenografia TK lub MR', 25, 'Zatoki żylne drożne.'],
  ['mrg', 'MR głowy z kontrastem', 45, 'Bez istotnych zmian.'],
  ['mrr', 'MR kręgosłupa i rdzenia', 45, 'Bez ucisku i zmian w rdzeniu.'],
  ['lp', 'Nakłucie lędźwiowe', 40, 'Ciśnienie 14 cm H₂O, 2 komórki/µl, białko 0,35 g/l, glukoza prawidłowa.'],
  ['eeg', 'EEG', 45, 'Czynność podstawowa prawidłowa, bez wyładowań.'],
  ['emg', 'EMG i przewodnictwo', 60, 'Prawidłowe przewodnictwo i zapis mięśniowy.'],
  ['ab', 'Przeciwciała neurologiczne', 60, 'Ujemne.'],
  ['spir', 'Spirometria (FVC)', 5, 'FVC 4,1 l, w normie.'],
  ['klat', 'TK klatki i śródpiersia', 20, 'Bez zmian.'],
  ['usg', 'USG tętnic skroniowych', 20, 'Bez cech zapalenia.'],
  ['usgm', 'USG narządu rodnego', 20, 'Bez zmian.']
];

const DX = ['Udar niedokrwienny lewej tętnicy środkowej mózgu', 'Udar niedokrwienny móżdżku lub pnia', 'Krwotok podpajęczynówkowy', 'Krwotok śródmózgowy',
  'Zakrzepica zatok żylnych mózgu', 'Zespół Guillaina i Barrégo', 'Miastenia', 'Zespół Lamberta i Eatona', 'Stwardnienie rozsiane', 'NMOSD',
  'Zespół ogona końskiego', 'Poprzeczne zapalenie rdzenia', 'Zapalenie mózgu anty-NMDAR', 'Opryszczkowe zapalenie mózgu', 'Schizofrenia', 'Choroba Parkinsona',
  'Parkinsonizm polekowy', 'Postępujące porażenie nadjądrowe', 'Olbrzymiokomórkowe zapalenie tętnic', 'Migrena bez aury', 'Napięciowy ból głowy',
  'Idiopatyczne nadciśnienie wewnątrzczaszkowe', 'Zapalenie nerwu przedsionkowego', 'Łagodne położeniowe zawroty głowy', 'Encefalopatia Wernickego',
  'Zatrucie alkoholem', 'Stwardnienie zanikowe boczne', 'Bakteryjne zapalenie opon', 'Porażenie Bella', 'Napad padaczkowy z niedowładem Todda'];

const LOKS = ['Kora mózgu', 'Jądra podstawy', 'Pień mózgu lub móżdżek', 'Rdzeń kręgowy', 'Korzenie nerwowe', 'Nerwy obwodowe i korzenie', 'Złącze nerwowo-mięśniowe', 'Mięsień', 'Opony i przestrzeń podpajęczynówkowa', 'Naczynia żylne mózgu', 'Tętnice zewnątrzczaszkowe', 'Rozlane lub wieloogniskowe w OUN'];

// f: [słowa kluczowe (bez polskich znaków), odpowiedź, 1 = kluczowe pytanie, podpowiedź pytania]
const CASES = []; // przypadki z publikacji dopisuje data-zrodla.js
