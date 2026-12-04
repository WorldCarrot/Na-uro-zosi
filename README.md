# Kartka urodzinowa dla Zosi 🎉

Statyczna strona (HTML + CSS + JS), bez żadnych zależności – działa od razu na GitHub Pages.

## Struktura

```
index.html
style.css
script.js
photos/        <- tutaj wrzuć zdjęcia (1.jpg, 2.jpg, ...)
```

## Co zmienić przed publikacją

Wszystkie teksty są na górze pliku `script.js` w obiekcie `CONFIG`:

- `message` – treść listu (popraw też "dumny/dumna"),
- `signature` – Twoje imię,
- `photos` – nazwy zdjęć i podpisy (zdjęcia w folderze `photos/`),
- `wishes` – 18 życzeń.

Wskazówka: zmniejsz zdjęcia do ok. 1200 px szerokości, żeby strona ładowała się szybko.

## Publikacja na GitHub Pages

1. Utwórz nowe repozytorium na GitHubie (np. `zosia18`) i wgraj wszystkie pliki (przycisk **Add file → Upload files**).
2. Wejdź w **Settings → Pages**.
3. W sekcji **Build and deployment** wybierz **Deploy from a branch**, branch `main` i folder `/ (root)`, potem **Save**.
4. Po minucie–dwóch strona będzie pod adresem `https://TWOJ-LOGIN.github.io/zosia18/`.

Uwaga: jeśli repozytorium jest publiczne, zdjęcia też będą publicznie dostępne dla każdego, kto zna link.

## Test lokalny

Wystarczy otworzyć `index.html` w przeglądarce.
