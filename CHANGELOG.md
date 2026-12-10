# 2.0.0 — 10 December 2026

- Added VI / EN navigation and persistent locale selection.
- Translated lessons, quiz feedback, diagnostics, skill map, recommendations, labs, games, tutor, teacher tools, resource metadata and privacy/community screens.
- Included 20 English PDFs and 20 matching editable DOCX resources.
- Replaced interface and heading fonts with locally packaged Nunito Regular/Bold, including Vietnamese glyphs and font license.
- Removed the unwanted outline around the main page while preserving interactive keyboard focus styles.
- Kept existing progress storage and question identifiers compatible with version 1.
- Added session restoration for quiz selections, filters, lab values and form fields across locale reloads; submitted quiz restoration does not write another attempt.
- Expanded cache shell to include language runtime and local fonts; added bilingual tests and refreshed terminal/deployment instructions.

Known behavior: changing language restarts the active game round. Existing worksheet draft text and user-entered content remain in their authored language. Browser interaction and visual layout still need testing on a machine with a usable browser; see TEST_REPORT.md.
