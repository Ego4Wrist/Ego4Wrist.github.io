# Ego4Wrist Project Page

Live site: **https://ego4wrist.github.io**

Static project page for **Ego4Wrist** (no build step required — pure HTML, CSS, and vanilla JS).

## Local Preview

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000 in your browser.

## Project Structure

```text
.
├── index.html               # Main project page (all sections)
├── .nojekyll                # Serve static files directly on GitHub Pages
└── assets/
    ├── css/style.css        # Design tokens (:root) and responsive layout
    ├── js/main.js           # Title video fallback, copy BibTeX
    ├── images/              # Figures, video posters, favicon
    └── videos/              # Title, summary and result videos (.mp4)
```

## Remaining TODOs

Search for `TODO:` in `index.html`:

1. **Baseline comparison clips** in `assets/videos/`, replacing the still figure.
2. **Code link**: replace the two "Code (coming soon)" labels when the code is released.
