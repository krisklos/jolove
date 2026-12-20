# jolove

[Otwórz swoją perfumotekę](https://krisklos.github.io/jolove/)

Przeglądaj zapachy, dodawaj własne flakony, zapisuj wspomnienia i układaj listę życzeń. „Zapach dnia” losuje propozycję z kolekcji. Przykładowe flakony możesz usunąć w menu pod literą J.

## Dodawanie perfum

Wybierz **Skanuj kod** albo **Dodaj perfumy** i wpisz cyfry z opakowania. Przykładowy numer Libre to `3614272648418`. Po dopasowaniu produktu do profilu Jolove tworzy po polsku opis na podstawie nut i rodziny zapachowej. Przed zapisem sprawdź wersję i stężenie na opakowaniu. Kody i informacje społecznościowe bywają niepełne lub niejednoznaczne.

Jeżeli kod nie ma dopasowania, znajdź zapach w katalogu albo wpisz jego nazwę i nuty oddzielone przecinkami. Po zapisie przeglądarka zapamięta powiązanie z kodem. Opisy tworzy lokalny algorytm i zestaw autorskich tekstów. Strona nie potrzebuje klucza API.

## Katalog Fragrantiki

W wyszukiwarce kolekcji lub w **Dodaj perfumy → Szukaj po nazwie · Fragrantica.pl** wpisz markę i nazwę albo wklej link do polskiej karty zapachu. Wybierz flakon, sprawdź wersję i kliknij **Zapisz zapach**. Możesz też wybrać inne źródła lub dodać własne zdjęcie przez adres HTTPS.

Indeks z 20 września 2026 obejmuje 140 228 profili. Jolove pobiera go przy wyszukiwaniu, a szczegóły wczytuje partiami. Dostępne pola obejmują rok premiery, twórców, nuty, akordy, porę dnia i roku, oceny, trwałość, projekcję i stosunek jakości do ceny. Rodzinę i sugerowane pory noszenia wyznaczamy na podstawie akordów i głosów. Oceny odzwierciedlają stan z dnia zebrania danych. Link przy profilu prowadzi do aktualnej karty i recenzji na Fragrantica.pl.

Indeks nie zawiera kodów EAN. Jolove najpierw ustala produkt w bazach kodów, a potem szuka zgodnego profilu po marce i nazwie. Jeśli kod jest nieznany, wybierz zapach w tym samym formularzu i zapisz go, by powiązać kod z profilem na tym urządzeniu.

Przykładowy kod `3614273790826` odpowiada [Valentino Uomo Born In Roma Intense 100 ml](https://www.proshop.pl/Perfumy-i-zapachy/Valentino-Uomo-Born-in-Roma-Intense-EDP-100-ml/3402750). Jego [profil](https://www.fragrantica.pl/perfumy/Valentino/Valentino-Uomo-Born-In-Roma-Intense-78740.html) jest dostępny bez pobierania indeksu. Zdjęcie pochodzi z [Valentino Beauty](https://www.valentino-beauty.com/en_GB/fragrances/men-s-fragrance/born-in-roma-uomo/born-in-roma-uomo-eau-de-parfum-intense/MPL01907.html).

## Prywatność i kopie

Kolekcja i notatki pozostają w localStorage przeglądarki. Użyj **Moje dane**, aby pobrać lub wczytać kopię JSON. Wczytanie kopii zastąpi obecną kolekcję. Wyczyszczenie danych witryny usuwa lokalne wpisy.

Skaner ZXing przetwarza obraz na urządzeniu. Kod produktu jest sprawdzany w Open Beauty Facts, Open Products Facts, ProductGuru oraz Datakick. Przy przeglądaniu i wyszukiwaniu marka i nazwa produktu mogą trafiać do Scento oraz Open Beauty Facts. Zdjęcia pobierane są z serwisów źródłowych. W lokalnej kopii zapisywane są ich adresy. Gdy źródło jest niedostępne, zdjęcie może się nie wyświetlić.

## Uruchomienie

Statyczna strona HTML, CSS i JavaScript. GitHub Pages serwuje katalog główny gałęzi main. Lokalnie uruchom `python3 -m http.server 8000 --bind 127.0.0.1` i otwórz http://127.0.0.1:8000/. Aparat wymaga dostępu przez HTTPS lub lokalny serwer i zgody w przeglądarce.

## Dane i autorzy

- Pliki `frag/*.dat` oraz dane profilu Valentino i akordów w `fragrantica.js` stanowią adaptację zestawu [Fragrantica Perfumes, Le Decanteur](https://www.kaggle.com/datasets/ledecanteur/fragrantica-perfumes). Te dane udostępniamy na tej samej licencji [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) do użytku niekomercyjnego. Wybrano pola, przetłumaczono akordy i część nut oraz podzielono dane na pliki JSON skompresowane gzip. Zdjęcia flakonów są pobierane z zewnętrznych serwisów i mają osobne warunki użytkowania.

- Profile i nuty zapachowe pochodzą z [Scento — Perfume Database](https://www.scento.com/perfume-database) ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)). W pliku perfumes.js wybrano pola, przetłumaczono nazwy nut i rodzin oraz uzupełniono katalog.
- Plik [barcodes.js](barcodes.js) zawiera uzupełnioną bazę kodów na licencji [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). Źródła to [Open Beauty Facts](https://world.openbeautyfacts.org/) oraz [parfica](https://github.com/parfica/parfica-open-data) (nazwy i marki CC0). Odrzucono nieprawidłowe numery i pogrupowano produkty według kodu.
- Ilustracje wygenerowano za pomocą AI. Nazwy i znaki marek służą identyfikacji produktów.
- Fonty DM Sans i Cormorant Garamond oraz biblioteki ZXing mają osobne licencje w katalogu assets.

- [Indeks beauty.js](beauty.js) zawiera wybrane i przetworzone dane z [Open Beauty Facts](https://world.openbeautyfacts.org/data) udostępniane na licencji [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). Obejmuje również kosmetyki marek perfumeryjnych. Adresy zdjęć są odtwarzane z identyfikatorów w indeksie. Zdjęcia użytkowników Open Beauty Facts, Open Products Facts i Datakick są udostępniane na licencji [CC BY-SA](https://creativecommons.org/licenses/by-sa/3.0/). Autorów i źródła należy sprawdzać na stronie danego produktu.
- Dane z [ProductGuru](https://myproduct.guru/) (CC BY 4.0). Dodatkowe źródła online to [Datakick](https://www.gtinsearch.org/api), [Open Products Facts](https://world.openproductsfacts.org/) i [Scento Perfume API](https://www.scento.com/developers/perfume-api).
