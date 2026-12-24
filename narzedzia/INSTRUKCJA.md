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
