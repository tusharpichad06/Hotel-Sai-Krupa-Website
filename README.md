# Hotel Sai Krupa Pure Veg

A responsive, accessible static restaurant website built with semantic HTML, CSS and vanilla JavaScript.

## Structure

- `index.html` - page markup, SEO metadata and JSON-LD bootstrap
- `css/` - design tokens, main layout and lodging styles
- `js/config.js` - business details and feature flags
- `js/data/` - editable menu, gallery, review and lodging content
- `js/modules/` - independent UI modules
- `assets/` - favicon and image placeholders

## Local preview

From the project folder, run:

```powershell
python -m http.server 8080
```

Then open `http://localhost:8080`.

## Client handoff

Update placeholders in `js/config.js`, `js/data/*.js`, `index.html` canonical/meta URLs and `sitemap.xml`.

Replace the placeholder business phone, address, map URL and WhatsApp number before publishing. Replace placeholder gallery entries with real optimized images in `assets/images/gallery/` and `assets/images/menu/`. The lodging module is disabled in `config.js`; set `features.lodging` to `true` to enable it.

No build step or package installation is required.