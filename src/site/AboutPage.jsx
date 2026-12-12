import { Link } from "react-router-dom";
import { About } from "../components/About.jsx";
import { Sectors, Gallery } from "../components/Sections.jsx";
import { SiteFooter } from "./InnerPages.jsx";
import "./inner-pages.css";

export default function AboutPage() {
  return (
    <main className="ip">
      <section className="ip-hero">
        <nav className="ip-crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span> / About</span>
        </nav>
        <span className="ip-eyebrow">About</span>
        <h1>Who we are</h1>
        <p>
          Architecture, construction and interiors under one roof, built on
          quality and clear communication.
        </p>
      </section>

      <About />
      <Sectors />

      <SiteFooter />
    </main>
  );
}
