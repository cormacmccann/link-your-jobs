import type { CaseChapter, CaseData, ProjectImage } from "./projects";

const pick = (images: ProjectImage[], needle: string) =>
  images.filter((image) => image.src.includes(needle));

/**
 * TheHen.ie is told as a product story: what an organiser sees, what the team
 * works in, and what the rebuild had to protect on the way through.
 */
export function buildThehenieChapters(project: CaseData): CaseChapter[] {
  const images = project.gallery ?? [];
  const guides = [
    ...pick(images, "/galway-town.webp"),
    ...pick(images, "/activities.webp"),
    ...pick(images, "/listings-grid.webp"),
  ];
  const phones = [
    ...pick(images, "/mobile-county-galway.webp"),
    ...pick(images, "/mobile-home.webp"),
  ];
  const builder = [
    ...pick(images, "/package-builder.webp"),
    ...pick(images, "/homepage.webp"),
  ];
  const original = pick(images, "/site-captures/thehenie/");

  return [
    {
      id: "decide",
      navLabel: "Choosing where to go",
      eyebrow: "01 / MAKING THE BIG DECISION",
      title: "Destination guides that help a group actually decide.",
      paragraphs: [
        "The marketplace brings together accommodation, activities and ready-made packages with the local information a group really needs before she commits. Carlingford, for example, carries local taxi contacts, shops, walks and attractions alongside its places to stay and things to do.",
        "We also audited location claims across 66 properties, keeping the honest difference between a sourced walk, a drive and a simple town-centre location. That matters when someone is working out whether eighteen people will need transport after dinner.",
      ],
      layout: "masonry",
      images: guides,
      supportingImages: phones,
      supportingLabel: "The same guides on a phone",
    },
    {
      id: "build",
      navLabel: "Building the weekend",
      eyebrow: "02 / BUILDING THE WEEKEND",
      title: "A package builder that understands group travel.",
      paragraphs: [
        "Customers can start from a town, a stay, an activity or a ready-made package. The builder carries those choices forward and guides the organiser through group size, dates, accommodation and activities. Someone who only knows the month can keep planning, and a group that hasn’t picked an activity can ask the team for ideas instead of stalling.",
        "The enquiry arrives with the actual plan attached, including where the customer started, so the first reply can address what she was trying to book rather than starting the conversation again from scratch.",
      ],
      layout: "masonry",
      images: builder,
    },
    {
      id: "pricing",
      navLabel: "Pricing",
      eyebrow: "03 / PRICING THAT MATCHES THE BUSINESS",
      title: "Twenty-five package guides, eighty-five variants, twenty-three towns.",
      paragraphs: [
        "We turned that catalogue into structured pricing rules. The system handles seasonal rates, room types, one- and two-night stays, group limits and activity supplements, and it prices the bundle once so an included activity or meal isn’t added twice.",
        "The team can manage rate changes by property and month. The customer sees the price per person sharing while the team works with the group figures it needs to approve a quote — the same numbers, each shown in the way that is useful to them.",
      ],
      images: [],
    },
    {
      id: "team",
      navLabel: "The team’s toolkit",
      eyebrow: "04 / BEHIND THE MARKETPLACE",
      title: "A purpose-built CRM and a supplier portal.",
      paragraphs: [
        "The planning team has an enquiry inbox, a stage board, assignments, follow-up tasks and conversation history. Staff can open an enquiry, see the original request, make routine field edits and convert it into a linked booking that brings together organiser and guest details, supplier confirmations, itinerary, files and payment records.",
        "Planners can also draft branded documents, import Word files or exportable Google Docs, and issue versioned agreements with optional or required signatures, so the next planner picks up the booking with its context intact.",
        "Approved suppliers can propose updates to their own listings, rates and weekend availability, and the team reviews those changes before they go public. Structured editors cover listings, package inclusions, amenities and photos, with content checks that flag missing information — a November catalogue pass took the live content-check queue from 61 records down to 3.",
      ],
      images: [],
    },
    {
      id: "group",
      navLabel: "Organiser & group tools",
      eyebrow: "05 / FOR THE ORGANISER AND THE GROUP",
      title: "Private tools for her, shareable tools for everyone.",
      paragraphs: [
        "Organisers can save a weekend and return through a private link. The booking portal adds planner messaging, itineraries, polls, checklists and documents, with separate access for the organiser and the wider group.",
        "The free planning kit solves the everyday jobs too: a budget planner, a timeline, an itinerary builder and ready-to-copy WhatsApp messages for agreeing a budget or chasing someone’s share.",
      ],
      images: [],
    },
    {
      id: "night",
      navLabel: "On the night",
      eyebrow: "06 / THE WEEKEND ITSELF",
      title: "A site guests can use at the party.",
      paragraphs: [
        "The live games library holds ten free games. A group can play on one phone or join a shared room from their own devices. The host can share the room on WhatsApp, put the game on a venue TV and switch games while everyone keeps the same link. Live rooms expire after 24 hours.",
        "We also built a private CSI case-file creator that turns a guest’s character details and photo into a downloadable PDF alongside a fictional cast.",
      ],
      images: [],
    },
    {
      id: "kept",
      navLabel: "What the rebuild kept",
      eyebrow: "07 / A REBUILD THAT PROTECTED WHAT WAS THERE",
      title: "221 published records audited. 470 permanent redirects mapped.",
      paragraphs: [
        "The old site had years of content and a search footprint behind it, so the rebuild carried it across deliberately. We audited 221 published WordPress records and mapped 470 permanent redirects in the current routing inventory.",
        "The rebuilt site serves readable page content, structured data and dated sitemaps, with responsive images, self-hosted fonts and on-demand media supporting the mobile experience. In an October production-build lab audit, three public pages scored 95–96 for mobile performance and 100 for accessibility, best practices and SEO.",
      ],
      layout: "masonry",
      images: original,
    },
  ];
}
