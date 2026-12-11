# Tap card page

One page that opens when someone taps an NFC card. It shows the venue, a Google review button, the venue's website button, and the owner's WhatsApp and call buttons. Nothing else.

The same file runs every client. Only the config block at the top of `index.html` changes.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The template. Currently set to the hotel demo (Hotel Shree Ujjain, cool palette). |
| `cafe.html` | The same file with only the config block changed (Chai Nagari, warm dark palette). |
| `README.md` | This file. |

Diff the two pages and you will see the config block and nothing else. There is no colour, name, number or link written anywhere outside that block.

## Live demos

- Hotel: https://diviksh-editor.github.io/tapcard-demo/
- Cafe: https://diviksh-editor.github.io/tapcard-demo/cafe.html

## The config block

It is the first `<script>` in the file, between the two comment fences.

| Field | What it does |
| --- | --- |
| `name` | Venue name. Big headline and browser tab title. |
| `tagline` | One short line under the name. City and what the place is. |
| `initials` | Two or three letters. Top-left mark and the welcome animation. |
| `established` | Year. Shown as "EST. 1998" top-right. Leave `""` to hide. |
| `detail` | Small proof line, e.g. rating and review count. Leave `""` to hide. |
| `note` | One plain line at the bottom, e.g. hours or distance. Leave `""` to hide. |
| `primaryColor` | Headline colour and the filled button. |
| `accentColor` | Small labels and hairlines. Used sparingly. |
| `backgroundColor` | Page background. |
| `heroImage` | Optional photo URL, shown above the name. `""` hides it. |
| `gallery` | Optional list of photo URLs, shown as a three-up strip. `[]` hides it. |
| `websiteUrl` | The "Visit our website" button. |
| `reviewUrl` | The "Leave a Google review" button. Use the venue's Google review link. |
| `phone` | The "Call" button. Full number with country code. |
| `whatsapp` | The WhatsApp button. Country code and number, digits only, no `+` or spaces. |
| `whatsappMsg` | The message already typed in when WhatsApp opens. |

Text on the filled button and all the faint greys are worked out from those three colours, so a new palette needs nothing else.

## New client in five minutes

1. Copy `index.html` into a new folder, or straight into a new repository.
2. Change only the config block: name, tagline, initials, colours, links, phone, WhatsApp.
3. Open the file in a browser to check it. Tap the two buttons and the two contact buttons.
4. Publish it (below). Send the link to the client and program the card with that same link.

To use the client's own photos, upload the images next to `index.html` and put their file names in `heroImage` or `gallery`, e.g. `"images/lobby.jpg"`. Use their photos, not stock ones.

## Publishing free on GitHub Pages

1. Create a new repository on GitHub (public).
2. Upload `index.html` (and any image folder) and commit.
3. Settings → Pages → Source: Deploy from a branch → Branch: `main`, folder `/ (root)` → Save.
4. Wait about a minute. The site is at `https://<account>.github.io/<repository>/`.

Nothing here costs money and nothing expires.

## Notes

- The page is one file with no build step and no dependencies except two Google fonts.
- The welcome animation runs once on load and takes under two seconds.
- If a device has reduced motion turned on, the animation is skipped.
