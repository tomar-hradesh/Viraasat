// Researched craft stories, verified facts, editorial museum imagery, and attribution notes
// grounded in docs/craft-page-copy.txt and public/images/editorial/ATTRIBUTION.md.

const withBase = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

export const BRAND_COPY = {
  name: 'Virasat',
  descriptor: 'A museum of living craft'
};

export const OPENING_SCENE = {
  eyebrow: 'A MUSEUM OF LIVING CRAFT',
  title: 'A country, told by hand.',
  paragraph:
    'A loom remembers a pattern. A needle turns cloth into a scene. Metal keeps the line of the tool. Across India, each craft carries a different way of seeing.',
  actionLabel: 'Begin the journey',
  scrollCue: 'SCROLL TO FOLLOW THE STORY',
  image: {
    src: withBase('images/editorial/sahasra-devata-crafts-museum.webp'),
    alt: 'Polychrome Sahasra Devata sculpture framed inside an arched halo at the National Crafts Museum in New Delhi',
    caption: 'Sahasra Devata, displayed at the National Crafts Museum, New Delhi.',
    ratio: '3 / 4',
    position: 'center 22%'
  }
};

export const TRANSITION_SCENE = {
  title: 'Look closer. The pattern is only the beginning.',
  paragraph:
    'A surface holds choices: where a thread turns, where a line rests, where a colour is allowed to stay.'
};

export const MUSEUM_GALLERY_CONTEXT = {
  image: {
    src: withBase('images/editorial/national-crafts-museum-bronze-lamps.webp'),
    alt: 'Multi-tiered cast bronze lamps and incense burners displayed beside framed textile art at the National Crafts Museum in New Delhi',
    caption: 'Bronze lamps and incense burners in the National Crafts Museum, New Delhi.',
    ratio: '3 / 2',
    position: 'center center'
  }
};

export const CLOSING_SCENE = {
  copy: 'A tradition is not held still. It travels forward in the hands that learn it, shape it, and pass it on.',
  actionLabel: 'Return to the beginning',
  quietNote:
    'Stories are introductions, not substitutes for the knowledge of the communities and makers who keep these traditions alive.'
};

export const CRAFTS = [
  {
    id: 'patan-patola',
    number: '01',
    name: 'Patan Patola',
    imageSide: 'left',
    accent: '#963B42',
    place: 'Patan, Gujarat',
    material: 'Silk',
    making: 'Tied and resist-dyed warp and weft are aligned on the loom; the method is double ikat.',
    title: 'A pattern planned in thread.',
    intro:
      'In Patan, a Patola pattern begins long before the loom moves, measured and resist-dyed in silk before a single thread crosses.',
    paragraphs: [
      'In Patan, a Patola pattern begins long before the loom moves. Silk threads are measured and tied in selected places, then dyed so colour lands only where the design requires. Both the lengthwise warp and crosswise weft carry a pattern; when they meet on the loom, the weaver aligns them thread by thread. The result is double ikat: a vivid design formed through patient preparation, with pattern visible on both faces of the cloth.',
      'Patola is associated with the Salvi weaving community of Patan. Its history includes stories of royal patronage and a long trade beyond Gujarat, especially across Southeast Asia. Some origin accounts are legend, so introduce them as stories rather than proven dates. A Patola sari is silk, but its most remarkable material is the maker’s memory of where every colour must meet.'
    ],
    steps: [
      'Measure and tie silk warp and weft threads in selected places',
      'Dye the tied threads in stages so colour lands only where planned',
      'Align both sets on the loom thread by thread into double ikat'
    ],
    caution:
      'Historical accounts include royal-patronage legends alongside documented Gujarat and Southeast Asian trade.',
    samplePiece: 'Double-ikat silk weave (illustrative study)',
    image: {
      src: withBase('images/patola/red-patola.jpg'),
      alt: 'Red double-ikat Patan Patola silk textile draped over a wooden bench',
      caption: 'Double-ikat silk textile woven in the Patan Patola tradition.',
      ratio: '1 / 1',
      position: 'center center'
    },
    lookClosely: [
      {
        src: withBase('images/patola/loom.webp'),
        alt: 'A Salvi weaver in Patan aligning red double-ikat silk warp and weft threads on a wooden loom',
        caption: 'Aligning dyed warp and weft threads directly on the Patan loom.',
        ratio: '3 / 2',
        position: '60% 38%'
      },
      {
        src: withBase('images/patola/purple-patola.jpg'),
        alt: 'Purple and rose geometric double-ikat Patan Patola silk cloth',
        caption: 'Intersecting warp and weft geometry visible across the cloth surface.',
        ratio: '4 / 5',
        position: 'center center'
      }
    ],
    sources: [
      {
        label: 'CBSE, Traditional Indian Textiles — Patola and double ikat',
        url: 'https://cbseacademic.nic.in/web_material/publication/cbse/44TraditionalIndianTextiles-XII.pdf'
      },
      {
        label: 'UNESCO, Patola weaving and history',
        url: 'https://www.unesco.org/sites/default/files/medias/fichiers/2022/11/382921eng.pdf'
      },
      {
        label: 'Government of India, Incredible India — Patan Patola',
        url: 'https://www.incredibleindia.gov.in/en/gujarat/patan-patola'
      }
    ]
  },
  {
    id: 'toda-embroidery',
    number: '02',
    name: 'Toda Embroidery',
    imageSide: 'right',
    accent: '#A4473E',
    place: 'Nilgiri Hills, Tamil Nadu',
    material: 'Pale ground cloth with red and black embroidery thread',
    making: 'Counted geometric embroidery; the finished pattern is reversible.',
    title: 'A shawl that keeps its pattern on both sides.',
    intro:
      'Toda women count the crossing threads of pale ground cloth, building raised red and black bands that remain reversible.',
    paragraphs: [
      'In the Nilgiri Hills, Toda women stitch geometric designs into the community’s puthkuli shawl. They follow the crossing threads of the pale ground cloth, counting as they work and building a raised surface from red and black thread. From a distance, the finished work can seem woven into the cloth. Turn it over and the pattern remains: Toda embroidery is reversible, and its loops are part of the display side.',
      'The craft belongs to the living knowledge of the Toda community, where women pass the work between generations. Motifs can carry meaning within that community; describe them with care and avoid assigning a meaning unless a community source supports it. Here, hand and eye move together: count, stitch, turn, continue.'
    ],
    steps: [
      'Count the crossing threads of the pale ground cloth',
      'Work red and black stitches from the reverse to raise the band',
      'Turn the shawl cleanly so both sides remain reversible'
    ],
    caution:
      'Spellings of the shawl vary across sources (including puthkuli and pootkhullzhy); motif meanings belong to Toda community knowledge.',
    samplePiece: 'Counted-thread puthkuli shawl (illustrative study)',
    image: {
      src: withBase('images/toda/stole.avif'),
      alt: 'Woman draped in a pale puthkuli shawl bordered with red and black Toda embroidery',
      caption: 'A pale puthkuli shawl worked with red and black counted-thread bands.',
      ratio: '1 / 1',
      position: 'center 35%'
    },
    lookClosely: [
      {
        src: withBase('images/toda/detail.jpg'),
        alt: 'Close-up of red and black geometric Toda embroidery stitches counted on white cotton cloth',
        caption: 'Counted stitches forming raised red and black bands that read from both faces.',
        ratio: '16 / 10',
        position: 'center center'
      }
    ],
    sources: [
      {
        label: 'Government of India GI compendium — Toda Embroidery',
        url: 'https://handicrafts.nic.in/CmsUpload/12222017102212GI%20BOOK%20FINAL%202-5-17_resized.pdf'
      },
      {
        label: 'Intellectual Property India — Registered GI details (Toda)',
        url: 'https://search.ipindia.gov.in/GIRPublicSearch/Application/Details/135'
      },
      {
        label: 'AIACA Craftkatha — Toda',
        url: 'https://www.aiacaonline.org/craftkatha-pop-up/toda/'
      },
      {
        label: 'UNESCO — Toda Embroidery',
        url: 'https://www.unesco.org/sites/default/files/medias/fichiers/2022/11/382921eng.pdf'
      }
    ]
  },
  {
    id: 'chamba-rumal',
    number: '03',
    name: 'Chamba Rumal',
    imageSide: 'left',
    accent: '#486C87',
    place: 'Chamba Valley, Himachal Pradesh',
    material: 'Handspun khaddar or fine muslin, embroidered with silk',
    making: 'Do-rukha embroidery makes the image legible on both faces.',
    title: 'A picture told in two directions.',
    intro:
      'On hand-spun khaddar or fine muslin, silk do-rukha embroidery turns a square cloth into a portable narrative visible on both sides.',
    paragraphs: [
      'The Chamba Rumal is an embroidered picture from the Chamba valley of Himachal Pradesh. On hand-spun khaddar or fine muslin, figures and scenes grow from silk stitches. The distinctive do-rukha method works across the cloth so that the embroidered image reads on both faces. There is no “back” hidden from view: the hand turns each side into part of one continuous story.',
      'The craft flourished in Chamba during the seventeenth and eighteenth centuries. Its subjects and compositions connect embroidery with the region’s pictorial traditions, including miniature painting. A rumal can be as small as a handkerchief or much larger; the cloth becomes a portable scene. Its scale changes, but the care of making both sides legible remains.'
    ],
    steps: [
      'Lay out figures and scenes on hand-spun khaddar or fine muslin',
      'Fill the pictorial forms with silk thread using the do-rukha method',
      'Finish both faces so the embroidered story reads on either side'
    ],
    caution:
      'Cloth sizes and making durations vary across examples rather than following a single fixed timetable.',
    samplePiece: 'Do-rukha silk embroidered rumal (illustrative study)',
    image: {
      src: withBase('images/chamba/full.webp'),
      alt: 'Full square Chamba Rumal embroidered with figures, floral borders, and scenes in silk thread',
      caption: 'Square Chamba Rumal worked with silk figures and floral borders.',
      ratio: '1 / 1',
      position: 'center center'
    },
    lookClosely: [
      {
        src: withBase('images/chamba/detail.webp'),
        alt: 'Close view of silk-embroidered figures beneath a branching tree on muslin cloth',
        caption: 'Embroidered figures and foliage connected with regional Pahari pictorial traditions.',
        ratio: '16 / 10',
        position: 'center center'
      }
    ],
    sources: [
      {
        label: 'Government of India GI compendium — Chamba Rumal',
        url: 'https://handicrafts.nic.in/CmsUpload/12222017102212GI%20BOOK%20FINAL%202-5-17_resized.pdf'
      },
      {
        label: 'Intellectual Property India — Registered GI details (Chamba Rumal)',
        url: 'https://search.ipindia.gov.in/GIRPublicSearch/Application/Details/79'
      }
    ]
  },
  {
    id: 'rogan-art',
    number: '04',
    name: 'Rogan Art',
    imageSide: 'right',
    accent: '#B98729',
    place: 'Kutch, Gujarat',
    material: 'Cloth, pigment thickened in castor oil, and a metal stylus',
    making: 'The artist draws raised lines by hand; some designs use a folded transfer.',
    title: 'A line of colour, lifted from the hand.',
    intro:
      'In Kutch, colour thickened in castor oil is drawn from a metal stylus into fine raised lines across cloth.',
    paragraphs: [
      'In Kutch, Rogan begins with colour thickened in castor oil. The artist gathers a small amount on a metal stylus and draws it out into a fine, raised line across cloth. Each curve is placed by hand. In some compositions, the painted half is folded against the blank half so the design transfers as a mirror image; the fold becomes part of the making.',
      'The resulting surface is vivid and tactile. Flowers, branches and other motifs emerge through flowing lines. Rogan is associated with Kutch and with craft families in the region, including makers in Nirona. A respectful account should centre the knowledge of people who practise it and avoid treating a signature motif as anonymous decoration.'
    ],
    steps: [
      'Prepare pigment thickened in castor oil',
      'Draw fine raised lines across cloth using a metal stylus',
      'Fold selected compositions to transfer a mirrored impression'
    ],
    caution:
      'Oil mixtures and folding methods vary by maker; not every composition uses a folded mirror transfer.',
    samplePiece: 'Castor-oil stylus textile panel (illustrative study)',
    image: {
      src: withBase('images/rogan/hand.jpg'),
      alt: 'Close-up of a Rogan artist using a metal stylus to lay fine raised lines of pigment onto dark cloth',
      caption: 'Drawing pigment thickened in castor oil across dark cloth with a metal stylus.',
      ratio: '3 / 2',
      position: 'center center'
    },
    lookClosely: [
      {
        src: withBase('images/rogan/bird.webp'),
        alt: 'Rogan painting of a yellow and green bird surrounded by curling foliage on black cloth',
        caption: 'Raised foliage and bird lines resting over dark cloth.',
        ratio: '1 / 1',
        position: 'center center'
      },
      {
        src: withBase('images/rogan/tree.webp'),
        alt: 'Symmetrical red-ground Rogan tree painting built from fine raised lines',
        caption: 'Symmetrical tree design created by transferring one half across the fold.',
        ratio: '1 / 1',
        position: 'center center'
      }
    ],
    sources: [
      {
        label: 'Government of India — Kutch cluster document',
        url: 'https://www.handicrafts.nic.in/pdf/dc_hc_tender_ncdpd_adc_ng_20150121.pdf'
      },
      {
        label: 'Government of India — National Award list showing Rogan artists in Kutch',
        url: 'https://www.handicrafts.nic.in/pdf/NA_LIST_2012_13_14.pdf'
      },
      {
        label: 'Government artisan programme — Rogan Art in Nirona',
        url: 'https://handicrafts.nic.in/cmsUpload/20171222144633Master_creation.pdf'
      }
    ]
  },
  {
    id: 'bastar-dhokra',
    number: '05',
    name: 'Bastar Dhokra',
    imageSide: 'left',
    accent: '#A66F48',
    place: 'Bastar, Chhattisgarh',
    material: 'Wax, clay mould, and metal',
    making: 'A lost-wax casting process; regional methods and metals can vary.',
    title: 'A lost form, carried forward in metal.',
    intro:
      'Around Bastar, wax threads wrapped over a clay form give way to molten metal inside a single-use clay mould.',
    paragraphs: [
      'Around Bastar, a Dhokra figure can begin as a shape in clay. Wax is worked over the form in fine strands; a clay mould is built around it and heated so the wax can leave. Molten metal takes the space the wax occupied. When the mould is broken away, the surface keeps the marks of the hand and the path of the wax. Since the mould is broken to reveal the casting, each piece has its own surface.',
      'Dhokra is a family of metal-casting practices found in several parts of India, and methods and materials vary by region and workshop. The Bastar tradition is one regional expression, not a template for every object called Dhokra. Clay, wax and brass or other non-ferrous alloys appear in descriptions of the process; the exact recipe should be credited to the maker and source for the particular example.'
    ],
    steps: [
      'Shape a clay form and work fine wax strands over its surface',
      'Encase the form in a clay mould and heat so the wax leaves',
      'Pour molten metal and break the mould away to reveal the surface'
    ],
    caution:
      'Dhokra spans multiple regions across India; clay, wax, and alloy recipes vary by region and workshop.',
    samplePiece: 'Lost-wax cast metal figure (illustrative study)',
    image: {
      src: withBase('images/dhokra/swan.webp'),
      alt: 'Cast metal Bastar Dhokra swan figure showing coiled wax-strand surface textures',
      caption: 'Cast metal swan figure showing coiled strand textures from lost-wax casting.',
      ratio: '1 / 1',
      position: 'center center'
    },
    lookClosely: [
      {
        src: withBase('images/dhokra/vessels.jpg'),
        alt: 'Pair of Bastar Dhokra cast metal vessels with fine beaded surface textures',
        caption: 'Cast vessels carrying the textured path of hand-worked wax strands.',
        ratio: '3 / 2',
        position: 'center center'
      }
    ],
    sources: [
      {
        label: 'Government of India — Craft processes (Dhokra / metal)',
        url: 'https://www.handicrafts.nic.in/CmsUpload/2039201602393132craftprocess.pdf'
      },
      {
        label: 'Intellectual Property India — GI Public Search',
        url: 'https://search.ipindia.gov.in/GIRPublicSearch/'
      },
      {
        label: 'IBEF — Bastar Dhokra overview',
        url: 'https://www.ibef.org/experience-india/products/bastar-dhokra-craft'
      }
    ]
  },
  {
    id: 'kashmir-pashmina',
    number: '06',
    name: 'Kashmir Pashmina',
    imageSide: 'right',
    accent: '#76566F',
    place: 'Changthang/Ladakh for the fibre; Kashmir for later spinning and weaving traditions',
    material: 'Fine undercoat fibre of the Changthangi goat',
    making: 'Fibre is gathered and prepared, then spun and woven; different stages may involve different people and places.',
    title: 'A fine fibre, made visible by patience.',
    intro:
      'Pashmina connects Changpa herding communities in Ladakh’s high Changthang plateau with spinners, weavers, and embroiderers in Kashmir.',
    paragraphs: [
      'Pashmina begins in the high country of Ladakh. The Changthangi goat grows a soft undercoat against the cold; Changpa herding communities raise the animals in the Changthang region. The fine fibre is gathered and prepared, then spun and woven into cloth. Kashmir’s weaving traditions shape the wool into shawls and other textiles, where warmth and lightness meet in a surface that asks to be touched gently.',
      'The name covers a chain of work as well as a material: herding, fibre preparation, spinning, weaving and sometimes embroidery. Those stages may involve different people and places. A beautiful shawl is not a single maker’s gesture but skilled hands connected across a landscape. For a real product, “Pashmina” alone does not prove fibre or origin; provenance and certification need checking.'
    ],
    steps: [
      'Gather fine Changthangi undercoat fibre in Ladakh’s Changthang region',
      'Prepare and spin the delicate wool into yarn',
      'Weave and finish shawls within Kashmir’s textile traditions'
    ],
    caution:
      'Official GI records distinguish Pashmina Wool of Ladakh from Kashmir Pashmina; fibre origin and weaving stages involve distinct regions and makers.',
    samplePiece: 'Handwoven Changthangi wool shawl (illustrative study)',
    image: {
      src: withBase('images/pashmina/draped.webp'),
      alt: 'Dark-bordered paisley Kashmir Pashmina shawl draped on a wooden form',
      caption: 'Woven paisley-bordered Pashmina shawl showing fine draped weight.',
      ratio: '4 / 5',
      position: 'center top'
    },
    lookClosely: [
      {
        src: withBase('images/pashmina/ivory.webp'),
        alt: 'Natural ivory Kashmir Pashmina shawl with delicate floral embroidery draped on a wooden form',
        caption: 'Soft natural wool ground finished with fine floral needlework.',
        ratio: '4 / 5',
        position: 'center top'
      }
    ],
    sources: [
      {
        label: 'Press Information Bureau, Ministry of Textiles — Changthangi goat and Pashmina',
        url: 'https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=1581152&lang=2&reg=48'
      },
      {
        label: 'Press Information Bureau — Pashmina processing and spinning',
        url: 'https://www.pib.gov.in/newsite/PrintRelease.aspx?lang=2&reg=48&relid=159843'
      },
      {
        label: 'Intellectual Property India — Kashmir Pashmina GI',
        url: 'https://search.ipindia.gov.in/GIRPublicSearch/Application/Details/46'
      },
      {
        label: 'Intellectual Property India — Pashmina Wool of Ladakh GI',
        url: 'https://search.ipindia.gov.in/GIRPublicSearch/Application/Details/726'
      }
    ]
  },
  {
    id: 'bidriware',
    number: '07',
    name: 'Bidriware',
    imageSide: 'left',
    accent: '#59616A',
    place: 'Bidar, Karnataka',
    material: 'Zinc-copper alloy and silver',
    making: 'Engraved grooves are filled with silver wire or sheet; the surface is finished dark.',
    title: 'Silver set against a midnight surface.',
    intro:
      'In Bidar, a cast zinc-copper alloy is engraved and inlaid with fine silver, then finished deep black so the metal lines shine.',
    paragraphs: [
      'In Bidar, a dark metal surface becomes the ground for a bright, precise line. A zinc-and-copper alloy is cast, smoothed and marked; the maker engraves a pattern and presses fine silver wire or sheet into the grooves. The surface is finished so the alloy turns deep black while the silver remains luminous. Vessels, boxes, trays and other objects carry the contrast: a quiet field interrupted by a glint of hand-set metal.',
      'The craft takes its name from Bidar, its historic centre. Government craft records connect its history to the Deccan and Bahmani period and note Persian inlay influences. Those accounts belong to a layered history, not a single inventor story. Each object is shaped by metalworkers who know how the alloy, tool and inlay respond to pressure.'
    ],
    steps: [
      'Cast, smooth, and mark a zinc-and-copper alloy body',
      'Engrave the design and press silver wire or sheet into the grooves',
      'Finish the alloy surface dark while leaving the silver inlay luminous'
    ],
    caution:
      'Exact finishing recipes, soil claims, and historical origins belong to layered accounts and should be verified against official records.',
    samplePiece: 'Silver-inlaid blackened alloy vessel (illustrative study)',
    image: {
      src: withBase('images/editorial/crafts/bidriware-museum.webp'),
      alt: 'Dark Bidriware ewer vessel with curved spout and metallic inlay displayed inside a craft museum case',
      caption: 'A Bidriware vessel displayed in a craft museum.',
      ratio: '3 / 4',
      position: 'center center'
    },
    lookClosely: [
      {
        src: withBase('images/editorial/crafts/bidriware-museum.webp'),
        alt: 'Detail crop of floral metallic inlay across the rounded dark body of the Bidriware museum vessel',
        caption: 'Detail crop showing inlaid floral medallions along the darkened metal body.',
        ratio: '4 / 3',
        position: '50% 72%',
        isCroppedDetail: true
      }
    ],
    sources: [
      {
        label: 'Government of India — Craft processes (Bidriware)',
        url: 'https://www.handicrafts.nic.in/CmsUpload/2039201602393132craftprocess.pdf'
      },
      {
        label: 'Government of India GI compendium — Bidriware',
        url: 'https://handicrafts.nic.in/CmsUpload/12222017102212GI%20BOOK%20FINAL%202-5-17_resized.pdf'
      },
      {
        label: 'IBEF — Bidriware overview',
        url: 'https://www.ibef.org/experience-india/products/bidriware'
      }
    ]
  },
  {
    id: 'jaipur-blue-pottery',
    number: '08',
    name: 'Jaipur Blue Pottery',
    imageSide: 'right',
    accent: '#286A9B',
    place: 'Jaipur, Rajasthan',
    material: 'A quartz-based body, not ordinary clay',
    making: 'The shaped body is painted, glazed, and fired; recipes can vary by workshop.',
    title: 'A blue that begins without clay.',
    intro:
      'Shaped in moulds from quartz and powdered glass rather than clay, Jaipur Blue Pottery carries cobalt blue and mineral green brushwork.',
    paragraphs: [
      'Jaipur Blue Pottery is made from a quartz-based body rather than ordinary clay. Quartz powder and powdered glass are mixed with materials such as Multani mitti, gum and other ingredients to form a workable dough. It is shaped in moulds, smoothed, painted, glazed and fired. Cobalt creates the familiar deep blue; copper can create green. Floral, bird and geometric designs turn a vessel into a small field of colour.',
      'Recognised as a tradition of Jaipur, the craft is often described as carrying Persian and Central Asian influences. Its materials make it different from many familiar pottery traditions, and its low-fired body can be more fragile than conventional clay ware. The blue is memorable, but the story is also in what is absent: clay does not form the body.'
    ],
    steps: [
      'Mix quartz powder, powdered glass, Multani mitti, and gum into a dough',
      'Shape the body in moulds and smooth the dried surface',
      'Paint with mineral colours such as cobalt and copper, glaze, and fire'
    ],
    caution:
      'Workshop recipes vary; its low-fired quartz-based body can be more fragile than conventional clay pottery.',
    samplePiece: 'Cobalt-glazed quartz vessel (illustrative study)',
    image: {
      src: withBase('images/editorial/crafts/blue-pottery-jaipur.webp'),
      alt: 'Row of vividly painted cobalt blue, turquoise, and green Jaipur Blue Pottery vessels',
      caption: 'Blue pottery made in Jaipur, Rajasthan (cropped toward the row of vividly painted blue pottery).',
      ratio: '4 / 3',
      cropClass: 'crop-blue-pottery'
    },
    lookClosely: [
      {
        src: withBase('images/editorial/crafts/blue-pottery-jaipur.webp'),
        alt: 'Close crop of cobalt and turquoise floral motifs painted onto glazed Jaipur Blue Pottery bottles',
        caption: 'Detail crop of hand-painted cobalt, turquoise, and copper-green floral designs.',
        ratio: '16 / 10',
        cropClass: 'crop-blue-pottery-detail'
      }
    ],
    sources: [
      {
        label: 'Rajasthan government — Handmade in Rajasthan: Blue Pottery',
        url: 'https://handmadeinrajasthan.rajasthan.gov.in/content/industries/handmadeinrajasthandepartment/artandcraft/bluepottery/bluepottery-jaipur.html'
      },
      {
        label: 'Government of India GI compendium — Blue Pottery of Jaipur',
        url: 'https://handicrafts.nic.in/CmsUpload/12222017102212GI%20BOOK%20FINAL%202-5-17_resized.pdf'
      },
      {
        label: 'NID / D’source — Blue Pottery making process',
        url: 'https://www.dsource.in/resource/blue-pottery-jaipur-rajasthan-0/making-process'
      }
    ]
  }
];

export const DEMO_PURCHASE_COPY = {
  panelBadge: 'Classroom demo · Not for sale',
  sellerLabel: 'Demonstration listing',
  amountText: '₹1,000',
  amountNote: 'Fictional demo amount. This is not a real listing or the value of an artisan’s work.',
  buyButton: 'Buy this demo piece',
  checkoutNotice:
    'This is a classroom demonstration. No real item is sold, no seller is contacted, and no money will be taken.',
  payButton: 'Complete demo payment',
  completeHeading: 'Demo order complete',
  completeReference: 'VIR-DEMO-01',
  completeNote: 'No payment was made. This order exists only in this demonstration.'
};

export const ABOUT_COPY = {
  title: 'About Virasat',
  paragraphs: [
    'Virasat introduces eight Indian craft traditions through museum context, craft photographs, place, and researched storytelling. Each page centres on the materials, communities, and methods behind the tradition.',
    'The demonstration purchase flow attached to each craft story is strictly a classroom simulation. The “Demonstration listing” label and uniform ₹1,000 demo amount are fictional examples—no real item is offered for sale, and no real payment or seller contact occurs.'
  ]
};

export const ATTRIBUTION_CREDITS = [
  {
    title: 'Sahasra Devata at the National Crafts Museum',
    note: 'WebP display copy used in the opening museum-context frame, cropped gently around the arched sculpture.',
    photographer: 'Yann Forget',
    sourceLabel: 'Wikimedia Commons — Sahasra Devata, Crafts Museum, New Delhi',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Sahasra_Devata,_Crafts_Museum,_New_Delhi,_India.jpg',
    licenseLabel: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/'
  },
  {
    title: 'Bronze lamps and incense burners, National Crafts Museum',
    note: 'WebP display copy used as a museum-context framing photograph in the closing heritage section.',
    photographer: 'Niranjan Ramamurthy',
    sourceLabel: 'Wikimedia Commons — Bronze lamps and incense burners, National Crafts Museum',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Bronze_lamps_and_incense_burners,_National_Crafts_Museum,_New_Delhi.jpg',
    licenseLabel: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
  },
  {
    title: 'Bidriware vessel in a craft museum',
    note: 'WebP display copy used solely on the Bidriware page, with a detail crop for surface inlay inspection. Not a demo listing photo.',
    photographer: 'Siddharth0365',
    sourceLabel: 'Wikimedia Commons — Bidri ware art in craft museum',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Bidri_ware_art_in_craft_museum.JPG',
    licenseLabel: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/'
  },
  {
    title: 'Blue pottery from Jaipur, Rajasthan',
    note: 'WebP display copy used solely on the Jaipur Blue Pottery page; cropped toward the upper row of vividly painted blue pottery.',
    photographer: 'Atcelsius',
    sourceLabel: 'Wikimedia Commons — Blue pottery from Jaipur',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Blue_pottery_from_Jaipur.jpg',
    licenseLabel: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
  }
];

export const SOURCES_COPY = {
  controlLabel: 'Read the sources',
  heading: 'Sources and image notes',
  body:
    'The craft texts draw on government craft records, museum and educational publications, and GI documentation. Photograph credits and licences are preserved below; museum-context photographs illustrate heritage settings rather than items for sale.'
};
