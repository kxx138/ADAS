# AutoPilot? (ADAS Finder)

Production-ready, multi-page static website for comparing ADAS / hands-free highway systems.

## Tech

- Vanilla HTML, CSS, JavaScript only
- No build step required
- GitHub Pages compatible (folder-per-page with `index.html`)

## Local preview

Run from the project root:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

## Deploy to GitHub Pages (root)

1. Push this repository to `main`.
2. In GitHub, open **Settings > Pages**.
3. Under **Build and deployment**, set:
   - **Source**: `Deploy from a branch`
   - **Branch**: `main`
   - **Folder**: `/ (root)`
4. Save and wait for deployment.
5. Open the published URL.

## Notes

- All links and assets use relative paths so the site works under a repo subpath.
- Update `sitemap.xml` domain (`https://example.github.io/autopilot-adas-finder/`) to your actual Pages URL.
