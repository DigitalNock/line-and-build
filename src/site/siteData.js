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
      "From the first sketch to approved drawings, our architects design homes, workplaces and commercial buildings around the way the space will actually be used. We start by studying the plot, its orientation, the local building rules and your budget, then develop concepts, 3D visualisations and working drawings that the construction team can follow on site. Because our architects work alongside our construction and interior teams, the design stays practical to build and finish, and the decisions made on paper hold up once work begins.",
    image: "/services/service-architecture/overview-banner.png",
    innerImage: "/services/service-architecture/hero-banner.png",
    gallery: [
      "/services/service-architecture/photo-1.png",
      "/services/service-architecture/photo-2.png",
      "/services/service-architecture/photo-3.png",
      "/services/service-architecture/photo-4.png",
      "/services/service-architecture/photo-5.png",
      "/services/service-architecture/photo-6.png",
    ],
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
      "We build homes, villas and commercial spaces from foundation to finishing touches, with one team responsible for the whole job. Every project starts with a clear schedule and regular site supervision, and the quality of each stage is checked before the next one begins, from excavation and structure through masonry, plaster and final fittings. You get one point of contact, transparent progress updates and a structured handover once the building is complete.",
    image: "/services/service-construction/overview-banner.png",
    innerImage: "/services/service-construction/hero-banner.png",
    gallery: [
      "/services/service-construction/photo-1.png",
      "/services/service-construction/photo-2.png",
      "/services/service-construction/photo-3.png",
      "/services/service-construction/photo-4.png",
      "/services/service-construction/photo-5.png",
      "/services/service-construction/photo-6.png",
    ],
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
      "Our interior team plans each room around how it is used, whether it is a family home, an office or a retail space. We bring together space planning, custom furniture and joinery, lighting, materials and finishes, so every element is chosen to work with the others. Because the interiors are delivered as one turnkey package, the design you approve is the one that gets built, with one team coordinating the carpentry, electrical and finishing work.",
    image: "/services/service-interior/overview-banner.png",
    innerImage: "/services/service-interior/hero-banner.png",
    gallery: [
      "/services/service-interior/photo-1.png",
      "/services/service-interior/photo-2.png",
      "/services/service-interior/photo-3.png",
      "/services/service-interior/photo-4.png",
      "/services/service-interior/photo-5.png",
      "/services/service-interior/photo-6.png",
    ],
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