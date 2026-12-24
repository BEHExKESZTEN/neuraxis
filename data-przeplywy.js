// Przepływy sygnału: kroki [region, struktura, tytuł, co się dzieje, co jeśli tu jest uszkodzenie]
const FLOWS = [
{ id: 'ruch', n: 'Zginasz palce', g: 'Ruch', s: [
  ['czol', 'gsm', 'Decyzja i plan', 'Kora przedczołowa i przedruchowa układają plan ruchu.', 'Apraksja lub brak inicjatywy, choć siła jest prawidłowa.'],
  ['czol', 'gpre', 'Rozkaz z kory ruchowej', 'Neurony w polu dłoni wysyłają impuls. Dłoń leży bocznie, noga przyśrodkowo.', 'Niedowład przeciwnej ręki, w lewej półkuli często z afazją.'],
  ['drogi', 'cst', 'W dół i na drugą stronę', 'Impuls biegnie przez torebkę wewnętrzną i pień, krzyżuje się na granicy opuszki i rdzenia.', 'Powyżej skrzyżowania objawy po stronie przeciwnej, poniżej po tej samej.'],
  ['rdzen', 'cC', 'Przełączenie w rdzeniu', 'W rogu przednim C8–Th1 impuls przejmuje dolny neuron ruchowy.', 'Na tym poziomie wiotkość rąk, a poniżej spastyczność nóg.'],
  ['korz', 'rC8', 'Wyjście korzeniem', 'Włókna ruchowe opuszczają kanał korzeniem brzusznym.', 'Ból promieniujący do małego palca i słaby chwyt.'],
  ['rami', 'nme', 'Nerwem do dłoni', 'Impuls skacze między przewężeniami Ranviera, około 50 m/s.', 'Zespół cieśni nadgarstka, bloki przewodzenia w neuropatii.'],
  ['zlacze', 'bout', 'Uwolnienie acetylocholiny', 'Wapń wpływa do zakończenia i pęcherzyki uwalniają przekaźnik.', 'Zespół Lamberta i Eatona, botulizm.'],
  ['zlacze', 'post', 'Receptory na mięśniu', 'Acetylocholina otwiera kanały, a włókno się depolaryzuje.', 'Miastenia: siła spada przy powtarzaniu.'],
  ['miesien', 'mfor', 'Skurcz', 'Zginacze w przedramieniu skracają się i palce się zginają.', 'Miopatia: osłabienie bez zaburzeń czucia.']] },
{ id: 'dotyk', n: 'Czujesz podłogę pod stopą', g: 'Czucie', s: [
  ['noga', 'nti', 'Receptor i nerw', 'Ucisk i drgania ze skóry podeszwy przejmuje nerw piszczelowy.', 'Drętwienie „skarpetkowe” w polineuropatii.'],
  ['korz', 'rS1', 'Zwój i korzeń grzbietowy', 'Ciało pierwszego neuronu leży w zwoju przy kręgosłupie.', 'Ubytek w dermatomie S1, brak odruchu skokowego.'],
  ['drogi', 'dc', 'Sznurami tylnymi w górę', 'Włókna wchodzą do rdzenia i biegną po tej samej stronie aż do opuszki.', 'Ataksja czuciowa, dodatni Romberg: niedobór B12, kiła.'],
  ['opus', 'med', 'Przełączenie i skrzyżowanie', 'W jądrach opuszki rusza drugi neuron i przechodzi na drugą stronę.', 'Przyśrodkowy zespół opuszki: brak czucia ułożenia po stronie przeciwnej.'],
  ['jadra', 'tha', 'Wzgórze', 'Trzeci neuron zaczyna się w jądrze brzusznym tylno-bocznym.', 'Czysty udar czuciowy, później ból wzgórzowy.'],
  ['ciem', 'gpost', 'Odczucie', 'Kora czuciowa rozpoznaje miejsce i rodzaj dotyku.', 'Astereognozja: nie rozpoznaje przedmiotu dotykiem.']] },
{ id: 'bol', n: 'Oparzenie palca', g: 'Czucie', s: [
  ['rami', 'nul', 'Alarm z małego palca', 'Cienkie włókna Aδ niosą ostry ból, a C tępy i późniejszy.', 'Neuropatia cienkich włókien: pieczenie przy prawidłowym przewodnictwie.'],
  ['korz', 'rC8', 'Wejście do rdzenia', 'Impuls wchodzi korzeniem grzbietowym C8.', 'Ból korzeniowy i niedoczulica małego palca.'],
  ['drogi', 'stt', 'Natychmiast na drugą stronę', 'Drugi neuron krzyżuje się w rdzeniu w obrębie 1–2 segmentów i biegnie w górę.', 'Brak czucia bólu po przeciwnej stronie. Jamistość daje ubytek „pelerynowy”.'],
  ['jadra', 'tha', 'Wzgórze', 'Sygnał rozdziela się na lokalizację i emocjonalną stronę bólu.', 'Ból ośrodkowy po udarze wzgórza.'],
  ['ciem', 'gpost', 'Gdzie boli', 'Kora czuciowa wskazuje miejsce.', 'Trudność w lokalizacji bodźca.'],
  ['limb', 'gcin', 'Jak bardzo to przeszkadza', 'Zakręt obręczy i wyspa nadają bólowi emocje.', 'Pacjent czuje ból, ale mu nie przeszkadza (asymbolia bólu, zwykle wyspa).']] },
{ id: 'kolano', n: 'Odruch kolanowy', g: 'Odruchy', s: [
  ['miesien', 'mhip', 'Uderzenie w ścięgno', 'Mięsień czworogłowy rozciąga się, a wrzecionka to wykrywają.', 'Miopatia: odruch długo zachowany.'],
  ['noga', 'nfe', 'Włóknem Ia do rdzenia', 'Nerw udowy niesie sygnał z dużą szybkością.', 'Polineuropatia i uszkodzenie nerwu udowego znoszą odruch.'],
  ['korz', 'rL4', 'Korzenie L3–L4', 'Sygnał wchodzi z tyłu, a wychodzi z przodu.', 'Radikulopatia L4: odruch osłabiony po jednej stronie.'],
  ['rdzen', 'cL', 'Jedna synapsa', 'W zgrubieniu lędźwiowym sygnał trafia wprost na motoneuron. Mózg nie jest potrzebny.', 'Uszkodzenie tego segmentu znosi odruch, a uszkodzenie powyżej go nasila.'],
  ['miesien', 'mhip', 'Wyprost kolana', 'Noga podskakuje po około 30 ms.', 'Klonus i poszerzona strefa: górny neuron ruchowy.']] },
{ id: 'widzenie', n: 'Widzisz twarz', g: 'Zmysły', s: [
  ['wzrok', 'eye', 'Siatkówka', 'Obraz jest odwrócony, więc skroniowe pole pada na nosową część siatkówki.', 'Zator tętnicy siatkówki: nagła ślepota jednego oka.'],
  ['wzrok', 'on', 'Nerw wzrokowy', 'Milion aksonów z jednego oka.', 'Zapalenie nerwu: ból, bledsze barwy, defekt aferentny.'],
  ['wzrok', 'ochi', 'Skrzyżowanie', 'Krzyżują się tylko włókna nosowe.', 'Hemianopsja dwuskroniowa przy gruczolaku przysadki.'],
  ['wzrok', 'otr', 'Pasmo wzrokowe', 'Od tego miejsca każda strona niesie przeciwne pole widzenia.', 'Hemianopsja jednoimienna.'],
  ['jadra', 'tha', 'Ciało kolankowate boczne', 'Stacja we wzgórzu przekazuje sygnał promienistością wzrokową.', 'Płat skroniowy: górny kwadrant. Płat ciemieniowy: dolny.'],
  ['poty', 'occ', 'Kora wzrokowa', 'Powstają krawędzie, kolor i ruch.', 'Hemianopsja z oszczędzeniem plamki, zespół Antona.'],
  ['skro', 'gfus', 'To znajoma twarz', 'Zakręt wrzecionowaty rozpoznaje twarze.', 'Prozopagnozja.']] },
{ id: 'zrenica', n: 'Odruch źrenic na światło', g: 'Odruchy', s: [
  ['wzrok', 'eye', 'Światło w jednym oku', 'Świecisz w lewe oko i obserwujesz oba.', 'Uraz oka i jaskra zmieniają źrenicę bez choroby mózgu.'],
  ['wzrok', 'on', 'Ramię dośrodkowe: nerw II', 'Sygnał biegnie nerwem wzrokowym, a część włókien się krzyżuje.', 'Względny defekt aferentny: przy przenoszeniu światła chora źrenica się rozszerza.'],
  ['srod', 'csup', 'Okolica przedpokrywowa', 'Tu sygnał przechodzi do jąder po obu stronach, dlatego zwężają się obie źrenice.', 'Zespół Parinauda, źrenice Argylla Robertsona.'],
  ['srod', 'mid', 'Jądro Edingera i Westphala', 'Przywspółczulna część nerwu III dostaje rozkaz zwężenia.', 'Ucisk nerwu III: szeroka, sztywna źrenica. To może być wgłobienie lub tętniak.'],
  ['wzrok', 'eye', 'Obie źrenice wąskie', 'Reakcja bezpośrednia i konsensualna.', 'Wąska źrenica z opadnięciem powieki: zespół Hornera.']] },
{ id: 'mowa', n: 'Powtarzasz usłyszane słowo', g: 'Mowa', s: [
  ['skro', 'gts', 'Rozumienie', 'Kora słuchowa i okolica Wernickego dekodują słowo.', 'Afazja Wernickego: mowa płynna bez sensu.'],
  ['ciem', 'gsup', 'Pęczek łukowaty', 'Informacja przechodzi pod zakrętem nadbrzeżnym do przodu.', 'Afazja kondukcyjna: rozumie i mówi, ale nie powtarza.'],
  ['czol', 'gif', 'Plan wypowiedzi', 'Okolica Broki układa głoski i gramatykę.', 'Afazja Broki: mowa krótka, z wysiłkiem.'],
  ['czol', 'gpre', 'Kora ruchowa ust i krtani', 'Dolna część zakrętu przedśrodkowego steruje twarzą.', 'Dyzartria i niedowład dolnej części twarzy.'],
  ['ncz', 'n10', 'Nerwy czaszkowe', 'Nerwy VII, IX, X i XII uruchamiają usta, podniebienie, krtań i język.', 'Zespół opuszkowy: mowa nosowa, dysfagia.'],
  ['miesien', 'mface', 'Słowo', 'Mięśnie twarzy, języka i krtani tworzą dźwięk.', 'Miastenia: głos słabnie w trakcie rozmowy.']] },
{ id: 'oddech', n: 'Bierzesz wdech', g: 'Funkcje życiowe', s: [
  ['opus', 'med', 'Rytm oddechu', 'Ośrodki w opuszce reagują na dwutlenek węgla.', 'Bezdech, oddech ataktyczny.'],
  ['rdzen', 'cC', 'Segmenty C3–C5', 'Rdzeń szyjny przekazuje rozkaz do nerwu przeponowego.', 'Uszkodzenie powyżej C4 wymaga respiratora.'],
  ['miesien', 'mdia', 'Przepona schodzi w dół', 'Ciśnienie w klatce spada i powietrze wpływa.', 'Duszność na leżąco. Mierz FVC, nie czekaj na spadek saturacji.']] },
{ id: 'pecherz', n: 'Kontrola pęcherza', g: 'Funkcje życiowe', s: [
  ['moczowy', 'upec', 'Pęcherz się wypełnia', 'Receptory ściany wysyłają sygnał o rozciągnięciu.', 'Neuropatia cukrzycowa: brak uczucia parcia.'],
  ['rdzen', 'cS', 'Segmenty S2–S4', 'Tu zamyka się odruch opróżniania.', 'Ogon koński: zatrzymanie moczu i kapanie z przepełnienia.'],
  ['most', 'pons', 'Ośrodek mikcji w moście', 'Koordynuje skurcz pęcherza z rozluźnieniem zwieracza.', 'Uszkodzenie rdzenia poniżej mostu: dyssynergia i zaleganie.'],
  ['czol', 'gsf', 'Decyzja, czy teraz', 'Przyśrodkowa kora czołowa hamuje odruch do właściwej chwili.', 'Nietrzymanie bez skrępowania: wodogłowie normotensyjne, zespół czołowy.']] },
{ id: 'dopamina', n: 'Pętla dopaminowa', g: 'Ruch', s: [
  ['srod', 'mid', 'Istota czarna', 'Neurony produkują dopaminę i wysyłają ją do prążkowia.', 'Choroba Parkinsona: objawy po utracie ponad połowy neuronów.'],
  ['jadra', 'put', 'Skorupa', 'Dopamina wzmacnia szlak D1 (ruszaj) i tłumi D2 (stój).', 'Neuroleptyki i metoklopramid blokują D2: parkinsonizm polekowy.'],
  ['jadra', 'pal', 'Gałka blada', 'Stale hamuje wzgórze. Gdy szlak D1 ją wyciszy, ruch rusza.', 'Nadmierne hamowanie to bradykinezja, zbyt słabe to pląsawica.'],
  ['jadra', 'tha', 'Wzgórze', 'Odhamowane wzgórze pobudza korę.', 'Miejsce zabiegu w drżeniu (jądro VIM).'],
  ['czol', 'gsf', 'Dodatkowe pole ruchowe', 'Ruch zaczyna się płynnie i z właściwą amplitudą.', 'Zastyganie przy ruszaniu, pomaga wskazówka wzrokowa.']] },
{ id: 'koordynacja', n: 'Trafiasz palcem do nosa', g: 'Ruch', s: [
  ['czol', 'gpre', 'Kopia rozkazu', 'Kora wysyła rozkaz do ręki i jego kopię do móżdżku.', 'Niedowład, który może udawać niezborność.'],
  ['most', 'pons', 'Jądra mostu', 'Kopia przechodzi na drugą stronę do przeciwnej półkuli móżdżku.', 'Udar mostu: niezborność z niedowładem po tej samej stronie ciała.'],
  ['mozdz', 'cbl', 'Porównanie planu z ruchem', 'Móżdżek porównuje zamiar z czuciem ułożenia i liczy poprawkę.', 'Dysmetria i drżenie zamiarowe po stronie ogniska.'],
  ['jadra', 'tha', 'Powrót przez wzgórze', 'Poprawka krzyżuje się ponownie i wraca do kory.', 'Podwójne skrzyżowanie wyjaśnia objawy po tej samej stronie.'],
  ['rami', 'nmc', 'Dokładny ruch', 'Ręka hamuje dokładnie przed nosem.', 'Ataksja nasilona po zamknięciu oczu jest czuciowa, nie móżdżkowa.']] },
{ id: 'pamiec', n: 'Zapamiętujesz imię', g: 'Pamięć', s: [
  ['czol', 'gsm', 'Uwaga', 'Kora przedczołowa utrzymuje imię przez kilka sekund.', 'Majaczenie i depresja psują już ten etap.'],
  ['limb', 'gph', 'Brama do hipokampa', 'Kora śródwęchowa przekazuje informację dalej.', 'Pierwsze miejsce splątków tau w chorobie Alzheimera.'],
  ['limb', 'hip', 'Zapis', 'Hipokamp łączy imię z twarzą i miejscem.', 'Niepamięć następcza. Podpowiedź nie pomaga.'],
  ['jadra', 'tha', 'Obwód Papeza', 'Ciała suteczkowate i wzgórze utrwalają ślad.', 'Zespół Korsakowa z konfabulacjami.'],
  ['skro', 'gti', 'Magazyn wiedzy', 'Znaczenie trafia do kory skroniowej.', 'Otępienie semantyczne: utrata znaczenia słów.']] }
];
// Postępowanie krok po kroku: [czas lub moment, działanie, pułapka]
const ALG = [
{ n: 'Podejrzenie udaru', d: 'nac', s: [['0 min', 'Ustal, kiedy chory był ostatnio zdrowy. Oceń NIHSS, ciśnienie i glikemię.', 'Hipoglikemia i niedowład Todda mogą udawać udar.'], ['Do 20 min', 'TK bez kontrastu i angio-TK łuku aorty, szyi i głowy.', 'Nie czekaj na kreatyninę, jeśli opóźni to obrazowanie.'], ['Do 60 min', 'Tromboliza: tenekteplaza 0,25 mg/kg (maks. 25 mg) albo alteplaza 0,9 mg/kg (maks. 90 mg), do 4,5 godziny.', 'Ciśnienie przed lekiem nie wyższe niż 185/110.'], ['Równolegle', 'Niedrożność dużego naczynia: trombektomia. Nie czekaj na efekt trombolizy.', 'Do 24 godzin przy doborze obrazowym.'], ['Pierwsza doba', 'Oddział udarowy, RR do 180/105, bez leków przeciwpłytkowych przez 24 godziny po trombolizie, test połykania.', 'Nowy ból głowy: przerwij lek i powtórz TK.'], ['Potem', 'Szukaj przyczyny: rytm serca, tętnice szyjne, echo. Dobierz profilaktykę.', 'Zwężenie objawowe: zabieg najlepiej do 2 tygodni.']] },
{ n: 'Stan padaczkowy', d: 'pad', s: [['0–5 min', 'Drogi oddechowe, tlen, glikemia, dostęp dożylny, pomiar czasu.', 'Podejrzenie niedożywienia lub alkoholu: tiamina.'], ['5 min', 'Benzodiazepina w pełnej dawce: lorazepam 0,1 mg/kg i.v. (maks. 4 mg), diazepam i.v. lub midazolam 10 mg i.m. powyżej 40 kg.', 'Najczęstszy błąd to zbyt mała dawka.'], ['20 min', 'Lewetyracetam 60 mg/kg (maks. 4500 mg), walproinian 40 mg/kg (maks. 3000 mg) lub fosfenytoina 20 mg PE/kg (maks. 1500 mg PE).', 'Walproinian nie w ciąży i nie w chorobach mitochondrialnych.'], ['40 min', 'Intensywna terapia, intubacja, propofol lub midazolam, ciągłe EEG.', 'Ustanie drgawek nie oznacza końca napadu.'], ['Cały czas', 'Szukaj przyczyny: TK, elektrolity, stężenie leków, nakłucie przy gorączce.', 'Przy gorączce dodaj antybiotyk i acyklowir.']] },
{ n: 'Piorunujący ból głowy', d: 'bol', s: [['Od razu', 'TK bez kontrastu.', 'Do 6 godzin czułość jest bardzo wysoka, potem spada.'], ['TK ujemna', 'Nakłucie lędźwiowe (ksantochromia najpewniejsza po 12 godzinach) lub angio-TK.', 'Skrwawienie igłą nie daje ksantochromii.'], ['SAH potwierdzony', 'Angio-TK, nimodypina 60 mg co 4 godziny, kontrola ciśnienia.', 'Nagłe pogorszenie: ponowne krwawienie lub wodogłowie.'], ['Do 24 godzin', 'Zaopatrzenie tętniaka.', 'Decyduje zespół neurochirurga i radiologa zabiegowego.'], ['Dni 4–14', 'Czujność na skurcz naczyń.', 'Nowy deficyt przy TK bez krwi: opóźnione niedokrwienie.'], ['Gdy to nie SAH', 'Pomyśl o rozwarstwieniu, zakrzepicy zatok, RCVS i udarze przysadki.', 'Wykonaj obrazowanie naczyń, w tym żył.']] },
{ n: 'Podejrzenie bakteryjnego zapalenia opon', d: 'inf', s: [['0 min', 'Posiewy krwi.', 'Nie czekaj na wynik.'], ['Do 60 min', 'Deksametazon 10 mg i.v. razem z ceftriaksonem 2 g i wankomycyną. Powyżej 50 lat także ampicylina.', 'TK nie może opóźnić antybiotyku.'], ['TK przed nakłuciem', 'Tylko przy deficycie, zaburzeniach świadomości, napadzie, tarczy zastoinowej lub immunosupresji.', 'U pozostałych od razu nakłucie.'], ['Płyn', 'Komórki, glukoza razem z glikemią, białko, posiew, PCR.', 'Niska glukoza i granulocyty: bakterie.'], ['Zapalenie mózgu?', 'Splątanie lub napad: dodaj acyklowir 10 mg/kg co 8 godzin.', 'Pierwszy PCR HSV może być ujemny.'], ['Otoczenie', 'Meningokoki: profilaktyka kontaktów i zgłoszenie.', 'Kontroluj słuch po leczeniu.']] },
{ n: 'Szybko narastająca słabość nóg', d: 'nm', s: [['Najpierw', 'Oddychanie i połykanie: zmierz FVC.', 'Saturacja spada na końcu.'], ['Poziom czucia lub zwieracze?', 'Tak: pilny MR całego kręgosłupa.', 'Szok rdzeniowy też znosi odruchy.'], ['Brak odruchów, bez poziomu', 'Myśl o GBS: przewodnictwo i nakłucie.', 'W pierwszym tygodniu płyn bywa prawidłowy.'], ['Męczliwość i opadanie powiek', 'Złącze: miastenia lub botulizm.', 'Szerokie źrenice przemawiają za botulizmem.'], ['Zawsze', 'Potas, CK, TSH, leki i toksyny.', 'Porażenie okresowe mija po wyrównaniu potasu.'], ['GBS', 'Immunoglobuliny 0,4 g/kg przez 5 dni albo plazmafereza, monitorowanie rytmu i RR.', 'Same steroidy nie pomagają.']] },
{ n: 'Ucisk rdzenia lub ogona końskiego', d: 'nag', s: [['Od razu', 'Zapytaj wprost o mocz, stolec, krocze i zbadaj zwieracz.', 'Pacjent sam tego nie powie.'], ['Do kilku godzin', 'Pilny MR: w nowotworze całego kręgosłupa.', 'RTG niczego nie wyklucza.'], ['Nowotwór', 'Deksametazon przed obrazowaniem, jeśli obraz jest typowy.', 'Podejrzenie chłoniaka: rozważ biopsję przed steroidem.'], ['Gorączka', 'Ropień nadtwardówkowy: posiewy, antybiotyk, neurochirurg.', 'Nie wykonuj nakłucia przez ropień.'], ['24–48 godzin', 'Odbarczenie. Sprawność po zabiegu zależy od sprawności przed nim.', 'Zacewnikuj pęcherz przy zaleganiu.']] },
{ n: 'Ciągłe zawroty', d: 'roz', s: [['Pytania', 'Czy trwają bez przerwy i czy chory może sam siedzieć?', 'Rodzaj zawrotu mało mówi.'], ['HINTS', 'Pchnięcie głowy, oczopląs, odchylenie skośne. Tylko przy trwających zawrotach z oczopląsem.', 'Prawidłowe pchnięcie głowy to zły znak.'], ['Cechy ośrodkowe', 'Udar tylnego dołu: obrazowanie naczyń, oddział udarowy.', 'TK i wczesny DWI mogą być prawidłowe.'], ['Cechy obwodowe', 'Zapalenie nerwu przedsionkowego: krótko leki objawowe, potem rehabilitacja.', 'Nagły niedosłuch może oznaczać udar AICA.'], ['Zawroty tylko przy zmianie pozycji', 'Test Dixa i Hallpike’a, manewr Epleya.', 'Tu nie stosuje się HINTS.']] },
{ n: 'Pacjent nieprzytomny', d: 'nag', s: [['0–5 min', 'ABC, szyja, glikemia, GCS, temperatura.', 'GCS do 8: zabezpiecz drogi oddechowe.'], ['Leki', 'Glukoza przy hipoglikemii razem z tiaminą, nalokson przy wąskich źrenicach i wolnym oddechu.', 'Flumazenil może wywołać napady.'], ['Źrenice i ruchy oczu', 'Jedna szeroka: wgłobienie. Szpilkowate: opioidy lub most.', 'Zachowane reakcje źrenic sugerują przyczynę metaboliczną.'], ['Obrazowanie', 'TK, a przy podejrzeniu niedrożności tętnicy podstawnej angio-TK.', 'Prawidłowa TK nie wyklucza udaru pnia.'], ['Dalej', 'Laboratorium, toksykologia, nakłucie, EEG.', 'Niedrgawkowy stan padaczkowy łatwo przeoczyć.']] }
];
