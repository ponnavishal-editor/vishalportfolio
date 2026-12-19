import manifest from "./manifest.json";
import reframedSizes from "./reframed.json";
import tones from "./tones.json";
import type { Colour } from "./palette";

/** Edit your details here. Empty links are left out of the site. */
export const site = {
  name: "Vishal",
  role: "Photo editor and graphic designer",
  services: ["Photo retouching", "Backdrops and composites", "Product colour matching", "Posters and social posts"],
  email: "ponnavishal@gmail.com",
  phone: "70756 28701",
  phoneHref: "tel:+917075628701",
  resume: "/Ponna_Vishal_Resume.pdf", // file in public
  linkedin: "", // full URL
  instagram: "", // full URL
  behance: "", // full URL
};

/** The programs shown on the home page. Logos live in public/tools. */
export const tools = [
  { name: "Adobe Photoshop", logo: "/tools/photoshop.svg" },
  { name: "Adobe Illustrator", logo: "/tools/illustrator.svg" },
  { name: "Adobe Lightroom", logo: "/tools/lightroom.svg" },
  { name: "Canva", logo: "/tools/canva.svg" },
  { name: "DaVinci Resolve", logo: "/tools/davinci-resolve.webp" },
  { name: "Adobe Premiere Pro", logo: "/tools/premiere-pro.svg" },
];

export type Shot = { src: string; width: number; height: number };
export type Category = "Food" | "Jewellery" | "Fashion";
export type Project = { slug: string; title: string; category: Category; colour: Colour; kind: string; year: string; summary: string; cover: Shot; shots: Shot[]; client: string; software: string; role: string };

const shots = manifest as unknown as Record<string, Shot[]>;

/** One entry per brand page. `cover` is the index of the image used on cards. */
const list: (Omit<Project, "shots" | "cover" | "client" | "software" | "role"> & { cover?: number })[] = [
  { slug: "soma", title: "Soma Jewellery", category: "Jewellery", colour: "burgundy", kind: "Jewellery and bridal retouching", year: "2025 to 2026", summary: "Temple gold, emeralds and diamonds, from marigold sets to quiet portraits. Backdrops stay low so the jewellery comes forward." },
  { slug: "mars-and-venus", title: "Mars & Venus", category: "Jewellery", colour: "slate", kind: "Product and campaign retouching", year: "2025", summary: "Gold on stone, crystal and moving water. Reflections cleaned, metal kept warm, skin left looking like skin." },
  { slug: "hanok", title: "Hanok", category: "Food", colour: "oxblood", kind: "Food retouching", year: "2025 to 2026", summary: "Ramen, sushi and a full Christmas menu. The festive set is matched frame by frame to one red." },
  { slug: "shadab", title: "Shadab", category: "Food", colour: "camel", kind: "Food, packaging and key visuals", year: "2026", summary: "Biryani, haleem and the packs they travel in, from the menu shots to a building wrapped for launch." },
  { slug: "kosaraju", title: "Kosaraju", category: "Fashion", colour: "charcoal", kind: "Sari retouching", year: "2025 to 2026", summary: "Silk saris on painted backdrops. Weave and zari kept crisp, colour kept true to the cloth." },
  { slug: "cravery", title: "Cravery", category: "Food", colour: "burgundy", kind: "Food and product retouching", year: "2025 to 2026", summary: "Cookie tins, burgers and loaded plates. Bright colour, clean edges and nothing that looks plastic." },
  { slug: "itihaas", title: "Itihaas", category: "Food", colour: "forest", kind: "Food retouching", year: "2025 to 2026", summary: "Biryani, kebabs and ragi sangati on block-print and teak, all graded warm." },
  { slug: "kanuma", title: "Kanuma", category: "Food", colour: "taupe", kind: "Food and interior retouching", year: "2025 to 2026", summary: "Low window light, brick and stone. Interiors and plates share the same quiet grade." },
  { slug: "am-aha", title: "Am Aha", category: "Food", colour: "forest", kind: "Food and drinks retouching", year: "2025 to 2026", summary: "Leaf-wrapped pulao, flying prawns and bright coolers from lunch on the leaf to Diwali night." },
  { slug: "accha-telugu", title: "Accha Telugu", category: "Food", colour: "oxblood", kind: "Food and interior retouching", year: "2025 to 2026", summary: "Terracotta walls, maroon booths and Telugu plates. The whole set leans on the restaurant’s own red." },
  { slug: "makau", title: "Makau", category: "Food", colour: "navy", kind: "Food and drinks retouching", year: "2025 to 2026", summary: "Christmas cocktails, tacos and desserts pulled out of very low light.", cover: 1 },
  { slug: "kiplings", title: "Kiplings", category: "Food", colour: "navy", kind: "Café retouching", year: "2026", summary: "Coffee, matcha and breakfast in hard morning sun. Shadows kept long and whites kept clean.", cover: 1 },
  { slug: "dravida", title: "Dravida", category: "Food", colour: "forest", kind: "Food retouching", year: "2026", summary: "Dosas and curries in hard window light. Deep blacks, green leaf, brass left to glow." },
  { slug: "ishtaa", title: "Ishtaa", category: "Food", colour: "camel", kind: "Social design and retouching", year: "2025 to 2026", summary: "A dish-by-dish social series with a dotted frame and quiet captions." },
  { slug: "foa", title: "Flavours of Andhra", category: "Food", colour: "charcoal", kind: "Food and interior retouching", year: "2026", summary: "FOA for short. Curries on black stone and leaf, plus the carved stonework made for the restaurant.", cover: 1 },
  { slug: "aek", title: "Aiwan-e-Khas", category: "Food", colour: "navy", kind: "Food and drinks retouching", year: "2026", summary: "Kebabs and coolers on royal blue satin, with dum biryani in brass." },
  { slug: "aenugu", title: "Aenugu", category: "Food", colour: "taupe", kind: "Food and interior retouching", year: "2026", summary: "A dark dining room and the plates that come out of it.", cover: 1 },
  { slug: "bengaluru-bhavan", title: "Bengaluru Bhavan", category: "Food", colour: "forest", kind: "Food retouching", year: "2026", summary: "Dosas, idiyappam and curries in slatted sun. Greens kept deep, white plates kept white." },
  { slug: "dusk", title: "Dusk", category: "Food", colour: "camel", kind: "Launch campaign retouching", year: "2025 to 2026", summary: "Teasers for a place that hadn’t opened yet. Every frame is pushed towards the last hour of sun." },
  { slug: "modern-muse", title: "Modern Muse", category: "Fashion", colour: "slate", kind: "Fashion retouching", year: "2025", summary: "Studio sweeps extended, light stands removed and colour added behind the prints.", cover: 2 },
  { slug: "studio-portraits", title: "Studio Portraits", category: "Fashion", colour: "charcoal", kind: "Portrait retouching and backdrops", year: "2026", summary: "Paint bursts, playing cards and falling banknotes. Every portrait gets a scene of its own." },
];

/** Projects where the posts, key visuals or backdrops were designed as well as retouched. */
const designed = ["shadab", "ishtaa", "dusk", "studio-portraits", "modern-muse"];
export const projects: Project[] = list.map((p) => ({
  ...p, shots: shots[p.slug], cover: shots[p.slug][p.cover ?? 0],
  client: p.title,
  software: designed.includes(p.slug) ? "Photoshop, Illustrator, Canva" : "Photoshop, Lightroom",
  role: designed.includes(p.slug) ? "Photo retoucher and graphic designer" : "Photo retoucher",
}));
export const posters = shots.posters;
const more = (manifest as unknown as { designs: Record<string, Shot> }).designs;
/** The wall on the design page. This order makes its four columns end level, so recheck the ends after changing it. */
export const designs: { shot: Shot; title: string }[] = [
  { shot: posters[0], title: "Brünit club night poster" },
  { shot: posters[1], title: "Achari paneer tikka post" },
  { shot: posters[2], title: "Iced mocha post" },
  { shot: posters[3], title: "The Curing Tree post" },
  { shot: more.spine, title: "Spine reset programme post" },
  { shot: more.strongest, title: "Home fitness story, light version" },
  { shot: more.puzzle, title: "Which piece would fit the puzzle, Modern Muse story" },
  { shot: posters[5], title: "Burnt garlic fried rice post" },
  { shot: more.dosa, title: "Ice cream dosa post" },
  { shot: more.oil, title: "Panchakarma carousel, phase one" },
  { shot: more.trust, title: "Trust in what your body already knows, carousel panel" },
  { shot: more.phases, title: "Three phases of Panchakarma, carousel cover" },
  { shot: more.rhythm, title: "Rhythm over routine, carousel panel" },
  { shot: posters[4], title: "Search-themed launch teaser" },
  { shot: more.prawns, title: "Spicy fried prawns post" },
  { shot: more.paneer, title: "Paneer biryani post" },
  { shot: posters[7], title: "Vietnamese cold coffee post" },
  { shot: more.cleanse, title: "Panchakarma carousel, phase two" },
  { shot: posters[9], title: "Three days to go teaser" },
  { shot: more.nourish, title: "Nourishment over restriction, carousel panel" },
  { shot: posters[8], title: "Home fitness story, dark version" },
  { shot: more.chaos, title: "The calmest chaos we ever sold, Modern Muse post" },
  { shot: more.dancefloor, title: "Dance-floor energy, Modern Muse post" },
  { shot: posters[6], title: "Team post on green" },
  { shot: more.biryani, title: "Chicken fry piece biryani post" },
  { shot: more.cultivating, title: "Things we’re cultivating, carousel cover" },
  { shot: more.almond, title: "Bengaluru Bhavan almond milk post" },
  { shot: more.corn, title: "Crispy corn post" },
];
export const wall = shots.wall;
export const archive = shots.archive;
export const valentine = shots.valentine;

/** The five kinds of retouching, in the order they appear on the page. */
export const pairGroups = [
  { name: "Skin retouching", note: "Blemishes, bumps and shine cleared, with an even tone across the face." },
  { name: "Colour correction", note: "White balance, contrast and tone, matched to how the subject really looked." },
  { name: "Background replacement", note: "New skies, clean walls and whole new settings behind the same subject." },
  { name: "Product retouching", note: "Dust, creases and marks removed, with labels and metal kept crisp." },
  { name: "Composites", note: "Separate pictures joined into one believable scene." },
] as const;
/** `project` shows the pair on that brand's page, and pairs without a `group` appear only there. `position` is the part kept in view when cropped. */
export type Pair = { id: string; group?: (typeof pairGroups)[number]["name"]; title: string; note: string; position: string; project?: string };

export const pairs: Pair[] = [
  { id: "jasmine", group: "Skin retouching", title: "Soft and even", note: "Patches on the cheek and forehead evened out, then the light lifted a little.", position: "50% 35%" },
  { id: "glow", group: "Skin retouching", title: "Shine down, tone even", note: "Bumps and hot spots on the cheek smoothed away, and the grey light warmed.", position: "50% 20%" },
  { id: "bridegold", group: "Skin retouching", title: "Skin against gold", note: "The haze is removed, skin tone evened and the set behind taken darker so the face leads.", position: "50% 25%" },
  { id: "profile", group: "Skin retouching", title: "A cleaner profile", note: "Blemishes and stray hairs cleared from the jaw and neck, with deeper contrast behind.", position: "50% 35%" },
  { id: "rose", group: "Skin retouching", title: "Quiet portrait, quiet work", note: "Small marks cleared, skin smoothed and the yellow cast taken out.", position: "50% 25%" },
  { id: "mint", group: "Skin retouching", title: "Softer light", note: "The teal cast is eased out of the skin and the stones get their sparkle back.", position: "50% 25%" },
  { id: "hands", group: "Skin retouching", title: "One clean red", note: "Creases and banding removed from the backdrop, skin evened, gold lifted.", position: "50% 60%" },

  { id: "bluesari", group: "Colour correction", title: "Blue on blue", note: "A muddy blue frame split into two clear ones: deep backdrop, pale silk.", position: "50% 25%" },
  { id: "office", group: "Colour correction", title: "Lights on", note: "An underexposed room opened up until the orange chairs and the mural can be seen.", position: "50% 50%" },
  { id: "table", group: "Colour correction", title: "Dinner in the dark", note: "A very dark frame recovered, with the wood kept warm and the booth kept moody.", position: "50% 55%" },
  { id: "saris", group: "Colour correction", title: "Depth and silk", note: "The flat haze is gone. Blacks go deep, the marigolds light up and each piece of gold separates from the silk.", position: "50% 40%", project: "soma" },
  { id: "bridal", group: "Colour correction", title: "Quieter backdrop", note: "The orange drape was fighting the lehenga. Taking it down to brown gives the red back to the dress.", position: "50% 55%" },
  { id: "temple", group: "Colour correction", title: "Gold out of shadow", note: "Contrast and warmth brought up until every link of the gold can be read.", position: "50% 45%" },
  { id: "emerald", group: "Colour correction", title: "Green against white", note: "Shirt taken to a clean white, so the emerald is the only strong colour left.", position: "50% 50%" },
  { id: "pool", group: "Colour correction", title: "Still water", note: "The pool is taken to a deep, even turquoise with the reflection showing in it.", position: "50% 45%" },

  { id: "nebula", group: "Background replacement", title: "Pink under the stars", note: "A plain blue backdrop became a violet night sky, and the silk was lifted to match.", position: "50% 30%", project: "soma" },
  { id: "starlight", group: "Background replacement", title: "Grey wall, violet night", note: "The studio wall is replaced and the pearls are lifted off the black knit.", position: "50% 30%" },
  { id: "driveway", group: "Background replacement", title: "Blown sky, rebuilt", note: "The camera recorded plain white above the roof. The blue and the cloud are mine.", position: "50% 50%" },
  { id: "cheers", group: "Background replacement", title: "A sky worth toasting", note: "A flat evening sky swapped for blue and cloud, with the drinks brightened to suit.", position: "60% 50%" },
  { id: "amaha", group: "Background replacement", title: "The tree had to go", note: "Branches and the building behind are gone, so the brick curve stands against open sky.", position: "50% 55%", project: "am-aha" },
  { id: "kanuma", group: "Background replacement", title: "Clean the neighbourhood", note: "The block next door and the overhead lines are taken out. New sky, warmer stone.", position: "50% 55%" },
  { id: "tower", group: "Background replacement", title: "No more wires", note: "Cables removed and a flat sky replaced, with the concrete texture sharpened.", position: "50% 50%", project: "kanuma" },
  { id: "terrace", group: "Background replacement", title: "Evening on the terrace", note: "A white midday sky becomes a soft grey-gold evening and the greens calm down.", position: "50% 50%" },

  { id: "cookie", group: "Product retouching", title: "Every crumb cleaned", note: "Stains, creases and crumbs removed, the backdrop made one flat pink and the shadow kept.", position: "50% 50%" },
  { id: "redset", group: "Product retouching", title: "Red velvet, real gold", note: "The cloth goes from brown to true red and the gold turns yellow again.", position: "50% 70%" },
  { id: "giftbox", group: "Product retouching", title: "Box to clean white", note: "The grey wall and marked cloth go to white, so the pack colours read as printed.", position: "50% 45%", project: "shadab" },
  { id: "nahari", group: "Product retouching", title: "Pack on black", note: "Dust and scuffs cleared from the backdrop and the label brought up sharp.", position: "50% 55%", project: "shadab" },
  { id: "icedtea", group: "Product retouching", title: "Cut out, still grounded", note: "Studio edges removed and the background cleared, with the glass’s own shadow left in.", position: "50% 55%" },
  { id: "tees", group: "Product retouching", title: "Folded and finished", note: "Lint and the loose side label removed, the cloth smoothed and the colour kept true.", position: "50% 40%" },
  { id: "sandwich", group: "Product retouching", title: "White means white", note: "A dull grey table cleaned to white without losing the plate’s rim.", position: "50% 50%" },

  { id: "holiday", group: "Composites", title: "Rooftop to seaside", note: "A grey rooftop, rebuilt as a beach. The sea, the clouds and the palm were all added afterwards.", position: "50% 60%" },
  { id: "beach", group: "Composites", title: "Studio to shoreline", note: "Shot on a plain paper sweep. The sand, the surf and the warmer light came later.", position: "50% 45%" },
  { id: "mirror", group: "Composites", title: "A sea in the mirror", note: "The mirror caught a dull corner of the studio. Now it holds a sunset.", position: "50% 70%" },
  { id: "elephant", group: "Composites", title: "The elephant in the room", note: "A round spotlight on a bare wall became a story once the shadow went in.", position: "50% 35%" },
  { id: "window", group: "Composites", title: "Noon to golden hour", note: "The same window, hours later. A new sky behind the glass and a grade to go with it.", position: "50% 70%", project: "dusk" },

  { id: "linen", title: "Dark table, soft linen", note: "The wooden table and black backdrop became pink linen. Candles were added and the side bowl swapped.", position: "50% 45%", project: "shadab" },
  { id: "serving", title: "A lighter table", note: "Pale cloth replaces the dark wood, and the haleem gets a fresh topping.", position: "60% 40%", project: "shadab" },
  { id: "purple", title: "Purple silk, richer gold", note: "Flat colour pulled apart so the silk, the gold and the carved door each read on their own.", position: "50% 50%", project: "soma" },
  { id: "yellow", title: "Light on the lamp", note: "The saree and the flames lifted, with the carved backdrop held darker so she stays in front.", position: "50% 50%", project: "soma" },
  { id: "orange", title: "Orange without the haze", note: "The silk cleaned to a true orange and the temple gold given back its shine.", position: "50% 50%", project: "soma" },
  { id: "earrings", title: "Stones that show colour", note: "A dull stand and flat stones opened up, so the pink, green and pearls separate.", position: "50% 50%", project: "soma" },
  { id: "dining", title: "A warmer room", note: "A flat, dull room warmed until the pink wall, red booth and wood all come forward.", position: "50% 50%", project: "accha-telugu" },
  { id: "riverside", title: "Haze cleared", note: "A grey afternoon taken to blue sky and water, with the terrace table lifted.", position: "50% 50%", project: "accha-telugu" },
  { id: "lights", title: "Lotus lights, switched on", note: "A dark hall opened up so the lotus lamps glow gold against the ceiling.", position: "50% 50%", project: "accha-telugu" },
  { id: "daylight", title: "Hard sun, even floor", note: "Burnt window light and deep shadows balanced so the whole hall can be read.", position: "50% 50%", project: "accha-telugu" },
  { id: "salad", title: "Dusty to clean pink", note: "The mauve backdrop cleaned to pink and the leaves taken back to fresh green.", position: "50% 50%", project: "hanok" },
  { id: "sushi", title: "Cream, not beige", note: "A dull backdrop cleaned to a soft cream while the black plate keeps its depth.", position: "50% 50%", project: "hanok" },
  { id: "bowl", title: "Green that pops", note: "A pale green backdrop pushed to a clear, bright green with the broth colour matched to it.", position: "50% 50%", project: "hanok" },
  { id: "chopsticks", title: "Warm light on the mat", note: "A dim, flat frame lifted so the wood, the bamboo mat and the roll show their colour.", position: "50% 50%", project: "hanok" },
  { id: "burger", title: "Grey table to white", note: "The cool grey backdrop and table cleaned to white, with the bun and fries warmed.", position: "50% 50%", project: "cravery" },
  { id: "toast", title: "Clean white, bright plate", note: "The lilac cast removed from the table so the sandwich and chips look freshly made.", position: "50% 50%", project: "cravery" },
  { id: "dal", title: "Cold wall, warm curry", note: "The green-grey wall brightened and the curry brought back to its orange.", position: "50% 50%", project: "cravery" },
  { id: "club", title: "Lilac table to white", note: "The lilac-grey table cleaned to white and the sandwich warmed to golden.", position: "50% 50%", project: "cravery" },
  { id: "flag", title: "Grey cast removed", note: "A grey cast taken off the table and plate, with the bun and fries brought back to gold.", position: "50% 50%", project: "cravery" },
  { id: "hibiscus", title: "Only the drink in colour", note: "The grey wall and table cleaned to white, so the deep red drink is the one colour left.", position: "50% 50%", project: "cravery" },
  { id: "stack", title: "Cool grey to clean white", note: "A cool grey backdrop cleaned to white, with the burger and chips warmed.", position: "50% 50%", project: "cravery" },
  { id: "melt", title: "Warmer paper, brighter chips", note: "A flat frame lifted: warmer paper, clearer newsprint and brighter chips.", position: "50% 50%", project: "cravery" },
  { id: "wings", title: "Glaze on the wings", note: "A dull frame lifted so the glaze on the wings and the sauce show their colour.", position: "50% 50%", project: "cravery" },
  { id: "stool", title: "Richer, warmer frame", note: "A grey-green frame made richer, with the wings and the paper warmed.", position: "50% 50%", project: "cravery" },
  { id: "smash", title: "Pink cleaned, burger brighter", note: "The pink backdrop cleaned and the burger and chips brightened.", position: "50% 50%", project: "cravery" },
  { id: "hall", title: "The hall, warmed", note: "A dull dining hall warmed and opened up so the pink wall and the booths read.", position: "50% 50%", project: "accha-telugu" },
  { id: "flatlay", title: "A dark table, lifted", note: "A dark table lifted, with the colour of every dish and the runner brought out.", position: "50% 50%", project: "accha-telugu" },
  { id: "sunset", title: "The cocktail glows", note: "A flat frame given warmth and depth, so the two-tone cocktail glows.", position: "50% 50%", project: "accha-telugu" },
  { id: "martini", title: "Berries and red cloth", note: "Muddy tones cleaned so the berries and the red cloth show their colour.", position: "50% 50%", project: "accha-telugu" },
  { id: "sconce", title: "Wall lights, not burnt out", note: "Wall lights and the glow along the booth opened up without burning out.", position: "50% 50%", project: "accha-telugu" },
  { id: "tray", title: "Warm wood, glazed dish", note: "Warm wood and the glaze on the dish lifted, with the drink kept dark.", position: "50% 50%", project: "accha-telugu" },
  { id: "chilli", title: "Reds that read", note: "A dull dish and its printed backdrop lifted so the reds and the dish show colour.", position: "50% 50%", project: "shadab" },
  { id: "dum", title: "Dum biryani, enriched", note: "The dum biryani and the red cloth enriched, with the brass kept warm.", position: "50% 50%", project: "shadab" },
  { id: "pulao", title: "Pulao on a cleaner red", note: "The pulao and the lime brightened on a cleaner red table.", position: "50% 50%", project: "shadab" },
  { id: "kebab", title: "Skewers and sauces", note: "The skewer plate cleaned and the sauces given their colour back.", position: "50% 50%", project: "shadab" },
  { id: "tubs", title: "Out of the dark", note: "The haleem tubs and the flatbread lifted out of the dark backdrop.", position: "50% 50%", project: "shadab" },
  { id: "soup", title: "A bowl back in colour", note: "A dark, flat bowl brought back to colour, with the broth and the herbs lifted.", position: "50% 50%", project: "hanok" },
  { id: "curryred", title: "Curry on festive red", note: "The curry and the red backdrop made richer, with the festive props kept warm.", position: "50% 50%", project: "hanok" },
  { id: "chai", title: "Warm light on the glass", note: "Warm light lifted on the glass and on the black stone behind it.", position: "50% 50%", project: "hanok" },
  { id: "gratin", title: "Golden crust", note: "The red backdrop and the golden crust given more depth.", position: "50% 50%", project: "hanok" },
  { id: "bow", title: "Deeper red, lifted toast", note: "The red backdrop deepened and the toast lifted, with the bow kept white.", position: "50% 50%", project: "hanok" },
  { id: "sushiboat", title: "Dim to warm", note: "The wood, the rolls and the sauces lifted in a dim frame.", position: "50% 50%", project: "hanok" },
  { id: "tshirts", title: "Every print reads", note: "A flat white table cleaned and the shirt colours lifted so every print reads.", position: "50% 50%", project: "modern-muse" },
  { id: "sitting", title: "Soft cream backdrop", note: "The studio backdrop cleaned to a soft cream and the skin tone evened.", position: "50% 50%", project: "modern-muse" },
  { id: "stool2", title: "The print on the back", note: "A dull backdrop cleaned and the print on the back brought out.", position: "50% 50%", project: "modern-muse" },
  { id: "speaker", title: "Hoodie detail", note: "The grey backdrop cleaned and the hoodie’s print and detail lifted.", position: "50% 50%", project: "modern-muse" },
  { id: "shades", title: "Lilac vest, clean cream", note: "The backdrop cleaned to a soft cream and the lilac vest lifted.", position: "50% 50%", project: "modern-muse" },
  { id: "denim", title: "Denim and grey tee", note: "The backdrop lightened and the denim and the grey tee given more contrast.", position: "50% 50%", project: "modern-muse" },
  { id: "cones", title: "Gold and churros", note: "Dull wood warmed and the gold, the cone and the churros lifted.", position: "50% 50%", project: "am-aha" },
  { id: "leaf", title: "Leaf and teal booth", note: "A flat, dull frame lifted so the banana leaf and the teal booth show their colour.", position: "50% 50%", project: "am-aha" },
  { id: "banquet", title: "The whole table", note: "A dark table lifted so every dish and the tiles behind it can be read.", position: "50% 50%", project: "am-aha" },
  { id: "prawns", title: "Prawns on a richer table", note: "The prawns and the plate lifted on a darker, richer table.", position: "50% 50%", project: "am-aha" },
  { id: "wall", title: "The wall of photographs", note: "A dim wall lifted so the framed photographs and the warm light show.", position: "50% 50%", project: "am-aha" },
  { id: "coolers", title: "Coolers and coconut", note: "The coolers and the coconut lifted, with the teal booth kept deep.", position: "50% 50%", project: "am-aha" },
  { id: "wrap", title: "Leaf-wrapped, warmed", note: "The leaf-wrapped plate warmed and the wood lifted.", position: "50% 50%", project: "am-aha" },
  { id: "patra", title: "Leaf and steel", note: "The leaf and the steel plates brightened on a richer brown table.", position: "50% 50%", project: "am-aha" },
  { id: "kparfait", title: "Parfait, brightened", note: "A flat frame lifted, with the table cleaned and the glass brightened.", position: "50% 50%", project: "kiplings" },
  { id: "ktea", title: "A cleaner white table", note: "The table cleaned to a soft white and the cup brightened.", position: "50% 50%", project: "kiplings" },
  { id: "klavender", title: "Pistachio and lavender", note: "The table and the cup cleaned, with the pistachio and lavender lifted.", position: "50% 50%", project: "kiplings" },
  { id: "kcoffee", title: "Deeper iced coffee", note: "The stone table brightened and the iced coffee given deeper contrast.", position: "50% 50%", project: "kiplings" },
  { id: "kbenedict", title: "Sauce, bun and salad", note: "A dull table cleaned and the sauce, the bun and the salad brought up.", position: "50% 50%", project: "kiplings" },
  { id: "kcroissant", title: "Pastry, warmed", note: "The plate and the table cleaned and the pastry warmed.", position: "50% 50%", project: "kiplings" },
  { id: "klatte", title: "Foam against the dark", note: "The warm tray and the foam lifted against a darker background.", position: "50% 50%", project: "kiplings" },
  { id: "ktonic", title: "Ice and wood, lifted", note: "The glass, the ice and the wooden stand lifted on a cleaner table.", position: "50% 50%", project: "kiplings" },
  { id: "biryani", title: "Warm the wall", note: "The cold blue wall is turned to blush so it belongs with the copper.", position: "50% 70%", project: "accha-telugu" },
  { id: "waffles", title: "Proper pink", note: "A dusty backdrop brightened to a clean pink, with the chocolate kept glossy.", position: "50% 50%", project: "cravery" },
  { id: "thali", title: "Lost in black", note: "The worn table drops away to black and the plate holds all the light.", position: "50% 40%", project: "dravida" },
  { id: "terracotta", title: "Terracotta at full strength", note: "A deeper sky and richer walls, with the shade under the roof kept dark.", position: "50% 50%", project: "accha-telugu" },
];

type Sizes = { edit: Shot; raw: Shot };
const sizes = reframedSizes as Record<string, Sizes>;
/** Edits that were recropped or rebuilt, shown next to the raw photo. */
export const reframed: (Sizes & { id: string; title: string; note: string; project?: string })[] = [
  { id: "puzzle", title: "Off the paper roll", note: "Lights, stands and curtains gone. A swirl in the colours of the print takes their place.", project: "modern-muse" },
  { id: "seaside", title: "One ring, by the sea", note: "Photographed alone on a dark surface, then set into sand with shells and surf.", project: undefined },
  { id: "hoodies", title: "Two hoodies, one backdrop", note: "The sweep is extended to fill the frame and lilac shapes sit behind the pair.", project: "modern-muse" },
  { id: "dancefloor", title: "From set to poster", note: "Recropped to portrait, window light added to the wall, then set with type.", project: "modern-muse" },
  { id: "dusk", title: "Gold at dusk", note: "Orange satin turned violet, with a temple at nightfall behind it.", project: undefined },
  { id: "trio", title: "Three of one", note: "One model, three poses, put together in a single frame.", project: "modern-muse" },
  { id: "fire", title: "A profile and a fire", note: "A near-black silhouette, filled in behind with burning orange smoke.", project: undefined },
  { id: "chaos", title: "Calm on colour", note: "Cut from a beige studio and dropped on orange, white and mustard.", project: "modern-muse" },
  { id: "underwater", title: "The same ring, under water", note: "The same raw photo again, this time lying among stones and shells.", project: undefined },
].map((r) => ({ ...r, ...sizes[r.id] }));

/** Vishal, cut out for the home page. `middle` is where he stands across the picture, `tall` his share of the stage height. */
export const heroPhoto = { src: "/me/desk.webp", alt: "A dark studio desk at dusk with a lit lamp, a camera, a laptop and an empty chair" };
/** The pictures that move past above the title. */
export const heroWork = [
  ...["mars-and-venus", "cravery", "hanok", "kiplings", "shadab", "dravida", "makau", "itihaas", "foa"].map((s) => projects.find((p) => p.slug === s)!).map((p) => ({ href: `/work/${p.slug}`, title: p.title, src: p.cover.src })),
  { href: "/design", title: "Posters and social posts", src: posters[2].src },
];

export const recolour = {
  frames: ["04376", "04380", "04389"],
  colours: [
    { hex: "6E424C", name: "Plum", on: "#f4ecdc" },
    { hex: "5C575C", name: "Grey", on: "#f4ecdc" },
    { hex: "37A248", name: "Green", on: "#120604" },
    { hex: "008AA5", name: "Teal", on: "#120604" },
  ],
};

export const videos = [
  { id: "bun", label: "Bun maska, dipped" },
  { id: "coffee", label: "Orange and espresso" },
  { id: "cheese", label: "Cheese pull" },
  { id: "dessert", label: "Rose milk pour" },
  { id: "brownies", label: "Box of six" },
];

/** Dominant colours measured from each raw photo and its edit by the import script. */
export const pairTones = tones as Record<string, { raw: string[]; edit: string[] }>;
