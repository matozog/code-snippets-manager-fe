# Code Snippets Manager – frontend

SPA: React 19, TypeScript, Vite, MUI, Redux Toolkit. Opis konfiguracji i skryptów: `README.md`.

Pliki `CLAUDE.md` są po polsku; kod, komentarze, teksty UI, README i commity po angielsku.

## Komendy

CI używa Node 24.

```bash
npm ci                                # instalacja zależności
npm start                             # http://localhost:3000/code-snippets-manager-fe/
npm run lint
npm test -- --run                     # wszystkie testy; bez --run działa tryb watch
npm test -- --run src/App.test.tsx    # jeden plik
npm run build                         # tsc i bundle do build/
```

- Przed zakończeniem zadania uruchom `lint`, `test -- --run` i `build`; to samo sprawdza CI.
- `npm start` łączy się z lokalnym API (`http://localhost:8090`). Inny adres ustaw jako `VITE_API_URL` w `.env.development.local`; `.env.local` nie zadziała, bo `.env.development` ma przed nim pierwszeństwo.
- Wartości `VITE_*` trafiają do publicznego bundla, więc nie umieszczaj w nich sekretów.
- Hook pre-commit uruchamia ESLint i Prettier na plikach z commita.
- Pracuj na `develop` lub gałęzi od niego; do `master` zmiany trafiają przez PR.
- Push do `master` publikuje aplikację na GitHub Pages. Nie uruchamiaj `npm run deploy` bez wyraźnej prośby.

## Struktura `src/`

- `components/` – komponenty wielokrotnego użytku, bez dostępu do store.
- `views/` – strony; ich części są w `modules/`, a elementy wspólne w `views/shared/`.
- `store/` – `config/` (store, stałe), `reducers/<obszar>/` (`*.slice.ts`, `*.thunks.ts`, selektory, utils), `services/` (HTTP).
- `hooks/`, `themes/`, `types/`, `utils/`.
- Trasy są w `app.routes.tsx`. Aplikacja używa `HashRouter`, bo działa na GitHub Pages.

## Konwencje kodu

Obowiązują w nowym kodzie; w starszym zdarzają się wyjątki, których nie poprawiaj przy okazji.

- Pliki i katalogi w kebab-case, hooki jako `useNazwa.ts`.
- Komponenty to funkcje strzałkowe z `export default`; propsy opisuje interfejs `I...Props` przekazany do `FC<>`. Komponenty generyczne typuj bez `FC`.
- Interfejsy mają prefiks `I`. Unikaj `any`.
- Importy spoza bliskiego sąsiedztwa zapisuj przez alias `src/`.
- Handlery nazywaj `handle...`, a propsy z callbackami `on...`.
- Formatowanie ustala Prettier (120 znaków, pojedyncze cudzysłowy, średniki). `npm run lint` go nie sprawdza; poprawia je hook pre-commit.

## Style i motyw

- Style trzymaj w `<nazwa>.jss.ts` obok komponentu, jako `styled` z MUI. `style` i `sx` tylko do drobnych poprawek.
- Kolory, odstępy i breakpointy bierz z motywu (`theme.palette`, `theme.spacing`, `theme.breakpoints`), bez kolorów wpisanych na stałe. Każda zmiana musi działać w motywie ciemnym i jasnym.
- Palety są w `themes/dark.theme.ts` i `themes/light.theme.ts`. `index.html` powtarza kolory tła i klucz z localStorage, więc zmieniaj je razem.
- Zanim użyjesz komponentu MUI bezpośrednio, sprawdź, czy w `components/` jest gotowy wrapper.

## Stan i API

- Używaj `useAppDispatch` i `useAppSelector`, nie surowych hooków z `react-redux`.
- Żądania HTTP wysyłaj tylko z thunków przez `HTTPService`. Token i wylogowanie po 401 obsługują `http.interceptors.ts`.
- Thunki API twórz przez typowany `createAppAsyncThunk` (dziś lokalny w `snippets.thunks.ts`). Błąd pokaż przez `showNotification` i zwróć przez `rejectWithValue`.
- Nowy thunk snippetów dodaj do `snippetsThunks` w `snippets.slice.ts`, inaczej nie zadziała wskaźnik ładowania.
- Stan musi być serializowalny: daty jako tekst, nie obiekty `dayjs`.
- Dane użytkownika czyść w reakcji na `signedOut`, żeby nie zobaczył ich następny użytkownik.
- Dane pochodne licz w selektorach (`createSelector`), a filtrowanie i sortowanie trzymaj w czystych funkcjach.
- Dostęp do `localStorage` obejmuj `try/catch`, bo bywa zablokowany.

## Formularze

- Używaj `useForm` (Formik) ze schematem yup. Limity długości muszą odpowiadać walidacji w API; dziś w schemacie brakuje limitu nazwy tagu (255).

## Testy

- Vitest i Testing Library; pliki `*.test.ts(x)` obok testowanego kodu, bez importowania `test`, `expect` i `vi`.
- Szukaj elementów po roli i nazwie (`getByRole`), a interakcje wykonuj przez `userEvent`.
- Store twórz przez `createAppStore`, a token przez `fakeIdToken` z `src/test-utils.ts`. Nie wysyłaj prawdziwych żądań: podstaw metodę lub adapter `requestAxios`.
