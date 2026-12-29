# Scriptum – Ein statisch generierter Blog mit Next.js, TypeScript und Markdown

Dieses Projekt ist ein statisch generierter Blog mit Next.js (App Router), TypeScript und Markdown. Die Beiträge liegen als Markdown-Dateien mit Front Matter im Verzeichnis `/_posts`. Das Hinzufügen einer neuen `.md`-Datei erzeugt automatisch einen neuen Blogbeitrag.

Die Umwandlung von Markdown in HTML erfolgt mit [`remark`](https://github.com/remarkjs/remark), [`remark-gfm`](https://github.com/remarkjs/remark-gfm) und [`remark-rehype`](https://github.com/remarkjs/remark-rehype). Codeblöcke werden mit [`rehype-prism-plus`](https://github.com/timlrx/rehype-prism-plus) und `prismjs` hervorgehoben. Die Metadaten werden mit [`gray-matter`](https://github.com/jonschlinkert/gray-matter) gelesen, Datumsangaben mit `Intl.DateTimeFormat` (deutsche Locale) formatiert.

## Demo

[https://dev-blog-ruby-six.vercel.app](https://dev-blog-ruby-six.vercel.app)

## Funktionen

- Next.js App Router mit statischer Generierung (SSG)
- Für SEO optimierte Metadaten mit Next.js Metadata API (inkl. `metadataBase`)
- Open-Graph-Bilder für Social-Media-Sharing
- Tailwind CSS v4 für responsives Design
- Automatischer Hell-/Dunkelmodus nach System-/Browser-Einstellung
- Kategorien (Tags) und Autorenseiten
- Suchfunktion unter `/suche` (serverseitig, ohne JavaScript nutzbar)
- Vitest-Test-Suite für Datenzugriff, Suche und Markdown-Rendering
- Typsichere Links (`typedRoutes`) und React `cache()` für doppelte Dateizugriffe

## Projektstruktur

- `src/app` – Seiten, Layouts und Komponenten (App Router)
- `src/components` – Wiederverwendbare UI-Komponenten
- `src/lib` – Hilfsfunktionen (`api.ts`, `markdownToHtml.ts`, `constants.ts`)
- `src/interfaces` – TypeScript-Typen
- `tests` – Vitest-Tests (Spiegelstruktur zu `src`)
- `_posts` – Blogbeiträge als Markdown-Dateien
- `public` – Statische Dateien (Bilder, Favicons, `robots.txt`)

## Beiträge schreiben

Lege eine neue Datei `_posts/mein-beitrag.md` an. Der Dateiname (ohne `.md`) ist der Slug der URL. Beispiel für Front Matter:

```yaml
---
title: "Mein Titel"
excerpt: "Kurze Zusammenfassung des Beitrags."
coverImage: "/assets/blog/mein-beitrag/cover.webp"
date: "2026-01-15T09:00:00.000Z"
author:
  name: Arman
  picture: "/assets/blog/authors/arman.jpeg"
ogImage:
  url: "/assets/blog/mein-beitrag/cover.webp"
tags: ["JavaScript", "Algorithmen"]
---
```

## Styling

- Tailwind CSS v4 wird über `@tailwindcss/postcss` in `postcss.config.js` eingebunden.
- Es gibt keine `tailwind.config.js`: Tailwind v4 wird über CSS konfiguriert (`src/app/globals.css`). Der Dunkelmodus nutzt die Standard-Variante von Tailwind v4 und folgt `prefers-color-scheme` (System-/Browser-Einstellung).
- `src/app/prism.css` enthält die Styles für die Syntaxhervorsetzung.

## Suche

Die Seite `/suche` durchsucht Titel, Zusammenfassung, Tags, Autor und Inhalt aller Beiträge. Groß-/Kleinschreibung wird ignoriert. Mehrere Suchbegriffe müssen alle passen. Die Logik liegt in `searchPosts()` in `src/lib/api.ts` und ist mit Tests abgedeckt.

## Moderne Features & Performance

- `next.config.ts`: `typedRoutes` ist aktiv, der `X-Powered-By`-Header ist aus.
- `/suche` nutzt eine `<Suspense>`-Grenze für das Nachladen der Suchparameter.
- `getAllPosts` und `getPostBySlug` sind mit React `cache()` umschlossen, damit Seite und `generateMetadata` die gleiche Datei nur einmal lesen.
- `dynamicParams = false` auf den Detailseiten, damit unbekannte Slugs einen echten 404-Status liefern.
- Titelbilder über dem Inhalt laden mit `priority` (bessere LCP-Werte).
- Datumsangaben nutzen `Intl.DateTimeFormat` statt `date-fns` (kleinere Abhängigkeiten).
- `tsconfig.json` nutzt `target: ES2022`, `verbatimModuleSyntax` und `moduleDetection: force`.

## Tests

```bash
npm test          # Tests einmal ausführen
npm run test:watch # Tests im Watch-Modus
npm run typecheck  # TypeScript prüfen
```

Die Tests liegen im Ordner `tests/` (`tests/lib/*.test.ts`) und verwenden Vitest.

## Getting Started

1. Repository klonen: `git clone https://github.com/armanabkar/dev-blog.git`
2. Abhängigkeiten installieren: `npm install`
3. Entwicklungsserver starten: `npm run dev`
4. Produktions-Build erstellen: `npm run build` und starten mit `npm run start`

Voraussetzung: Node.js 22 oder neuer (entwickelt mit Node 26).

## Deployment

Diese Website ist absichtlich für die Indexierung durch Suchmaschinen gesperrt.
Grund: Sie befindet sich derzeit in der Entwicklung/Testphase und soll noch nicht öffentlich auffindbar sein.

### Wie die Indexierung blockiert wird

1. **`public/robots.txt`** blockiert alle Crawler.
2. **Globales `<meta name="robots" content="noindex, nofollow">`** wird über `metadata.robots` in `src/app/layout.tsx` gesetzt.

### So aktivieren Sie die Indexierung wieder

Sobald die Seite live gehen soll:

1. **`public/robots.txt` anpassen** oder die Datei entfernen.
2. **`src/app/layout.tsx` aktualisieren**:

```tsx
export const metadata: Metadata = {
  // ...
  robots: {
    index: true,
    follow: true,
  },
};
```

## Lizenz

Das Projekt wird unter der **MIT-Lizenz** veröffentlicht.
