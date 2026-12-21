# Ego4Wrist Project Page

Live site: **https://ego4wrist.github.io**

Static academic project page template for **Ego4Wrist** (no build step required — pure HTML, CSS, and vanilla JS).

## Local Preview

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000 in your browser.

## Project Structure

```text
.
├── index.html               # Main project page (all sections & TODO placeholders)
├── .nojekyll                # Serve static files directly on GitHub Pages
└── assets/
    ├── css/style.css        # Design tokens (:root) and responsive layout
    ├── js/main.js           # Filter tabs, copy BibTeX, sticky header
    ├── images/              # Figures, teaser poster, favicon
    └── videos/              # Teaser & rollout videos (.mp4)
```

## Customization Checklist

Search for `TODO:` in `index.html` to update:

1. **Metadata & Title** (`<title>`, `<meta>`, `og:image`).
2. **Venue badge, paper title, authors, affiliations, and links** (Paper, arXiv, Code, Video).
3. **Teaser media** (`assets/videos/teaser.mp4` or `assets/images/teaser.png`) and **TL;DR**.
4. **Abstract** and **Method Overview** figure (`assets/images/method.png`) + 3 highlight cards.
5. **Qualitative Results** video cards (`assets/videos/*.mp4`) and filter categories (`data-category`).
6. **Quantitative Results** table values.
7. **BibTeX** entry and **Footer** acknowledgements.
8. *(Optional)* Re-theme the accent color by editing `--accent` in `assets/css/style.css`.
