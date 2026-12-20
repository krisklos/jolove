# jolove

[Otwórz swoją perfumotekę](https://krisklos.github.io/jolove/)

Przeglądaj zapachy, dodawaj własne flakony, zapisuj wspomnienia i układaj listę życzeń. „Zapach dnia” losuje propozycję z kolekcji. Przykładowe flakony możesz usunąć w menu pod literą J.

## Dodawanie perfum

Wybierz **Skanuj kod** albo **Dodaj perfumy** i wpisz cyfry z opakowania. Przykładowy numer Libre to `3614272648418`. Po dopasowaniu produktu do profilu Jolove tworzy po polsku opis na podstawie nut i rodziny zapachowej. Przed zapisem sprawdź wersję i stężenie na opakowaniu. Kody i informacje społecznościowe bywają niepełne lub niejednoznaczne.

Jeżeli kod nie ma dopasowania, znajdź zapach w katalogu albo wpisz jego nazwę i nuty oddzielone przecinkami. Po zapisie przeglądarka zapamięta powiązanie z kodem. Opisy tworzy lokalny algorytm i zestaw autorskich tekstów. Strona nie potrzebuje klucza API.

## Prywatność i kopie

Kolekcja i notatki pozostają w localStorage przeglądarki. Użyj **Moje dane**, aby pobrać lub wczytać kopię JSON. Wczytanie kopii zastąpi obecną kolekcję. Wyczyszczenie danych witryny usuwa lokalne wpisy.

Skaner ZXing przetwarza obraz na urządzeniu. Przy wyszukiwaniu kodu spoza lokalnej bazy numer trafia do Open Beauty Facts.

## Uruchomienie

Statyczna strona HTML, CSS i JavaScript. GitHub Pages serwuje katalog główny gałęzi main. Lokalnie uruchom `python3 -m http.server 8000 --bind 127.0.0.1` i otwórz http://127.0.0.1:8000/. Aparat wymaga dostępu przez HTTPS lub lokalny serwer i zgody w przeglądarce.

## Dane i autorzy

- Profile i nuty zapachowe pochodzą z [Scento — Perfume Database](https://www.scento.com/perfume-database) ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)). W pliku perfumes.js wybrano pola, przetłumaczono nazwy nut i rodzin oraz uzupełniono katalog.
- Plik [barcodes.js](barcodes.js) zawiera uzupełnioną bazę kodów na licencji [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). Źródła to [Open Beauty Facts](https://world.openbeautyfacts.org/) oraz [parfica](https://github.com/parfica/parfica-open-data) (nazwy i marki CC0). Odrzucono nieprawidłowe numery i pogrupowano produkty według kodu.
- Ilustracje wygenerowano za pomocą AI. Nazwy i znaki marek służą identyfikacji produktów.
- Fonty DM Sans i Cormorant Garamond oraz biblioteki ZXing mają osobne licencje w katalogu assets.
