# Changelog

All notable changes to **Comma Sense — Sync CSV to Table** are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- **Locked header row while a CSV is linked.** The core Table block's **Header section** toggle is now disabled in the inspector whenever a CSV is attached, so the header row (built from the CSV's first line) can't be removed by accident. The toggle is dimmed, shows a `not-allowed` cursor, and has a tooltip explaining why. A `MutationObserver` keeps the toggle locked as the inspector re-renders, and the lock is released as soon as the block is detached from its CSV.
- **Header-row info notice.** A non-dismissible info notice in the block sidebar reads "The header row is required by this block and cannot be removed." It appears when a CSV is attached and a header row is present, and explains the disabled toggle. The existing accessibility warning still shows when a table has no header row.
- **Test data:** `assets/test-data/guitars.csv` (with a header row) and `assets/test-data/guitars-no-header.csv` (without one), for manual testing of parsing, pagination and the header-row handling.
- **Plugin directory screenshots:** `assets/screenshot-1.png` to `assets/screenshot-3.png`, matching the captions in `readme.txt`.

### Changed

- **Minimum rows per page raised from 2 to 5.** The **Rows per page** control in the Pagination panel now starts at 5, which avoids very short pages. The default is still 25 and the server-side maximum is still 100.
- **Build tooling updated:** `@wordpress/scripts` went from `^32.4.0` to `^37.2.0`, and the project now ships a `pnpm-lock.yaml` and `pnpm-workspace.yaml`.
- **Runtime dependency updated:** `papaparse` went from `^5.5.3` to `^5.7.1`. It is the CSV parser used in the editor.
- `src/editor.js` was reformatted to match the current `@wordpress/scripts` Prettier output (double quotes, trailing commas, collapsed short JSX props). Apart from the items above, behavior is unchanged.

### Removed

- Screenshot 4 ("Detach anytime…") is no longer listed in `readme.txt`.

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
