# Tap-card landing page

One page that opens when someone taps an NFC card at a venue. The visitor gets the
venue's name, a way to leave a Google review, the website, WhatsApp and a call button,
plus whatever the venue actually needs from a guest: menus, tariffs, Wi-Fi, directions.

Two layouts ship in the same source. One config block decides which one renders.

| File | What it is |
|---|---|
| `index.html` | Hotel layout. Currently set up as **Hotel Anjushree, Ujjain**. |
| `cafe.html` | Cafe layout. Currently set up as **Chai Nagari, Ujjain** (a made-up cafe). |
| `README.md` | This file. |

Live:
- Hotel: https://diviksh-editor.github.io/tapcard-demo/
- Cafe: https://diviksh-editor.github.io/tapcard-demo/cafe.html

## This is an unlisted pitch demo

Both pages carry `noindex, nofollow` and nothing links to them. They are shown to the
venue, not published as their site.

The Anjushree page comes down if Anjushree declines. The photographs on it are
Anjushree's own, taken from anjushree.com, and are used only for this pitch.

## A new client in five minutes

1. Copy `index.html` (or `cafe.html` for a cafe) to a new file, or edit in place.
2. Change only the `CLIENT` block at the top of the file.
3. Put the venue's photographs next to the HTML and point `heroImage`, `gallery` and
   each room's `photo` at them. Landscape, at least 1200 px wide, under 200 KB each.
4. Push. GitHub Pages serves it in about a minute.

## The config block

`layout` decides everything: `"hotel"` or `"cafe"`.

Shared:

| Field | What it does |
|---|---|
| `name` | Venue name, used in the opening sequence and the headline. |
| `nameFull` | Full name for the page title and footer. |
| `eyebrow` | Small line above the name (area, city). |
| `primaryColor` / `accentColor` / `backgroundColor` | Text, accent, ground. |
| `heroImage` | The full-bleed photograph at the top. |
| `reviewUrl` | The venue's Google listing or review link. |
| `websiteUrl` | The venue's own site. |
| `phone` / `phones` | Call buttons. |
| `whatsapp` / `whatsappMsg` | WhatsApp number, digits only, and the pre-filled message. |
| `wifi` | `network` and `password`, shown with a copy button. |
| `address` / `mapUrl` | Address line and the maps link. |
| `upi` | `vpa` and `payee` for the UPI button. |

Hotel only:

| Field | What it does |
|---|---|
| `rating` | `value` and `count` for the Google rating line. Leave the strings empty to hide it. |
| `rooms` | Name, size, nightly rate, photo. Rendered as tabular rows. |
| `restaurants` | Name and one-line note. |
| `foodMenuTitle` / `foodMenu` | One restaurant's menu as name and price rows. |
| `checkIn` / `checkOut` / `houseRules` | The good-to-know list. |
| `taxi` | Name and number for a pickup line. |

Cafe only:

| Field | What it does |
|---|---|
| `lead` | One line under the name. |
| `menu` | Name and price rows. |
| `today` | Today's special line. |
| `hours` | Opening hours, printed in the footer. |
| `instagram` | Handle, without the @. |
| `zomato` / `swiggy` | Delivery links. Leave empty to hide that chip. |
| `coupon` | `code` and `text` for the loyalty card. |
| `cafeUpi` | `vpa` and `payee` for the bill-and-tip payment. |

## What the buttons actually do

Everything runs in the browser. There is no server, no database and no account.

- **Google review** opens the venue's Maps listing.
- **Hotel review funnel**: four or five stars opens Google, one to three stars opens a
  WhatsApp message to the owner with the rating already written in. Nothing is stored.
- **Call** buttons are `tel:` links.
- **WhatsApp** buttons are `wa.me` links with the message pre-filled.
- **Wi-Fi copy** copies the password to the clipboard.
- **UPI** buttons are `upi://pay` links. The cafe one carries the bill amount plus the
  chosen tip as the exact amount.
- **Table request** builds a WhatsApp message from the party size and time chips. It is
  a request, not a booking, and the page says so.

Two things need a real backend before they can be sold as working features:

- **Coupon codes.** The loyalty code is a fixed string in the config. Anyone can read it
  and reuse it. A real single-use coupon needs a server to check and burn the code.
- **Payment confirmation.** The UPI link opens the guest's app; the page never learns
  whether the payment happened.

## Placeholder values to replace

The demo values are marked here, not in the page, so the page reads like a real venue.

**Hotel Anjushree page** — real from their site: name, address, +91 734 410 7100,
anjushree.com, room sizes, restaurant names, check-in and check-out times, and the
Google rating (4.2 from 6,410 reviews, read from their Maps listing). Placeholder:
room tariffs (4,200 / 6,500 / 11,000), the room-service and housekeeping numbers, the
taxi number, the owner WhatsApp number, and the UPI ID `anjushree@demo`.

**Cafe page** — the venue is invented. The WhatsApp number, the UPI ID
`chainagari@demo`, the coupon code `CHAI2026`, the delivery links and every price are
placeholders.

## Figure in the opening sequence

The illustration of the man in the turban greeting with folded hands (`1-figure.png`) is
a **placeholder**. It is not our artwork and not the venue's. Replace it with
commissioned artwork (or drop it and set `introFigure: ""` in the config) before a real
client uses this page.

## Photographs

- Hotel page: five photographs from anjushree.com, used for this pitch only.
- Cafe page: "Indian Coffee House, Kolkata" by juggadery, CC BY 2.0, via Wikimedia
  Commons. A stand-in, not a Chai Nagari. Replace it with the venue's own photograph.

## GitHub Pages

Settings, Pages, source `main` and `/ (root)`, save. The site appears at
`https://<account>.github.io/<repo>/`. The hotel is the root, the cafe is `/cafe.html`.
