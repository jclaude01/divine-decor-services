# DIVINE DÉCOR SERVICES – Website

## Folder structure
```
divine-decor-website/
├── index.html        all page content (text, photos, links)
├── css/style.css     colours, fonts and layout (colours are at the top)
├── js/main.js        menu, photo viewer, contact form (phone number at the top)
├── images/           all photos and the logo
└── README.md
```

## Run it on your computer
1. Unzip the folder.
2. Double-click `index.html`. It opens in your browser.
3. Fonts come from Google Fonts, so they need internet. Without it the site still works with backup fonts.

## Publish it online for free
**Easiest: Netlify Drop.** Go to app.netlify.com/drop, sign up free, and drag the whole `divine-decor-website` folder onto the page. You get a link straight away, and you can rename it in Site settings.

**Alternative: GitHub Pages.** Create a free GitHub account and a new repository, upload all files, then open Settings > Pages and choose the main branch.

## Replace the sample photos
Put your own photo in `images/` with the **same file name**. Then edit the `alt="..."` text in `index.html` so it describes your photo.

| File | Used for | Best size |
|---|---|---|
| `hero.jpg` | Top banner | 1920 px wide, landscape |
| `service-wedding.jpg`, `service-styling.jpg`, `service-suits.jpg`, `service-dresses.jpg`, `service-gift.jpg`, `service-event.jpg` | The six service cards | 800 × 1000 px, portrait |
| `gallery-1.jpg` to `gallery-12.jpg` | Gallery (any shape) | 1200 px wide |

Tip: keep each photo under 200 KB. Free tools like squoosh.app shrink photos without losing quality.

The sample photos supplied look computer-generated. Replace them with real photos of your own work when you can, so customers see what you really deliver.

## Other things you can edit
- **Phone number or WhatsApp message:** change `WHATSAPP_NUMBER` in `js/main.js`, and the two `wa.me/250786127982` links in `index.html`.
- **Social media:** in `index.html`, find `SOCIAL LINKS` and change any address if it is different from your real page.
- **Google Map:** in Google Maps, search your location, choose Share > Embed a map, copy the code, and paste it in place of the `map` box in `index.html`.
- **Contact form:** it checks the fields, then opens WhatsApp with the message ready to send to +250 786 127 982. No paid service is needed.

## English and Kinyarwanda together
Headings and labels show the Kinyarwanda in brackets, for example "Our services (Serivisi dutanga)". Longer sentences show the Kinyarwanda on a second line.
- To fix a Kinyarwanda sentence, open `js/lang.js` and edit the text on the right of the English sentence.
- If you add or change English text in `index.html`, add the same English sentence with its Kinyarwanda in `js/lang.js`, or it will show in English only.
- Photo descriptions (alt text) are in English only.
