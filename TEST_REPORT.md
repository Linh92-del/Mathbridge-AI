# Verification record

Date: 10 December 2026. Scope: the packaged bilingual version 2 static prototype, not a published production site.

## Executed successfully

- `npm run check`: JavaScript syntax checks for the application, data, pure engine, locale, service worker and development server modules.
- `npm test`: 17 passing Node test cases.
- Counts: 10 lessons, 30 unique multiple-choice questions, 24 skills, 20 document resources per language with 80 downloadable files across Vietnamese and English.
- Every skill reference exists; the prerequisite graph has no cycle.
- Skill estimation uses the latest answer per distinct question and preserves separate attempt counts.
- Recommendations keep prerequisites before dependent lessons.
- Rational arithmetic checks cover addition, subtraction, multiplication, division, reduction, negative numbers, zero denominators and malformed input.
- All 1,500 generated worksheet problems in the deterministic verification sample were recalculated independently.
- Invalid stored JSON and tampered answer records are rejected; malformed class records are rejected.
- CSV export escapes quotes and neutralizes leading formula characters.
- Both root hosting and `/mathbridge-ai/` subpath hosting return the HTML, JS modules, CSS, manifest, illustrations and every PDF/DOCX successfully. JavaScript and PDF MIME types are checked.
- All 40 DOCX resources (20 per language) were rendered to single-page PDFs. Every rendered page was visually inspected for clipping, pagination, missing Vietnamese text and answer layout. The supplied PDFs are those converted DOCX renders.
- PDF text extraction confirms that each file contains MathBridge branding, three questions and the teacher-review notice.

## Additional bilingual checks executed

- Rendered the actual functions for 43 UI views in each locale using a minimal document-output stub. English visible text contains no remaining Vietnamese text, except the founder's proper name. These are template tests, not a browser emulator or interaction test.
- Verified identical lesson/question IDs, answer indices, option counts and prerequisite relationships across languages. English decimal choices retain their numeric values.
- Verified English library links target `resources/en/`, while Vietnamese links keep their existing paths. Generated worksheet HTML declares the selected language.
- Requested all 80 PDF/DOCX assets and both WOFF fonts through the HTTP server, at both root and project subpaths. Font MIME headers are correct.
- Inspected both font character maps: every alphabetic character used by the application/data/engine/index has a glyph. Font files and SIL license are packaged locally.
- Rendered and visually inspected every new English DOCX page; all 20 fit on one page. PDF text extraction confirmed branding, three questions and teacher-review notices.
- The optional browser smoke script now includes language changes before/after quiz submission, local font loading and an English mobile screenshot. These additions have passed syntax checking only.

## Not verified in a real browser here

The environment did not provide a usable Chromium binary. Its cloud browser could not access the local server. Consequently, browser interaction, responsive screenshot inspection and service-worker offline behavior have not been recorded as passed.

A portable Playwright smoke suite is included at `scripts/browser_smoke.mjs` to run on a machine with Chromium. A manual test table is in `HUONG_DAN.md`. The suite covers desktop/mobile routes, quiz submission, local persistence, simulation controls, worksheet approval, downloads, local classes, two complete games and offline PDF retrieval. Its inclusion is not evidence that it has run successfully.

## Remaining product limits

No live GitHub/Render deployment was made. No authenticated accounts, cross-device classes or external AI provider is implemented. Educational materials and prerequisite relations still require actual teacher review. No real school deployment or learning-impact measurement has occurred.
