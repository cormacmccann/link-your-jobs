import type { CaseData } from "./projects";

export const FORBEK_CASE: CaseData = {
  name: "Forbek Machinery",
  category: "Engineering · Machinery website",
  url: "https://forbekmachinery.com/",
  intro: "A clearer picture of roadside cleaning, automated.",
  brief:
    "A machinery-led website that brings the technology, safety and sustainability story into one direct introduction.",
  platformLabel: "Website design & development",
  surface: "#071f25",
  collection: "platforms",
  categories: ["websites"],
  presentation: "screens",
  services: [
    "Web design",
    "Web development",
    "Content structure",
    "Product presentation",
  ],
  description: [
    "A website for Forbek Machinery, introducing its automated roadside litter-clearance technology through strong product imagery, a focused message and clear routes into the machine, its operation and enquiries.",
  ],
  hero: {
    src: "/projects/forbek/imac-dark.webp",
    alt: "Forbek Machinery website displayed on an iMac on a lunar landscape",
    caption:
      "Forbek Machinery — the website, presented in the KAMROK lunar setting.",
    width: 1264,
    height: 848,
    kind: "website",
  },
  chapters: [
    {
      id: "website",
      navLabel: "The website",
      eyebrow: "01 / SHOW THE MACHINE. EXPLAIN THE PURPOSE.",
      title: "Engineering with a clear story to tell.",
      paragraphs: [
        "The website leads with the machine in its working environment. Dark teal, a strong green diagonal and yellow actions give the page a distinct industrial character, while the headline makes the subject clear from the first view.",
        "Technology, safety and sustainability provide routes into the offer. Product imagery and the machine-in-action content support the explanation, with an enquiry route kept close at hand. The visual presentation serves the practical job of helping people understand what Forbek does.",
      ],
      images: [
        {
          src: "/projects/forbek/homepage.webp",
          alt: "Forbek homepage with roadside-cleaning machinery, green graphics and technology, safety and sustainability navigation",
          caption:
            "The supplied homepage design, with the machine and its purpose at the centre.",
          width: 1440,
          height: 900,
          kind: "website",
        },
      ],
    },
  ],
  next: "epso",
};
