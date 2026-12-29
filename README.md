# Hotel Sai Krupa Pure Veg Website

A responsive, static restaurant website for **Hotel Sai Krupa Pure Veg**, built as a single-page experience with Tailwind CSS, Lucide icons, semantic HTML, and vanilla JavaScript.

The project is intended for direct static hosting (for example GitHub Pages, Netlify, or a standard web server). It does not require a build step or package installation.

## Table of contents

- [Overview](#overview)
- [Current features](#current-features)
- [Technology stack](#technology-stack)
- [Project structure](#project-structure)
- [Running locally](#running-locally)
- [Configuration](#configuration)
- [Menu system](#menu-system)
- [Menu photo carousel](#menu-photo-carousel)
- [Gallery](#gallery)
- [Google Maps and reviews](#google-maps-and-reviews)
- [WhatsApp and social links](#whatsapp-and-social-links)
- [Lodging preview](#lodging-preview)
- [SEO and metadata](#seo-and-metadata)
- [Deployment](#deployment)
- [Maintenance and handoff](#maintenance-and-handoff)
- [Known limitations](#known-limitations)

## Overview

The website presents Hotel Sai Krupa Pure Veg as a family-friendly pure vegetarian restaurant. Its main sections are:

- Home/hero
- About
- Food menu
- Photo gallery
- Customer reviews
- Contact/location
- Lodging preview
- WhatsApp enquiry widget

The primary implementation is in [index.html](index.html). The separate `css/` and `js/` folders contain older/modular project assets and should not be treated as the active runtime entry unless they are explicitly integrated into the page.

## Current features

- Responsive desktop and mobile layout
- Sticky navigation and mobile drawer
- Tailwind-based visual styling
- Pure-vegetarian and restaurant content
- Searchable, category-filtered menu
- Initial 9-item menu preview with "See All Items" expansion
- Menu photo modal with previous/next slide controls
- Filterable photo gallery
- Initial 9-photo gallery preview with "See All Photos" expansion
- Exterior, Interior, Food, and Ambiance gallery categories
- Google Maps location and directions links
- Google review section
- Direct WhatsApp chat and quick enquiry presets
- Instagram profile link
- Lodging preview modal and availability demonstration
- Semantic page sections and restaurant JSON-LD

## Technology stack

| Area | Technology |
| --- | --- |
| Markup | HTML5 |
| Styling | Tailwind CSS CDN plus embedded custom CSS |
| Icons | Lucide CDN, with inline SVG used where icon reliability matters |
| Behavior | Vanilla JavaScript in `index.html` |
| Fonts | Google Fonts: Inter and Playfair Display |
| Maps | Google Maps links/embed |
| Hosting | Static hosting; no build server required |

External internet access is needed for Tailwind CDN, Lucide CDN, Google Fonts, Google Maps links, WhatsApp, and Instagram.

## Project structure

```text
hotel-sai-krupa-pure-veg/
├── index.html
├── README.md
├── robots.txt
├── sitemap.xml
├── assets/
│   ├── icons/
│   ├── images/
│   │   ├── gallery/
│   │   ├── menu/
│   │   └── about-interior.jpg
├── css/
└── js/
```

Important:

- `index.html` is the active website entry point.
- `assets/images/gallery/` contains categorized gallery assets.
- `assets/images/menu/` contains the menu cover and menu-page carousel images.
- `assets/icons/favicon.png` is the configured favicon.
- `css/` and `js/` are retained project/modular assets. Verify and remove legacy duplicates only after confirming they are no longer needed.

## Running locally

### Option 1: Python static server

From the project root:

```powershell
python -m http.server 8080
```

Open:

```text
http://localhost:8080
```

### Option 2: VS Code Live Server

Open `index.html` and serve it using a Live Server extension. If the page was previously opened on another port or cached, perform a hard refresh (`Ctrl+F5`) and verify the address bar.

No `npm install`, build, bundling, or compilation step is required.

## Configuration

Business configuration is embedded near the bottom of `index.html` in `APP_CONFIG`.

Current key values should be reviewed before production publication:

| Setting | Location |
| --- | --- |
| Restaurant name | `APP_CONFIG.restaurantName` |
| WhatsApp number | `APP_CONFIG.whatsappNumber` |
| Google Maps URL | `APP_CONFIG.googleMapsUrl` |
| Currency | `APP_CONFIG.currency` |
| Lodging preview feature | `APP_CONFIG.features.enableLodgingPreview` |
| WhatsApp quick-order feature | `APP_CONFIG.features.enableWhatsAppQuickOrder` |

The WhatsApp number is stored in international digits (for example `917780068001`) for `wa.me` links.

Instagram and Google Maps URLs should also be checked directly in `index.html`, including contact/social and footer sections.

Before publishing, verify:

- address and phone number
- opening hours
- Google Maps listing URL
- WhatsApp number
- Instagram profile
- restaurant rating/review text
- lodging text if lodging is not active
- canonical and sitemap URLs

## Menu system

The menu is managed through `APP_DATA.menuCategories` and `APP_DATA.menuItems` in `index.html`.

The menu supports:

- category tabs
- live text search
- vegetarian badge
- price display
- WhatsApp quick enquiry
- initial preview of 9 items
- "See All Items" expansion

When selecting a category, 9 items are initially shown if the category contains more than 9. "See All Items" reveals the remaining items for that category/filter.

Menu item structure:

```javascript
{
  id: 1,
  name: "Item name",
  category: "Category name",
  price: 229,
  tag: "",
  description: ""
}
```

For items with variants or multiple prices, preserve the menu wording in `name` or `price`, for example:

- `Steamed Rice (Half / Full)` with `110/160`
- `Rumali Khakhra (Plain / Butter / Ghee / Cheese)` with `230/249/259/269`

Items that have no price, such as soft drinks in the source menu, should use `price: null` so no price is displayed.

## Menu photo carousel

The menu photo viewer is implemented in `index.html` using `menuPhotoPages`.

Current expected flow:

1. Open "View Menu Photos".
2. View the cover and menu-page images.
3. Navigate using previous/next controls.
4. Close using the close control or backdrop.

To add or remove pages, update `menuPhotoPages` and place matching optimized images in `assets/images/menu/`.

Carousel assets should be checked for:

- correct order
- readable text
- sufficient resolution
- consistent cropping
- mobile lightbox usability

The menu photo carousel and menu data are separate. Updating a photo does not automatically update `APP_DATA.menuItems`; both should be reviewed together after menu changes.

## Gallery

The gallery is populated from `APP_DATA.galleryItems`.

Supported categories:

- All
- Food
- Interior
- Exterior
- Ambiance

The All filter shows a mixed selection of 9 images initially. "See All Photos" reveals the full All set. Individual category filters show the selected category.

Gallery assets are stored by category under:

```text
assets/images/gallery/
├── food/
├── interior/
├── exterior/
└── ambiance/
```

The gallery includes a lightbox. When replacing or adding images, use optimized JPEG/WebP copies and update both the item title/category/image path in `APP_DATA.galleryItems`.

## Google Maps and reviews

The contact section uses Google Maps links and an embedded map preview. The reviews section contains a Google profile summary and selected positive review cards.

Important:

- A public Google Maps embed/link does not guarantee a complete live, API-synchronized reviews feed on arbitrary third-party websites.
- Review cards should be reviewed periodically against the live Google listing.
- Rating/count claims should not be presented as live API data unless Places API integration is implemented and configured.
- An official Google Places API integration requires a billing-enabled project, enabled Places API, restricted API key(s), and Place ID-based server/browser configuration appropriate to the deployment.

Do not expose unrestricted API keys in public client code.

## WhatsApp and social links

WhatsApp is integrated in:

- desktop and mobile navigation CTAs
- menu quick-enquiry buttons
- contact/social section
- floating WhatsApp widget
- lodging pre-enquiry

The Instagram profile is linked from the contact/social area and footer.

Facebook has been removed from the current social buttons.

Check the supplied Instagram URL and profile availability after deployment.

## Lodging preview

The lodging preview is controlled by `APP_CONFIG.features.enableLodgingPreview`.

Current lodging behavior is a demonstration/preview and should not be described as live inventory or confirmed availability unless a backend, real room inventory, and booking workflow are added.

For production lodging:

- connect real room inventory
- validate dates and guests
- add cancellation/payment policies
- add backend availability checks
- secure booking and customer data handling

## SEO and metadata

`index.html` includes:

- page title
- description
- keywords
- Open Graph metadata
- favicon/Apple touch icon
- JSON-LD restaurant schema
- canonical placeholder/reference

Update `index.html` metadata and `sitemap.xml`/`robots.txt` with the real final domain before production launch.

`robots.txt` and `sitemap.xml` should not contain placeholder domains on the live site.

## Deployment

### GitHub Pages

1. Commit and push the project.
2. Open repository **Settings → Pages**.
3. Select the `main` branch and `/ (root)` as the source.
4. Save and wait for the GitHub Pages URL.
5. Update canonical/meta URLs, sitemap, and robots sitemap URL.

### Other static hosts

Upload or connect the repository and set `index.html` as the entry document.

No server-side runtime is required.

If paths are served from a subdirectory, verify asset URLs and update them if necessary.

## Maintenance and handoff

### Updating menu items

Edit `APP_DATA.menuItems` and `APP_DATA.menuCategories` in `index.html`.

After changes:

1. Verify item/category spelling.
2. Verify prices and variants.
3. Check search and category filtering.
4. Test "See All Items" behavior.
5. Verify menu photos still correspond to the current menu.

### Updating photos

Replace files in `assets/images/` and update references in `APP_DATA.galleryItems` or relevant HTML.

Prefer:

- optimized JPEG/WebP
- sensible dimensions
- consistent crops
- accessible alt text
- license/permission for use

### Updating contact details

Search `index.html` for:

- `7780068001`
- Google Maps CID/listing
- Instagram URL
- address/phone text
- opening hours

Keep all copies consistent.

### Removing legacy assets

Before deleting `css/`, `js/`, or legacy modular files, confirm they are not referenced or relied upon. `index.html` is the current active entry, but unused duplicates can complicate handoff.

## Known limitations

- Tailwind CDN and Lucide CDN require internet access and are less suitable for fully offline or strictly locked-down hosting.
- Google Maps public embedding and review presentation are controlled by Google.
- Supplied/curated review text and rating claims need periodic verification.
- Some large or OCR-created menu assets may need further quality/orientation review.
- Lodging is a preview/demonstration, not a live booking system.
- Menu item totals and source prices should be periodically cross-checked against current printed/digital menu pages.
- Image copyright/permission and Google/user-uploaded photo rights should be confirmed before commercial publication.

## Repository

The project was prepared for the repository:

```text
https://github.com/tusharpichad06/Hotel-Sai-Krupa-Website
```


Deployed on Vercel.com
