# Marko Lab — AI Tech Stack Learning Lab

Interaktivni learning lab za razumevanje **AI/LLM modela**, **DevOps**-a, **MLOps**-a i moderne AI infrastrukture. Koristi **Feynman metodu** — uči atom po atom.

## Tech Stack

- **Frontend**: React 19 + Vite 6 + TypeScript
- **Routing**: React Router 7
- **Styling**: Custom CSS (dark theme, bez framework-a)
- **Tooling**: ESLint, Makefile, Docker

## Brzi start

```bash
make install    # npm install
make dev        # pokreni dev server → http://localhost:5173
```

## Struktura lab-a

| Kategorija | Demo-i | Tema |
|------------|--------|------|
| **LLM** | Tokenizacija, Attention, Inference | Kako veliki jezički modeli rade |
| **DevOps** | CI/CD, Kontejneri, Observability | Automatizacija i infrastruktura |
| **MLOps** | ML Pipeline, Model Serving, RAG | ML u produkciji |
| **Glossary** | Feynman terminologija | Atomsko razumevanje pojmova |

## Makefile komande

```bash
make help          # sve komande
make dev           # dev server
make build         # production build
make check         # lint + typecheck
make all           # install → check → build
make docker-run    # pokreni u Docker kontejneru
make lab-llm       # URL za LLM sekciju
```

## Feynman metoda

Svaki koncept objašnjen na tri nivoa:
1. **Jednostavno** — kao detetu od 12 godina
2. **Analogija** — iz svakodnevnog života
3. **Tehnički** — precizna definicija

## Dodavanje novog lab-a

1. Dodaj modul u `src/data/labs.ts`
2. Kreiraj demo u `src/labs/{category}/`
3. Registruj u `DEMO_MAP` (`src/pages/LabPage.tsx`)
4. Dodaj termine u `src/data/glossary.ts`

## Cursor Rules

Projekat ima `.cursor/rules/` sa pravilima za:
- `project-core` — struktura i konvencije
- `feynman-learning` — metodologija učenja
- `lab-demos` — pattern za interaktivne demo-e
- `ai-terminology` — semantika i terminologija
- `react-typescript` — kod standardi
