# AGENTS.md

## Cursor Cloud specific instructions

This is a **static website** (HTML/CSS/vanilla JS) with no build system, no package manager, and no backend.

### Running the dev server

```
cd /workspace/trisphere && python3 -m http.server 8080
```

The site is then available at `http://localhost:8080/`. All five pages (index, services, region, leadership, contact) are served from the `trisphere/` directory.

### Key notes

- **No lint/test/build tooling exists.** There is no `package.json`, no linter config, and no test framework. Validation is done by opening pages in a browser.
- **Videos and images are in-repo.** The `trisphere/videos/` and `trisphere/images/` directories contain all media assets; they are committed to the repository.
- **External dependencies are CDN-loaded** (Google Fonts via WebFontLoader). No local dependency install is needed.
- **Contact form** POSTs to `formsubmit.co` (third-party SaaS); it will not work without internet access to that service.
- `reorder.py` in the repo root is a standalone utility script, not part of the website.
