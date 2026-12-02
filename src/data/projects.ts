import { BRAND_ARTWORK } from "./brandArtwork";
import { CLIENT_PORTFOLIO } from "./clientPortfolio";
import { PORTFOLIO_CAPTURES } from "./portfolioCaptures";
import { buildMckevittsChapters } from "./mckevittsStory";
import { EPSO_CASE } from "./epsoStory";
import { FORBEK_CASE } from "./forbekStory";
import { buildClubroviaChapters } from "./clubroviaStory";
import { buildThehenieChapters } from "./thehenieStory";

export type ProjectImage = {
  src: string;
  alt: string;
  caption: string;
  width?: number;
  height?: number;
  fit?: "contain" | "cover";
  surface?: string;
  themeSources?: { dark: string; light: string };
  presentation?: "logo";
  kind?: "website" | "branding" | "archive";
};
export type CaseData = {
  name: string;
  agency?: string;
  category: string;
  url?: string;
  intro: string;
  brief?: string;
  platformLabel?: string;
  year?: string;
  surface: string;
  hero: ProjectImage;
  heroPanorama?: ProjectImage;
  covers?: Partial<Record<"websites" | "designs", ProjectImage>>;
  story?: { title: string; text: string }[];
  groupGallery?: boolean;
  chapters?: CaseChapter[];
  description: string[];
  services: string[];
  gallery?: ProjectImage[];
  presentation?: "screens" | "identity";
  designNotes?: {
    title: string;
    subtitle: string;
    text: string;
    irish: string;
  }[];
  films?: {
    src: string;
    poster: string;
    caption: string;
  }[];
  categories?: string[];
  outcomes?: ProjectResult[];
  collection?: "platforms" | "identity";
  tools?: string[];
  beforeAfter?: {
    before: ProjectImage;
    after: ProjectImage;
    note?: string;
  };
  next: string;
};
export type CaseChapter = {
  id: string;
  navLabel?: string;
  layout?: "phones" | "masonry";
  eyebrow: string;
  title: string;
  paragraphs: string[];
  images: ProjectImage[];
  supportingImages?: ProjectImage[];
  supportingLabel?: string;
  paired?: boolean;
};

export const PROJECT_CASES: Record<string, CaseData> = {
  epso: EPSO_CASE,
  "forbek-machinery": FORBEK_CASE,
  airnean: {
    name: "Airneán",
    category: "Irish culture · Brand identity",
    intro: "Music, moonlight and a welcome at the door.",
    year: "2025",
    surface: "#00251e",
    presentation: "identity",
    categories: ["branding"],
    hero: {
      src: "/projects/airnean/gold-on-green.jpg",
      alt: "Airneán logo in gold on deep green, with Celtic moon knotwork and a candle beneath flowing lettering",
      caption: "A mark for music, storytelling and gathering after dark.",
      width: 800,
      height: 800,
    },
    description: [],
    services: ["Brand identity", "Logo design", "Custom lettering"],
    designNotes: [
      {
        title: "An Ceol",
        subtitle: "The music",
        text: "Quaver notes and brace-like curves are woven into the lettering, reflecting the music and singing at the heart of Airneán. Strong lines echo the stave of sheet music; sweeping curves bring movement and flow.",
        irish:
          "Cuimsíonn na litreacha camáin agus cuartha ar nós cuingeacha go caolchúiseach, ag tabhairt le fios go bhfuil an ceol agus an amhránaíocht lárnach in Airneán. Déanann línte láidre aithris ar chliath an cheoil scríofa, ag tabhairt struchtúr agus rithim don dearadh, agus i gcodarsnacht leis sin, tugann cuartha agus línte scuabtha le fios gluaiseacht agus sreabhadh.",
      },
      {
        title: "An Ghealach Cheilteach",
        subtitle: "The Celtic moon",
        text: "The circular knotwork suggests the moon and the idea of gathering at night. Celtic-inspired swirls draw on Ireland’s ancient art tradition, connecting the identity with heritage and continuity.",
        irish:
          "Tugann an íomhá snaidhmthe ciorclach le fios an ghealach, ag tagairt don tóstal san oíche. Léiríonn na guairneán Ceilteacha traidisiún ealaín ársa na hÉireann, ag neartú oidhreachta agus leanúnachais.",
      },
      {
        title: "Coinneal na hOíche",
        subtitle: "The night candle",
        text: "The candle at the centre recalls neighbours gathering by candlelight to share music, stories and warmth. It represents welcome, community and the passing on of culture.",
        irish:
          "Sa lár, músclaíonn coinneal stílithe an tAirneán, nós Éireannach inar bhailigh comharsan le solas coinnle lena gceol, scéalta, is teas a roinnt. Seasann an choinneal d’fháilte, do phobal, agus do thabhairt ar aghaidh an chultúir.",
      },
    ],
    films: [
      {
        src: "/projects/airnean/logo-motion.mp4",
        poster: "/projects/airnean/gold-on-green.jpg",
        caption: "Airneán — animated identity study. Silent film, 8 seconds.",
      },
    ],
    gallery: [
      {
        src: "/projects/airnean/black-on-white.jpg",
        alt: "Airneán logo in black on white, showing the custom lettering, moon and candle silhouette",
        caption: "The complete identity in a single colour.",
        width: 1600,
        height: 1600,
      },
      {
        src: "/projects/airnean/gold-on-white.jpg",
        alt: "Airneán gold logo on white with a softly lit candle",
        caption: "A lighter expression of the gold identity.",
        width: 1600,
        height: 1600,
      },
    ],
    next: "clubrovia",
  },
  tafl: {
    name: "TAFL",
    category: "Just for fun · Interactive strategy games",
    url: "https://hnefataflkamrok.lovable.app/",
    intro: "Ancient strategy. A whole new world to play in.",
    surface: "#30271b",
    presentation: "screens",
    categories: ["apps"],
    hero: {
      src: "/projects/tafl/catalogue.webp",
      alt: "TAFL game catalogue with atmospheric settings and a choice of traditional strategy games",
      caption: "Choose your saga: a catalogue built for curiosity and play.",
    },
    description: [
      "A personal Lovable project exploring the fascinating world of Tafl and other traditional strategy games. A richly illustrated catalogue invites players to discover a game, explore its story and get straight to the board.",
      "Atmospheric worlds, interactive 3D boards, rules and lore turn the collection into somewhere to spend time. From choosing a variant to working through a daily puzzle, it is a project made for the pleasure of learning, experimenting and playing.",
    ],
    services: [
      "Game experience design",
      "Lovable development",
      "Interactive 3D boards",
      "Game catalogue & visual storytelling",
    ],
    gallery: [
      {
        src: "/projects/tafl/board.webp",
        alt: "Interactive circular Fidchell game board with pieces, turn information and move history",
        caption:
          "Step into the game: an interactive board with the next move in your hands.",
      },
    ],
    next: "roco9",
  },
  roco9: {
    name: "ROCO9",
    category: "Machinery & manufacturing · B2B website",
    url: "https://roco9.com",
    intro: "Heavy machinery. A powerful digital presence.",
    surface: "#171717",
    presentation: "screens",
    categories: ["websites"],
    hero: {
      src: "/projects/roco9/homepage.webp",
      alt: "ROCO machinery website showcasing the ICON 1100, RYDER 1000 and SPRINTER 1500 in yellow and black",
      caption: "A bold introduction to the ROCO machinery range.",
    },
    description: [
      "A WordPress website built with Elementor One for ROCO, bringing its crushing and screening machinery into a bold, product-led experience. Industrial yellow, deep black and strong typography carry the brand through every page.",
      "Product pages turn technical detail into a clear buying journey: machine overviews, feature highlights, metric and imperial specifications, and downloadable spec sheets. The range is easy to explore, with the information a prospective buyer needs close at hand.",
      "News, aftermarket information and upcoming showcases sit alongside the machinery, giving customers a connected view of the business and a clear route to its team.",
    ],
    services: [
      "Website design",
      "WordPress development",
      "Elementor One",
      "B2B product presentation",
      "Technical specifications & content structure",
    ],
    gallery: [
      {
        src: "/projects/roco9/product.webp",
        alt: "ROCO ICON 1100 product page with machinery imagery and a download spec sheet action",
        caption:
          "Product storytelling with a direct route to the technical details.",
      },
      {
        src: "/projects/roco9/features.webp",
        alt: "ROCO crushing chamber and feed system feature highlights",
        caption: "Complex machinery, explained through visual highlights.",
      },
      {
        src: "/projects/roco9/specifications.webp",
        alt: "ROCO specification table showing metric and imperial measurements",
        caption: "The specifications buyers need, presented side by side.",
      },
      {
        src: "/projects/roco9/showcases.webp",
        alt: "ROCO upcoming machinery showcase and industry event cards",
        caption:
          "Connecting the online experience with the next live showcase.",
      },
    ],
    next: "26-events",
  },
  "26-events": {
    name: "26 Events",
    category: "26 Extreme · Events & virtual challenges",
    intro: "One platform. Every start line.",
    surface: "#08251f",
    presentation: "screens",
    categories: ["websites", "apps", "commerce"],
    hero: {
      src: "/projects/26-events/homepage.webp",
      alt: "26 Events homepage with a runner silhouetted against a mountain sunset and the headline Find your next start line",
      caption: "The feeling of an adventure, from the first visit.",
    },
    description: [
      "26 Events, part of 26 Extreme, brings event discovery, entries and virtual challenges into one experience. Built and hosted on Lovable, the platform pairs the energy of outdoor adventure with a clear, commercially focused journey from finding an event to choosing an entry.",
      "The brief centred on making signups easier and giving participants a better experience. Searchable event listings, detailed entry pages and a personal ticket area help people find their next start line and keep track of their bookings.",
      "Beyond event day, virtual challenges give participants a reason to return. Interactive coastal terrain and a Channel crossing chart turn activity into a journey, with progress, landmarks and collected postcards bringing each route to life.",
    ],
    services: [
      "Website & app design",
      "Lovable development & hosting",
      "Event discovery & booking UX",
      "Participant portal",
      "Interactive virtual challenges",
    ],
    outcomes: [
      {
        value: "90%",
        label: "Reduction in signup issues",
        source: "Supplied by KAMROK for the 26 Events partner story",
      },
      {
        value: "95%",
        label: "More happy customers",
        source: "Supplied by KAMROK for the 26 Events partner story",
      },
      {
        value: "130%",
        label: "Increase in sales",
        source: "Supplied by KAMROK for the 26 Events partner story",
      },
    ],
    gallery: [
      {
        src: "/projects/26-events/causeway-coast.webp",
        alt: "Interactive 3D Causeway Coast Way challenge showing terrain, landmarks and a participant progress panel",
        caption:
          "A virtual journey along the Causeway Coast, with landmarks and progress in view.",
      },
      {
        src: "/projects/26-events/event-discovery.webp",
        alt: "26 Events catalogue with activity filters, event dates, locations and entry prices",
        caption:
          "Find an event by activity, then compare the details that matter.",
      },
      {
        src: "/projects/26-events/event-booking.webp",
        alt: "Donard in the Dark event page with event details, announcements and an entry selection panel",
        caption: "The event story and the next step, brought together.",
      },
      {
        src: "/projects/26-events/participant-dashboard.webp",
        alt: "Participant ticket area with virtual challenge tabs and journey cards",
        caption:
          "Tickets, bookings and virtual adventures in one personal space.",
      },
      {
        src: "/projects/26-events/channel-crossing.webp",
        alt: "Channel Crossing challenge with a nautical route chart from Dover to Cap Gris-Nez and journey progress",
        caption:
          "A different kind of challenge: follow your progress across the Channel.",
      },
    ],
    next: "global-tiles-bathrooms",
  },
  "global-tiles-bathrooms": {
    name: "Global Tiles & Bathrooms",
    category: "Interiors & retail · Website & app design",
    intro: "From a little inspiration to a considered selection.",
    surface: "#111d26",
    presentation: "screens",
    categories: ["websites", "apps", "commerce"],
    hero: {
      src: "/projects/global-tiles-bathrooms/homepage.png",
      alt: "Global Tiles & Bathrooms homepage with a sunlit stone bathroom and the headline Beautiful spaces begin here",
      caption: "A warm, editorial welcome to the showroom online.",
    },
    description: [
      "A website and app design for Global Tiles & Bathrooms, bringing the atmosphere of the showroom into an online experience. Rich interior photography, deep navy and warm stone tones give tiles, flooring and bathrooms room to make an impression.",
      "The product journey moves from inspiration to a useful enquiry. Visitors can refine the catalogue by brand, material and finish, save a shortlist, and add room notes and approximate quantities. Their selections feed into an email draft they can review before sending to the team.",
    ],
    services: [
      "Website & app design",
      "Product catalogue UX",
      "Filtering & product discovery",
      "Shortlist & enquiry flow",
    ],
    gallery: [
      {
        src: "/projects/global-tiles-bathrooms/flooring-catalogue.png",
        alt: "Flooring catalogue with product cards and filters for brand, product type, collection and finish",
        caption: "A visual catalogue with clear ways to narrow the choice.",
      },
      {
        src: "/projects/global-tiles-bathrooms/brand-filters.png",
        alt: "Expanded tile selection interface with brand cards and grouped product filters",
        caption:
          "Explore brands and combine filters around the space you have in mind.",
      },
      {
        src: "/projects/global-tiles-bathrooms/catalogue-responsive.png",
        alt: "Global Tiles flooring catalogue displayed in a narrower four-column layout",
        caption:
          "The same catalogue, with a layout that adapts to the available space.",
      },
      {
        src: "/projects/global-tiles-bathrooms/project-shortlist.png",
        alt: "Saved flooring selections with fields for approximate areas and room notes",
        caption:
          "A shortlist that keeps the products and project details together.",
      },
      {
        src: "/projects/global-tiles-bathrooms/enquiry-form.png",
        alt: "Project enquiry form showing selected products, contact fields and an email draft action",
        caption:
          "One considered next step: prepare an enquiry, then review it before sending.",
      },
    ],
    next: "clubrovia",
  },

  clubrovia: {
    name: "Clubrovia",
    category: "Our own product · Sports & community",
    url: "https://clubrovia.com",
    intro: "More time for the club. Less time running it.",
    year: "2024 — present",
    surface: "#171329",
    presentation: "screens",
    categories: ["websites", "apps"],
    hero: {
      src: "/projects/clubrovia/imac-dark.webp",
      alt: "Clubrovia homepage displayed on a graphite and chrome iMac against a dark studio background",
      width: 1264,
      height: 848,
      caption:
        "The connected sports club platform, from the first introduction.",
    },
    description: [
      "We designed and built Clubrovia to bring memberships, payments, fundraising and communication into one place for sports clubs.",
      "A clear dashboard helps committees manage the day-to-day, while each club gets its own branded website. The same design system carries through to the mobile experience for coaches and members.",
    ],
    services: [
      "Product design",
      "Design system",
      "Lovable development",
      "Club management app",
      "Marketing website",
    ],
    gallery: [
      {
        src: "/projects/clubrovia/club-admin.webp",
        alt: "Clubrovia club administration dashboard with grouped settings for identity, people, payments and communications",
        caption:
          "Club administration organised around the jobs people need to do.",
      },
      {
        src: "/projects/clubrovia/schedule.webp",
        alt: "Clubrovia weekly schedule with a training event editor",
        caption: "Training, events and RSVPs, planned in one schedule.",
      },
      {
        src: "/projects/clubrovia/members.webp",
        alt: "Clubrovia member directory with filters, registration and payment status",
        caption: "A clearer view of members, registrations and payments.",
      },
      {
        src: "/projects/clubrovia/member-profile.webp",
        alt: "Clubrovia member profile drawer with information organised into tabs",
        caption: "The detail behind each member, without losing your place.",
      },
      {
        src: "/projects/clubrovia/family-portal.webp",
        alt: "Clubrovia family portal with member cards and next-step reminders",
        caption: "A shared home for families, with the next action in view.",
      },
    ],
    next: "mckevitts",
  },
  mckevitts: {
    name: "McKevitt’s Village Hotel",
    category: "Hospitality · Carlingford",
    url: "https://mckevitts.ie",
    intro: "A warm welcome, from the very first visit.",
    year: "2024 — 2025",
    surface: "#29261e",
    hero: PORTFOLIO_CAPTURES["mckevitts"]!.hero,
    description: [
      "A new identity and website for a family-run hotel in the heart of Carlingford. We brought the hotel, bar and restaurant together under one considered brand.",
      "The website puts the rooms, food and setting first, with a clear route to booking. The family can update menus, offers and events themselves.",
    ],
    services: ["Brand identity", "Web design", "WordPress development"],

    next: "carlingford-arms",
  },
  "carlingford-arms": {
    name: "The Carlingford Arms",
    category: "Hospitality · Carlingford",
    url: "https://carlingfordarms.com",
    intro: "A much-loved local, with a fresh presence online.",
    year: "2024",
    surface: "#29221b",
    hero: {
      src: "/case-thumbs/carlingford-arms.png",
      alt: "The Carlingford Arms website",
      caption: "Food, atmosphere and a table waiting.",
    },
    description: [
      "We rebuilt the Carlingford Arms website around the things guests come for: the food, the atmosphere and a place to gather.",
      "Warm imagery and clear navigation make menus and reservations easy to find. A straightforward WordPress setup lets the team keep everything current.",
    ],
    services: ["Web design", "WordPress development", "Local SEO"],
    next: "onyerbike",
  },
  onyerbike: {
    name: "On Yer Bike",
    category: "Tourism · Carlingford",
    url: "https://onyerbike.ie",
    intro: "Making the next adventure easy to find.",
    year: "2024",
    surface: "#2a241e",
    hero: {
      src: "/case-thumbs/onyerbike.png",
      alt: "On Yer Bike Carlingford website",
      caption: "Explore the peninsula. Find your route. Book a bike.",
    },
    description: [
      "A booking-focused website for a family bike-hire business on the shores of Carlingford Lough.",
      "We paired bold photography with useful route information and a clear booking journey. Designed around visitors on their phones, the site makes planning a day out feel simple.",
    ],
    services: ["Web design", "WordPress development", "Booking integration"],
    next: "catering-disposables",
  },
  "catering-disposables": {
    name: "Catering Disposables",
    category: "Ecommerce · Trade supplies",
    url: "https://cateringdisposables.ie",
    intro: "A busy product range, made easy to shop.",
    year: "2024",
    surface: "#20282c",
    hero: {
      src: "/case-thumbs/catering-disposables.png",
      alt: "Catering Disposables online store",
      caption: "Everyday supplies, without the search.",
    },
    description: [
      "An online store for the cafés, restaurants and takeaway businesses that depend on Catering Disposables.",
      "We organised a large catalogue around clear categories, prominent search and practical delivery information. Account and reorder flows help returning customers get straight to what they need.",
    ],
    services: ["Ecommerce design", "WooCommerce development", "Trade UX"],
    next: "greyhound",
  },
  greyhound: {
    name: "Greyhound Extreme",
    category: "Ecommerce · Irish brand",
    url: "https://greyhoundextreme.com",
    intro: "A specialist brand, thoughtfully presented.",
    year: "2024",
    surface: "#291d1d",
    hero: {
      src: "/case-thumbs/greyhound.png",
      alt: "Greyhound Extreme online store",
      caption: "The products and the story behind them.",
    },
    description: [
      "A website and online store for an Irish business creating herbal products for greyhounds.",
      "We gave the brand’s story and product information room to breathe, supported by a straightforward shopping experience and clear ways to ask for advice.",
    ],
    services: ["Web design", "Ecommerce design", "Shopify development"],
    next: "thehenie",
  },
  thehenie: {
    name: "TheHen.ie",
    category: "Group travel marketplace · Booking platform",
    url: "https://thehen.ie",
    intro: "A group travel marketplace built around the whole weekend.",
    year: "2024 — 2026",
    surface: "#292519",
    categories: ["websites", "apps"],
    hero: {
      src: "/projects/thehenie/imac-dark.webp",
      alt: "The rebuilt TheHen.ie homepage on an iMac resting on dark granite rocks in space",
      width: 1264,
      height: 843,
      caption: "The rebuilt TheHen.ie, presented on iMac.",
      kind: "website",
    },
    description: [
      "We rebuilt TheHen.ie’s WordPress site as a group travel marketplace, weekend planner and booking operations platform. An organiser can discover a town, compare real stays and activities, and build a weekend around her group.",
      "Behind it sits a package builder, structured pricing for 25 package guides across 23 towns, a purpose-built CRM, a supplier portal, private organiser and group portals, and a live games library guests can play on the day.",
      "We audited 221 published WordPress records and mapped 470 permanent redirects so the existing content and search footprint came with it. In an October lab audit, three public pages scored 95–96 for mobile performance and 100 for accessibility, best practices and SEO.",
    ],
    services: [
      "Product design",
      "Marketplace & booking platform",
      "CRM & supplier portal",
      "Package pricing engine",
      "WordPress migration & redirects",
    ],
    gallery: [
      { src: "/projects/thehenie/homepage.webp", alt: "After: rebuilt TheHen.ie homepage with town picker", caption: "After — the new homepage starts with where you’re off to.", width: 1920, height: 1008, kind: "website" },
      { src: "/projects/thehenie/galway-town.webp", alt: "After: Galway hen party destination guide", caption: "After — destination guides with stays, activities, itineraries and local transport.", width: 1920, height: 1200, kind: "website" },
      { src: "/projects/thehenie/activities.webp", alt: "After: 51 hen party activities with filters", caption: "After — 51 activities, filtered by town, vibe and setting.", width: 1920, height: 1200, kind: "website" },
      { src: "/projects/thehenie/listings-grid.webp", alt: "After: accommodation listings grid", caption: "After — real stays, compared side by side.", width: 1442, height: 900, kind: "website" },
      { src: "/projects/thehenie/package-builder.webp", alt: "After: weekend package builder", caption: "After — the weekend builder carries every choice into the enquiry.", width: 1000, height: 624, kind: "website" },
      { src: "/projects/thehenie/mobile-home.webp", alt: "After: TheHen.ie homepage on mobile", caption: "After — the full homepage on a phone.", width: 444, height: 1920, fit: "contain", kind: "website" },
      { src: "/projects/thehenie/mobile-county-galway.webp", alt: "After: TheHen.ie Galway listings on mobile", caption: "After — Galway stays and activities on a phone.", width: 266, height: 1920, fit: "contain", kind: "website" },
    ],
    next: "carlichauns",
  },
  carlichauns: {
    name: "Carlichauns",
    category: "Entertainment · Kids & family",
    url: "https://carlichauns.com",
    intro: "A little world with a big imagination.",
    year: "2024",
    surface: "#20271e",
    hero: {
      src: "/case-thumbs/carlichauns.png",
      alt: "Carlichauns entertainment website",
      caption: "An online home for the characters and their world.",
    },
    description: [
      "A playful website for an Irish entertainment brand spanning books, characters and a real-world adventure trail.",
      "We built the experience around the brand’s illustrations, with clear routes for families to explore and for partners to learn more.",
    ],
    services: ["Web design", "Web development", "Illustration integration"],
    next: "coil-carrier",
  },
  "coil-carrier": {
    name: "Coil Carrier",
    category: "Engineering · Product website",
    url: "https://coilcarrier.com",
    intro: "Complex engineering. A clear proposition.",
    year: "2024",
    surface: "#1b252e",
    hero: {
      src: "/case-thumbs/coil-carrier.png",
      alt: "Coil Carrier product website",
      caption: "A focused introduction to the product.",
    },
    description: [
      "A dedicated product website for Marmion Engineering’s reusable steel coil carriers.",
      "We brought specifications, use cases and frequently asked questions into a focused experience, giving buyers the information they need and a direct route to enquire.",
    ],
    services: ["Web design", "Product UX", "Web development"],
    next: "marmion",
  },
  marmion: {
    name: "Marmion Engineering",
    category: "Engineering · Manufacturing",
    url: "https://marmionengineering.ie",
    intro: "Built to show what they’re capable of.",
    year: "2024",
    surface: "#1e252b",
    hero: {
      src: "/case-thumbs/marmion.png",
      alt: "Marmion Engineering website",
      caption: "The team’s capabilities, products and services in one place.",
    },
    description: [
      "A website for an engineering business delivering custom steel fabrication in-house.",
      "We gave their capabilities a clear structure, connecting services and product lines under one consistent identity. Industrial imagery and direct enquiry routes keep the focus on the work.",
    ],
    services: ["Web design", "Content structure", "Web development"],
    next: "down-to-earth",
  },
  "down-to-earth": {
    name: "Down to Earth Electrical",
    category: "Electrical · Commercial & industrial",
    url: "https://downtoearthelectrical.com",
    intro: "A growing team, with a presence to match.",
    year: "2024",
    surface: "#1b2824",
    hero: {
      src: "/case-thumbs/down-to-earth.png",
      alt: "Down to Earth Electrical website",
      caption: "Specialist services, clearly communicated.",
    },
    description: [
      "A website for an electrical contractor working across Ireland, the UK and Germany.",
      "We brought their services, credentials and team together in a clear, confident design. Regional contact details make it easy for prospective clients to reach the right people.",
    ],
    services: ["Web design", "Content structure", "Web development"],
    next: "tafl",
  },
};

export type ProjectPlatform =
  "WordPress" | "WooCommerce" | "Lovable" | "Shopify";
export type ProjectResult = { value: string; label: string; source: string };
export type PortfolioProject = CaseData & {
  slug: string;
  platforms: ProjectPlatform[];
  categories: string[];
  results: ProjectResult[];
};

// Add only platforms and results confirmed by the project brief or the client.
// Percentage results require a source; omitted results never create placeholder claims.
const PROJECT_PLATFORMS: Partial<Record<string, ProjectPlatform[]>> = {
  tafl: ["Lovable"],
  roco9: ["WordPress"],
  "26-events": ["Lovable"],
  clubrovia: ["Lovable"],
  "global-tiles-bathrooms": ["Lovable"],
  greyhound: ["Shopify"],
  "nude-foods": ["Shopify"],
};
const PROJECT_RESULTS: Partial<Record<string, ProjectResult[]>> = {
  "global-tiles-bathrooms": [
    {
      value: "2,560",
      label: "Tile selections",
      source: "Shown in the catalogue design",
    },
    {
      value: "448",
      label: "Flooring selections",
      source: "Shown in the catalogue design",
    },
  ],
};

// Extend existing case studies without losing their artwork, galleries or outcomes.
// New briefs use editorial title covers until project imagery is supplied.
for (const [index, brief] of CLIENT_PORTFOLIO.entries()) {
  const existing = PROJECT_CASES[brief.slug];
  const categories = new Set(existing?.categories ?? []);
  if (brief.services.some((service) => /web design|wordpress/i.test(service)))
    categories.add("websites");
  if (
    brief.services.some((service) =>
      /\bapp\b|\bapplication|portal|ERP|tool/i.test(service),
    )
  )
    categories.add("apps");
  if (brief.services.some((service) => /brand|identity|logo/i.test(service)))
    categories.add("branding");
  if (
    brief.services.some((service) =>
      /marketing|sales|SEO|campaign|acquisition/i.test(service),
    )
  )
    categories.add("marketing");
  if (
    brief.services.some((service) =>
      /editorial|print|poster|apparel|bottle|brochure|livery|menu design/i.test(
        service,
      ),
    )
  )
    categories.add("print");
  if (brief.tools.includes("Shopify") || brief.slug === "catering-disposables")
    categories.add("commerce");
  PROJECT_CASES[brief.slug] = {
    ...existing,
    name: brief.name,
    ...(brief.agency ? { agency: brief.agency } : {}),
    ...(brief.url ? { url: brief.url } : {}),
    category:
      existing?.category ??
      (brief.collection === "platforms"
        ? "Platforms & growth"
        : "Identity & campaign"),
    intro: brief.intro,
    description: [
      ...new Set([
        brief.description,
        ...(brief.slug === "mckevitts" ? (existing?.description ?? []) : []),
      ]),
    ],
    services: [
      ...new Set([
        ...brief.services,
        ...(brief.slug === "mckevitts" ? (existing?.services ?? []) : []),
        ...(brief.slug === "roco9" ? ["Elementor One development"] : []),
      ]),
    ],
    collection: brief.collection,
    tools: brief.tools,
    categories: [...categories],
    surface:
      existing?.surface ??
      (brief.collection === "platforms" ? "#152324" : "#272322"),
    hero: existing?.hero ?? {
      src: `/projects/portfolio-covers/${brief.slug}.png`,
      alt: `${brief.name} — KAMROK project title cover`,
      caption: `${brief.collection === "platforms" ? "Platforms & growth" : "Identity & campaign"} / ${brief.name}`,
    },
    next: CLIENT_PORTFOLIO[(index + 1) % CLIENT_PORTFOLIO.length]!.slug,
  };
  PROJECT_PLATFORMS[brief.slug] = brief.tools.filter(
    (tool): tool is ProjectPlatform =>
      ["WordPress", "WooCommerce", "Lovable", "Shopify"].includes(tool),
  );
}

// Apply reviewed website captures while retaining the existing app and product galleries.
for (const [slug, capture] of Object.entries(PORTFOLIO_CAPTURES)) {
  const project = PROJECT_CASES[slug];
  if (!project) continue;
  project.hero = { ...capture.hero, kind: "website" };
  project.covers = { ...project.covers, websites: project.hero };
  project.category = capture.category;
  project.presentation = "screens";
  project.description = [...project.description, capture.description];
  if (capture.gallery.length)
    project.gallery = [
      ...capture.gallery.map((image) => ({
        ...image,
        kind: "website" as const,
      })),
      ...(project.gallery ?? []),
    ];
}

// Brand covers lead the portfolio; reviewed website captures remain available in the gallery.
for (const [slug, artwork] of Object.entries(BRAND_ARTWORK)) {
  const project = PROJECT_CASES[slug];
  if (!project) continue;
  const previousHero = project.hero;
  project.covers = {
    ...project.covers,
    designs: { ...artwork.hero, kind: "branding" },
    ...artwork.covers,
  };
  project.hero =
    (artwork.defaultCover && project.covers[artwork.defaultCover]) ||
    project.covers.designs!;
  if (artwork.story) project.story = artwork.story;
  if (artwork.groupGallery) project.groupGallery = true;
  if (artwork.category) project.category = artwork.category;
  project.presentation = "screens";
  const gallery = [
    ...(artwork.defaultCover && project.covers[artwork.defaultCover]
      ? [project.covers[artwork.defaultCover]!]
      : []),
    { ...artwork.hero, kind: "branding" as const },
    ...(artwork.gallery ?? []).map((image) => ({
      ...image,
      kind: image.kind ?? ("branding" as const),
    })),
    ...(previousHero.src.includes("/portfolio-covers/") ? [] : [previousHero]),
    ...(project.gallery ?? []),
  ];
  project.gallery = gallery.filter(
    (shot, index) =>
      shot.src !== project.hero.src &&
      gallery.findIndex((candidate) => candidate.src === shot.src) === index,
  );
}

// Device presentations lead these two projects after capture and brand merges.
for (const slug of ["epso", "clubrovia"]) {
  const project = PROJECT_CASES[slug];
  if (!project) continue;
  project.hero = {
    src: `/projects/${slug}/imac-dark.webp`,
    alt: `${project.name} homepage displayed on a graphite and chrome iMac against a dark studio background`,
    caption: `${project.name} — the homepage, presented on iMac.`,
    width: 1264,
    height: 848,
    kind: "website",
  };
  project.covers = { ...project.covers, websites: project.hero };
}

// TheHen.ie keeps the original WordPress design as the "before" to its rebuild.
{
  const hen = PROJECT_CASES["thehenie"]!;
  const before = [PORTFOLIO_CAPTURES["thehenie"]!.hero, ...PORTFOLIO_CAPTURES["thehenie"]!.gallery].map((shot) => ({
    ...shot,
    alt: `Before: ${shot.alt}`,
    caption: `Before — the original WordPress site: ${shot.caption.toLowerCase()}`,
  }));
  hen.hero = {
    src: "/projects/thehenie/imac-dark.webp",
    alt: "The rebuilt TheHen.ie homepage on an iMac resting on dark granite rocks in space",
    width: 1264,
    height: 843,
    caption: "The rebuilt TheHen.ie, presented on iMac.",
    kind: "website",
  };
  hen.covers = { ...hen.covers, websites: hen.hero };
  hen.gallery = [
    ...(hen.gallery ?? []).filter((shot) => shot.src.startsWith("/projects/thehenie/") && shot.src !== hen.hero.src),
    ...before,
  ];
}

export const CLIENT_BRAND_COUNT = CLIENT_PORTFOLIO.length;
for (const [slug, directory] of [
  ["epso", "epso"],
  ["clubrovia", "clubrovia"],
  ["forbek-machinery", "forbek"],
] as const) {
  const project = PROJECT_CASES[slug]!;
  project.heroPanorama = {
    src: `/projects/${directory}/hero-panorama.webp`,
    width: 1983,
    height: 793,
    alt: `${project.name} website on an iMac in a wide lunar landscape, with the original website screen`,
    caption: `${project.name} — the website in our lunar portfolio setting.`,
    kind: "website",
  };
}
PROJECT_CASES["clubrovia"]!.gallery = [
  ...(PROJECT_CASES["clubrovia"]!.gallery ?? []),
  PORTFOLIO_CAPTURES["clubrovia"]!.hero,
];
PROJECT_CASES["clubrovia"]!.brief =
  "Our own connected club-management platform: brand identity, product design, application development and the website that brings it to market.";
PROJECT_CASES["clubrovia"]!.chapters = buildClubroviaChapters(
  PROJECT_CASES["clubrovia"]!,
);
PROJECT_CASES["mckevitts"]!.chapters = buildMckevittsChapters(
  PROJECT_CASES["mckevitts"]!,
);
PROJECT_CASES["mckevitts"]!.brief =
  "A connected identity and website for a family-run hotel, restaurant and bar in the heart of Carlingford.";
PROJECT_CASES["thehenie"]!.brief =
  "A group travel marketplace, weekend planner and booking operations platform, rebuilt around the whole weekend.";
PROJECT_CASES["thehenie"]!.platformLabel =
  "Marketplace, planning kit & booking platform";
PROJECT_CASES["thehenie"]!.chapters = buildThehenieChapters(
  PROJECT_CASES["thehenie"]!,
);
PROJECT_CASES["thehenie"]!.beforeAfter = {
  before: {
    ...PORTFOLIO_CAPTURES["thehenie"]!.hero,
    alt: "Before: the original TheHen.ie WordPress homepage",
    caption: "The original WordPress homepage: packages and destinations to browse.",
  },
  after: {
    src: "/projects/thehenie/homepage.webp",
    alt: "After: the rebuilt TheHen.ie homepage with the town picker",
    caption: "The rebuilt homepage, starting with where the group is off to.",
    width: 1920,
    height: 1008,
    kind: "website",
  },
  note: "Same towns, same business, a much shorter route from idea to enquiry. Drag the handle to see where the group-starting journey began.",
};
// Covers change with browsing context; the case study always keeps the full project.
export const getProjectCover = (
  project: CaseData,
  context?: "websites" | "designs",
): ProjectImage => (context && project.covers?.[context]) || project.hero;
export const PORTFOLIO_DESCRIPTION = `Explore ${CLIENT_BRAND_COUNT} client brands: identity, campaigns, websites, ecommerce, ERP, apps and portals. Brand thinking and the platforms behind it, by KAMROK.`;

const projectOrder = [
  ...CLIENT_PORTFOLIO.map((brief) => brief.slug),
  ...Object.keys(PROJECT_CASES).filter(
    (slug) => !CLIENT_PORTFOLIO.some((brief) => brief.slug === slug),
  ),
];
export const PORTFOLIO_PROJECTS: PortfolioProject[] = projectOrder.map(
  (slug) => {
    const project = PROJECT_CASES[slug]!;
    const wordpress = project.services.some((service) =>
      /WordPress|WooCommerce/.test(service),
    );
    const commerce = project.services.some((service) =>
      /Ecommerce|WooCommerce/.test(service),
    );
    const platforms =
      PROJECT_PLATFORMS[slug] ??
      (wordpress
        ? ["WordPress" as const, ...(commerce ? ["WooCommerce" as const] : [])]
        : []);
    const categories = [
      ...(project.categories ?? [slug === "clubrovia" ? "apps" : "websites"]),
    ];
    if (commerce) categories.push("commerce");
    if (project.services.includes("Brand identity"))
      categories.push("branding");
    return {
      ...project,
      slug,
      platforms,
      categories,
      results: project.outcomes ?? PROJECT_RESULTS[slug] ?? [],
    };
  },
);
