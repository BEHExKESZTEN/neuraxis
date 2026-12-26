# Jak dodawać pytania

Pytania dopisuje się tylko do `data-nowe.js`. Jeden wiersz to jeden obiekt JSON, poprzedni wiersz kończy się przecinkiem.

```
{"id":"dn78","d":"inf","s":"Zapalenie opon","l":2,"q":"Pytanie?","a":["poprawna","błędna","błędna","błędna"],"x":"Wyjaśnienie.","src":[["Tytuł pracy (Czasopismo, 2024)","https://doi.org/10.…"]],"loc":["przek","rope"],"pmid":"12345678"}
```

## Zasady treści

1. Tylko fakty, które są wprost w streszczeniu lub pełnym tekście przeczytanym w tej sesji. Nic z pamięci. Jeśli streszczenia nie da się otworzyć, pytania nie ma.
2. Źródła: wytyczne, kryteria rozpoznania, badania z randomizacją, metaanalizy, duże kohorty, dobre prace przeglądowe. Nie używać prac wycofanych, protokołów badań, preprintów i badań na zwierzętach.
3. Każda liczba w pytaniu i wyjaśnieniu musi być w źródle. Wyjątkiem jest wiek chorego w opisie sytuacji, zgodny z grupą badaną.
4. Błędne odpowiedzi muszą być jednoznacznie błędne, wiarygodne i podobnej długości co poprawna. Poprawna nie może być zwykle najdłuższa.
5. Pytania kliniczne, przydatne na LEK (poziom 1), LEK i specjalizację (2) lub specjalizację (3). Bez pytań o nazwiska, daty i liczebność badań.
6. Prosty polski, krótkie zdania, polskie nazwy leków. Wyjaśnienie ma 1–3 zdania i dodaje coś ponad odpowiedź.
7. Bez powtórzeń: `node narzedzia/sprawdz.js pmid` pokazuje użyte prace, a istniejące pytania na dany temat trzeba wcześniej wyszukać w plikach `data-*.js`.
8. Nie zmieniać istniejących identyfikatorów, bo są z nimi związane postępy użytkowników.

## Sprawdzenie

- `node narzedzia/sprawdz.js` musi kończyć się słowami „OK, bez błędów”. Pokazuje też działy od najmniej licznego i podkategorie.
- `node narzedzia/sprawdz.js struktury` podaje dozwolone pary do pola `loc`.

# Jak dodawać pacjentów

Nowych pacjentów dopisuje się na końcu listy `PAC` w `data-pacjenci2.js`. Wzorem są wpisy, które już tam są. Istniejących wpisów nie zmienia się.

1. Źródło to pełny tekst opisu przypadku z PubMed Central, przeczytany w tej sesji. Samo streszczenie nie wystarcza. Opis z wewnętrzną sprzecznością się pomija.
2. Choroba nie może się powtarzać. Lista rozpoznań to `dx` w `data-pacjenci2.js` i `data-zrodla.js`.
3. Tylko z artykułu pochodzą: `open`, `f` (co najmniej 4 pytania wywiadu), `ex` i `te` (wyniki), `tx` (leczenie, 1 = zastosowano, 0 = zły wybór), `deb`, `out`, `src`.
4. `need` to 1–3 kluczowe badania z wynikiem w `te`. `kx` to do 3 kluczowych elementów badania z wynikiem w `ex`.
5. `w` to wyniki uzupełnione. Muszą pasować do choroby i nie mogą przeczyć artykułowi. Aplikacja sama oznacza je jako uzupełnione.
   - `e`: badanie neurologiczne inne niż prawidłowe, którego nie ma w artykule.
   - `t`: badania dodatkowe z konkretnym wynikiem.
   - `ok`: rozsądne badania z wynikiem prawidłowym.
   - `z`: powód, dla którego badanie jest złym wyborem u tego chorego.
   - `r` (obok `w`): odpowiedzi na typowe pytania wywiadu. Tematy i zwykłe odpowiedzi są w `TOPY` w `data-rozmowa.js`. Liczba to numer odpowiedzi w `f`, tekst to odpowiedź uzupełniona. Trzeba przejrzeć wszystkie tematy i wpisać każdy, w którym zwykła odpowiedź byłaby fałszywa u tego chorego. Odpowiedź dotyczy chwili przyjęcia. Późniejsze zdarzenia opisuje się tylko w `out`, z podaniem czasu, a wynik prawidłowy na początku trzeba tam wyjaśnić.
   - `fu` (obok `w`): kontrola po czasie, jeśli autorzy powtórzyli badania i podali termin oraz wynik. Zapis jak w `data-kontrola.js`. Gdy artykuł tego nie podaje, pola `fu` się nie dodaje. Późniejszego wyniku nie wpisuje się do `te`.
6. Badanie, którego nie ma w `te`, `t` ani `ok`, aplikacja pokazuje jako „Zły wybór” z ogólnym powodem z `ZLE` w `data-wyniki.js`. Trzeba sprawdzić, czy ten powód jest prawdziwy u tego chorego. Rozsądnego badania nie wolno tak zostawić.
7. Nigdzie nie pisze się „nie podano w publikacji”. Powód złego wyboru nie może zdradzać rozpoznania.
8. `m3` to miejsce na modelu 3D, `dr` to droga nerwowa (zapis jak w `data-drogi.js`), `lok` musi być z listy `LOKS`.
