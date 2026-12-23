# J-A-WedBox
Wedding Box based E-Invite

The wedding invitation for **चि. जय & सौ. कां. अदिति** (रविवार, २४ जनवरी २०२७) as a
website, built from the printed card *NBS Card 7x9 Leaf Size (Hindi)*.

Guests land on the card's cover: the jaali arch with its bells, Ganesha, the names
and the date. Tapping **निमंत्रण खोलें** swings the cover open like a pair of carved
doors. Behind it are the card's two pages and a countdown page in the same style:

1. **सप्रेम निमंत्रण**: the invitation, the families and the निमंत्रक
2. **मांगलिक कार्यक्रम**: सगाई and रास गरबा on 22 January; बारात, जयमाला, विवाह संस्कार
   and प्रीतिभोज on 24 January
3. **शुभ घड़ी की प्रतीक्षा**: a live countdown to the विवाह संस्कार

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Editing

**`lib/invite.ts` is the only file you need for wording.** Every line on the site is
there, typed exactly as on the card. Dates and times are written in Devanagari, as
the card has them. Each ceremony's `startsAt` is the machine-readable time, and
`countdown.target` is the moment the countdown runs to.

- **Layout of each page:** `components/invitation.tsx`, `ceremonies.tsx`, `countdown.tsx`, `gate.tsx`
- **The frame shared by every page:** `components/card.tsx`
- **Colours, fonts, sizes and animation:** `app/globals.css`
- **Artwork:** `public/art/`

## How the artwork was made

Nothing on the site is a screenshot of the card. The card's PDF was taken apart
layer by layer:

- **Images with transparency** (webp): the stone frame with its jaali arch, the
  hanging bells, banana leaves, lotus corners and both flower beds. The frame is cut
  into a top (the arch), a bottom and a thin middle band of plain pillar. The middle
  band repeats, so a page can grow as tall as its words need without stretching the
  carving.
- **Vectors** (SVG, sharp at any size): Ganesha, the gold scrolled dividers, the
  date banners, the star and the six ceremony icons.
- **The lattice border** is one repeat of the card's pattern, tiled along each edge.
- **The words** are real text, set in Baloo 2 (headings), Mukta (text) and
  Yatra One (the names), all with Devanagari.

Every position comes from the card (504 × 648 pt) and is written as a share of the
frame's width. The frame therefore keeps its proportions on a phone, a tablet or a
laptop, and only the plain pillars lengthen.

## Checks

```bash
npm run lint
npm run build
```

`next start` must be restarted after every build. A server left running from an
earlier build serves stale files, and the page then looks broken.

## Hosting

The site is fully static, so Vercel needs no settings: import the repository and
deploy. When the link is shared on WhatsApp, the preview shows the cover
(`app/opengraph-image.png`).
