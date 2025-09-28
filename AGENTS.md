# Repository Guidelines

## Project Structure & Module Organization
The marketing site is served from `index.html`, which wires up assets and semantic sections in Polish. Global presentation lives in `styles.css`, organised with CSS custom properties and BEM-style selectors such as `.header__toggle` and `.btn--primary`. Behavioural tweaks sit in `script.js`, limited to mobile navigation and header state. Store photography in `ja_w_pracy/` and brand assets in `logo/`; keep filenames lowercase with underscores to match existing images.

## Build, Test, and Development Commands
Use a static file server so relative asset paths resolve locally; `python3 -m http.server 8000` from the repository root is the quickest option. When Node tooling is preferred, `npx serve .` offers live reload out of the box. Remember to hard-refresh after CSS edits because the browser aggressively caches `styles.css`.

## Coding Style & Naming Conventions
Follow four-space indentation across HTML, CSS, and JS to stay consistent with the current files. Extend the existing BEM naming (`block__element--modifier`) when adding components, and keep utility classes prefixed with `.btn-` or `.section__` for clarity. Define new palette entries as CSS variables in the `:root` block before using them. Inline content should remain in Polish; supply English comments only when clarifying implementation details.

## Testing Guidelines
There is no automated test harness, so perform manual verification in latest Chrome and Firefox, plus a mobile viewport (≤768px) to confirm the hamburger menu and scroll shadow. Check for regressions in focus states and keyboard navigation after any interactive change. If you introduce JavaScript beyond the current scope, add lightweight assertions in an isolated HTML sandbox and document the steps here.

## Commit & Pull Request Guidelines
The repository currently lacks git history, so initialise a repo locally and adopt Conventional Commits (`feat:`, `fix:`, `style:`) to keep messages scannable. Group related HTML, CSS, and asset updates in a single commit to preserve context. Pull requests should include: a one-paragraph summary, before/after screenshots for visual changes, and instructions for verifying responsive behaviour.

## Assets & Performance
Optimise new images to ≤200KB and export to `.jpg` for photography or `.png` for logos, then reference them with relative paths. Run them through `tinypng.com` or an equivalent offline compressor before committing. When embedding third-party widgets, defer scripts or load them asynchronously to avoid blocking initial paint.
