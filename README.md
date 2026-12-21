# Iyengar's Bakery and Sweets — Website (Est. 1998, Jayankondam)

A fast, mobile-first, bilingual (**English & Tamil**) cake catalog website that sends store pickup orders straight to **WhatsApp Business (`+91 86954 21425`)**.

## Folder Structure
- `index.html` — Page layout, heritage story, Google Maps link, timings, and slide-over WhatsApp order cart
- `styles.css` — Heritage festive theme (cocoa, plum burgundy, antique gold, warm cream) + cart drawer styles
- `script.js` — Product list, prices, filters, language switcher (`English` / `தமிழ்`), shopping cart (`localStorage`), and multi-item WhatsApp checkout link generator
- `images/` — Product photos:
  - `plum-cake.jpg`
  - `black-forest.jpg`
  - `white-forest.jpg`
  - `chocolate-cream.jpg`
  - `normal-cream.jpg`

## How to Preview on Your Computer
Double-click `index.html` to open it in Chrome/Edge.

## How to Update Prices, Cakes, or Phone Number
Open `script.js` in Notepad/VS Code and edit:
- `WHATSAPP_NUMBER = "918695421425"` (always keep `91` + 10-digit number)
- The `PRODUCTS` list (cake names, descriptions, weights, and `price` values)

## How to Use Your Own Cake Photos (Recommended!)
Take clear daylight photos of your actual cakes and save them inside the `images/` folder using the **same filenames** (`plum-cake.jpg`, `black-forest.jpg`, etc.). They will automatically appear on the website!

## How to Publish Free in 2 Minutes (Netlify Drop)
1. Go to https://app.netlify.com/drop
2. Sign in (free account).
3. Drag and drop the **entire `iyengars-bakery-jayankondam` folder** onto the page.
4. You'll instantly get a live `https://...netlify.app` link to share on **WhatsApp Status, Instagram Bio, and Facebook/Instagram Ads**!
5. Later, you can connect a custom `.in` domain in Netlify settings.

*(Note: After sharing on WhatsApp/Facebook, update the `og:image` tag in `index.html` to your full live URL like `https://yourdomain.in/images/plum-cake.jpg` so link previews show the photo cleanly.)*
