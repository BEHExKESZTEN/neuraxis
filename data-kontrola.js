// Kontrola po czasie: badania, które autorzy naprawdę powtórzyli. Tylko z artykułów przeczytanych w całości.
// Krok: w = ile czasu minęło, s = stan chorego, te = wynik z artykułu, need = co trzeba powtórzyć, t = wynik uzupełniony.
const KONTROLA = {
  r_lems: [
    { w: 'Minęły 3 miesiące', s: 'Chory bierze prednizon i azatioprynę. Przeciwciała anty-SOX1 były dodatnie, a przyczyny nowotworowej dotąd nie znaleziono.', te: { klat: 'Nadal bez cech nowotworu.' }, need: ['klat'], t: { pet: 'Bez cech nowotworu.' } },
    { w: 'Minęło 6 miesięcy', s: 'Leczenie trwa. Poprzednia kontrola była prawidłowa.', te: { klat: 'Nadal bez cech nowotworu.' }, need: ['klat'], t: { pet: 'Bez cech nowotworu.' } },
    { w: 'Minęło 10 miesięcy', s: 'Pojawiła się duszność przy wysiłku. Nogi nie osłabły bardziej niż na początku.', te: { klat: 'Duży guz dolnej tylnej części śródpiersia i lewej wnęki.', biop: 'Drobnokomórkowy rak płuca.' }, need: ['klat', 'biop'], t: { pet: 'Zwiększony metabolizm w śródpiersiu i lewej wnęce.' } }],
  r_wern: [{ w: 'Minęły 2 tygodnie', s: 'Po tiaminie stan wyraźnie poprawił się już w ciągu 48 godzin.', te: { mrg: 'Wcześniejsze zmiany zniknęły.' }, need: ['mrg'] }],
  r_ods: [{ w: 'Minęło 5 miesięcy', s: 'Po plazmaferezie objawy ustąpiły. W kontroli po 3 miesiącach chory był zdrowy.', te: { mrg: 'Zmiany w moście i jądrach podstawy całkowicie ustąpiły.' }, need: ['mrg'], t: { lab: 'Sód prawidłowy.' } }],
  r_pres: [
    { w: 'Minęły 2 dni', s: 'Chora jest w pełnym kontakcie. Nie było kolejnych napadów. Zgłasza lekki ból głowy.', te: { mrg: 'Zmiany są mniejsze.', eeg: 'Rytm alfa około 10 Hz, z przodu pojedyncze fale wolne. Bez wyładowań padaczkowych.' }, need: ['mrg', 'eeg'], t: { lab: 'Potas w normie po uzupełnieniu.' } },
    { w: 'Minął miesiąc', s: 'Napady nie wróciły.', te: { mrg: 'Zmiany całkowicie zniknęły.' }, need: ['mrg'] }],
  r_lgi: [{ w: 'Po leczeniu dużymi dawkami metyloprednizolonu', s: 'Omamy i skurcze ustąpiły.', te: { mrg: 'Zmiany w prawym jądrze ogoniastym i skorupie ustąpiły.' }, need: ['mrg'], t: { lab: 'Sód w normie.' } }],
  r_apo: [
    { w: 'Minęły 2 miesiące', s: 'Chory przyjmuje hydrokortyzon. Objawy oczne nie narastają.', te: { mrg: 'Zmiana w przysadce stopniowo się zmniejsza.' }, need: ['mrg'], t: { lab: 'Kortyzol wyższy niż na początku.' } },
    { w: 'Minęło 5 miesięcy', s: 'Leczenie zachowawcze trwa.', te: { mrg: 'Dalsza poprawa.' }, need: ['mrg'], t: { lab: 'Kortyzol w normie podczas leczenia.' } }],
  r_sih: [{ w: 'Kończy się 4. miesiąc', s: 'Po steroidzie mowa wróciła do normy, a napady snu ustąpiły. Chora trzyma mocz i stolec.', te: { mrg: 'Mniejszy obrzęk mózgu i zastój w zatokach żylnych. Migdałki móżdżku wróciły na miejsce.' }, need: ['mrg'] }],
  r_wil: [{ w: 'Minęły 3 lata', s: 'Chory przyjmuje penicylaminę. Drżenie prawie ustąpiło.', te: { mrg: 'Wyraźnie mniejsze zmiany T2. Zanik i odkładanie żelaza bez zmian.' }, need: ['mrg'], t: { lab: 'Wydalanie miedzi z moczem niższe niż przed leczeniem. Morfologia i czynność nerek w normie.' } }],
  r_lis: [{ w: 'Minęły 43 dni leczenia', s: 'Świadomość wróciła. Trzeba ocenić, czy zakażenie ustąpiło.', te: { lp: 'Płyn przejrzysty, leukocyty 0,002 × 10⁹/l, białko 0,28 g/l, cukier 2,4 mmol/l.' }, need: ['lp'], t: { lab: 'CRP w normie, sód w normie.', mikro: 'Posiewy jałowe.' } }],
  r_bick: [{ w: 'Minęło 11 dni od przyjęcia', s: 'Chora dostaje steroid, objawy słabną.', te: { mrg: 'Zmiany w pniu mózgu prawie ustąpiły.' }, need: ['mrg'], t: { spir: 'FVC w normie.' } }],
  r_tpp: [
    { w: 'Minęła doba', s: 'Chory dostał potas i magnez dożylnie. Siła wróciła po 12 godzinach.', te: { lab: 'Potas 3,9 mmol/l, magnez 1,6 mg/dl.' }, need: ['lab'], t: { ekg: 'Rytm zatokowy, fala U zniknęła.' } },
    { w: 'Minęło 6 miesięcy', s: 'Chory bierze tiamazol. Nie miał nowych napadów, kołatań ani drżenia.', te: { b12: 'TSH 1,72 µIU/ml, wolna tyroksyna 1,48 ng/dl. Wyniki w normie.', lab: 'Potas 3,9 mmol/l, magnez 1,7 mg/dl.' }, need: ['b12', 'lab'] }],
  r_zrdz: [{ w: 'Trzecia doba', s: 'W 2. dobie chory przestał oddawać mocz i założono cewnik. Czucie w nogach wraca. Tętniak aorty wymaga kontroli.', te: { brz: 'Powtórzona angio-TK klatki i brzucha: bez nowych zmian.', klat: 'Powtórzona angio-TK klatki i brzucha: bez nowych zmian.' }, need: ['brz'] }]
};
CASES.forEach(c => { const F = c.fu || KONTROLA[c.id]; if (F) c.fu = F; });
{ const w = CASES.find(c => c.id === 'r_wern'); w.te.mrg = w.te.mrg.replace(' Zniknęły po 2 tygodniach.', ''); }
