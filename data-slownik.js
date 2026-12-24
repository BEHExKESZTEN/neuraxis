// termin|angielski lub łaciński odpowiednik|dziedzina|definicja
const G_RAW = `
Abulia|abulia|otep|Skrajne ubóstwo inicjatywy i napędu, typowe dla uszkodzeń przyśrodkowych płatów czołowych.
Adiadochokineza|dysdiadochokinesia|lok|Niemożność szybkiego wykonywania ruchów naprzemiennych. Objaw móżdżkowy.
Afazja Broki|Broca aphasia|lok|Mowa niepłynna i pełna wysiłku przy względnie zachowanym rozumieniu. Tylna część dolnego zakrętu czołowego.
Afazja Wernickego|Wernicke aphasia|lok|Mowa płynna, ale pozbawiona sensu, ze złym rozumieniem i brakiem krytycyzmu. Tylna część górnego zakrętu skroniowego.
Afazja kondukcyjna|conduction aphasia|lok|Wybiórczo zaburzone powtarzanie przy dobrym rozumieniu i płynnej mowie. Pęczek łukowaty.
Afazja globalna|global aphasia|lok|Utrata mówienia, rozumienia i powtarzania. Zwykle rozległy udar lewej tętnicy środkowej mózgu.
Agnozja|agnosia|lok|Niezdolność rozpoznawania bodźców mimo sprawnych zmysłów.
Agrafestezja|agraphesthesia|lok|Nierozpoznawanie znaków kreślonych na skórze. Kora ciemieniowa.
Akatyzja|akathisia|ruch|Wewnętrzny przymus poruszania się, częsty po lekach blokujących dopaminę.
Akineza|akinesia|ruch|Brak lub znaczne zubożenie ruchów dowolnych.
Akwaporyna 4|aquaporin-4 (AQP4)|dem|Kanał wodny astrocytów i cel przeciwciał w NMOSD.
Aleksja bez agrafii|alexia without agraphia|lok|Pacjent pisze, ale nie potrafi czytać. Lewa kora potyliczna i płat ciała modzelowatego.
Amaurosis fugax|amaurosis fugax|nac|Przemijająca ślepota jednego oka, zwykle z zatoru od tętnicy szyjnej. U starszych wymaga wykluczenia GCA.
Amyloid beta|amyloid beta|otep|Peptyd tworzący blaszki w chorobie Alzheimera. W płynie jego stężenie (Aβ42) maleje.
Angiopatia amyloidowa|cerebral amyloid angiopathy|nac|Odkładanie amyloidu w ścianach naczyń kory i opon. Powoduje krwotoki płatowe u osób starszych.
Anizokoria|anisocoria|lok|Nierówność źrenic. Różnica większa w ciemności sugeruje zespół Hornera, większa w świetle uszkodzenie przywspółczulne.
Anozognozja|anosognosia|lok|Nieświadomość własnego deficytu, częsta po uszkodzeniu prawej półkuli.
Apraksja|apraxia|lok|Niezdolność wykonania wyuczonego ruchu mimo zachowanej siły i czucia.
ARIA|amyloid-related imaging abnormalities|otep|Obrzęk (ARIA-E) lub mikrokrwawienia (ARIA-H) związane z leczeniem przeciwamyloidowym.
Asterixis|asterixis|roz|Drżenie grubofaliste, czyli krótkie zaniki napięcia. Encefalopatia wątrobowa, mocznicowa lub hiperkapnia.
Astereognozja|astereognosis|lok|Nierozpoznawanie przedmiotów dotykiem przy zamkniętych oczach. Kora ciemieniowa.
Ataksja|ataxia|lok|Niezborność ruchów pochodzenia móżdżkowego, czuciowego lub przedsionkowego.
Ataksja Friedreicha|Friedreich ataxia|ruch|Najczęstsza dziedziczna ataksja, powtórzenia GAA w genie FXN, kardiomiopatia, cukrzyca, skolioza.
Atetoza|athetosis|ruch|Powolne, wijące ruchy mimowolne, głównie dystalne.
Aura|aura|pad|Subiektywny początek napadu ogniskowego albo objawy ogniskowe poprzedzające migrenę.
Automatyzmy|automatisms|pad|Bezcelowe, powtarzane czynności w czasie napadu, np. mlaskanie.
Balizm|ballism|ruch|Gwałtowne, zamaszyste ruchy proksymalne. Klasycznie jądro niskowzgórzowe po przeciwnej stronie.
Bariera krew-mózg|blood-brain barrier|lok|Śródbłonek o ścisłych połączeniach z astrocytami i perycytami, który ogranicza przenikanie substancji do mózgu.
Białko 14-3-3|14-3-3 protein|otep|Nieswoisty marker szybkiego rozpadu neuronów, oznaczany przy podejrzeniu CJD.
Efekt końca dawki|wearing-off|ruch|Skracanie się czasu działania dawki lewodopy w zaawansowanej chorobie Parkinsona.
Blaszka demielinizacyjna|demyelinating plaque|dem|Ognisko utraty mieliny z zapaleniem i gliozą.
Blok przewodzenia|conduction block|nm|Spadek amplitudy odpowiedzi ruchowej między dwoma punktami stymulacji. Cecha demielinizacji.
Bradykinezja|bradykinesia|ruch|Spowolnienie ruchu ze zmniejszaniem się amplitudy przy powtarzaniu. Warunek rozpoznania parkinsonizmu.
Bradyfrenia|bradyphrenia|otep|Spowolnienie procesów myślowych, typowe dla otępień podkorowych.
CADASIL|CADASIL|nac|Dziedziczna choroba małych naczyń (gen NOTCH3): migrena z aurą, udary lakunarne, otępienie.
CGRP|calcitonin gene-related peptide|bol|Neuropeptyd kluczowy w migrenie i cel nowych leków.
Chód drobnymi krokami|marche à petits pas|ruch|Krótkie, szurające kroki w parkinsonizmie i chorobie małych naczyń.
Chód koguci|steppage gait|nm|Wysokie unoszenie kolana z powodu opadania stopy.
Chód kaczkowaty|waddling gait|nm|Kołysanie miednicą przy osłabieniu mięśni pośladkowych, np. w dystrofii.
Chromanie żuchwy|jaw claudication|bol|Ból mięśni żwaczy przy jedzeniu, bardzo sugestywny dla GCA.
Choroba Alzheimera|Alzheimer disease|otep|Najczęstsza przyczyna otępienia. Blaszki amyloidowe i splątki tau.
Choroba Creutzfeldta i Jakoba|Creutzfeldt-Jakob disease|otep|Choroba prionowa z szybkim otępieniem, miokloniami i ataksją.
Choroba Huntingtona|Huntington disease|ruch|Pląsawica, zaburzenia psychiczne i otępienie wskutek powtórzeń CAG w genie HTT.
Choroba Ménière’a|Ménière disease|roz|Napady zawrotów trwające od 20 minut do 12 godzin, z szumem i niedosłuchem niskich częstotliwości.
Choroba moyamoya|moyamoya disease|nac|Postępujące zwężenie końcowych odcinków tętnic szyjnych z siecią kruchych naczyń obocznych.
Choroba Parkinsona|Parkinson disease|ruch|Synukleinopatia z utratą neuronów istoty czarnej. Asymetryczny parkinsonizm reagujący na lewodopę.
Choroba Pompego|Pompe disease|nm|Niedobór kwaśnej alfa-glukozydazy z osłabieniem proksymalnym i oddechowym.
Choroba Wilsona|Wilson disease|ruch|Zaburzenie wydalania miedzi (gen ATP7B). Objawy neurologiczne, wątrobowe i psychiatryczne.
Ciała Lewy’ego|Lewy bodies|otep|Wtręty alfa-synukleiny w neuronach.
Ciśnienie perfuzyjne mózgu|cerebral perfusion pressure|onk|Średnie ciśnienie tętnicze pomniejszone o ciśnienie śródczaszkowe. Cel to zwykle 60–70 mm Hg.
CIDP|chronic inflammatory demyelinating polyneuropathy|nm|Przewlekła zapalna polineuropatia demielinizacyjna, trwająca ponad 8 tygodni, reaguje na steroidy.
Dermatom|dermatome|lok|Obszar skóry unerwiony przez jeden korzeń czuciowy.
Wzorzec delta brush|extreme delta brush|dem|Wzorzec EEG opisywany w zapaleniu mózgu anty-NMDAR.
Dyplopia|diplopia|lok|Podwójne widzenie. Jeśli znika po zasłonięciu jednego oka, jest obuoczne i ma przyczynę neurologiczną.
Dysfagia|dysphagia|nm|Zaburzenie połykania. Po udarze trzeba je ocenić przed podaniem jedzenia.
Dyskinezy późne|tardive dyskinesia|ruch|Przewlekłe ruchy mimowolne po lekach blokujących D2. Leczenie: inhibitory VMAT2.
Oczopląs|nystagmus|roz|Mimowolne rytmiczne ruchy gałek ocznych. Kierunek opisuje faza szybka.
Dysmetria|dysmetria|lok|Niewłaściwa ocena odległości ruchu, celowanie obok. Półkula móżdżku po tej samej stronie.
Dyssynergia|dyssynergia|lok|Rozkład złożonego ruchu na etapy. Objaw móżdżkowy.
Dystonia|dystonia|ruch|Utrwalone lub przerywane skurcze mięśni powodujące skręcanie i nieprawidłowe pozycje.
Dystrofia Duchenne’a|Duchenne muscular dystrophy|nm|Brak dystrofiny, sprzężona z chromosomem X. Początek w dzieciństwie, objaw Gowersa.
Dystrofia miotoniczna|myotonic dystrophy|nm|Miotonia, osłabienie dystalne, zaćma i zaburzenia rytmu. Powtórzenia CTG (typ 1).
Dyzartria|dysarthria|lok|Zaburzenie artykulacji przy zachowanej treści językowej.
Dyzestezja|dysesthesia|lok|Nieprzyjemne, nieprawidłowe odczucie, samoistne lub po dotyku.
EDSS|Expanded Disability Status Scale|dem|Skala niesprawności w SM od 0 do 10. Od 4,0 zależy głównie od chodzenia.
EEG|electroencephalography|pad|Zapis czynności bioelektrycznej mózgu. Prawidłowy zapis międzynapadowy nie wyklucza padaczki.
Efekt masy|mass effect|onk|Przemieszczenie struktur mózgu przez guz, krew lub obrzęk.
Encefalopatia|encephalopathy|roz|Rozlane zaburzenie czynności mózgu, najczęściej metaboliczne lub toksyczne.
Encefalopatia Hashimoto (SREAT)|SREAT|dem|Encefalopatia reagująca na steroidy, związana z przeciwciałami przeciwtarczycowymi. Rozpoznanie z wykluczenia.
Encefalopatia Wernickego|Wernicke encephalopathy|nag|Skutek niedoboru tiaminy: splątanie, zaburzenia gałkoruchowe, ataksja.
Epileptogeneza|epileptogenesis|pad|Proces, w którym zdrowa sieć neuronów nabywa zdolność do generowania napadów.
Fala F|F-wave|nm|Późna odpowiedź ruchowa oceniająca proksymalne odcinki nerwów. Jej brak bywa wczesnym objawem GBS.
Fascykulacje|fasciculations|nm|Widoczne skurcze pojedynczych jednostek ruchowych. Izolowane, bez osłabienia, są zwykle łagodne.
Fenomen „on-off”|on-off phenomenon|ruch|Nagłe przejścia między dobrą sprawnością a zablokowaniem w chorobie Parkinsona.
FLAIR|FLAIR|dem|Sekwencja MR tłumiąca sygnał płynu. Ułatwia wykrycie zmian przykomorowych.
Fotofobia|photophobia|bol|Nadwrażliwość na światło w migrenie i podrażnieniu opon.
Glejak wielopostaciowy|glioblastoma|onk|Najczęstszy złośliwy pierwotny guz mózgu dorosłych, IDH-dziki, stopnia 4.
Glioza|gliosis|lok|Rozplem astrocytów w odpowiedzi na uszkodzenie.
GCS|Glasgow Coma Scale|nag|Skala śpiączki: otwieranie oczu 1–4, odpowiedź słowna 1–5, ruchowa 1–6.
Hematomielia|hematomyelia|nag|Krwawienie do miąższu rdzenia.
Hemianestezja|hemianesthesia|lok|Zniesienie czucia w połowie ciała.
Hemianopsja|hemianopia|lok|Ubytek połowy pola widzenia. Jednoimienna leży za skrzyżowaniem, dwuskroniowa w skrzyżowaniu.
Hemikrania ciągła|hemicrania continua|bol|Stały jednostronny ból z objawami autonomicznymi, całkowicie ustępujący po indometacynie.
Hemipareza|hemiparesis|lok|Częściowy niedowład połowy ciała.
Hiperakuzja|hyperacusis|lok|Nadwrażliwość na dźwięki. W porażeniu nerwu VII wynika z zajęcia nerwu strzemiączkowego.
Hiperrefleksja|hyperreflexia|lok|Wygórowanie odruchów ścięgnistych, objaw górnego neuronu ruchowego.
Hipokretyna|hypocretin, orexin|roz|Neuropeptyd podwzgórza utrzymujący czuwanie. Jego brak powoduje narkolepsję typu 1.
Hipomimia|hypomimia|ruch|Uboga mimika, „twarz maskowata”.
HINTS|HINTS|roz|Badanie przyłóżkowe: pchnięcie głowy, oczopląs, odchylenie skośne. Odróżnia udar od zapalenia nerwu przedsionkowego.
Jamistość rdzenia|syringomyelia|lok|Jama płynowa w rdzeniu z rozszczepionym zaburzeniem czucia, często z malformacją Chiariego.
Jądro niskowzgórzowe|subthalamic nucleus|ruch|Cel głębokiej stymulacji mózgu w chorobie Parkinsona.
Jednostka ruchowa|motor unit|nm|Motoneuron z wszystkimi włóknami mięśniowymi, które unerwia.
Katapleksja|cataplexy|roz|Nagła utrata napięcia mięśni wywołana emocją, przy zachowanej świadomości.
Katatonia|catatonia|nag|Zespół psychoruchowy z osłupieniem, mutyzmem i zastyganiem. Leczenie: lorazepam, elektrowstrząsy.
Złożony zespół bólu regionalnego|CRPS|bol|Ból nieproporcjonalny do urazu z zaburzeniami naczynioruchowymi i troficznymi.
Klonus|clonus|lok|Rytmiczne skurcze przy rozciąganiu mięśnia, objaw górnego neuronu.
Koło tętnicze Willisa|circle of Willis|nac|Pierścień połączeń tętnic podstawy mózgu. Częste miejsce tętniaków.
Konfabulacja|confabulation|otep|Nieświadome wypełnianie luk pamięciowych zmyśloną treścią, np. w zespole Korsakowa.
Kraniektomia odbarczająca|decompressive craniectomy|nac|Czasowe usunięcie płata kości w złośliwym udarze lub urazie.
Kryteria McDonalda|McDonald criteria|dem|Kryteria rozpoznania SM. Wersja 2024 uwzględnia nerw wzrokowy i kappa-FLC.
Kryza oczna|oculogyric crisis|ruch|Napadowe utrwalone zwrócenie gałek ku górze, zwykle ostra dystonia polekowa.
Ksantochromia|xanthochromia|nac|Żółte zabarwienie płynu po rozpadzie krwinek. Potwierdza krwotok podpajęczynówkowy.
Kurcz pisarski|writer’s cramp|ruch|Dystonia zadaniowa dłoni pojawiająca się przy pisaniu.
Lakuna|lacune|nac|Mały zawał głęboki (do 15 mm) z zamknięcia tętniczki przeszywającej.
Leukoarajoza|leukoaraiosis|nac|Zmiany istoty białej w chorobie małych naczyń.
Leukodystrofia|leukodystrophy|dem|Dziedziczne zaburzenie tworzenia lub utrzymania mieliny.
Lewodopa|levodopa|ruch|Prekursor dopaminy, najskuteczniejszy lek objawowy w chorobie Parkinsona.
Łańcuchy lekkie neurofilamentu|neurofilament light (NfL)|dem|Marker uszkodzenia aksonów we krwi i płynie, przydatny w SM i SLA.
Łańcuchy lekkie kappa|kappa free light chains|dem|Marker wewnątrzoponowej syntezy immunoglobulin, zamienny z prążkami w kryteriach 2024.
Malformacja Chiariego|Chiari malformation|onk|Przemieszczenie migdałków móżdżku przez otwór wielki. Ból potylicy przy kaszlu.
Malformacja tętniczo-żylna|arteriovenous malformation|nac|Bezpośrednie połączenie tętnic i żył bez kapilar. Krwotok lub napady u młodych.
Majaczenie|delirium|otep|Ostre, zmienne zaburzenie uwagi i świadomości o przyczynie somatycznej.
Meralgia paraesthetica|meralgia paresthetica|nm|Pieczenie bocznej powierzchni uda z ucisku nerwu skórnego bocznego uda.
Miastenia|myasthenia gravis|nm|Autoimmunologiczna choroba złącza z męczliwością mięśni.
Mielopatia|myelopathy|lok|Uszkodzenie rdzenia. U starszych najczęściej szyjna spondylotyczna.
Migrena|migraine|bol|Napadowy ból głowy 4–72 h z nadwrażliwością na bodźce i nudnościami.
Migrena przedsionkowa|vestibular migraine|roz|Epizody zawrotów trwające od 5 minut do 72 godzin u osoby z migreną.
Mikrografia|micrographia|ruch|Zmniejszające się pismo w parkinsonizmie.
Mioklonie|myoclonus|pad|Nagłe, bardzo krótkie zrywania mięśniowe.
Miopatia|myopathy|nm|Choroba mięśni. Zwykle proksymalne osłabienie bez zaburzeń czucia.
Miotom|myotome|lok|Grupa mięśni unerwiona przez jeden korzeń.
Miotonia|myotonia|nm|Opóźniony rozkurcz mięśnia, np. trudność z puszczeniem dłoni.
MMSE|Mini-Mental State Examination|otep|Przesiewowy test poznawczy na 30 punktów, mało czuły na zaburzenia czołowe.
MoCA|Montreal Cognitive Assessment|otep|Test przesiewowy czulszy niż MMSE w łagodnych zaburzeniach poznawczych.
MOGAD|MOG antibody-associated disease|dem|Choroba demielinizacyjna z przeciwciałami przeciw glikoproteinie mieliny oligodendrocytów.
mRS|modified Rankin Scale|nac|Skala niesprawności po udarze od 0 (bez objawów) do 6 (zgon).
Napad ogniskowy|focal seizure|pad|Napad zaczynający się w sieci jednej półkuli, z zachowaną lub zaburzoną świadomością.
Napad nieświadomości|absence seizure|pad|Krótka przerwa w kontakcie z zespołami iglica-fala 3 Hz.
Napad toniczno-kloniczny|tonic-clonic seizure|pad|Faza sztywności, potem rytmiczne drgawki, następnie splątanie.
Napad psychogenny (PNES)|psychogenic non-epileptic seizure|pad|Zdarzenie przypominające napad bez wyładowań w EEG.
Narkolepsja|narcolepsy|roz|Nadmierna senność, epizody REM na jawie, a w typie 1 katapleksja.
Neglect, zespół zaniedbywania|hemispatial neglect|lok|Pomijanie połowy przestrzeni, zwykle lewej po uszkodzeniu prawej kory ciemieniowej.
Nerwiak osłonkowy przedsionkowy|vestibular schwannoma|onk|Łagodny guz kąta mostowo-móżdżkowego z jednostronnym niedosłuchem. Obustronny w NF2.
Neuralgia trójdzielna|trigeminal neuralgia|bol|Ułamkowe, elektryzujące bóle twarzy wywoływane dotykiem.
Neuroborelioza|neuroborreliosis|inf|Zajęcie układu nerwowego przez Borrelia: porażenie VII, radikulopatia, zapalenie opon.
Neuropatia cienkich włókien|small fiber neuropathy|nm|Piekący ból i zaburzenia autonomiczne przy prawidłowym przewodnictwie. Biopsja skóry.
Niedowład Todda|Todd paresis|pad|Przemijające osłabienie po napadzie ogniskowym, zwykle do 24–48 godzin.
NIHSS|NIH Stroke Scale|nac|Skala ciężkości udaru od 0 do 42 punktów.
NMOSD|neuromyelitis optica spectrum disorder|dem|Astrocytopatia z zajęciem nerwów wzrokowych, rdzenia i pola najdalszego.
Nerw błędny|vagus nerve|lok|Nerw X: podniebienie, krtań, unerwienie przywspółczulne narządów.
Objaw Babińskiego|Babinski sign|lok|Grzbietowe zgięcie palucha po podrażnieniu podeszwy. Uszkodzenie drogi piramidowej.
Objaw Brudzińskiego|Brudzinski sign|inf|Zgięcie bioder i kolan przy biernym zgięciu karku.
Objaw Gowersa|Gowers sign|nm|Wspinanie się rękami po własnych udach przy wstawaniu.
Objaw Hoffmanna|Hoffmann sign|lok|Zgięcie kciuka po trąceniu paznokcia palca środkowego. Górny neuron powyżej C5–C6.
Objaw Kerniga|Kernig sign|inf|Ból i opór przy prostowaniu kolana przy zgiętym biodrze.
Objaw Lhermitte’a|Lhermitte sign|dem|Prąd wzdłuż kręgosłupa przy zgięciu szyi. Zajęcie sznurów tylnych szyjnych.
Objaw Romberga|Romberg sign|lok|Pogorszenie równowagi po zamknięciu oczu. Ataksja czuciowa lub przedsionkowa, nie móżdżkowa.
Objaw Tinela|Tinel sign|nm|Parestezje po opukiwaniu uszkodzonego nerwu.
Objaw Uhthoffa|Uhthoff phenomenon|dem|Przejściowe nasilenie objawów SM po wzroście temperatury ciała.
Objaw żyły centralnej|central vein sign|dem|Widoczna w MR żyła w środku zmiany. Zwiększa swoistość rozpoznania SM.
Obrączka paramagnetyczna|paramagnetic rim lesion|dem|Obwódka z żelazem wokół przewlekle aktywnej zmiany w SM.
Obrzęk cytotoksyczny|cytotoxic edema|nac|Obrzęk komórek z niewydolności pomp jonowych. Widoczny w DWI w ostrym udarze.
Obrzęk wazogenny|vasogenic edema|onk|Płyn pozakomórkowy po uszkodzeniu bariery krew-mózg. Reaguje na steroidy.
Oponiak|meningioma|onk|Najczęstszy pierwotny guz wewnątrzczaszkowy, zwykle łagodny, z „ogonem oponowym”.
Opadanie powieki|ptosis|nm|Nerw III, zespół Hornera, miastenia lub miopatia.
Oftalmoplegia międzyjądrowa|internuclear ophthalmoplegia|lok|Brak przywodzenia oka przy spojrzeniu w bok z oczopląsem oka odwodzonego. Pęczek podłużny przyśrodkowy.
Otępienie czołowo-skroniowe|frontotemporal dementia|otep|Grupa otępień z zaburzeniem zachowania lub języka, często przed 65. rokiem życia.
Otępienie naczyniowe|vascular dementia|otep|Skutek udarów lub choroby małych naczyń, zwykle z zaburzeniem funkcji wykonawczych.
Otępienie z ciałami Lewy’ego|dementia with Lewy bodies|otep|Wahania uwagi, omamy wzrokowe, parkinsonizm i RBD.
Parestezje|paresthesias|lok|Mrowienie lub drętwienie bez bodźca.
Pasmo wzrokowe|optic tract|lok|Odcinek za skrzyżowaniem. Uszkodzenie daje jednoimienną, niezgodną hemianopsję.
Penumbra|ischemic penumbra|nac|Obszar niedokrwienia, który można uratować przez reperfuzję.
PIRA|progression independent of relapse activity|dem|Narastanie niesprawności w SM bez związku z rzutami.
Pląsawica|chorea|ruch|Szybkie, nieregularne ruchy przechodzące z jednej części ciała na drugą.
PML|progressive multifocal leukoencephalopathy|dem|Zakażenie oligodendrocytów wirusem JC w immunosupresji lub po natalizumabie.
Pleocytoza|pleocytosis|inf|Zwiększona liczba komórek w płynie mózgowo-rdzeniowym.
Polineuropatia|polyneuropathy|nm|Symetryczne, dystalne uszkodzenie wielu nerwów, typowo „skarpetki i rękawiczki”.
Porażenie Bella|Bell palsy|nm|Idiopatyczne obwodowe porażenie nerwu VII. Obejmuje czoło. Prednizon w ciągu 72 godzin.
Postępujące porażenie nadjądrowe|progressive supranuclear palsy|ruch|Tauopatia: wczesne upadki, porażenie pionowych sakad, sztywność osiowa.
Pozagałkowe zapalenie nerwu wzrokowego|retrobulbar optic neuritis|dem|Zapalenie nerwu wzrokowego z prawidłową tarczą. „Pacjent nic nie widzi i lekarz nic nie widzi”.
Pozycja dekortykacyjna|decorticate posturing|nag|Zgięcie rąk i wyprost nóg. Uszkodzenie powyżej jądra czerwiennego.
Pozycja decerebracyjna|decerebrate posturing|nag|Wyprost i nawracanie rąk. Uszkodzenie pnia poniżej jądra czerwiennego.
Łagodne położeniowe zawroty głowy|benign paroxysmal positional vertigo|roz|Krótkie zawroty przy zmianie pozycji wywołane przez otolity w kanale półkolistym.
PRES|posterior reversible encephalopathy syndrome|nag|Odwracalny obrzęk tylnych części mózgu w nadciśnieniu, rzucawce lub po lekach.
Prążki oligoklonalne|oligoclonal bands|dem|Immunoglobuliny obecne w płynie, a nieobecne w surowicy. Ma je ponad 85–90% chorych na SM.
Prozopagnozja|prosopagnosia|lok|Nierozpoznawanie twarzy. Zakręt wrzecionowaty, głównie prawy.
Próba stymulacyjna|repetitive nerve stimulation|nm|Stymulacja 2–3 Hz. Spadek amplitudy ponad 10% wspiera rozpoznanie miastenii.
Przeciwciała anty-MuSK|anti-MuSK antibodies|nm|Miastenia z zajęciem opuszki i twarzy, słabsza reakcja na pirydostygminę.
Przełom miasteniczny|myasthenic crisis|nm|Niewydolność oddechowa w miastenii wymagająca wspomagania wentylacji.
Przetoka szyjno-jamista|carotid-cavernous fistula|nac|Tętniący wytrzeszcz, szmer i zaczerwienienie oka.
Radikulopatia|radiculopathy|nm|Ból i deficyt w zakresie jednego korzenia.
RBD|REM sleep behavior disorder|roz|Utrata atonii w fazie REM i odgrywanie snów. Zwiastun synukleinopatii.
Źrenice Argylla Robertsona|Argyll Robertson pupils|inf|Źrenice reagujące na zbieżność, a nie na światło. Kiła układu nerwowego.
Rozwarstwienie tętnicy|arterial dissection|nac|Krew w ścianie naczynia. Ważna przyczyna udaru u młodych, ból szyi i zespół Hornera.
RT-QuIC|RT-QuIC|otep|Test wykrywający nieprawidłowe białko prionowe, bardzo swoisty dla CJD.
Rzut SM|MS relapse|dem|Nowy objaw trwający co najmniej 24 godziny, bez gorączki i infekcji.
Sakady|saccades|lok|Szybkie ruchy gałek przenoszące spojrzenie na nowy cel.
Skala Hunta i Hessa|Hunt and Hess scale|nac|Kliniczna ocena ciężkości krwotoku podpajęczynówkowego od 1 do 5.
Skala MRC|MRC scale|nm|Ocena siły mięśni od 0 do 5.
Skąpodrzewiak|oligodendroglioma|onk|Glejak z mutacją IDH i kodelecją 1p/19q, często ze zwapnieniami i napadami.
Skręcz karku|cervical dystonia|ruch|Najczęstsza dystonia ogniskowa. Leczenie: toksyna botulinowa.
Skurcz naczyń mózgowych|cerebral vasospasm|nac|Zwężenie tętnic 4–14 dni po SAH. Grozi opóźnionym niedokrwieniem.
SLA|amyotrophic lateral sclerosis|nm|Stwardnienie zanikowe boczne, zajęcie górnego i dolnego neuronu ruchowego.
Spastyczność|spasticity|lok|Zależny od szybkości rozciągania wzrost napięcia, objaw „scyzoryka”.
SMA|spinal muscular atrophy|nm|Rdzeniowy zanik mięśni przez utratę genu SMN1.
SUNCT|SUNCT|bol|Sekundowe bóle oczodołu z łzawieniem, do kilkuset na dobę. Lek: lamotrygina.
Splot ramienny|brachial plexus|lok|Korzenie C5–Th1. Górne uszkodzenie to porażenie Erba, dolne Klumpkego.
Spojrzenie skojarzone|conjugate gaze|lok|Zgodny ruch obu oczu sterowany przez czołowe pole wzrokowe i most.
Stan padaczkowy|status epilepticus|pad|Napad toniczno-kloniczny trwający 5 minut lub dłużej albo napady bez odzyskania przytomności.
Status migrainosus|status migrainosus|bol|Wyniszczający napad migreny trwający ponad 72 godziny.
Stereotypie|stereotypies|ruch|Powtarzalne, rytmiczne i bezcelowe ruchy.
SUDEP|sudden unexpected death in epilepsy|pad|Nagła niespodziewana śmierć w padaczce. Główne ryzyko to częste napady toniczno-kloniczne.
Synkineza|synkinesis|nm|Mimowolny ruch towarzyszący innemu, np. mruganie z ruchem ust po porażeniu VII.
Sznury tylne|dorsal columns|lok|Drogi czucia głębokiego i wibracji, krzyżują się w opuszce.
Śpiączka|coma|nag|Brak przytomności i reakcji. Uszkodzenie układu siatkowatego lub obu półkul.
Tabes dorsalis|tabes dorsalis|inf|Kiłowe uszkodzenie sznurów tylnych: ataksja czuciowa i strzelające bóle.
Tarcza zastoinowa|papilledema|onk|Obrzęk tarcz nerwów wzrokowych z nadciśnienia śródczaszkowego.
Tau|tau protein|otep|Białko mikrotubul. Nieprawidłowe tworzy splątki w chorobie Alzheimera, PSP i CBD.
Tenekteplaza|tenecteplase|nac|Lek trombolityczny podawany w jednym bolusie.
Test Dixa i Hallpike’a|Dix-Hallpike test|roz|Próba wywołania oczopląsu w położeniowych zawrotach z kanału tylnego.
Tętniak workowaty|saccular aneurysm|nac|Uwypuklenie w miejscu rozwidlenia tętnic, przyczyna większości nieurazowych SAH.
TIA|transient ischemic attack|nac|Przemijające objawy niedokrwienne bez zawału w obrazowaniu.
Tik|tic|ruch|Szybki, powtarzalny ruch lub dźwięk poprzedzony przymusem, możliwy do chwilowego powstrzymania.
Trombektomia|thrombectomy|nac|Mechaniczne usunięcie skrzepliny z dużego naczynia.
Udar|stroke|nac|Nagły ubytek neurologiczny pochodzenia naczyniowego, niedokrwienny w około 85%.
Udar żylny|venous infarction|nac|Ognisko niezgodne z obszarem tętniczym, często krwotoczne, przy zakrzepicy zatok.
Wgłobienie|brain herniation|onk|Przemieszczenie mózgu: pod sierp, przez wcięcie namiotu lub otwór wielki.
Wodogłowie normotensyjne|normal pressure hydrocephalus|otep|Triada: chód, pęcherz, otępienie. Możliwe leczenie zastawką.
Wzgórze|thalamus|lok|Stacja przekaźnikowa czucia. Udar może dać czysty ubytek czucia lub późny ból wzgórzowy.
Wzmożone ciśnienie śródczaszkowe|raised intracranial pressure|onk|Stałe wartości powyżej 22 mm Hg wymagają leczenia.
Zakrzepica zatok żylnych|cerebral venous sinus thrombosis|nac|Ból głowy, napady i tarcza zastoinowa, częściej u kobiet w połogu i na antykoncepcji.
Zanik wieloukładowy|multiple system atrophy|ruch|Synukleinopatia z ciężką dysautonomią i parkinsonizmem lub ataksją.
Zapalenie naczyń OUN|CNS vasculitis|nac|Rzadka przyczyna wieloogniskowych udarów i encefalopatii.
Zapalenie nerwu przedsionkowego|vestibular neuritis|roz|Ciągłe zawroty przez dni, nieprawidłowy test pchnięcia głowy, słuch zachowany.
Zapalenie rdzenia poprzeczne|transverse myelitis|dem|Zapalne uszkodzenie rdzenia z poziomem czuciowym i zaburzeniem zwieraczy.
Zespół Browna i Séquarda|Brown-Séquard syndrome|lok|Połowicze uszkodzenie rdzenia.
Zespół cieśni nadgarstka|carpal tunnel syndrome|nm|Ucisk nerwu pośrodkowego, nocne parestezje palców I–III.
Zespół Dravet|Dravet syndrome|pad|Ciężka encefalopatia padaczkowa wieku niemowlęcego, zwykle SCN1A.
Zespół Gerstmanna|Gerstmann syndrome|lok|Agrafia, akalkulia, agnozja palców i mylenie stron. Lewy zakręt kątowy.
Zespół Guillaina i Barrégo|Guillain-Barré syndrome|nm|Ostra poinfekcyjna polineuropatia z wiotkim niedowładem i zniesieniem odruchów.
Zespół Hornera|Horner syndrome|lok|Zwężenie źrenicy, opadnięcie powieki i brak potu. Przerwanie drogi współczulnej.
Zespół Klüvera i Bucy’ego|Klüver-Bucy syndrome|lok|Hiperoralność, hiperseksualność i łagodność. Obustronne ciała migdałowate.
Zespół Korsakowa|Korsakoff syndrome|otep|Trwała niepamięć następcza z konfabulacjami po niedoborze tiaminy.
Zespół Lamberta i Eatona|Lambert-Eaton syndrome|nm|Presynaptyczna choroba złącza, przeciwciała VGCC, siła rośnie po wysiłku.
Zespół Lennoxa i Gastauta|Lennox-Gastaut syndrome|pad|Liczne typy napadów, opóźnienie rozwoju i wolne zespoły iglica-fala poniżej 2,5 Hz.
Zespół Millera Fishera|Miller Fisher syndrome|nm|Oftalmoplegia, ataksja i zniesienie odruchów. Przeciwciała anty-GQ1b.
Zespół niespokojnych nóg|restless legs syndrome|roz|Wieczorny przymus poruszania nogami, ulga po ruchu. Sprawdź ferrytynę.
Zespół opuszkowy|bulbar palsy|nm|Dyzartria i dysfagia z zanikiem języka i osłabionymi odruchami.
Zespół rzekomoopuszkowy|pseudobulbar palsy|lok|Dyzartria i dysfagia z żywym odruchem żuchwowym i chwiejnością emocji.
Zespół Ramsaya Hunta|Ramsay Hunt syndrome|inf|Porażenie nerwu VII z pęcherzykami w uchu, półpasiec.
Neuronopatia czuciowa|sensory neuronopathy|nm|Uszkodzenie zwojów czuciowych z ataksją niezależną od długości nerwów. Zespół Sjögrena, przyczyny paraneoplastyczne.
Zespół sztywności uogólnionej|stiff-person syndrome|dem|Sztywność osiowa i skurcze po bodźcach. Przeciwciała anty-GAD65.
Zespół Tolosy i Hunta|Tolosa-Hunt syndrome|bol|Bolesna oftalmoplegia z zapalenia zatoki jamistej, reaguje na steroidy.
Zespół Wallenberga|lateral medullary syndrome|nac|Udar bocznej części opuszki.
Zespół Webera|Weber syndrome|nac|Porażenie nerwu III i przeciwstronny niedowład. Konar mózgu.
Zespół Westa|West syndrome|pad|Napady zgięciowe, hipsarytmia i regres rozwoju w niemowlęctwie.
Zespół zamknięcia|locked-in syndrome|lok|Pełna świadomość przy porażeniu czterokończynowym, zachowane pionowe ruchy oczu. Brzuszna część mostu.
Złącze nerwowo-mięśniowe|neuromuscular junction|nm|Synapsa cholinergiczna między motoneuronem a włóknem mięśniowym.
Zwyrodnienie korowo-podstawne|corticobasal degeneration|ruch|Asymetryczna sztywność, apraksja, mioklonie i „obca ręka”.
`;
const GL = G_RAW.trim().split('\n').filter(Boolean).map(l => {
  const p = l.split('|');
  return { id: 'g_' + p[0].toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, ''), t: p[0], en: p[1], d: p[2], x: p[3] };
}).sort((a, b) => a.t.localeCompare(b.t, 'pl'));
