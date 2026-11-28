# REALGSTA storefront

Static storefront for **realgsta.com**: hand-airbrushed G$tar trucker hats (each one of one) and the G$tar puffer jacket.
Plain HTML, CSS and JavaScript. No build step, no server, no dependencies. Checkout is Stripe Payment Links.

Preview locally:

```bash
python3 -m http.server 8000   # then open http://localhost:8000
```

## Running the store: edit one file

Everything about products lives in **`js/catalog.js`**: names, prices, photos, sizes, Stripe links and sold-out flags.
The home page strip, the shop grid and every product page are built from it, so there are no per-product HTML files.

### Add a new one-of-one hat

1. Photograph it, then add `img/products/<slug>.jpg` (1200×1600, 3:4) and `<slug>-sm.jpg` (600×800).
   Optional: a second photo as `<slug>-full.jpg` / `<slug>-full-sm.jpg`. This is shown on hover and in the gallery.
2. In Stripe, create a Payment Link for it with **"Limit the number of payments" set to 1**, **collect shipping address**
   turned on, your shipping rates added, and the after-payment redirect set to `https://realgsta.com/thanks.html`.
3. Copy an existing hat entry in `catalog.js`, give it a new `id`, and paste the link into `checkout`.

### When a hat sells

Stripe turns the link off by itself after one payment, so it can't be bought twice. Then set `soldOut: true` on it in
`catalog.js`. It goes grey, moves to the end of the shop, and shows "Sold out".

### Puffer sizes

The puffer has one Payment Link per size under `sizes`. Set `soldOut: true` on a size when it runs out. If every
size is sold out, the whole product shows as sold out.

### Safety net

A product whose checkout link is still a `[PLACEHOLDER]` (or isn't an `https://` link) shows **"Checkout opens soon"**
instead of a buy button. Nothing half-set-up can take money.

## Placeholders to fill before launch

Find anything still unfilled:

```bash
grep -rnoE '\[[A-Z_]+\]' --include='*.html' --include='*.js' .
```

| Token | Where | What to put |
| --- | --- | --- |
| `[STRIPE_LINK_HAT_*]` | `js/catalog.js` | One Payment Link per hat, limited to 1 payment |
| `[STRIPE_LINK_PUFFER_S]` … `_XXL` | `js/catalog.js` | One Payment Link per puffer size |
| `price` values | `js/catalog.js` | **Currently placeholder prices ($45 hats, $160 puffer).** Set the real ones, and keep them matching Stripe. Stripe's price is what the customer actually pays. |
| `[CONTACT_EMAIL]` | `js/catalog.js` | Support email. Shown on contact, terms and privacy |
| `[INSTAGRAM_HANDLE]` | `js/catalog.js` | Username, no `@`. The Instagram icon and links only appear once this is set |
| `[FORM_ENDPOINT_URL]` | `js/catalog.js` | POST endpoint for the contact form (e.g. a Google Apps Script `/exec` URL or Formspree) |
| `[GA_MEASUREMENT_ID]` | `js/catalog.js` | Google Analytics 4 ID. Analytics stays off until it's set |
| `[SHIP_FROM_LOCATION]`, `[PROCESSING_DAYS]` | `js/catalog.js` → `shipping` | Shown on every product page, the FAQ and the terms |
| `[RETURN_POLICY]` | `js/catalog.js` → `returns` | Shown on every product page, the FAQ and the terms. Decide whether one-of-one hats are final sale |
| `[PUFFER_FIT_NOTE]` | `faq.html` | How the puffer fits (true to size, runs big, etc.) |
| `[BRAND_STORY]` | `about.html` | A few sentences on who makes REALGSTA and where |
| `[TERMS_UPDATED_DATE]`, `[PRIVACY_UPDATED_DATE]` | `terms.html`, `privacy.html` | Date the policies were finalised |

The terms and privacy text is a starting draft, not legal advice. Have it reviewed before launch.

## Structure

```
index.html        Home: puffer hero, six-hat strip, brand statement
shop.html         Product grid. ?cat=hats or ?cat=outerwear filters it
product.html      Product page. ?id=<product id> picks the product
about.html  contact.html  faq.html  terms.html  privacy.html
thanks.html       Where Stripe sends buyers after paying
404.html
css/style.css     All styles
js/catalog.js     Products + site settings (the file you edit)
js/layout.js      Shared header, mobile menu, footer, analytics
js/store.js       Renders the strip, grid, product page; contact form
img/products/     Product photos (EXIF/GPS stripped)
img/logo/         Gsta script logo
img/fav/          Favicons (spray G-star)
```

## Design

The layout follows Reserved: white page, black type, big photos, a thin category nav and a quiet product page with a
sticky buy panel. One typeface, Archivo (Google Fonts), at extra-wide black weight for headlines and normal width for
everything else. The one loud element is the edge-to-edge strip of six hats on the home page.

### Logo

`img/logo/gsta.png` is the Gsta script (from `phonto(3).JPG`), cut out to a black-on-transparent PNG with its strokes
slightly thickened so it holds up at header size. It's used in the header, the phone menu and the footer. In dark mode
CSS inverts it to white (`.logo`). To swap it, replace the PNG with any black-on-transparent image.

### Dark mode

All colors are tokens on `:root` in `css/style.css`, redefined for dark mode. Dark mode follows the device setting
until the visitor uses the switch in the header. Their choice is saved in `localStorage` and applied before the page
paints by a short inline script in each page's `<head>`, so there's no white flash.

## Photos

Product photos are cropped to 3:4 around the product and re-saved without metadata, because iPhone photos carry GPS
location. Keep doing that for new photos. For example:

```bash
python3 - <<'PY'
from PIL import Image, ImageOps
im = ImageOps.exif_transpose(Image.open("IMG_1234.jpg")).convert("RGB")
# crop to 3:4 around the product first, then:
im.thumbnail((1200, 1600)); im.save("img/products/hat-new.jpg", quality=80, optimize=True, progressive=True)
im.thumbnail((600, 800));   im.save("img/products/hat-new-sm.jpg", quality=80, optimize=True, progressive=True)
PY
```

## Favicons

The favicons are the spray-paint G-star logo (`GSTA SPRAY W_B.jpg`), cropped square on black.
`img/fav/favicon-source.png` is the 512px master; the other PNGs and `favicon.ico` are resized from it.

## Not included yet

- **A cart.** Payment Links sell one item per checkout. Buying several pieces in one order needs Stripe Checkout
  Sessions and a small server or serverless function.
- **Automatic sold-out.** The site learns a hat has sold when you set `soldOut: true`. Making that automatic needs a
  Stripe webhook and somewhere to store stock.
