import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { COMPANY, SERVICE_PAGES, CLIENTS, ROLES } from "./siteData.js";
import {
  WORKS,
  WORK_CHAPTERS,
  workUrl,
  Footer,
} from "../components/Sections.jsx";
import { BackToTop } from "../components/BackToTop.jsx";
import "./inner-pages.css";

/* Jumps to the top of the page whenever the route changes */
export function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

/* ---------- shared pieces ---------- */

function PageHero({ eyebrow, title, text, image, crumbs = [] }) {
  return (
    <section
      className="ip-hero"
      style={
        image
          ? {
              backgroundImage: `linear-gradient(rgba(30,30,28,.72), rgba(30,30,28,.92)), url("${image}")`,
            }
          : undefined
      }
    >
      <nav className="ip-crumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        {crumbs.map((c) => (
          <span key={c}> / {c}</span>
        ))}
      </nav>
      <span className="ip-eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      {text && <p>{text}</p>}
    </section>
  );
}

function SectionTitle({ eyebrow, title }) {
  return (
    <div className="ip-st">
      <small>{eyebrow}</small>
      <h2>{title}</h2>
    </div>
  );
}

function ProjectGrid({ items, empty = "No projects to show yet." }) {
  if (!items.length) return <p className="ip-empty">{empty}</p>;
  return (
    <div className="ip-grid">
      {items.map((p) => (
        <article className="ip-proj" key={p.img}>
          <div
            className="ip-proj-img"
            style={{ backgroundImage: `url("${workUrl(p.img)}")` }}
            role="img"
            aria-label={p.title}
          />
          <span className="ip-tag">
            {p.type} · {p.kind}
          </span>
          <h3>{p.title}</h3>
        </article>
      ))}
    </div>
  );
}

function CtaBand() {
  return (
    <section className="ip-cta">
      <h2>Ready to build something lasting?</h2>
      <Link to="/contact" className="ip-btn">
        Contact us
      </Link>
    </section>
  );
}

export function SiteFooter() {
  const navigate = useNavigate();

  // footer links that point to sections on the home page
  const onNav = (hash) => {
    if (hash === "#top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    navigate("/");
    setTimeout(
      () =>
        document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" }),
      500,
    );
  };

  return (
    <>
      <Footer onNav={onNav} />
      <BackToTop onNav={onNav} />
    </>
  );
}

/* ---------- services (one template for all three) ---------- */

export function ServicePage() {
  const { slug } = useParams();
  const service = SERVICE_PAGES.find((s) => s.slug === slug);
  if (!service) return <NotFound />;

  const chapter = WORK_CHAPTERS.find((c) => c.name === service.chapterName);
  const related = chapter
    ? WORKS.filter((p) => p.chapter === chapter.key).slice(0, 6)
    : WORKS.slice(0, 6);

  return (
    <main className="ip">
      <PageHero
        eyebrow={service.eyebrow}
        title={service.title}
        text={service.lead}
        image={service.image}
        crumbs={["Services", service.title]}
      />

      <section className="ip-section">
        <div className="ip-wrap ip-split">
          <div>
            <SectionTitle eyebrow="Overview" title={service.heading} />
            <p className="ip-body">{service.intro}</p>
          </div>
          <ul className="ip-points">
            {service.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ip-section ip-dark">
        <div className="ip-wrap">
          <SectionTitle eyebrow="What's included" title="Scope of work" />
          <div className="ip-cards">
            {service.scope.map((s, i) => (
              <article className="ip-card" key={s.title}>
                <span className="ip-card-no">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ip-section">
        <div className="ip-wrap">
          <SectionTitle eyebrow="Selected work" title="Projects" />
          <ProjectGrid items={related} />
          <Link to="/projects/completed" className="ip-link">
            View all projects →
          </Link>
        </div>
      </section>

      <section className="ip-section ip-alt">
        <div className="ip-wrap">
          <SectionTitle eyebrow="Our services" title="Explore more" />
          <div className="ip-cards">
            {SERVICE_PAGES.filter((s) => s.slug !== slug).map((s) => (
              <Link
                key={s.slug}
                to={`/services/${s.slug}`}
                className="ip-card ip-card-link"
              >
                <h3>{s.title}</h3>
                <p>{s.lead}</p>
                <span className="ip-link">Read more →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}

/* ---------- projects: completed and ongoing ---------- */

export function ProjectsPage({ status }) {
  const ongoing = status === "ongoing";
  const items = WORKS.filter((p) =>
    ongoing ? p.kind === "On Site" : p.kind === "Completed",
  );

  return (
    <main className="ip">
      <PageHero
        eyebrow="Projects"
        title={ongoing ? "Ongoing projects" : "Completed projects"}
        text={
          ongoing
            ? "Projects currently under construction."
            : "A selection of projects we have completed."
        }
        image="/gallery/work-05.webp"
        crumbs={["Projects", ongoing ? "Ongoing" : "Completed"]}
      />

      <section className="ip-section">
        <div className="ip-wrap">
          <ProjectGrid
            items={items}
            empty={
              ongoing
                ? "No ongoing projects to show yet."
                : "No completed projects to show yet."
            }
          />
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}

/* ---------- clients ---------- */

export function ClientsPage() {
  return (
    <main className="ip">
      <PageHero
        eyebrow="Clients"
        title="Clients we build for"
        text="The homeowners, businesses and teams we have worked with."
        crumbs={["Clients"]}
      />
      <section className="ip-section">
        <div className="ip-wrap">
          <SectionTitle eyebrow="Our clients" title="Who we work with" />
          <div className="ip-cards">
            {CLIENTS.map((c, i) => (
              <article className="ip-card" key={i}>
                <span className="ip-card-no">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3>{c.name}</h3>
                <p>
                  {c.sector} · {c.service}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}

/* ---------- careers ---------- */

export function CareersPage() {
  return (
    <main className="ip">
      <PageHero
        eyebrow="Careers"
        title="Build your career with us"
        text="Join a team that designs, builds and finishes spaces across Bengaluru."
        crumbs={["Careers"]}
      />
      <section className="ip-section">
        <div className="ip-wrap">
          <SectionTitle eyebrow="Open roles" title="Current openings" />
          <div className="ip-roles">
            {ROLES.map((r) => (
              <article className="ip-role" key={r.title}>
                <div>
                  <h3>{r.title}</h3>
                  <p>
                    {r.type} · {r.location}
                  </p>
                </div>
                <a
                  className="ip-btn"
                  href={`mailto:${COMPANY.email}?subject=${encodeURIComponent(
                    "Application: " + r.title,
                  )}`}
                >
                  Apply
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}

/* ---------- 404 ---------- */

export function NotFound() {
  return (
    <main className="ip">
      <PageHero
        eyebrow="404"
        title="Page not found"
        text="The page you are looking for does not exist."
      />
      <section className="ip-section">
        <div className="ip-wrap">
          <Link to="/" className="ip-btn">
            Back to home
          </Link>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
