/* Shared content for the header and inner pages.
   Replace the placeholder text with your final copy. */

export const COMPANY = {
  name: "Line And Build",
  tagline: "From Foundation to Finishing Touches",
  address:
    "#37, 1st Stage, NTI Layout RMV Extension, Bhoopasandra, Sanjayanagara, Bangalore – 560094",
  phone: "+91 74117 50986",
  email: "design@linenbuild.com",
};

/* One entry per service. The same page template is used for all three. */
export const SERVICE_PAGES = [
  {
    slug: "architecture",
    title: "Architecture",
    eyebrow: "Service 01",
    lead: "Designs that start with how you live, work and build.",
    heading: "Design for the site, the budget and the people who use it.",
    intro:
      "From the first sketch to approved drawings, our architects design homes, workplaces and commercial buildings that suit the site and the way the space will be used.",
    image: "/gallery/work-01.webp",
    chapterName: null, // null = show the first few projects
    points: [
      "Concept and space planning",
      "Design development and 3D visualisation",
      "Approvals and working drawings",
      "Coordination with construction and interiors",
    ],
    scope: [
      { title: "Concept design", text: "Early layouts and massing options that suit the plot and brief." },
      { title: "Planning & approvals", text: "Drawings prepared for statutory submissions and approvals." },
      { title: "Working drawings", text: "Complete drawings and details ready for the construction team." },
    ],
  },
  {
    slug: "construction",
    title: "Construction",
    eyebrow: "Service 02",
    lead: "Residential and commercial construction, built stage by stage.",
    heading: "Built to plan, checked at every stage.",
    intro:
      "We build homes and commercial spaces from foundation to finish, with a clear schedule, daily site supervision and quality checks at each stage.",
    image: "/gallery/work-01.webp",
    chapterName: "Construction",
    points: [
      "Foundation and structure",
      "Masonry, slabs and finishing",
      "Site supervision and quality checks",
      "Handover and aftercare",
    ],
    scope: [
      { title: "Foundation & structure", text: "Excavation, foundation and structural work built to the approved drawings." },
      { title: "Walls & slabs", text: "Masonry, slabs and the stages that shape the building." },
      { title: "Finishing & handover", text: "Plaster, paint, fittings and a final check before handover." },
    ],
  },
  {
    slug: "interiors",
    title: "Interiors",
    eyebrow: "Service 03",
    lead: "Residential, commercial and corporate interiors designed around daily use.",
    heading: "Spaces that work as well as they look.",
    intro:
      "Our interior team plans each room around how it is used, then delivers furniture, joinery, lighting and finishes as one turnkey package.",
    image: "/gallery/work-01.webp",
    chapterName: "Interiors",
    points: [
      "Space planning and layouts",
      "Custom furniture and joinery",
      "Lighting, materials and finishes",
      "Turnkey execution",
    ],
    scope: [
      { title: "Space planning", text: "Layouts that match how the space is used every day." },
      { title: "Joinery & furniture", text: "Custom pieces made to fit the room and the brief." },
      { title: "Lighting & finishes", text: "Materials, colours and lighting chosen to work together." },
    ],
  },
];

/* Placeholder clients: replace with your real client names. */
export const CLIENTS = [
  { name: "Client 1", sector: "Residential", service: "Construction" },
  { name: "Client 2", sector: "Commercial", service: "Construction" },
  { name: "Client 3", sector: "Corporate", service: "Interiors" },
  { name: "Client 4", sector: "Residential", service: "Interiors" },
];

/* Placeholder roles: keep only the roles you have open. */
export const ROLES = [
  { title: "Architect", type: "Full-time", location: "Bengaluru" },
  { title: "Site Engineer", type: "Full-time", location: "Bengaluru" },
  { title: "Interior Designer", type: "Full-time", location: "Bengaluru" },
  { title: "Project Coordinator", type: "Full-time", location: "Bengaluru" },
];
