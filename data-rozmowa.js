// Odpowiedzi na typowe pytania wywiadu, na które artykuł nie odpowiada wprost.
// TOPY: [klucz, wzorzec pytania (bez polskich znaków), zwykła odpowiedź]. Dotyczą chwili przyjęcia, nie dalszych losów.
// ROZ: u danego pacjenta liczba to numer odpowiedzi z artykułu (c.f), tekst to odpowiedź uzupełniona. Reszta tematów dostaje zwykłą odpowiedź.
// Kolejność ma znaczenie: wygrywa pierwszy pasujący temat.
const TOPY = [
  ['dusz', 'dusznos|oddych|oddech|zadysz', 'Teraz duszności nie ma.'], ['kasz', 'kasz|krwioplu|plwocin', 'Kaszlu nie ma.'],
  ['oma', 'omam|halucyn|urojen|glosy', 'Omamów ani urojeń nie ma.'], ['nap', 'napad|drgaw|przytomn|omdl|zemdl', 'Nie było napadów drgawkowych ani utraty przytomności.'],
  ['glow', 'bol\\w* \\w*\\s?glow|glow\\w* \\w*\\s?bol|migren', 'Głowa nie boli.'], ['klat', 'klat|kolat|serc\\w* (bol|bij)|bol\\w* serc', 'Bólu w klatce piersiowej ani kołatania serca nie ma.'],
  ['brz', 'brzuch', 'Brzuch nie boli.'], ['plec', 'plec|krzyz|kregosl|bol\\w* szyi|szyj\\w* bol|kark', 'Plecy i szyja nie bolą.'],
  ['gor', 'goracz|temperatur|dreszcz', 'Gorączki nie ma.'], ['inf', 'infekc|przezieb|zakazen|biegunk|katar|grype|grypa|covid', 'W ostatnich tygodniach nie było infekcji ani biegunki.'],
  ['nud', 'nudnos|wymiot|mdlos', 'Nudności i wymiotów nie ma.'], ['pol', 'polyk|krztus|dlaw', 'Połyka prawidłowo.'], ['mow', '\\bmow|belkoc|glos\\b|chryp', 'Mówi tak jak dawniej.'],
  ['mocz', 'mocz(?!op)|pecherz|siku', 'Mocz oddaje prawidłowo.'], ['stol', 'stolec|stolc|zaparc|kupe|jelit', 'Wypróżnienia bez zmian.'],
  ['dwo', 'podwojn|dwoi|dwoj', 'Nie widzi podwójnie.'], ['wzr', 'widz|wzrok|oczy|oczach|\\boko\\b|powiek', 'Widzi tak jak dawniej.'],
  ['czu', 'dretw|mrow|czuci|parzen|piecz', 'Drętwienia i mrowienia nie ma.'], ['drz', 'drzen|drza|trzes', 'Drżenia nie ma.'],
  ['zaw', 'zawrot|kreci|rownow|upad|przewrac|\\bchod', 'Zawrotów głowy i upadków nie było, chodzi jak dawniej.'],
  ['sla', 'slab|niedowl|porazen|\\bsil[aey]\\b', 'Siła w rękach i nogach bez zmian.'], ['pam', 'pamie|zapomin|splatan|zachow|nastroj|osobow|depres', 'Pamięć, nastrój i zachowanie bez zmian.'],
  ['sen', '\\bsen\\b|\\bsnu\\b|\\bspi|sypia|bezsenn|senn|zasyp', 'Sypia dobrze.'], ['waga', 'schud|\\bwag|wadze|przyty|mas[aey] ciala|apetyt', 'Masa ciała i apetyt bez zmian.'],
  ['suc', 'sucho|spoc|poci sie|\\bpoty|\\bslin', 'Nie ma suchości w ustach ani nadmiernych potów.'], ['mies', 'bol\\w* miesn|miesn\\w* bol|skurcz', 'Mięśnie nie bolą, skurczów nie ma.'],
  ['sluch', 'sluch|slysz|szum|uszy|uszach|\\bucho', 'Słyszy dobrze, szumu w uszach nie ma.'], ['skor', 'wysyp|\\bskor[ayz]|\\bswiad\\b', 'Wysypki nie ma.'], ['staw', '\\bstaw', 'Stawy nie bolą.'],
  ['uraz', 'uraz|uderz|wypad', 'Urazu nie było.'], ['alk', 'alkohol|pije', 'Alkohol pije rzadko i niewiele.'], ['nar', 'narkot|uzywk|dopalacz', 'Nie używa narkotyków.'], ['tyt', '\\bpali|papieros|tyton', 'Nie pali.'],
  ['rodz', 'rodzin|rodzic|\\bmatk|\\bmam[ay]|ojciec|\\bojc|rodzenst|\\bbrat|siostr', 'W rodzinie nie było podobnych chorób.'], ['ale', 'alergi|uczul', 'Nie ma alergii na leki.'],
  ['kle', 'kleszcz|podroz|wyjazd|wyjezdz|zagranic', 'Nie było ukąszenia przez kleszcza ani dalekich podróży.'], ['szcz', 'szczepi', 'Ostatnio nie było szczepień.'], ['oper', 'operac|operow|zabieg', 'Ostatnio nie było operacji.'],
  ['cia', '\\bciaz|\\bciezar|miesiacz|antykonc|\\bporod', 'W ciąży nie jest, miesiączki i połóg bez znaczenia dla objawów.'],
  ['lek', '\\blek\\b|\\bleki\\b|\\blekow|\\blekach|tablet|przyjmuj|zazyw', 'Żadnych istotnych leków nie bierze.'], ['cho', 'chorob|choruj|leczy sie|nadcisn|cukrzyc|przewlekl', 'Innych chorób nie podaje.']
];
const ROZ = {
  r_mca: { klat: 4, sla: 1, mow: 1, pol: 'Nie próbowano, bo chora nie spełnia poleceń.', lek: 3, cho: 2, zaw: 'Zdarzały się upadki. Teraz nie może chodzić.', wzr: 'Chora nie odpowiada. Wzrok kieruje w lewo.', czu: 'Chora nie odpowiada na to pytanie.', glow: 'Świadkowie nie zauważyli, żeby skarżyła się na ból głowy.', cia: 'Jest po menopauzie.' },
  r_sah: { glow: 1, plec: 1, sluch: 2, nud: 3, cho: 5, rodz: 5, uraz: 'Urazu nie było. Ból zaczął się w czasie treningu.' },
  r_gbs: { brz: 'Brzuch jest wzdęty, ale nie boli.', stol: 'Ma zaparcie. Z tego powodu przyszedł.', gor: 1, inf: 1, sla: 0, czu: 2, pol: 3, mocz: 4, lek: 5, oper: 5, zaw: 'Z powodu słabości nie chodzi samodzielnie.', dusz: 'Teraz oddycha bez wysiłku, ale szybko się męczy.' },
  r_cvt: { glow: 0, nud: 0, nap: 1, cia: 2, oper: 2, gor: 3, skor: 3, wzr: 3, cho: 4, alk: 'Nie pije alkoholu.', pam: 'Od czasu napadów jest pobudzona i nielogiczna.' },
  r_cauda: { plec: 0, mocz: 1, sla: 2, czu: 2, cho: 3, stol: 'Od wczoraj nie miał wypróżnienia.', zaw: 'Z powodu słabości nóg prawie nie chodzi.', mies: 'Bolą go obie nogi.' },
  r_nmdar: { sen: 0, pam: 4, oma: 1, sluch: 1, lek: 2, nap: 3, mow: 'Czasem mówi niezrozumiale.' },
  r_gca: { lek: 'Bierze leki na nadciśnienie i cholesterol.', wzr: 0, glow: 1, gor: 3, staw: 3, cho: 4, oper: 4 },
  r_wern: { zaw: 0, cho: 1, dusz: 2, klat: 2, lek: 3, dwo: 4, sla: 'Ręce i nogi osłabły, nogi bardziej.', czu: 'Stopy i dłonie ma zdrętwiałe.', wzr: 4, alk: 'Nie pije alkoholu.', waga: 'Je mniej i schudł.', nud: 'Bywa mu niedobrze po jedzeniu.' },
  r_mg: { lek: 'Bierze lek na nadciśnienie.', wzr: 0, glow: 0, mow: 1, pol: 1, sla: 2, czu: 2, zaw: 2, gor: 3, inf: 3, szcz: 3, cho: 4, dwo: 'Obraz się rozmywa, szczególnie przy patrzeniu w bok.', cia: 'Jest po menopauzie.' },
  r_wall: { glow: 0, nud: 0, pol: 1, zaw: 1, cho: 4, tyt: 4, sla: 3, czu: 3, plec: 3, mow: 'Głos jest nieco ochrypły.', dwo: 'Nie widzi podwójnie, ale obraz czasem skacze.', suc: 'Jest odwodniony, usta ma suche.' },
  r_bas: { rodz: 4, zaw: 0, nud: 0, glow: 0, plec: 0, czu: 0, lek: 2, cia: 2, cho: 3, waga: 3, tyt: 5, alk: 5, dwo: 'Od rana obraz się dwoi.', wzr: 'Lewa powieka opadła, obraz się dwoi.', mow: 'Mówi trochę niewyraźnie.', sla: 'Prawa ręka jest niezgrabna, ale nie słaba.' },
  r_bick: { wzr: 0, dwo: 0, zaw: 0, czu: 1, mow: 2, pol: 2, plec: 3, lek: 4, inf: 'Od początku choroby czuje dyskomfort w gardle. Wcześniej nie miała wyraźnej infekcji.', sla: 'Prawa noga jest trochę słabsza.' },
  r_lems: { lek: 'Bierze doraźnie leki przeciwbólowe na stawy.', sla: 0, zaw: 1, mies: 1, cho: 2, tyt: 3, suc: 'Tak, ma suchość w ustach.', dusz: 'Teraz duszności nie ma.', waga: 'Nie schudł.', staw: 2 },
  r_hsv: { gor: 0, kasz: 1, nud: 1, sen: 1, lek: 2, cho: 3, inf: 'Od kilku dni gorączkuje i kaszle.', pam: 'Rodzina mówi, że jest zdezorientowana.', mow: 'Myli słowa i nie może znaleźć nazw przedmiotów.', dusz: 'Nie skarży się na duszność.', cia: 'Jest po menopauzie.' },
  r_lgi: { klat: 0, pam: 0, oma: 1, wzr: 1, lek: 2, nar: 3, inf: 4, mies: 'Lewa ręka i twarz co kilka minut krótko się kurczą.', drz: 'Nie drży, ale lewa ręka i twarz co kilka minut krótko się kurczą.', nap: 'Nie tracił przytomności. Lewa ręka i twarz co kilka minut krótko się kurczą.' },
  r_cjd: { lek: 'Regularnie bierze lek na nadciśnienie.', zaw: 0, pam: 1, oma: 1, mow: 2, nap: 2, cho: 3, rodz: 4, tyt: 4, alk: 4, sen: 'Ostatnio spała gorzej.', cia: 'Jest po menopauzie.', drz: 'Rodzina widziała drgania rąk.' },
  r_nmo: { czu: 0, sla: 0, mocz: 1, stol: 1, cho: 3, wzr: 'Widzi dobrze i nigdy nie miała ubytku widzenia.', zaw: 'Nie chodzi z powodu słabości nóg.' },
  r_bot: { nud: 0, brz: 0, suc: 0, sla: 0, dusz: 2, mow: 3, pol: 3, dwo: 3, wzr: 3, zaw: 'Nogi jej nie utrzymują.', inf: 'Biegunki ani infekcji nie było.', cia: 'Jest po menopauzie.' },
  r_avf: { czu: 1, sla: 2, cho: 3, zaw: 'Przestał chodzić, wcześniej coraz częściej się potykał.', mocz: 'Od niedawna trudniej mu zacząć oddawać mocz.', stol: 'Częściej ma zaparcia.', lek: 'Bierze leki na cukrzycę i nadciśnienie, nieregularnie.' },
  r_mcs: { czu: 1, uraz: 'Świeżego urazu nie było. Dawno temu został postrzelony i ma w ciele odłamki.', sla: 3, staw: 4, gor: 4, cho: 5, zaw: 'Coraz trudniej mu utrzymać równowagę i często upada.', lek: 'Bierze leki na cukrzycę, nadciśnienie i cholesterol. Zastrzyków z witaminą B12 nie brał.' },
  r_iih: { glow: 0, sen: 0, wzr: 1, cho: 3, waga: 3, nap: 2, uraz: 2, gor: 2, nud: 2, sluch: 'Czasem słyszy szum zgodny z tętnem.', lek: 'Nie bierze żadnych leków ani dużych dawek witaminy A.' },
  r_apo: { glow: 0, dwo: 0, wzr: 0, cho: 2, klat: 'Teraz klatka piersiowa nie boli.', zaw: 'Zawroty miał 2 miesiące temu, teraz nie.', nud: 'Ma nudności od początku bólu głowy.', lek: 'Bierze leki na serce, ale nie doustne leki przeciwkrzepliwe.' },
  r_lis: { glow: 0, gor: 0, pam: 0, mocz: 0, cho: 1, lek: 1, inf: 2, nap: 4, nud: 4, plec: 'Kark jest sztywny i boli.', zaw: 'Leży, nie wstaje.', dusz: 'Oddycha szybko, ale na duszność się nie skarży.', brz: 'Na początku brzuch nie bolał.', kasz: 'Trochę pokasłuje.', mow: 'Krzyczy i nie odpowiada logicznie.' },
  r_cidp: { sla: 2, czu: 2, pol: 3, mow: 3, rodz: 4, cho: 'Nie ma innych chorób.', lek: 'Teraz nie bierze leków. Dawniej brał steroidy i dostawał immunoglobuliny.', zaw: 'Chodzi samodzielnie, nie upada.', mies: 'Mięśnie nie bolą. Czasem coś drga w języku.' },
  r_als: { mow: 0, pol: 1, glow: 3, wzr: 3, czu: 2, sla: 2, mocz: 3, stol: 3, cho: 4, waga: 'Schudła, bo wolniej je.', mies: 'Mięśnie nie bolą. Czuje drganie w języku.', cia: 'Jest po menopauzie.', lek: 'Bierze lek na nadciśnienie.' },
  r_nph: { pam: 3, zaw: 2, mocz: 1, cho: 4, czu: 'Stopy ma od lat zdrętwiałe.', alk: 'Alkohol pił dawniej częściej, teraz niewiele.', lek: 'Bierze leki na cukrzycę, nadciśnienie i pęcherz.', uraz: 2 },
  r_dlb: { pam: 1, oma: 2, zaw: 3, nap: 3, sen: 4, cho: 5, mow: 0, lek: 'Bierze leki na cukrzycę i nadciśnienie oraz lewodopę.', wzr: 'Ostrość wzroku bez zmian, ale widuje osoby, których nie ma.', stol: 'Od dawna ma zaparcia.' },
  r_sih: { glow: 0, sen: 1, pam: 2, mow: 3, mocz: 3, stol: 3, uraz: 4, lek: 4, zaw: 'Chodzi mniej pewnie niż dawniej.', oma: 'Omamów nie ma, ale miewa bardzo realistyczne sny.', cia: 'Jest po menopauzie.' },
  r_rcvs: { glow: 0, nap: 0, lek: 2, klat: 'Teraz kołatania serca nie ma. Bólu w klatce też nie.', suc: 'W czasie napadu bólu bywa spocona.', cho: 'Dotąd zdrowa.', nud: 'W czasie napadu bólu ma nudności.' },
  r_sm: { sla: 0, czu: 0, glow: 0, wzr: 2, cho: 3, rodz: 4, tyt: 4, alk: 4, stol: 'Ma nieswoiste zapalenie jelit, teraz bez zaostrzenia.', mocz: 'Teraz oddaje mocz prawidłowo.' },
  r_dm: { dusz: 0, sla: 1, rodz: 2, cho: 3, sen: 'Śpi na siedząco, w dzień jest senna.', mow: 'Mówi trochę niewyraźnie.', pol: 'Czasem się krztusi.', mies: 'Mięśnie nie bolą. Po mocnym uścisku trudno jej otworzyć dłoń.' },
  r_mca5: { mies: 0, sla: 0, lek: 2, plec: 'Czasem bolą ją plecy.', cho: 3, rodz: 4, mocz: 'Oddaje mocz prawidłowo, ciemnego moczu nie zauważyła.', cia: 'Jest po menopauzie.' },
  r_wil: { drz: 0, lek: 3, mow: 'Mówi trochę niewyraźnie.', alk: 'Alkohol nie zmniejsza drżenia.', zaw: 'Chodzi trochę mniej pewnie.', rodz: 'Nikt w rodzinie nie miał drżenia ani choroby wątroby.', mies: 'Mięśnie szyi bywają napięte.' },
  r_cbs: { rodz: 3, wzr: 'Prawym okiem widzi słabiej z powodu jaskry.', sla: 'Ręce są sztywne i niezgrabne. Prawej prawie nie używa.', mies: 0, lek: 1, pam: 2, cho: 4, mow: 'Mówi cicho i niewyraźnie.', zaw: 'Chodzi wolno.', czu: 'Czucie bez zmian.', drz: 'Prawa ręka szarpie krótkimi skurczami.' },
  r_tle: { nap: 1, suc: 1, lek: 3, pam: 5, rodz: 4, gor: 'Teraz nie gorączkuje. W wieku 2 lat miał napady gorączkowe.', cho: 'Ma depresję, leczoną paroksetyną.', brz: 0, czu: 0, uraz: 'Urazu głowy nie było.' },
  r_ods: { lek: 'Bierze leki na cukrzycę i nadciśnienie.', gor: 0, nud: 0, mow: 0, zaw: 0, mies: 0, staw: 0, drz: 2, alk: 3, kle: 3, cho: 4, rodz: 4, inf: 0, sla: 'Porusza się bardzo wolno i sztywno.', nap: 'Napadów nie było. Po leczeniu jest w gorszym kontakcie.' },
  r_tpp: { sla: 0, waga: 2, klat: 2, drz: 2, suc: 'Mocno się poci i źle znosi ciepło.', alk: 3, lek: 3, rodz: 4, dusz: 'Oddycha bez wysiłku.', cho: 'Dotąd nie rozpoznano u niego żadnej choroby.', zaw: 'Między napadami chodził normalnie.', nap: 1, stol: 'Ma częstsze wypróżnienia.' },
  r_pres: { glow: 0, nud: 0, wzr: 1, nap: 2, cia: 3, cho: 4, rodz: 4, sla: 'Przed napadem nie zauważono osłabienia.', pam: 'Do napadu mówiła logicznie.' },
  r_zrdz: { sla: 0, czu: 1, mies: 1, mocz: 2, cho: 3, lek: 4, tyt: 5, plec: 'Plecy go nie bolą.', stol: 'Stolec kontroluje.', zaw: 'Zawrotów nie ma. Nie może stanąć na nogach.', brz: 'Brzuch nie boli.' }
};
CASES.forEach(c => { const R = c.r || ROZ[c.id] || {}; c.top = {}; TOPY.forEach(([k, , d]) => { c.top[k] = R[k] ?? (k === 'cia' && c.sex === 'M' ? 'U mężczyzny to pytanie nie ma sensu.' : d); }); });
{ const L = CASES.find(c => c.id === 'r_lems');
  L.te.klat = 'W chwili rozpoznania: guzki ze zwapnieniami po gruźlicy, bez cech nowotworu. PET-CT i bronchoskopia też bez nowotworu.';
  L.out = 'Kontrolna TK klatki po 3 i 6 miesiącach nadal nie pokazała guza. Dopiero po 10 miesiącach chory zaczął mieć duszność przy wysiłku. Nowa TK pokazała wtedy duży guz śródpiersia i lewej wnęki, a biopsja drobnokomórkowego raka płuca. Na pierwszej TK guza jeszcze nie było widać. Chory dostał chemioterapię.'; }
