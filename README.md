# REALGSTA storefront

Static storefront for **realgsta.com**: hand-airbrushed G$ta trucker hats (each one of one) and the G$ta puffer jacket.
Plain HTML, CSS and JavaScript, served by a small Node.js server with no dependencies. No build step.
Checkout is Stripe Payment Links.

## Start the server

### 1. Check you have Node.js

```bash
node --version
```

You need **v18 or newer**. If the command isn't found, install Node.js from https://nodejs.org (the LTS version).
There's nothing else to install: the server has no dependencies, so you don't need `npm install`.

### 2. Start it

From the project folder:

```bash
cd path/to/realgsta
npm start
```

You'll see:

```
REALGSTA running at http://127.0.0.1:8000
```

`node server.js` does the same thing if you'd rather not use npm.

### 3. Open the site

Go to **http://localhost:8000** in your browser. Each page you load prints a line in the terminal, e.g.
`GET /shop 200 1.2ms`.

Leave the terminal open while you use the site. Edits to pages, CSS, JS or `js/catalog.js` show up when you refresh,
with no restart needed.

### 4. Stop it

Press **Ctrl+C** in the terminal where it's running.

### Open it on your phone

To try the site on a real phone (swiping photos, the menu), start it so other devices on your wifi can reach it:

```bash
HOST=0.0.0.0 npm start
```

Find your computer's local IP address (`hostname -I` on Linux, `ipconfig getifaddr en0` on macOS, `ipconfig` on
Windows), then open `http://<that IP>:8000` on a phone connected to the same wifi, e.g. `http://192.168.1.20:8000`.

### Use a different port

```bash
PORT=3000 npm start
```

### Settings

| Setting | Default | What it does |
| --- | --- | --- |
| `PORT` | `8000` | Port to listen on |
| `HOST` | `127.0.0.1` | Address to listen on. `127.0.0.1` means only this computer can open the site. `0.0.0.0` lets other devices on your network in, and is what most hosts (Render, Railway, Fly) need |

On Windows (PowerShell), set them like this: `$env:PORT=3000; npm start`.

### If it doesn't start

| You see | What to do |
| --- | --- |
| `Error: listen EADDRINUSE: address already in use 127.0.0.1:8000` | The server is already running in another terminal (stop it with Ctrl+C there), or another program uses port 8000. Start on another port: `PORT=8001 npm start` |
| `node: command not found` or `npm: command not found` | Node.js isn't installed. See step 1 |
| The address bar starts with `file://`, or the browser console shows "blocked by CORS policy" | You opened the HTML file directly instead of through the server. Use `http://localhost:8000` |
| Dark mode resets to light when you go to another page | Firefox gives every page opened as a `file://` its own separate storage, so the choice made on one page can't be seen by the next. Open the site through the server (`http://localhost:8000`) and it's remembered across pages. Stick to one address: `localhost` and `127.0.0.1` count as different sites, each with its own saved choice |

### Run the tests

```bash
npm test
```

### What the server does

The code is in `server.js`.

- Serves only the public site: the top-level `*.html` pages plus `css/`, `js/` and `img/`. Everything else in the
  repo (this README, `server.js`, `package.json`, `test/`, `.git`, any dotfile) is a 404.
- Clean URLs: `/shop` and `/shop/` serve `shop.html`. Query strings pass through (`/product.html?id=gstar-puffer`).
- Unknown paths get `404.html` with a real 404 status, styled correctly at any depth.
- Blocks path traversal and rejects anything but GET and HEAD.
- Pages, CSS and JS revalidate on every load (cheap 304s via ETag), so edits show up immediately. Images cache for a day.
- Sends `X-Content-Type-Options`, `Referrer-Policy` and `X-Frame-Options` headers, and logs one line per request.

Open the site through the server, not by double-clicking the HTML files. Browsers restrict pages opened as `file://`
(the favicon manifest, for one, is blocked there).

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
| `price` values | `js/catalog.js` | Hats are set at $50. **The $160 puffer price is still a placeholder.** Set the real ones, and keep them matching Stripe. Stripe's price is what the customer actually pays. |
| `[CONTACT_EMAIL]` | `js/catalog.js` | Support email. Shown on contact, terms and privacy |
| `[INSTAGRAM_HANDLE]` | `js/catalog.js` | Username, no `@`. The Instagram icon and links only appear once this is set |
| `[FORM_ENDPOINT_URL]` | `js/catalog.js` | POST endpoint for the contact form (e.g. a Google Apps Script `/exec` URL or Formspree) |
| `[GA_MEASUREMENT_ID]` | `js/catalog.js` | Google Analytics 4 ID. Analytics stays off until it's set, then loads only for visitors who press Accept on the consent card (`js/layout.js`) |
| `[SHIP_FROM_LOCATION]`, `[PROCESSING_DAYS]` | `js/catalog.js` → `shipping` | Shown on every product page, the FAQ and the terms |
| `[RETURN_POLICY]` | `js/catalog.js` → `returns` | Shown on every product page, the FAQ and the terms. Decide whether one-of-one hats are final sale |
| `[PUFFER_FIT_NOTE]` | `faq.html` | How the puffer fits (true to size, runs big, etc.) |
| `[BRAND_STORY]` | `about.html` | A few sentences on who makes REALGSTA and where |
| `[TERMS_UPDATED_DATE]`, `[PRIVACY_UPDATED_DATE]` | `terms.html`, `privacy.html` | Date the policies were finalised |

The terms and privacy text is a starting draft, not legal advice. Have it reviewed before launch.

## Structure

```
server.js         Static site server (npm start)
package.json      npm start / test / strip-gps / setup-hooks scripts, no dependencies
test/             Server tests (node --test)
scripts/strip-gps.sh   Removes GPS location from images (npm run strip-gps)
.githooks/pre-commit   Runs strip-gps on every image you commit
index.html        Home: puffer hero, six-hat strip
shop.html         Product grid. ?cat=hats or ?cat=outerwear filters it
product.html      Product page. ?id=<product id> picks the product
about.html  contact.html  faq.html  terms.html  privacy.html
thanks.html       Where Stripe sends buyers after paying
404.html
css/style.css     All styles
js/catalog.js     Products + site settings (the file you edit)
js/layout.js      Shared header, mobile menu, footer, consent card, analytics
js/store.js       Renders the strip, grid, product page; contact form
img/products/     Product photos (EXIF/GPS stripped)
img/logo/         Gsta script logo
img/fav/          Favicons (spray G-star)
img/og-card.jpg   1200x630 link-preview card (og:image on every page)
source-images/    Full-size originals: puffer/, hats/, logos/. Local only (in .gitignore)
```

## Design

The layout follows Reserved: white page, black type, big photos, a thin category nav and a quiet product page with a
sticky buy panel. One typeface, Archivo (Google Fonts), at extra-wide black weight for headlines and normal width for
everything else. The one loud element is the edge-to-edge strip of six hats on the home page.

### Logo

`img/logo/gsta.png` is the Gsta script (from `source-images/logos/gsta-script-4.jpg`, originally `phonto(3).JPG`), cut out to a black-on-transparent PNG with its strokes
slightly thickened so it holds up at header size. It's used in the header, the phone menu and the footer. In dark mode
CSS inverts it to white (`.logo`). To swap it, replace the PNG with any black-on-transparent image.

### Dark mode

All colors are tokens on `:root` in `css/style.css`, redefined for dark mode. Dark mode follows the device setting
until the visitor uses the switch in the header. Their choice is saved in `localStorage` and applied before the page
paints by a short inline script in each page's `<head>`, so there's no white flash.

## Photos

iPhone photos carry the GPS location they were taken at. Three things keep it off the site:

- **Pre-commit hook.** `.githooks/pre-commit` strips GPS from every image in a commit and re-stages it, so a located
  photo can't be committed. Git doesn't copy hooks when cloning, so run `npm run setup-hooks` once per clone.
  It needs `exiftool` (`sudo apt install libimage-exiftool-perl`, or `brew install exiftool` on a Mac).
- **`npm run strip-gps`.** Strips GPS from everything in `img/` and `source-images/` in place, without re-compressing
  the photos. Run it after dropping new originals into `source-images/`, which git never sees. Pass file paths to
  strip just those: `scripts/strip-gps.sh path/to/photo.jpg`.
- **Re-saving.** Product photos are cropped to 3:4 around the product and re-saved, which drops all metadata.
  For example:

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

The favicons are the spray-paint G-star logo (`source-images/logos/g-star-spray.jpg`), cropped square on black.
`img/fav/favicon-source.png` is the 512px master; the other PNGs and `favicon.ico` are resized from it.

## Not included yet

- **A cart.** Payment Links sell one item per checkout. Buying several pieces in one order needs Stripe Checkout
  Sessions, which can now be added as a route in `server.js`.
- **Automatic sold-out.** The site learns a hat has sold when you set `soldOut: true`. Making that automatic needs a
  Stripe webhook route in `server.js` and somewhere to store stock.


# SHORTCUT START SERVER 
HOST=0.0.0.0 npm start
