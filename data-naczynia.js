// Naczynia i płyn, komplet nerwów czaszkowych, dermatomy oraz pary struktur podświetlanych razem
{ const o = { ...SYS }; for (const k in SYS) delete SYS[k]; for (const k in o) { SYS[k] = o[k]; if (k === 'mozg') SYS.nacz = { n: 'Naczynia i płyn', t: 'Naczynia i płyn', b: 'Tętnice i ich obszary na korze, zatoki żylne oraz droga płynu mózgowo-rdzeniowego przez komory.', r: ['tet', 'zyl', 'kom'] }; } SYS.rdzen.r.push('derm'); }
for (const s in SYS) SYS[s].r.forEach(r => SYSOF[r] = s);
Object.assign(REG, {
  tet: { n: 'Tętnice mózgu', b: 'Koło tętnicze łączy przepływ z tętnic szyjnych i kręgowych. Wybierz tętnicę, a na korze zobaczysz jej obszar.', o: 'Objawy udaru odpowiadają obszarowi tętnicy, a nie jednemu płatowi.', d: 'nac', w: {} },
  zyl: { n: 'Zatoki i żyły', b: 'Krew z kory spływa do zatok opony twardej, a stąd do żył szyjnych wewnętrznych.', o: 'Zakrzepica: ból głowy, napady, obrzęk tarcz i zawał, który nie pasuje do żadnej tętnicy.', d: 'nac', w: {} },
  kom: { n: 'Komory i płyn', b: 'Splot naczyniówkowy tworzy około 500 ml płynu na dobę. Płynie on przez komory do przestrzeni podpajęczynówkowej.', o: 'Zatkanie drogi daje wodogłowie: ból głowy, wymioty, senność.', d: 'onk', w: {} },
  derm: { n: 'Dermatomy i miotomy', b: 'Mapa skóry według segmentów rdzenia. Wybierz segment, a zobaczysz razem pole skóry, korzeń, nerw i mięsień.', o: 'Jeden korzeń daje jedno pole skóry, jeden odruch i jedną grupę mięśni.', d: 'lok', w: {} }
});
Object.assign(REG.ncz, { b: 'Komplet dwunastu nerwów po lewej stronie. Czaszkę przecięto w połowie, żeby było widać ich drogę od pnia mózgu do celu.', o: 'Poziom w pniu mózgu odczytasz z numeru: III–IV śródmózgowie, V–VIII most, IX–XII opuszka.' });
Object.assign(ATLAS, {
  tet: { dir: [.8, -1, .12], ghost: 1, p: [
    ['mca', 'Tętnica środkowa mózgu', 'Boczna powierzchnia półkuli: twarz, ręka, mowa.', 'Niedowład twarzy i ręki po przeciwnej stronie, afazja lub zaniedbywanie.'],
    ['aca', 'Tętnica przednia mózgu', 'Przyśrodkowa powierzchnia płata czołowego i ciemieniowego: pole nogi.', 'Słaba noga po przeciwnej stronie, abulia, nietrzymanie moczu.'],
    ['pca', 'Tętnica tylna mózgu', 'Płat potyliczny, dolny skroniowy i wzgórze.', 'Hemianopsja jednoimienna, zaburzenia pamięci, aleksja bez agrafii.'],
    ['lsa', 'Tętnice przeszywające', 'Cienkie gałązki do skorupy i torebki wewnętrznej.', 'Zespoły lakunarne i typowy krwotok nadciśnieniowy.'],
    ['ica', 'Tętnica szyjna wewnętrzna', 'Zaopatruje oko oraz przednią i środkową część półkuli.', 'Przemijająca ślepota jednego oka po stronie zwężenia, udar półkulowy po przeciwnej, zespół Hornera w rozwarstwieniu.'],
    ['aba', 'Tętnica podstawna', 'Most, śródmózgowie i górna część móżdżku.', 'Senność, dwojenie, niedowład czterech kończyn, zespół zamknięcia.'],
    ['avb', 'Tętnica kręgowa i PICA', 'Boczna część opuszki i dolna część móżdżku.', 'Zespół Wallenberga, zawroty i ataksja.']] },
  zyl: { dir: [.8, .75, .4], ghost: 1, p: [
    ['sss', 'Zatoka strzałkowa górna', 'Zbiera krew z górnej części obu półkul i wchłania płyn.', 'Ból głowy, napady i niedowład obu nóg lub przemienny.'],
    ['stv', 'Zatoka poprzeczna i esowata', 'Odprowadza krew do żyły szyjnej.', 'Ból głowy, obrzęk tarcz, afazja po stronie lewej. Dawniej częsta po zapaleniu ucha.'],
    ['stp', 'Zatoka prosta', 'Przyjmuje krew ze wzgórz i jąder podstawy.', 'Obustronny zawał wzgórz: senność i splątanie.'],
    ['sca', 'Zatoka jamista', 'Otacza tętnicę szyjną. Biegną przez nią nerwy III, IV, V1, V2 i VI.', 'Bolesna oftalmoplegia, wytrzeszcz, obrzęk spojówek.'],
    ['vcor', 'Żyły powierzchowne kory', 'Mostkują korę z zatoką strzałkową.', 'Ogniskowe napady, a po urazie u starszych krwiak podtwardówkowy.'],
    ['vju', 'Żyła szyjna wewnętrzna', 'Wychodzi z czaszki otworem żyły szyjnej razem z nerwami IX–XI.', 'Zespół Verneta: chrypka, dysfagia, słaby mięsień czworoboczny.']] },
  kom: { dir: [.9, -.8, .3], ghost: 1, p: [
    ['vla', 'Komory boczne', 'Największe zbiorniki płynu, z rogami w każdym płacie.', 'Poszerzone w wodogłowiu i zaniku mózgu. Zmiany okołokomorowe w SM.'],
    ['chp', 'Splot naczyniówkowy', 'Wytwarza płyn mózgowo-rdzeniowy.', 'Rzadki guz splotu daje wodogłowie z nadprodukcji.'],
    ['vth', 'Komora trzecia', 'Szczelina między wzgórzami, nad podwzgórzem.', 'Torbiel koloidowa: nagłe bóle głowy i omdlenia przy zmianie pozycji.'],
    ['vaq', 'Wodociąg mózgu i kanał środkowy', 'Najwęższe miejsce drogi płynu.', 'Zwężenie daje wodogłowie trójkomorowe i zespół Parinauda.'],
    ['vfo', 'Komora czwarta', 'Leży między mostem a móżdżkiem, stąd płyn wypływa na zewnątrz.', 'Guz lub obrzęk móżdżku zamyka odpływ: wymioty, szybkie wgłobienie.']] },
  derm: { dir: [.28, -1, .05], p: [
    ['dC5', 'Segment C5', 'Skóra bocznego ramienia, odwodzenie barku, odruch dwugłowy.', 'Ręka nie unosi się w bok.'],
    ['dC6', 'Segment C6', 'Skóra kciuka i promieniowej strony przedramienia, odruch ramienno-promieniowy.', 'Drętwy kciuk, słabe zginanie łokcia.'],
    ['dC7', 'Segment C7', 'Skóra palca środkowego, prostowanie łokcia, odruch trójgłowy.', 'Drętwy palec środkowy, słaby triceps.'],
    ['dC8', 'Segment C8', 'Skóra małego palca, zginanie palców.', 'Drętwy mały palec, słaby chwyt.'],
    ['dT4', 'Segment Th4', 'Skóra na wysokości brodawek sutkowych.', 'Poziom czucia w tym miejscu oznacza uszkodzenie rdzenia Th4 lub wyżej.'],
    ['dT10', 'Segment Th10', 'Skóra na wysokości pępka.', 'Poziom czucia przy pępku. Półpasiec biegnie tu jednym pasem.'],
    ['dL1', 'Segment L1', 'Skóra pachwiny.', 'Ból pachwiny, rzadka radikulopatia.'],
    ['dL3', 'Segment L3', 'Skóra przedniej strony dolnej części uda, prostowanie kolana.', 'Ból przodu uda, słaby odruch kolanowy.'],
    ['dL4', 'Segment L4', 'Skóra przyśrodkowej strony goleni, odruch kolanowy.', 'Osłabiony odruch kolanowy i trudność na schodach.'],
    ['dL5', 'Segment L5', 'Skóra bocznej goleni i grzbietu stopy, prostowanie palucha.', 'Opadanie stopy ze słabym nawracaniem.'],
    ['dS1', 'Segment S1', 'Skóra bocznego brzegu stopy i pięty, odruch skokowy.', 'Nie staje na palcach, brak odruchu skokowego.']] }
});
ATLAS.limb.p.push(['frx', 'Sklepienie', 'Łączy hipokamp z ciałami suteczkowatymi.', 'Niepamięć po uszkodzeniu obustronnym, np. przy operacji torbieli koloidowej.']);
{ const old = Object.fromEntries(ATLAS.ncz.p.map(p => [p[0], p])); ATLAS.ncz.dir = [.95, -.8, .02]; ATLAS.ncz.p = [
  ['n1', 'Nerw węchowy (I)', 'Węch. Włókna przechodzą przez blaszkę sitową.', 'Utrata węchu po urazie, w chorobie Parkinsona i przy oponiaku rynienki węchowej.'],
  ['on', 'Nerw wzrokowy (II)', 'Prowadzi sygnał z jednego oka do skrzyżowania.', 'Jednooczna utrata widzenia i względny defekt aferentny.'],
  ['n3', 'Nerw okoruchowy (III)', 'Większość ruchów oka, unoszenie powieki, zwężanie źrenicy.', 'Opadnięta powieka, oko w dole i na zewnątrz. Szeroka źrenica: szukaj ucisku, np. tętniaka.'],
  ['n4', 'Nerw bloczkowy (IV)', 'Mięsień skośny górny: patrzenie w dół do środka. Jedyny wychodzi z tyłu pnia.', 'Dwojenie w pionie na schodach, głowa pochylona w zdrową stronę.'],
  old.n5, ['n6', 'Nerw odwodzący (VI)', 'Mięsień prosty boczny: odwodzenie oka.', 'Zez zbieżny i dwojenie w poziomie. Bywa skutkiem samego wzrostu ciśnienia.'],
  old.n7, ['n8', 'Nerw przedsionkowo-ślimakowy (VIII)', 'Słuch i równowaga.', 'Zawroty z oczopląsem, niedosłuch, szum. Jednostronny ubytek: wyklucz nerwiaka.'],
  ['n9', 'Nerw językowo-gardłowy (IX)', 'Czucie gardła, smak z tylnej 1/3 języka, ślinianka przyuszna.', 'Brak odruchu gardłowego po stronie uszkodzenia, neuralgia gardła.'],
  old.n10, ['n11', 'Nerw dodatkowy (XI)', 'Mięsień mostkowo-obojczykowo-sutkowy i czworoboczny.', 'Opadnięty bark i słaby obrót głowy w przeciwną stronę, często po biopsji węzła szyi.'],
  ['n12', 'Nerw podjęzykowy (XII)', 'Ruchy języka.', 'Język zbacza w stronę uszkodzenia, widoczny zanik i drżenia pęczkowe.']]; }
{ const L = (...q) => q.map(s => s.map(([x, y, z]) => [x, y - 90, z + 1575])); Object.assign(NERVES, {
  n1: L([[5, -29, -34], [7, -42, -36], [8, -54, -36], [8, -68, -33]]),
  n3: L([[3, -18, -35], [8, -26, -37], [12, -36, -39], [18, -48, -42], [24, -57, -42]], [[18, -48, -42], [27, -54, -52]]),
  n4: L([[4, 11, -37], [16, 9, -35], [24, -2, -35], [21, -18, -37], [16, -34, -39], [18, -48, -39], [23, -60, -38]]),
  n6: L([[5, -14, -63], [8, -23, -58], [12, -32, -46], [18, -46, -46], [32, -50, -47], [38, -62, -47]]),
  n8: L([[14, 1, -61], [26, 4, -61], [36, 3, -62], [43, 0, -63]], [[26, 4, -61], [38, 9, -60], [46, 10, -58]]),
  n9: L([[10, 4, -71], [22, 3, -77], [28, -4, -92], [26, -18, -112], [16, -38, -118], [10, -48, -112]]),
  n11: L([[8, 15, -114], [11, 10, -95], [16, 4, -80], [28, 3, -81], [35, 6, -102], [44, 14, -132], [58, 26, -175], [62, 45, -212]]),
  n12: L([[7, -2, -79], [14, 1, -83], [26, 0, -94], [28, -10, -120], [24, -30, -130], [12, -52, -122], [6, -62, -112]]) }); }
Object.assign(THIN, { n1: 1.5, n3: 1.1, n4: .8, n6: .9, n8: 1.5, n9: 1, n11: 1.2, n12: 1.1 });
Object.assign(REGC, { tet: '#d97757', zyl: '#6a9bcc', kom: '#6d9c86', derm: '#d6a94f' }); PAL.push('#9785b5', '#e2a68b', '#4e79a8', '#9ec8b2', '#ddc873', '#ffffff');
SYSPINS.nacz = [['Tętnice mózgu', 'tet', [60, -100, 1560]], ['Zatoki i żyły', 'zyl', [6, -45, 1634]], ['Komory i płyn', 'kom', [26, -50, 1532]]];
SYSPINS.rdzen.push(['Dermatomy i miotomy', 'derm', [80, -110, 1290]]);
// Które obszary skóry (numer segmentu) i struktury zapalają się razem z wybraną
const SEG = Object.fromEntries('V1 V2 V3 C2 C3 C4 C5 C6 C7 C8 T1 T2 T3 T4 T5 T6 T7 T8 T9 T10 T11 T12 L1 L2 L3 L4 L5 S1 S2 S3'.split(' ').map((k, i) => [k, i + 1]));
const SKINP = { n5: [1, 3], dC5: [7, 7], dC6: [8, 8], dC7: [9, 9], dC8: [10, 10], dT4: [14, 14], dT10: [20, 20], dL1: [23, 23], dL3: [25, 25], dL4: [26, 26], dL5: [27, 27], dS1: [28, 28] };
const REL = { n5: [], n7: [], n11: [], n3: ['moc'], n4: ['moc'], n6: ['moc'], n1: [], dC5: ['rC5', 'nax'], dC6: ['rC6', 'nmc'], dC7: ['rC7', 'nra'], dC8: ['rC8', 'nul'], dT4: ['cT'], dT10: ['cT'], dL1: ['cL'], dL3: ['nfe'], dL4: ['rL4', 'nfe'], dL5: ['rL5', 'npe'], dS1: ['rS1', 'nti'], nax: [], nmc: [], nra: [], nme: [], nul: [], nfe: [], nsc: [], npe: [], nti: [], mdia: ['nph'], oblad: ['npv'], oheart: ['n10', 'sym'], ogut: ['n10'], cst: ['gpre'], dc: ['gpost'], stt: ['gpost'], vla: ['chp'], avb: ['aba'], ica: ['mca', 'aca'] };
const TERR = { aca: 0, mca: 1, pca: 2 };
// Segment skóry w danym punkcie: x od środka ciała, y do tyłu (0 = środek), Z od stóp, w mm
const dermAt = (x, y, z) => { x = Math.abs(x); const Z = z + 1575, mix = (a, b, t) => a + (b - a) * Math.max(0, Math.min(1, t));
  if (Z > 1455) return y < -18 && Z > 1537 ? 1 : y < -42 && Z > 1487 ? 2 : y < -14 && Z < 1560 ? 3 : 4;
  if (Z > 1412) return y < -40 && Z > 1435 ? 3 : 5;
  if (x > mix(196, 142, (Z - 900) / 400) && Z > 640) { const ax = Z > 1050 ? mix(215, 183, (Z - 1050) / 240) : mix(283, 215, (Z - 700) / 350), a = x - ax; if (Z < 800) return a > 15 ? 8 : a > -13 ? 9 : 10; if (Z < 1050) return y > 12 && Math.abs(a) < 14 ? 9 : a > -4 ? 8 : Z < 900 ? 10 : 11; if (Z > 1345) return 6; return a > -6 ? 7 : Z < 1190 ? 11 : 12; }
  if (Z > 872 - (x > 40 ? 0 : (40 - x) * .9)) { const e = Z - .6 * Math.max(0, Math.min(170, y + 80)) * Math.max(0, Math.min(1, (1400 - Z) / 250)); if (Z > 1340 && e > 1335 || Z > 1385) return 6; const i = Math.floor((1335 - e) / 39); return i < 0 ? 12 : i <= 10 ? 12 + i : y > 20 ? x < 62 && Z < 930 ? 30 : i < 13 ? 23 : 24 : 23; }
  const ax = Z > 480 ? mix(82, 92, (Z - 480) / 320) : mix(72, 82, Z / 480), cy = Z > 480 ? mix(26, 4, (Z - 480) / 320) : 30, b = y > cy + 16; if (b && Z > 790 && x < 70) return 30;
  if (Z > 500) { if (b && Math.abs(x - ax) < 42) return x > ax + 16 ? 28 : 29; const s = Z - (x - ax) * .9; return s > 690 ? 24 : s > 505 ? 25 : 26; }
  if (Z < 78) return x > ax + 20 || y > 34 ? 28 : x < ax - 14 && y > -10 ? 26 : 27;
  return b && Math.abs(x - ax) < 36 ? x > ax - 4 ? 28 : 29 : x < ax + 3 ? 26 : 27; };
Object.assign(AREA_BODY, {
  tet: 'lok4:avb lok1:mca nac1:mca nac6:ica nac8:aba nac4:lsa | Koło tętnicze Willisa:ica;Lakuna:lsa;Zespół Wallenberga:avb;Zespół zamknięcia:aba;Tętniak workowaty:aca;Penumbra:mca;Trombektomia:mca;Amaurosis fugax:ica;Rozwarstwienie tętnicy:ica;Aleksja bez agrafii:pca;Choroba moyamoya:ica;Skurcz naczyń mózgowych:mca',
  zyl: ' | Zakrzepica zatok żylnych:sss;Udar żylny:vcor;Przetoka szyjno-jamista:sca;Zespół Tolosy i Hunta:sca',
  kom: 'otep3:vla | Wodogłowie normotensyjne:vla;Malformacja Chiariego:vfo;Prążki oligoklonalne:chp;Wzmożone ciśnienie śródczaszkowe:vla',
  derm: 'lok6:dL5 lok108:dC7 lok109:dS1 | Dermatom;Miotom;Radikulopatia'
});
AREA_BODY.ncz = AREA_BODY.ncz.replace('lok102 lok103 lok104', 'lok102:n3 lok103:n4 lok104:n12');
AREA_BODY.ncz += ';Nerwiak osłonkowy przedsionkowy:n8;Zapalenie nerwu przedsionkowego:n8;Skręcz karku:n11;Zespół opuszkowy:n12';
Object.assign(CASE3D, { mca: ['tet', 'mca'], sah: ['tet', 'aca'], cvt: ['zyl', 'sss'], gca: ['wzrok', 'on'], cblm: ['tet', 'avb'] });
// Nowe przepływy
FLOWS.push(
{ id: 'krew', n: 'Krew płynie do mózgu', g: 'Naczynia i płyn', s: [
  ['klatka', 'hsci', 'Serce', 'Mózg waży 2% ciała, a dostaje około 15% rzutu serca.', 'Migotanie przedsionków: skrzeplina z uszka lewego przedsionka.'],
  ['tet', 'ica', 'Tętnica szyjna wewnętrzna', 'Rozwidlenie na szyi to typowe miejsce blaszki miażdżycowej.', 'Zwężenie: przemijająca ślepota jednego oka i TIA półkulowe.'],
  ['tet', 'mca', 'Tętnica środkowa', 'Najprostsza droga dla zatoru, dlatego zamyka się najczęściej.', 'Niedowład twarzy i ręki z afazją lub zaniedbywaniem.'],
  ['tet', 'lsa', 'Gałązki przeszywające', 'Cienkie tętnice bez połączeń zapasowych zasilają torebkę wewnętrzną.', 'Udar lakunarny lub krwotok w skorupie.'],
  ['czol', 'gpre', 'Kora', 'Tkanka zużywa tlen bez przerwy i nie ma zapasów.', 'Bez przepływu ginie blisko 2 miliony neuronów na minutę.'],
  ['zyl', 'vcor', 'Żyły powierzchowne', 'Krew bez tlenu wraca po powierzchni do zatok.', 'Rozerwanie żył mostkowych: krwiak podtwardówkowy.'],
  ['zyl', 'sss', 'Zatoka strzałkowa górna', 'Zbiera krew i wchłania płyn mózgowo-rdzeniowy.', 'Zakrzepica: ból głowy, napady, obrzęk tarcz.'],
  ['zyl', 'vju', 'Żyła szyjna', 'Odpływ do serca zamyka krąg.', 'Guz otworu szyjnego uciska nerwy IX–XI.']] },
{ id: 'plyn', n: 'Droga płynu mózgowo-rdzeniowego', g: 'Naczynia i płyn', s: [
  ['kom', 'chp', 'Powstaje w splocie', 'Około 500 ml na dobę, a mieści się tylko 150 ml. Płyn wymienia się więc 3 razy dziennie.', 'Acetazolamid zmniejsza wytwarzanie.'],
  ['kom', 'vla', 'Komory boczne', 'Płyn płynie otworami międzykomorowymi do środka.', 'Zatkanie jednego otworu poszerza jedną komorę.'],
  ['kom', 'vth', 'Komora trzecia', 'Szczelina między wzgórzami.', 'Torbiel koloidowa: nagłe wodogłowie.'],
  ['kom', 'vaq', 'Wodociąg mózgu', 'Najwęższe miejsce całej drogi.', 'Zwężenie: szerokie komory boczne i trzecia, normalna czwarta.'],
  ['kom', 'vfo', 'Komora czwarta', 'Trzema otworami płyn wypływa na powierzchnię mózgu i rdzenia.', 'Guz móżdżku: poranne wymioty i ból głowy.'],
  ['rdzen', 'cS', 'Wokół ogona końskiego', 'Tu, poniżej L2, można bezpiecznie nakłuć worek oponowy.', 'Nakłucie przy guzie z efektem masy grozi wgłobieniem.'],
  ['zyl', 'sss', 'Wchłanianie do żył', 'Ziarnistości pajęczynówki oddają płyn do zatoki.', 'Krew lub zapalenie zatyka je i daje wodogłowie komunikujące.']] },
{ id: 'sluch', n: 'Słyszysz swoje imię', g: 'Zmysły', s: [
  ['ncz', 'n8', 'Ślimak i nerw VIII', 'Komórki rzęsate zamieniają drgania na impulsy.', 'Jednostronny niedosłuch i szum: nerwiak osłonkowy.'],
  ['most', 'pons', 'Jądra ślimakowe', 'Większość włókien od razu przechodzi na drugą stronę.', 'Powyżej tego miejsca jednostronne ognisko nie daje głuchoty jednego ucha.'],
  ['srod', 'cinf', 'Wzgórki dolne', 'Mózg porównuje, do którego ucha dźwięk dotarł wcześniej.', 'Trudność w lokalizacji dźwięku.'],
  ['jadra', 'tha', 'Wzgórze', 'Ciało kolankowate przyśrodkowe przekazuje dźwięk do kory.', 'Zaburzenia rozumienia dźwięków, rzadkie.'],
  ['skro', 'gts', 'Kora słuchowa i Wernicke', 'Dźwięk staje się słowem.', 'Pacjent słyszy, ale nie rozumie.'],
  ['czol', 'gorb', 'To o mnie', 'Kora czołowa decyduje, czy odwrócić głowę.', 'Rozproszona uwaga, brak reakcji.']] },
{ id: 'przedsionek', n: 'Utrzymujesz wzrok w biegu', g: 'Odruchy', s: [
  ['ncz', 'n8', 'Kanały półkoliste', 'Ruch głowy przesuwa płyn i pobudza nerw przedsionkowy.', 'Kryształki w kanale: sekundowe zawroty przy zmianie pozycji.'],
  ['opus', 'med', 'Jądra przedsionkowe', 'Na granicy mostu i opuszki sygnał rozdziela się do oczu, móżdżku i rdzenia.', 'Zespół Wallenberga: zawroty z objawami pniowymi.'],
  ['mozdz', 'cbl', 'Korekta w móżdżku', 'Kłaczek dopasowuje siłę odruchu.', 'Prawidłowy test pchnięcia przy ciągłych zawrotach sugeruje udar.'],
  ['ncz', 'n6', 'Nerwy III i VI', 'Oczy skręcają się w stronę przeciwną do głowy.', 'Dodatni test pchnięcia: uszkodzenie obwodowe.']] }
);
