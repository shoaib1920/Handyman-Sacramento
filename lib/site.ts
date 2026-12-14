// Single source of truth for the business facts used across the site.
// Facts below are the ones supplied for the demo. Do not add invented numbers, prices, licences or awards.

export const site = {
  name: "Handyman Sacramento",
  phone: "(916) 588-9177",
  phoneHref: "+19165889177",
  address: "1941 Trimble Way, Sacramento area, CA",
  hours: "Open 24 hours",
  rating: 5.0,
  reviewCount: 139,
  // Placeholder domain: replace with the real one once the owner confirms it.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://handyman-sacramento.vercel.app",
  areas: ["Sacramento", "Elk Grove", "Roseville", "Citrus Heights", "Folsom", "Rancho Cordova", "Carmichael"],
} as const;

export const title = "Handyman Sacramento | 5-Star Local Handyman, Open 24/7 | (916) 588-9177";
export const description =
  "Handyman Sacramento: 5.0-star local handyman with 139 Google reviews, open 24 hours. Drywall repair, painting, TV mounting, assembly and more across Sacramento. Free quotes: (916) 588-9177.";

export type Service = {
  slug: string;
  title: string;
  short: string;
  icon: "drywall" | "paint" | "tv" | "furniture" | "door" | "fixture" | "fence" | "plumbing";
  image: string;
  imageAlt: string;
  intro: string;
  includes: string[];
  faq: { q: string; a: string }[];
};

// Confirm services with owner.
// Photos are royalty-free Unsplash stock. Swap for the owner's real job photos.
export const services: Service[] = [
  {
    slug: "drywall-repair",
    title: "Drywall Repair & Patching",
    short: "Holes, cracks and dents made smooth again.",
    icon: "drywall",
    image: "/photos/plaster.jpg",
    imageAlt: "Handyman smoothing a drywall patch with a plastering trowel",
    intro:
      "Doorknob dents, nail pops, cracks and larger holes are easy to spot and annoying to live with. We patch, blend and finish the wall so the repair is hard to find.",
    includes: ["Small and medium hole patching", "Cracks and nail pops", "Texture matching where possible", "Prep for painting"],
    faq: [
      { q: "Can you repair a hole from a doorknob or furniture?", a: "Yes. Dents and holes of this kind are a common drywall repair. Call or send a photo and we will tell you what the job involves." },
      { q: "Will the patch be paintable?", a: "Yes. The surface is prepared so it can be primed and painted. We can also handle the painting as part of the same visit." },
    ],
  },
  {
    slug: "interior-painting",
    title: "Interior Painting",
    short: "Fresh walls, trim and touch-ups, neatly done.",
    icon: "paint",
    image: "/photos/kitchen.jpg",
    imageAlt: "Interior room prepared for painting with protective sheeting",
    intro:
      "From a single accent wall to a room refresh, we prep, protect your floors and furniture, and paint with clean edges.",
    includes: ["Walls, ceilings and trim", "Touch-ups after repairs", "Surface prep and masking", "Tidy finish and clean-up"],
    faq: [
      { q: "Do you handle prep and masking?", a: "Yes. Good prep is what makes paint last, so it is part of the job." },
      { q: "Can painting be combined with drywall repair?", a: "Yes. Many customers book patching and painting together so it is one call and one visit." },
    ],
  },
  {
    slug: "tv-mounting",
    title: "TV Mounting",
    short: "Mounted level, secure and with tidy cables.",
    icon: "tv",
    image: "/photos/living.jpg",
    imageAlt: "Bright living room with a wall suitable for a mounted TV",
    intro:
      "We mount your TV at the right height, anchor it properly into the wall and help route cables so the room looks clean.",
    includes: ["Wall mounting at your preferred height", "Secure anchoring", "Cable tidying", "Soundbar and shelf mounting on request"],
    faq: [
      { q: "Do I need to buy the mount?", a: "You can supply your own or ask us what to get for your TV and wall. [CONFIRM WITH OWNER whether mounts are supplied.]" },
      { q: "Can you hide the cables?", a: "We can tidy and route cables. In-wall options depend on the wall and your setup." },
    ],
  },
  {
    slug: "furniture-assembly",
    title: "Furniture Assembly",
    short: "Flat-pack built right, ready to use.",
    icon: "furniture",
    image: "/photos/drill.jpg",
    imageAlt: "Close-up of hands using a cordless drill to assemble furniture",
    intro:
      "Beds, desks, shelves, wardrobes and more. We assemble it correctly and set it in place so you can skip the instruction manual.",
    includes: ["Beds, desks and tables", "Shelving and wardrobes", "Placement in your room", "Packaging cleared away"],
    faq: [
      { q: "Can you assemble several pieces in one visit?", a: "Yes. Send us the list and we will plan the visit around it." },
      { q: "Do you take away the packaging?", a: "Clean-up is part of how we work. [CONFIRM WITH OWNER about haul-away of packaging.]" },
    ],
  },
  {
    slug: "door-window-repair",
    title: "Door & Window Repair",
    short: "Sticking, loose or drafty? Sorted.",
    icon: "door",
    image: "/photos/ladder.jpg",
    imageAlt: "Home renovation showing a door and window opening being worked on",
    intro:
      "Doors that stick, latches that do not catch, loose hinges and worn weatherstripping are all fixable. We adjust, repair or replace the part that is causing the trouble.",
    includes: ["Sticking or misaligned doors", "Hinges, latches and strike plates", "Weatherstripping", "Screens and minor window fixes"],
    faq: [
      { q: "Can you fix a door that will not close properly?", a: "Usually yes. Alignment and hinge issues are common and quick to correct." },
      { q: "Do you replace whole windows?", a: "We focus on repairs and small fixes. [CONFIRM WITH OWNER the limit for window work.]" },
    ],
  },
  {
    slug: "fixture-ceiling-fan-installation",
    title: "Fixture & Ceiling Fan Install",
    short: "Lights, fans and fixtures hung safely.",
    icon: "fixture",
    image: "/photos/shelf.jpg",
    imageAlt: "Tidy living room wall and shelving where new fixtures and decor can be installed",
    intro:
      "We swap out old light fixtures and install ceiling fans and other fittings so your rooms look and work better.",
    includes: ["Light fixture replacement", "Ceiling fan installation", "Curtain rods and hardware", "Mirrors and wall-mounted decor"],
    faq: [
      { q: "Can you replace an existing light fixture?", a: "Yes, a like-for-like swap is a routine job. [CONFIRM WITH OWNER the scope of electrical work.]" },
      { q: "Can you hang heavy mirrors or art?", a: "Yes. We use the right anchors for your wall type." },
    ],
  },
  {
    slug: "fence-deck-repair",
    title: "Fence & Deck Repair",
    short: "Loose boards and leaning panels fixed.",
    icon: "fence",
    image: "/photos/roofing.jpg",
    imageAlt: "Handyman's hands tightening fasteners on an outdoor structure",
    intro:
      "Weather and time are hard on outdoor wood. We replace damaged boards, re-secure loose sections and tidy up the problem areas.",
    includes: ["Loose or broken boards", "Leaning fence panels", "Gate latches and hinges", "Deck board and railing fixes"],
    faq: [
      { q: "Can you fix a single damaged fence panel?", a: "Yes. A targeted repair often costs far less than replacing the whole run." },
      { q: "Do you build new fences or decks?", a: "We focus on repairs. [CONFIRM WITH OWNER whether new builds are offered.]" },
    ],
  },
  {
    slug: "small-plumbing-fixes",
    title: "Small Plumbing Fixes",
    short: "Dripping taps, running toilets and more.",
    icon: "plumbing",
    image: "/photos/faucet-a.jpg",
    imageAlt: "Clean kitchen sink with a tap being worked on",
    intro:
      "A dripping tap or a running toilet wastes water and wears on your nerves. We handle the small plumbing jobs that do not need a full plumber.",
    includes: ["Dripping taps and faucets", "Toilet and flapper issues", "Faucet and showerhead swaps", "Caulking and sealing"],
    faq: [
      { q: "Can you replace a faucet?", a: "Yes. A faucet swap is a common small plumbing job." },
      { q: "What about major leaks or burst pipes?", a: "Larger plumbing emergencies may need a licensed plumber. [CONFIRM WITH OWNER what is in scope.]" },
    ],
  },
];

export const whyUs = [
  { title: "On time", body: "We show up when we say we will, and we call if anything changes." },
  { title: "Fair upfront pricing", body: "You get a clear quote before work starts, so there are no surprises." },
  { title: "Clean job site", body: "We protect your space while we work and tidy up before we go." },
  { title: "One call for the whole to-do list", body: "Send us everything on your list. One visit, one point of contact." },
];

export const steps = [
  { title: "Call or send your list", body: "Phone us, or use the quote form. Photos help." },
  { title: "Get a clear quote", body: "We tell you what it involves and what it will cost." },
  { title: "Job done, space cleaned up", body: "We do the work properly and leave the place tidy." },
];

export const faqs = [
  { q: "Do you give free estimates?", a: "Yes. Call or send the form with a few details and photos, and we will come back with a clear quote. [CONFIRM WITH OWNER: estimates are free for all jobs?]" },
  { q: "What areas do you serve?", a: "We serve Sacramento and the surrounding area, including Elk Grove, Roseville, Citrus Heights, Folsom, Rancho Cordova and Carmichael." },
  { q: "Are you available on weekends and nights?", a: "We are open 24 hours. [CONFIRM WITH OWNER how night and weekend visits are scheduled.]" },
  { q: "How do you price jobs?", a: "We quote the job up front so you know the price before we start. [CONFIRM WITH OWNER: flat-rate vs hourly, minimum call-out.]" },
  { q: "Do you clean up after?", a: "Yes. Keeping the job site clean is part of how we work, and we tidy up before we leave." },
];

// Review placeholders. Paste real Google reviews here, with the reviewer's first name and initial.
export const reviewSlots = [1, 2, 3, 4, 5].map((n) => ({
  id: n,
  text: `[Paste real Google review #${n} here]`,
  author: "[Reviewer first name + initial]",
}));
