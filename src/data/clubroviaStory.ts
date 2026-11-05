import type { CaseChapter, CaseData } from "./projects";

export function buildClubroviaChapters(project: CaseData): CaseChapter[] {
  const images = project.gallery ?? [];
  const product = images.filter(
    (image) =>
      image.src.startsWith("/projects/clubrovia/") &&
      !image.src.includes("landing") &&
      !image.src.includes("imac"),
  );
  const website = images.filter(
    (image) =>
      image.src.includes("/site-captures/clubrovia/") ||
      image.src.endsWith("/landing.webp"),
  );
  return [
    {
      id: "idea",
      navLabel: "Why we built it",
      eyebrow: "01 / OUR OWN PRODUCT",
      title: "Start with the people keeping the club going.",
      paragraphs: [
        "Clubrovia began with a familiar problem: the work behind a club was spread across lists, payment records and conversations. Volunteers were joining the dots. Our starting point was to bring those jobs together and make the next step easier for the person doing them.",
        "This is a product we own and continue to develop. Cormac leads its technical and creative development, working alongside people with practical experience of running clubs. That relationship connects the design decisions to the everyday reality of committees, coaches and families.",
      ],
      images: [],
    },
    {
      id: "platform",
      navLabel: "The connected platform",
      eyebrow: "02 / DESIGNING THE WHOLE JOURNEY",
      title: "One club. Different jobs. Shared context.",
      paragraphs: [
        "We built the experience around the connections: a family registers, a payment is recorded, a team prepares for its next session. Membership, payments, messaging, facilities, fundraising, events and competitions need to make sense as parts of the same club.",
        "The interface gives each role a useful view. Committees need an overview; coaches need the session and the team; families need to know what happens next. Access suited to each role is part of that product design, alongside the navigation, forms and member records.",
      ],
      layout: "masonry",
      images: product,
    },
    {
      id: "identity",
      navLabel: "Brand & website",
      eyebrow: "03 / FROM THE FIRST VISIT TO EVERYDAY USE",
      title: "Make a complex product feel approachable.",
      paragraphs: [
        "Our work spans the identity, the public website and the application. The marketing needs to explain the value quickly, then the product needs to carry that promise through the detail. A consistent visual language connects the first introduction with the tools people return to.",
        "That meant thinking beyond individual screens. We shaped the information, the calls to action and the way people move between tasks. The supplied application captures show that work across administration, scheduling, membership and the family experience.",
      ],
      layout: "masonry",
      images: website,
    },
    {
      id: "ongoing",
      navLabel: "Still building",
      eyebrow: "04 / AN ONGOING PRODUCT JOURNEY",
      title: "A platform we keep taking forward.",
      paragraphs: [
        "Clubrovia is an ongoing commitment across product development, marketing and support. The live platform includes facility booking, tournaments and mobile gate check-ins, extending the same connected approach to more of club life.",
        "The community platform has no setup or monthly subscription fee; transaction fees apply when payments are collected. Keeping that distinction clear is part of explaining the product honestly. The aim remains simple: give the people behind a club more time for the club itself.",
      ],
      images: [],
    },
  ];
}
