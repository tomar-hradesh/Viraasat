# Virasat — A museum of living craft

Virasat is an image-led, scrollable introduction to eight Indian craft traditions. Visitors can follow the exhibition, open a dedicated story for each craft, read concise facts and sources, enlarge photographs, and use a fictional checkout demonstration.

## Run locally

Use Node.js 18 or newer and npm:

```bash
npm install
npm run dev
```

Create and preview a production build with:

```bash
npm run build
npm run preview
```

## What is in the project

- `src/data/journey.js` contains the eight craft stories, image notes, citations, and fictional checkout copy.
- `src/components/` contains the scroll exhibition, detail pages, image viewer, regional guide, sources, and demo checkout.
- `public/images/` contains the website images. Large photographs are stored as WebP where that reduces their size; images below the opening are lazy-loaded.
- `Images and models/` keeps the collected source photographs for reference. It is not served as website content.
- `docs/craft-page-copy.txt` contains the longer researched drafts and source notes. `docs/Project-Report-and-Viva.md` contains the current project summary and likely viva questions.

## Honest demo details

The site uses photographs and GSAP motion. It has no 3D viewer, real seller accounts, real listings, or payment integration. The uniform ₹1,000 amount and “Complete demo payment” button are fictional classroom interactions; no money is taken and no seller is contacted.

The craft markers in the regional guide are approximate. They identify the regions used in the stories, not individual workshops or artisan addresses.

## Image credits

Museum-context and added Bidriware/Jaipur Blue Pottery image credits and licenses are shown in the website’s Sources panel and recorded in `public/images/editorial/ATTRIBUTION.md`. Credits for some supplied craft photographs still need confirmation; see `public/assets/credits.txt` before publishing the site beyond the classroom.
