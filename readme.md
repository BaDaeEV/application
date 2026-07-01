Cel:
Aplikacja pozwalająca na logowanie się użytkowników, posiadających możliwość edycji uprawnień dostępu do sprecyzowanych zasobów.
Dane przechowywane w bazie danych z logicznie utworzoną strukturą.
Przepływ danych zorganizowany w API
Do ustalenia backend strony (95% node.js)
Do utworzenia frontend jako aplikacja reactowa.

Pomysły:
Użytkownicy dzielący się na n grup z możliwością niezależnego przyznawania sprezyzowanych uprawnień do zasobów.

1. Utworzenie struktury bazy danych do autentykacji użytkownika
2. Utworzenie backendu do:
    a) możliwości rejestracji i usuwania użytkowników
    b) logowania się dla użytkowników
    c) wysyłania resetu hasła na maila bądź sms'a
3. Frontend zbudowany na Reactcie umożliwiający pkt. 2
4. Rozważenie dalszego contentu dostępnego dla użytkowników