import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { COMPANY, SERVICE_PAGES } from "./siteData.js";
import {
  WORKS,
  WORK_CHAPTERS,
  workUrl,
  Footer,
} from "../components/Sections.jsx";
import { BackToTop } from "../components/BackToTop.jsx";
import {
  BRANDS as CLIENT_LOGOS,
  LOGO_FOLDER,
} from "../components/BrandPartners.jsx";
import "./inner-pages.css";

const tel = (n) => "tel:" + n.replace(/\s/g, "");

/* Hero banners. Only pages listed here show an image. */
export const HERO_IMAGES = {
  clients: "/about/clients-hero-banner.png",
  careers: "/about/careers-hero-banner.png",
  contact: "/about/contact-hero-banner.png",
  projects: "/project/photo-1.png",
  about: "/about/About-hero-banner.png",
};

/* Project photos for the projects pages. type = "construction" or "interiors". */
export const PROJECT_PHOTOS = {
  completed: [
    { src: "/project/Completed/photo-1.png", type: "construction" },
    { src: "/project/Completed/photo-2.png", type: "construction" },
    { src: "/project/Completed/photo-3.png", type: "construction" },
    { src: "/project/Completed/photo-4.png", type: "interiors" },
    { src: "/project/Completed/photo-5.png", type: "interiors" },
    { src: "/project/Completed/photo-6.png", type: "interiors" },
  ],
  ongoing: [
    { src: "/project/ongoing/photo-1.png", type: "construction" },
    { src: "/project/ongoing/photo-2.png", type: "construction" },
    { src: "/project/ongoing/photo-3.png", type: "construction" },
    { src: "/project/ongoing/photo-4.png", type: "construction" },
    { src: "/project/ongoing/photo-5.png", type: "construction" },
    { src: "/project/ongoing/photo-6.png", type: "construction" },
  ],
};

/* The filter tabs shown above the photos */
const PROJECT_TABS = [
  { key: "construction", label: "Construction" },
  { key: "interiors", label: "Interiors" },
];

/* Jumps to the top of the page whenever the route changes */
export function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

/* ---------- shared pieces ---------- */

export function PageHero({ eyebrow, title, text, image, crumbs = [] }) {
  return (
    <section
      className={"ip-hero" + (image ? " ip-hero--img" : "")}
      style={
        image
          ? {
              backgroundImage: `linear-gradient(90deg, rgb(63 63 61 / 85%) 0%, rgb(63 63 61 / 45%) 100%), url("${image}")`,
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
  const [tab, setTab] = useState("construction");

  // go back to the Construction tab when switching between completed and ongoing
  useEffect(() => {
    setTab("construction");
  }, [status]);

  const list = PROJECT_PHOTOS[ongoing ? "ongoing" : "completed"];
  const photos = list.filter((p) => p.type === tab);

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
        image={HERO_IMAGES.projects}
        crumbs={["Projects", ongoing ? "Ongoing" : "Completed"]}
      />

      <section className="ip-section">
        <div className="ip-wrap">
          <div className="ip-ptabs" role="tablist" aria-label="Project type">
            {PROJECT_TABS.map((t) => (
              <button
                key={t.key}
                type="button"
                role="tab"
                aria-selected={tab === t.key}
                className={"ip-ptab" + (tab === t.key ? " on" : "")}
                onClick={() => setTab(t.key)}
              >
                {t.label}
              </button>
            ))}
          </div>

          {photos.length ? (
            <div className="ip-photo-grid">
              {photos.map((p, i) => (
                <figure key={p.src} className="ip-photo">
                  <img
                    src={p.src}
                    alt={`${ongoing ? "Ongoing" : "Completed"} ${tab} project ${i + 1}`}
                    loading="lazy"
                  />
                </figure>
              ))}
            </div>
          ) : (
            <p className="ip-empty">No {tab} photos yet.</p>
          )}
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}

/* ---------- clients: logo grid only ---------- */

export function ClientsPage() {
  return (
    <main className="ip">
      <PageHero
        eyebrow="Clients"
        title="Clients we build for"
        text="The homeowners, businesses and teams we have worked with."
        image={HERO_IMAGES.clients}
        crumbs={["Clients"]}
      />

      <section className="cl">
        <div className="cl-wrap">
          <div className="cl-grid">
            {CLIENT_LOGOS.map((b) => (
              <figure className="cl-item" key={b.name}>
                <div className="cl-logo">
                  <img src={LOGO_FOLDER + b.logo} alt={b.name} loading="lazy" />
                </div>
                <figcaption>{b.name}</figcaption>
              </figure>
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
        image={HERO_IMAGES.careers}
        crumbs={["Careers"]}
      />

      <section className="ci">
        <div className="ci-wrap">
          <div className="ci-grid">
            <div className="ci-copy">
              <SectionTitle
                eyebrow="About working here"
                title="Careers at Line And Build"
              />
              <p className="ci-body">
                Line And Build believes the right environment and the right
                opportunities help people do their best work. Our team across
                architecture, construction and interiors learns from every
                project, takes ownership of its part, and grows with the studio.
              </p>
              <p className="ci-body">
                Our success is driven by our people. We are always looking for
                architects, engineers, designers and site professionals who want
                a challenging career, enjoy solving real problems on real sites,
                and care about quality from the first drawing to the final
                finishing touch.
              </p>
              <p className="ci-body">
                We value ideas, teamwork, personal safety and clear
                communication with our clients. Our culture is customer-focused,
                honest about progress and costs, and respectful of everyone on
                site and in the studio.
              </p>
              <p className="ci-body">
                If you want to be part of this team, send your resume to{" "}
                <a className="ci-link" href={`mailto:${COMPANY.email}`}>
                  {COMPANY.email}
                </a>
                .
              </p>
            </div>

            <aside className="ci-card">
              <div className="ci-card-bar">
                <span className="ci-dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span>Careers · Inbox</span>
              </div>

              <div className="ci-mail">
                <div className="ci-mail-from">
                  <span className="ci-avatar" aria-hidden="true">
                    LB
                  </span>
                  <div>
                    <b>Your name</b>
                    <small>you@example.com</small>
                  </div>
                </div>

                <p className="ci-to">
                  To: <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
                </p>
                <h3>Application for a role at Line And Build</h3>
                <p className="ci-hint">
                  Attach your resume and a short note about the projects you are
                  most proud of.
                </p>
                <a
                  className="ci-btn"
                  href={`mailto:${COMPANY.email}?subject=${encodeURIComponent(
                    "Career application: Line And Build",
                  )}`}
                >
                  Send your resume →
                </a>
              </div>

              <div className="ci-foot">
                Prefer to talk? <a href={tel(COMPANY.phone)}>{COMPANY.phone}</a>
              </div>
            </aside>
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
