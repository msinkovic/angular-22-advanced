# TaskTracker

Aplikacija za upravljanje zadacima izrađena u Angularu 22 u sklopu naprednog Angular tečaja.

## Mogućnosti

- Pregled popisa, pretraga, prikaz detalja, stvaranje, uređivanje i brisanje zadataka
- Demo prijava (upišite bilo koje ime u zaglavlju), potrebna za stvaranje i uređivanje zadataka
- Upozorenje prije napuštanja stranice za uređivanje s nespremljenim promjenama
- HTTP presretači (interceptors) za zapisivanje zahtjeva, obradu grešaka i autorizaciju
- Hrvatski i engleski prijevodi uz [Transloco](https://jsverse.gitbook.io/transloco)
- Renderiranje na poslužitelju (SSR), predrenderiranje i hidracija na klijentu
- `json-server` kao lažni (mock) REST API

## Preduvjeti

- Verzija Node.js-a koju podržava Angular 22
- npm

## Instalacija

```bash
npm install
```

## Pokretanje aplikacije

Aplikaciji su potrebna dva procesa, svaki u zasebnom terminalu: API i Angular aplikacija.

### 1. Pokretanje json-servera

Iz korijenskog direktorija projekta:

```bash
npx json-server json-server/db.json --port 3000
```

API je zatim dostupan na `http://localhost:3000/tasks`. Promjene napravljene u aplikaciji spremaju se u `json-server/db.json`.

Aplikacija čita adresu API-ja iz datoteka `src/environments/environment.development.ts` (razvoj) i `src/environments/environment.ts` (produkcija). Ako koristite drugi port, izmijenite te datoteke.

### 2a. Sa SSR-om (zadano)

SSR je već konfiguriran u datoteci `angular.json`.

**Razvojni poslužitelj:**

```bash
npm start
```

Otvorite `http://localhost:4200`. Aplikacija se ponovno učitava kada izmijenite izvorne datoteke.

**Produkcijska izgradnja:**

```bash
npm run build
NG_ALLOWED_HOSTS=localhost npm run serve:ssr:task-tracker
```

Otvorite `http://localhost:4000`. Za drugi port postavite varijablu okruženja `PORT`.

`NG_ALLOWED_HOSTS` navodi nazive hostova koje SSR poslužitelj prihvaća. Potrebna je jer je `security.allowedHosts` u datoteci `angular.json` prazan. Gornja sintaksa vrijedi za macOS i Linux. U Windows PowerShellu koristite:

```powershell
$env:NG_ALLOWED_HOSTS="localhost"; npm run serve:ssr:task-tracker
```

Neka json-server radi tijekom izgradnje i dok radi SSR poslužitelj.

Načini renderiranja definirani su u datoteci `src/app/app.routes.server.ts`:

| Ruta                   | Način renderiranja              |
| ---------------------- | ------------------------------- |
| `/`, `/settings`       | Predrenderirano pri izgradnji   |
| `/tasks`, `/tasks/:id` | Renderirano na poslužitelju     |
| sve ostale rute        | Renderirano na poslužitelju     |

### 2b. Bez SSR-a (samo renderiranje na klijentu)

Za isključivanje SSR-a uklonite ova tri unosa iz `projects.task-tracker.architect.build.options` u datoteci `angular.json`:

```json
"server": "src/main.server.ts",
"outputMode": "server",
"ssr": {
  "entry": "src/server.ts"
}
```

Zatim ponovno pokrenite razvojni poslužitelj:

```bash
npm start
```

Otvorite `http://localhost:4200`.

Za produkcijsku izgradnju pokrenite:

```bash
npm run build
```

Statičke datoteke generiraju se u `dist/task-tracker/browser/`. Poslužite ih bilo kojim statičkim web poslužiteljem koji nepoznate putanje preusmjerava na `index.html`, na primjer:

```bash
npx serve -s dist/task-tracker/browser
```

Skripta `serve:ssr:task-tracker` ne radi bez SSR-a. Za ponovno uključivanje SSR-a vratite ta tri unosa.

## Pokretanje jediničnih testova

```bash
npm test
```

Testovi se izvode pomoću alata [Vitest](https://vitest.dev/).

## Struktura projekta

```
json-server/db.json    lažna baza podataka
public/i18n/           prijevodi (hr.json, en.json)
src/app/
  features/            kartica, popis, filtar i obrazac zadatka, izbornik jezika
  pages/               stranice s rutama
  services/            zadaci, korisnici, autentifikacija, obavijesti
  guards/              zaštite ruta za autentifikaciju i nespremljene promjene
  interceptors/        presretači za zapisivanje, greške i autorizaciju
  resolvers/           dohvat zadatka prije otvaranja rute
  directives/, pipes/  višekratno iskoristive direktive i pipeovi
  models/              tipovi podataka
src/server.ts          Express poslužitelj za SSR
```

## Napomene

- Prijava služi samo za demonstraciju. Korisnik se čuva u memoriji pa vas ponovno učitavanje stranice odjavljuje.
- Zadani jezik je hrvatski.
