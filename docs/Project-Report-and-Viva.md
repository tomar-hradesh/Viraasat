# Virasat — Project Report and Viva Preparation

## Project summary

Virasat is an image-led digital exhibition introducing eight Indian craft traditions: Patan Patola, Toda Embroidery, Chamba Rumal, Rogan Art, Bastar Dhokra, Kashmir Pashmina, Bidriware, and Jaipur Blue Pottery. The visitor follows a long-form story from the opening scene, can open a dedicated page for each craft, and can read supporting sources and image credits.

The project focuses on how place, material, and technique shape each tradition. It uses photographs, editorial writing, a regional guide with approximate markers, and a fictional checkout interaction. It does not connect to real sellers or process payments.

## Main experience

1. **Opening:** An oversized VIRAASAT wordmark introduces the exhibition beside a credited museum photograph.
2. **Regional guide:** Eight numbered, approximate location markers and links orient visitors to the places in the stories.
3. **Craft journey:** Eight alternating image and text chapters appear as visitors scroll. Each chapter has its own accent colour, short motif, photo caption, and detail-page link.
4. **Craft pages:** Each page presents place, material, making method, researched prose, a photo gallery, sources, and links to the previous/next part of the journey.
5. **Image viewing:** Visitors can enlarge detail-page photographs and read their captions.
6. **Demo checkout:** The fictional amount demonstrates a flow only. It does not collect payment or contact a seller.

## Design decisions

- Warm paper and ink colors keep the photos central. A separate accent color for each craft helps distinguish chapters without making every section a bright card.
- Cormorant Garamond gives titles an editorial character; Manrope keeps labels and longer text easy to read.
- GSAP and ScrollTrigger reveal the wordmark, images, and story sections as the visitor moves through the page. The animations primarily use transforms and opacity. Reduced-motion preferences are respected.
- Captions and a Sources panel make the photo context and research trail visible. Museum images are identified as museum-context photos, not products.
- Each craft has its own page so that visitors can focus on one tradition and read its story without a product-search interface.

## Technical implementation

- **React 19** builds reusable page components and craft data-driven routes.
- **Vite** runs the local development server and creates the production build.
- **GSAP, ScrollTrigger, and `@gsap/react`** handle scroll-linked reveals and the large wordmark movement.
- **WebP and AVIF** are used for images when they reduce file size. Below-the-fold craft images load lazily.
- There is no Three.js, WebGL, GLB model, backend, live inventory, or payment service. The 3D idea was removed from scope so the demonstration could focus on the image-led exhibition.

## Limitations and care

- Location markers in the regional guide are approximate and do not identify individual makers or workshops.
- The checkout price and sample listing are fictional. They are not an artisan’s price or an actual offer.
- Craft descriptions are researched student drafts. Source links are provided, but makers and community members should be consulted before presenting the text as authoritative.
- Credits and licenses for the four editorial/museum photographs are listed in the website Sources panel. Some supplied craft photographs still have incomplete photographer or license details; see `public/assets/credits.txt` and confirm those details before public distribution.

## Likely viva questions

**1. What is Virasat?**  
It is a digital exhibition that introduces eight craft traditions through photographs, place, materials, technique, and short stories.

**2. Why did you make separate pages for each craft?**  
Each tradition has its own place, materials, and process. A dedicated page gives its story enough room and keeps the scroll journey focused.

**3. Why does the website use motion?**  
Motion guides the visitor through still photographs and reveals each part of the story as it enters view. GSAP and ScrollTrigger provide the scroll timing, and the site respects reduced-motion settings.

**4. Why did you remove the 3D viewer?**  
The project did not have a suitable model ready. The image-led experience was complete without it, so removing the unused 3D dependencies and model slot made the site simpler and lighter.

**5. Does the checkout sell anything?**  
No. The listing and ₹1,000 amount are fictional examples. The button only completes a local demonstration; no money is taken and no seller is contacted.

**6. How did you make the website load more efficiently?**  
Large photographs were converted to WebP where the result was smaller, photos below the first view load lazily, and unused 3D packages were removed.

**7. How did you check your craft facts?**  
The craft pages link to government, educational, and other researched sources. The text also notes where methods vary or a claim needs more confirmation.

**8. What should be improved next?**  
Confirm image permissions and credits for the supplied craft photographs, then review the stories with people who practice or study these traditions.
