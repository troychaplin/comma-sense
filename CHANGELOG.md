# Changelog

All notable changes to **Comma Sense — Sync CSV to Table** are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- **Optional header row.** The core Table block's **Header section** toggle now works on linked tables. Turning it off moves the CSV's first row into the table body as ordinary data, with no `<thead>`. Turning it back on makes the first row the header again. The setting is stored in a new `commaSenseHasHeader` attribute (default `true`), and the editor, Refresh/Replace and the frontend render all respect it. The accessibility warning still shows when a table has no header row.
- **Sticky header.** When a table has a header row, the header stays in view while you scroll down the page (`position: sticky` on `thead th`, offset by the admin bar when it is present). It is on by default and stored in a new `commaSenseStickyHeader` attribute. The header background falls back to the theme's `base` color, or to the customizer's header background when one is set.
- **Customize table modal.** A **Customize table** button in a new **Appearance** sidebar panel opens a modal with the controls on the left and a live preview on the right. The preview shows the first 10 CSV rows and the pagination.
  - **Table settings:** sticky header, enable pagination, and rows per page (shown only while pagination is on).
  - **Table colors:** header background, header text, stripe background (used with the Stripes style) and row hover background.
  - **Table spacing:** cell padding.
  - **Pagination colors:** button background, button text, current page background, current page text and button border.
  - **Pagination style:** button radius and button gap.
  - The pagination color and style panels are shown only while pagination is on.
  - Cell padding, button radius and button gap show their default values (`0.5em`, `3px`, `4px`) when unset.
  - The modal has a fixed height. Only the controls column scrolls, the preview stays in view, and the **Reset to defaults** / **Done** footer stays pinned to the bottom. On narrow screens the preview moves above the controls.
- **`commaSenseStyles` attribute.** It holds the customizer options, which are output as CSS custom properties (`--comma-sense-*`) on the table's `<figure>`: from `includes/render.php` on the frontend and from the block wrapper in the editor. Table rules only apply when their property is set, so unset options never override core or theme table styles. On the server, each value is checked against a strict character allowlist and a length limit before output.

### Changed

- **Pagination no longer prints an inline `<noscript><style>` block** (plugin review feedback). All rows now render visible by default, the pagination `<nav>` ships with the `hidden` attribute, and the Interactivity API store hides out-of-range rows and reveals the nav after hydration. Without JavaScript the full table shows and the controls stay hidden.
- **Pagination and sticky header settings moved** from the block sidebar into the **Table settings** panel of the Customize table modal. The sidebar now holds **CSV Data Source** and **Appearance**.
- **Pagination styles** moved into a shared `src/_appearance.scss` partial that both the frontend and editor stylesheets use. The pagination now reads its colors, border, radius and gap from CSS custom properties, falling back to the previous look.
- **The editor's pagination preview** under the table is smaller and dimmed, which makes it clear it is not interactive.
- **Minimum rows per page raised from 2 to 5.** The **Rows per page** control now starts at 5, which avoids very short pages. The default is still 25 and the server-side maximum is still 100.
- **Build tooling updated:** `@wordpress/scripts` went from `^32.4.0` to `^37.2.0`, and the project now ships a `pnpm-lock.yaml` and `pnpm-workspace.yaml`.
- **Runtime dependency updated:** `papaparse` went from `^5.5.3` to `^5.7.1`. It is the CSV parser used in the editor.
- `src/editor.js` was reformatted to match the current `@wordpress/scripts` Prettier output (double quotes, trailing commas, collapsed short JSX props).

### Removed

- Screenshot 4 ("Detach anytime…") is no longer listed in `readme.txt`.

### Development

- **Test data:** `assets/test-data/guitars.csv` (with a header row) and `assets/test-data/guitars-no-header.csv` (without one), for manual testing of parsing, pagination and the header-row handling.
- **Plugin directory screenshots:** `assets/screenshot-1.png` to `assets/screenshot-3.png`, matching the captions in `readme.txt`.

## [1.0.0] — 2026-06-14

First public release. Comma Sense adds a variation of the core Table block that takes its content from a CSV file in the Media Library.

### Added

#### CSV-to-Table syncing

- A **Comma Sense** variation of `core/table`. It shows up in the inserter when you search "CSV" and uses the `editor-table` icon. Because it builds on the core Table block, every block-level design control keeps working: color, border, typography, spacing, alignment, fixed layout, block styles (such as Stripes) and theme table styles.
- A media placeholder as the block's first screen, where you upload a CSV or pick one from the Media Library. It shows a spinner while loading and a dismissible error notice when something goes wrong.
- A **CSV Data Source** inspector panel that shows the linked file name and has **Refresh**, **Replace** and **Select CSV file** actions.
- Automatic mapping: the first CSV row becomes the `<thead>` (`<th>` cells) and every later row becomes a `<tbody>` row. Rows that are too short or too long are padded or trimmed to match the number of header columns.
- New block attributes: `commaSenseVariation`, `commaSenseCsvId`, `commaSenseFileName`, `commaSensePaginationEnabled` and `commaSenseRowsPerPage`.

#### Dynamic front-end rendering

- Tables are rendered live from the linked CSV on every page load through the `render_block_core/table` filter. Replacing or updating the file changes the front end without re-saving the post.
- Only the table's `<thead>` and `<tbody>` are replaced on the server. Core's own `<figure>` and `<table>` wrappers are kept, along with every class, inline style and `<figcaption>`, so the plugin doesn't depend on core's exact markup.
- **Transient caching** (`comma_sense_{attachment_id}`, one hour) of the parsed CSV data, keyed by the file's modification time. An updated file bypasses the cache right away.

#### Read-only while synced

- While a CSV is linked, the table cells are read-only in the editor, so the CSV stays the single source of truth.
- **Detach** (which replaces the core Unlink control) turns the block back into a standard, fully editable Table block, keeps the imported rows, and clears all Comma Sense attributes.

#### Pagination (Interactivity API)

- A **Pagination** tools panel with an **Enable pagination** toggle (on by default) and a **Rows per page** setting (default 25, maximum 100).
- Tables with more than 100 rows are always paginated at 100 rows per page, even with the toggle off, to keep pages fast.
- Front-end pagination is powered by the WordPress Interactivity API (`modules/view.js`). Previous and Next buttons, numbered pages and ellipsis gaps are driven by per-table context, so several paginated tables on one page work independently.
- The editor shows a matching pagination preview, so you can see the layout before publishing.
- **Progressive enhancement:** rows are visible by default and get hidden only after the store hydrates. The pagination `<nav>` ships `hidden` and is revealed by `state.isPaginationHidden`. Without JavaScript, every row is visible, no controls appear, and no `<noscript>` block is needed.
- A CSS safeguard (`.comma-sense tr[hidden] { display: none; }`) for themes that force `tr { display: table-row }`.

#### Accessibility

- CSV headers are rendered as `<th scope="col">`.
- The pagination landmark is labeled (`aria-label="Table pagination"`) and has correct `aria-current`, `aria-hidden` and disabled states, plus full keyboard support.
- An editor warning appears when a table's header section is turned off.

#### CSV parsing and validation

- A server-side parser (`includes/class-csv-handler.php`) that handles quoted fields and strips a UTF-8 byte-order mark.
- Accepts the MIME types that real-world CSV exports use (`text/csv`, `application/csv`, `text/plain`, `application/vnd.ms-excel`) and falls back to a `.csv` extension check, so exports from Excel and Google Sheets work without accepting arbitrary uploads.
- Clear `WP_Error` responses for missing or invalid files.

### Fixed

- Front-end styling issues with the paginated table output.
- Issues reported by the WordPress.org **Plugin Check** tool.

### Changed

- The pagination render path now follows the recommended WordPress Interactivity API pattern. Rows are no longer server-hidden past page one, and the `<noscript>` style fallback was replaced by a hydration-bound `hidden` attribute on the nav.

[Unreleased]: https://github.com/troychaplin/comma-sense/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/troychaplin/comma-sense/releases/tag/v1.0.0
