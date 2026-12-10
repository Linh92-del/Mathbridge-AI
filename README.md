# MathBridge AI

A Vietnamese/English, offline-capable mathematics learning prototype for grades 4–6, inspired by the MathBridge AI project proposal by Lê Nguyễn Mỹ Linh. It combines original draft lessons, formative quizzes, prerequisite-aware recommendations, interactive simulations and printable teaching resources.

**Run locally:** install Node.js 20 or newer, open a terminal inside this directory and run:

```bash
npm start
```

Open **http://localhost:4173/**. No `npm install`, build command, database, API key or paid service is needed. Do not open `index.html` via `file://`; JavaScript modules and the offline worker need HTTP/HTTPS.

For Windows, macOS, GitHub push and GitHub Pages instructions, read **HUONG_DAN.md**.

## Version 2: Vietnamese / English and local fonts

Use **VI / EN** in the header to change language. Lessons, questions, feedback, labs, games, tutor hints, generated worksheets and the resource library are translated. The preference is saved locally; `?lang=en` or `?lang=vi` can also select it explicitly. Both languages use identical lesson/question IDs and the existing `mathbridge-v1` progress store.

The interface now uses bundled **Nunito Regular/Bold** WOFF files with Vietnamese glyphs. No Google Fonts request or system font installation is needed. The font's SIL Open Font License is in `assets/fonts/OFL.txt`. The unwanted rectangle around the main content was removed; keyboard focus indicators remain on interactive controls.

Switching language reloads the current route and attempts to restore selected answers, submitted quiz feedback, lab controls, filters and form input through session storage. Submitted feedback is restored without adding another attempt. A game round restarts. An existing edited worksheet keeps its authored text and requires review again; generate a fresh worksheet to use the new language. User-entered class names and other free text are never automatically translated. If the browser blocks storage, temporary form state may not survive the reload.

The library selects the PDF/DOCX matching the active language. Its offline download button saves the 20 PDFs for that language; switch language and repeat if you need both sets offline. There are 20 resource titles (10 worksheets + 10 answer sheets), not 40 different topics.

To upgrade locally, stop the previous server, extract this ZIP to its new folder, and start it on the **same `http://localhost:4173/` origin**. Reload while online; use Ctrl+Shift+R if old assets remain visible. Progress is preserved only in the same browser profile/origin. Export a JSON backup first if your existing progress matters.

Translations are explicit `txt(vi,en)` and `fmt(viParts,enParts,...values)` calls in the source, with a shared runtime in `i18n.mjs`. `translations.json` is an editorial reference, not a runtime dependency. Edit both language strings together; no translation service or build step is required.

## Scope and status

This is a static MVP with selected V1 features and clearly labelled local V2 demonstrations. It is not a multi-user school management system. The word “AI” is the project name; the shipped tutor and worksheet generator are deterministic rule-based tools, not an LLM.

| Proposal module | Implemented | Current limit |
|---|---|---|
| Math Learn | 10 lessons; objectives, theory, worked steps, 3-question practice per lesson | Grades 4–6 only; teacher review pending; no video |
| Math Check | 15-question fractions/decimals diagnostic, grading, explanations, retries | 30 unique questions in the whole question bank; not a validated assessment |
| Math Map | 24 prerequisite-linked skills and evidence-aware status | Relationship cards with clickable prerequisites, not a node-link drawing; many expansion skills have no dedicated lesson yet |
| Math Path | Prerequisites before dependent skills; reasons and lesson links | Rule based; no trained model; teacher override is by manual local assignment |
| Math Lab | Fraction bars, rectangle area/perimeter, linear graph, coin experiment | Four SVG/HTML models; no 3D solids or geometry point dragging |
| Math Play | Equivalent-fraction matching, mental arithmetic, pattern completion | Session-only game scores; no ranking or Sudoku |
| Math Tutor | Stepwise rational arithmetic hints, input validation, local error reports | Only supported two-fraction expressions; no free-form AI/chat API |
| Math Library | 20 resources × 2 languages × PDF/DOCX, preview, class/type/text filters | 10 worksheets + 10 separate answer sheets; all basic level; no PPTX; teacher approval pending |
| Math Teacher | Generate 1–20 questions, edit, approve, print/PDF, RTF and HTML export | Rule-based generation; no actual teacher identity verification; generated Word format is RTF, while library Word files are real DOCX |
| Math Classroom | Local classes, assignments, due dates, JSON export, local completion | No accounts, invitations, authentication, student roster, role permissions or cross-device data |
| Math Insights | Actual local attempts, per-skill observations, 7-day view, mistake review, CSV/JSON | Personal only; no fabricated class or community statistics |
| Math Community | Project story, planned timeline, real-world sample prompts, downloadable partnership proposal | Form is not sent anywhere; no confirmed partnerships, workshop dates or impact claims |

## Data and estimation

Learning data is stored in `localStorage` under `mathbridge-v1`. All users of the same browser profile share this state. Do not put real student personal data in the local classroom demo.

For each skill, only the **latest response to each distinct question** counts toward its estimated proficiency. Fewer than 3 distinct questions means **insufficient evidence**. With 3 or more: at least 80% correct = “strong”; 50–79% = “practice”; less than 50% = “needs review”. These are transparent prototype heuristics, not psychometrically validated thresholds. Every attempt remains in the local history; retries do not increase distinct evidence.

The pathway walks the skill prerequisites before considering the dependent lesson, excluding skills with sufficient evidence of mastery. It offers at most five lessons in prerequisite order. Skills without corresponding lessons are shown as future content in the map.

Use **Dữ liệu & quyền riêng tư** to export/import a JSON backup, export unsent tutor reports or erase learning data. There is no cloud sync. The application does not send quiz responses or tutor text to a backend. The hosting provider may retain ordinary access logs.

## Offline behavior

The service worker caches the shell after the first successful visit on localhost or HTTPS. The header shows when offline use is ready. In the library, the “Lưu 20 PDF” button downloads all PDFs into the browser cache. DOCX files can be downloaded manually. An uncached file cannot be opened offline.

The worker uses a network-first approach and cached fallback. After changing content, increase `CACHE` in `sw.js` (for example `mathbridge-shell-v2`) so the new install preloads the new shell, then reconnect/reload. Old resource entries are refreshed on network requests. Browser storage can be cleared or evicted: save important files and progress separately.

## Project structure

| File | Purpose |
|---|---|
| `index.html` | Accessible shell and navigation mounts |
| `styles.css` | Responsive layout, mobile menu and print rules |
| `app.mjs` | Hash-routed UI and feature interactions |
| `data.mjs` | Lessons, questions, skill graph and resource metadata |
| `engine.mjs` | Pure math, skill estimation, state validation and worksheet generation |
| `i18n.mjs` | Language selection, paired strings and locale-specific resource paths |
| `assets/fonts/` | Local Nunito font files and license |
| `sw.js` | Offline shell and resource caching |
| `resources/` | 40 genuine PDFs and 40 editable DOCX files, split between Vietnamese and English |
| `server.mjs` | Dependency-free development HTTP server |
| `scripts/` | Optional content regeneration and browser smoke suite |
| `tests/` | Node arithmetic, content, state, prerequisite and HTTP tests |
| `render.yaml` | Optional Render Static Site blueprint |
| `.nojekyll` | Tells GitHub Pages to serve this static project directly |

All application asset URLs are relative; hash routes support GitHub Pages project paths such as `/mathbridge-ai/#lab` without rewrite rules. The local server is a development convenience, not a backend to deploy. Publish the static files.

## Verification

```bash
npm run check
npm test
```

The pure-function suite checks fraction arithmetic including zero/negative cases, invalid tutor input, state validation, latest-answer deduplication, prerequisite ordering and graph cycles. It independently recalculates 1,500 generated questions. HTTP tests start isolated servers and request every downloadable asset both at `/` and under `/mathbridge-ai/`.

All 40 DOCX files (20 per language) were rendered and inspected, and the delivered PDFs were generated from those DOCX files. See **TEST_REPORT.md** for actual executed checks and environment limits.

The bilingual suite also renders 43 UI templates per language, checks stable question/answer IDs and verifies locale-specific downloads and bundled fonts. These template checks do not emulate browser layout or events.

An optional real-browser suite is included for reproduction on a machine with Chromium:

```bash
npm install --no-save playwright
npx playwright install chromium
# Terminal 1: npm start
# Terminal 2:
node scripts/browser_smoke.mjs
```

This optional suite uses a fresh browser profile and creates only synthetic local data. It checks routing, filters, quiz submission, four labs, tutor hints, export approval, downloads, local classes, games, mobile overflow and offline PDF retrieval. It was not executable in the delivery environment because the browser binary was unavailable; do not interpret its inclusion as a recorded pass. Screenshots, if generated locally, go into `test-results/`.

## Content maintenance

Edit `data.mjs` for lesson content. To regenerate DOCX resources after a content edit:

```bash
node scripts/export_data.mjs
python -m pip install python-docx
python scripts/build_resources.py
```

For English resources, also run:

```bash
node scripts/export_data.mjs --lang=en
python scripts/build_english_resources.py
```

Then open each DOCX in Word/LibreOffice and export its matching PDF to `resources/`, retaining the same basename. English outputs belong in `resources/en/`. If LibreOffice is installed, run `soffice --headless --convert-to pdf --outdir resources resources/*.docx` on a shell that expands globs. Visually inspect the results before publishing. Keep the resource review labels honest; change “pending review” only after actual teacher review.

## Future backend phase

Real multi-user classrooms require a separate backend (for example FastAPI on Render), a database, authentication, server-enforced role permissions, secure teacher verification and a defined data-retention policy. Add an AI provider only behind that backend: never place a secret API key in this public repository or browser code. Keep rule-based math validation and teacher review even if an LLM is added.

## Attribution and use

The source proposal defines the project concept and founder attribution. Implementation, sample educational content and original SVG illustrations were created with AI assistance for this prototype. No school partnership, teacher endorsement, usage number or educational impact has been asserted. When describing the project in a portfolio, describe your own changes, tests and actual deployment accurately.

Original educational resources are labelled **CC BY 4.0**; preserve attribution and disclose changes when reusing them. The application source is supplied for the project owner to modify and deploy.
