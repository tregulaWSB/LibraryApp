# LibraryApp – aplikacja rezerwacji zbiorów bibliotecznych

Aplikacja webowa w formie MVP (React + Firebase).

## Wymagania wstępne

- Node.js (v24 LTS) i npm
- Firebase CLI: `npm install -g firebase-tools`

## Uruchomienie lokalne z emulatorami (do rozwijania i testowania)

1. Klonowanie projektu i instalacja zależności

```bash
git clone https://github.com/tregulaWSB/LibraryApp.git
cd LibraryApp
npm install
```

2. Utworzenie pliku .env na podstawie .env.example i uzupełnienie go danymi zgodnie z projektem Firebase

3. Logowanie do Firebase przez CLI

```bash
firebase login
```

4. Uruchomienie emulatorów Auth i Firestore

```bash
firebase emulators:start
```

Panel lokalny: http://127.0.0.1:4000

5. Uruchomienie aplikacji

```bash
npm run dev
```

Adres lokalny: http://localhost:5173
