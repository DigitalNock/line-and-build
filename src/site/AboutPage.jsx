import { About } from "../components/About.jsx";
import { Sectors } from "../components/Sections.jsx";
import { SiteFooter, PageHero, HERO_IMAGES } from "./InnerPages.jsx";
import "./inner-pages.css";

export default function AboutPage() {
  return (
    <main className="ip">
      <PageHero
        eyebrow="About"
        title="Who we are"
        text="Architecture, construction and interiors under one roof, built on quality and clear communication."
        image={HERO_IMAGES.about}
        crumbs={["About"]}
      />

      <About />
      <Sectors />
      <SiteFooter />
    </main>
  );
}
