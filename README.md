# ✅ Task Manager — Zaawansowany Interfejs Użytkownika

Aplikacja webowa do zarządzania zadaniami (To-Do / Task Manager) zbudowana w React + TypeScript z wykorzystaniem Material UI. Projekt obejmuje pełny cykl: od zarządzania listą zadań po wieloetapowy formularz rejestracyjny z walidacją.

> 🔗 **Demo:** [[Wdrożenie w Vercel](https://to-do-app-xi-ebon.vercel.app)]
> 📁 **Repozytorium:** [[ToDoApp w Githubie](https://github.com/FiKu-NET/ToDoApp)]

---

## 📸 Zrzuty ekranu

![Main Page](image.png)
![Registration](image-1.png)
---

## 🚀 Uruchomienie lokalne

### Wymagania

- Node.js >= 18
- npm >= 9

### Instalacja

```bash
git clone https://github.com/twoj-login/nazwa-repo.git
cd nazwa-repo
npm install
npm run dev
```

Aplikacja uruchomi się pod adresem `http://localhost:5173`.

### Budowanie produkcyjne

```bash
npm run build
npm run preview
```

---

## 🧰 Użyte technologie

| Technologia | Zastosowanie |
|---|---|
| React 18 + TypeScript | Główny framework UI |
| Material UI (MUI v5) | Biblioteka komponentów |
| React Hook Form | Obsługa formularzy |
| Zod | Walidacja schematów danych |
| React Router v6 | Routing między widokami |
| Tailwind CSS | Stylowanie komponentów Todo |
| Framer Motion / CSS transitions | Animacje i mikrointerakcje |
| Context API | Globalny stan aplikacji |

---

## 📋 Funkcjonalności

### Lista zadań (To-Do)

- Dodawanie nowych zadań przez formularz lub klawisz Enter
- Oznaczanie zadań jako ukończone (checkbox)
- Usuwanie zadań
- Filtrowanie: wszystkie / w trakcie / zakończone
- Wizualne rozróżnienie zadań ukończonych (przekreślenie, wyszarzenie)

### Formularz rejestracyjny (MultiStep)

Wieloetapowy formularz z paskiem postępu (Stepper):

**Krok 1 — Dane osobowe:**
- Imię, nazwisko, e-mail, hasło, potwierdzenie hasła
- Wskaźnik siły hasła (słabe / średnie / silne) z `aria-live`
- Walidacja inline (Zod + React Hook Form, tryb `onBlur`)

**Krok 2 — Preferencje:**
- Dynamiczna lista kategorii (dodawanie / usuwanie pól)
- Ustawienia powiadomień (e-mail, push)
- Zapis z poprzednimi wartościami po cofnięciu

**Krok 3 — Podsumowanie i RODO:**
- Podgląd wprowadzonych danych
- Akceptacja regulaminu (wymagane pole)
- Symulacja wysyłki do API (mock z obsługą konfliktu 409)
- Stan `isSubmitting` z blokadą przycisku i etykietą „Wysyłanie..."

---

## ♿ Dostępność (WCAG 2.1 AA)

- Semantyczny HTML (`<form>`, `<ul>`, `<li>`, `<button>`, `<input>`)
- `aria-label`, `aria-required`, `aria-invalid`, `aria-live`, `aria-busy` na kluczowych elementach
- Fokus przenoszony na nagłówek przy zmianie kroku formularza (`headingRef.current?.focus()`)
- Kontrast kolorów ≥ 4,5:1 (weryfikowany w Lighthouse / axe)
- Pełna nawigacja klawiaturą — wszystkie akcje dostępne bez myszy
- Widoczny ring fokusowy na interaktywnych elementach

---

## 🌐 State Management

- **Context API** — globalny stan listy zadań (dodawanie, togglowanie, usuwanie, filtrowanie)
- Obsługa stanów `loading`, `success`, `error` przy operacjach asynchronicznych (np. symulacja POST w kroku 3)
- Powrót do kroku 1 przy konflikcie e-mail (409) z komunikatem błędu

---

## 🔗 Integracja z API (mock)

- Symulowane wywołanie `POST` przy finalizacji rejestracji (timeout 1500ms)
- Obsługa błędu 409 (zajęty e-mail) — przekierowanie do kroku 1 z alertem
- Możliwość podpięcia prawdziwego backendu przez podmianę funkcji `handleFinalSubmit`

---

## 📐 Responsive Design

- Layout dopasowany do urządzeń mobilnych i desktopowych
- Breakpointy MUI (`xs`, `sm`, `md`) w Dialog i Box komponentach
- Elastyczne formularze — pola zajmują pełną szerokość na mobile
- Flex-based layout w komponentach Todo — poprawne zawijanie na małych ekranach

---

## ✨ Mikrointerakcje i animacje

- Zmiana koloru borderu inputu przy fokusie (CSS transition)
- Zmiana koloru przycisku „Usuń" przy najechaniu (hover)
- Płynne przejście stanu zadania (opacity, text-decoration transition)
- Feedback wizualny podczas wysyłania formularza (przycisk disabled + etykieta „Wysyłanie...")
- Stepper MUI z animowanym przejściem między krokami

---

## 📁 Przybliznoa Struktura projektu

```
src/
├── components/
│   ├── AddTodoForm.tsx       # Formularz dodawania zadania (inline style)
│   ├── FilterBar.tsx         # Filtr listy zadań
│   ├── TodoItem.tsx          # Pojedynczy element listy
│   ├── TodoList.tsx          # Lista zadań (Tailwind)
│   ├── ToDoInput.tsx         # Input dodawania (Tailwind)
│   └── MultiStepForm/
│       ├── MultiStepForm.tsx # Dialog z Stepper
│       ├── Step1.tsx         # Dane osobowe
│       ├── Step2.tsx         # Preferencje
│       └── Step3.tsx         # Podsumowanie i RODO
├── schemas/
│   └── schema.ts             # Schematy Zod (step1Schema, step2Schema, step3Schema)
├── types/
│   └── todo.types.ts         # Interfejsy TypeScript
├── context/
│   └── TodoContext.tsx       # Globalny stan (Context API)
└── App.tsx
```

