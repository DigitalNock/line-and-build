import { useEffect, useRef } from "react";
import { Link, NavLink, useNavigate, useParams } from "react-router-dom";
import gsap from "gsap";
import { SERVICE_PAGES } from "./siteData.js";
import { WORKS, workUrl, Footer } from "../components/Sections.jsx";
import { openConsult } from "../components/ConsultModal.jsx";
import { BackToTop } from "../components/BackToTop.jsx";
import "./service-page.css";

// shared process steps for every service page (edit the text as you like)
const PROCESS = [
  {
    t: "Visit & measure",
    d: "We study your site, your brief and the conditions that shape the design.",
  },
  {
    t: "Design & estimate",
    d: "Drawings, material options and a clear, itemised estimate before work begins.",
  },
  {
    t: "Build with checks",
    d: "Supervised execution, with a quality check at every stage of the work.",
  },
  {
    t: "Handover & care",
    d: "Final walkthrough, handover documents and support after the project is complete.",
  },
];

// accepts a plain string or an object with title/text
const txt = (x) => (typeof x === "string" ? x : (x?.title ?? x?.text ?? ""));

export default function ServicePage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const pinRef = useRef(null);
  const galleryRef = useRef(null);

  const s = SERVICE_PAGES.find((p) => p.slug === slug);

  // pinned process: each stage fades in while you scroll
  useEffect(() => {
    if (!s || !pinRef.current) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 901px)", () => {
      const steps = gsap.utils.toArray(
        pinRef.current.querySelectorAll(".sp-step"),
      );
      const bar = pinRef.current.querySelector(".sp-progress-fill");

      gsap.set(steps, { autoAlpha: 0, y: 30 });
      gsap.set(steps[0], { autoAlpha: 1, y: 0 });
      gsap.set(bar, { scaleX: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pinRef.current,
          start: "top top",
          end: "+=2400",
          pin: true,
          scrub: true,
          invalidateOnRefresh: true,
        },
      });

      steps.forEach((el, i) => {
        if (i === 0) return;
        tl.to(
          steps[i - 1],
          { autoAlpha: 0, y: -30, duration: 1 },
          i - 1,
        ).fromTo(
          el,
          { autoAlpha: 0, y: 30 },
          { autoAlpha: 1, y: 0, duration: 1 },
          i - 0.5,
        );
      });

      tl.to(bar, { scaleX: 1, duration: steps.length - 1, ease: "none" }, 0);
    });
    return () => mm.revert();
  }, [slug, s]);

  // gallery: tiles rise in as you scroll and photos drift slightly
  useEffect(() => {
    if (!s || !galleryRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".sp-g-item", {
        y: 80,
        autoAlpha: 0,
        duration: 1.1,
        ease: "power3.out",
        stagger: 0.15,
        scrollTrigger: { trigger: galleryRef.current, start: "top 80%" },
      });
      gsap.utils.toArray(".sp-g-img img").forEach((img) =>
        gsap.fromTo(
          img,
          { yPercent: -8 },
          {
            yPercent: 8,
            ease: "none",
            scrollTrigger: {
              trigger: img,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        ),
      );
    }, galleryRef.current);
    return () => ctx.revert();
  }, [slug, s]);

  // footer links: "#top" scrolls up, anything else goes home and scrolls to that id
  const onNav = (id) => {
    if (id === "#top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    navigate("/");
    setTimeout(
      () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }),
      500,
    );
  };

  if (!s) {
    return (
      <main className="sp sp-missing">
        <h1>Service not found</h1>
        <Link to="/">Back to home</Link>
      </main>
    );
  }

  const n = SERVICE_PAGES.length;
  const idx = SERVICE_PAGES.indexOf(s);
  const prev = SERVICE_PAGES[(idx - 1 + n) % n];
  const next = SERVICE_PAGES[(idx + 1) % n];

  const chapterKey = s.chapterName ? s.chapterName.toLowerCase() : null;
  const related = (
    chapterKey ? WORKS.filter((w) => w.chapter === chapterKey) : WORKS
  ).slice(0, 6);

  return (
    <main className="sp">
      <section
        className="sp-hero"
        style={{
          backgroundImage: `linear-gradient(90deg, rgb(63 63 61 / 69%) 0%, rgb(63 63 61 / 25%) 100%), url("${s.innerImage}")`,
        }}
      >
        <nav className="sp-crumbs">
          <Link to="/">Home</Link> <span>/</span> <span>Services</span>{" "}
          <span>/</span> <span>{s.title}</span>
        </nav>

        <h1>{s.heading}</h1>
        <p className="sp-eyebrow">asdgggafdfdsf</p>
      </section>

      <div className="sp-body">
        <aside className="sp-side">
          <p className="sp-side-label">All services</p>
          {SERVICE_PAGES.map((x) => (
            <NavLink
              key={x.slug}
              to={`/services/${x.slug}`}
              className={({ isActive }) =>
                "sp-side-link" + (isActive ? " on" : "")
              }
            >
              {x.title}
              <span aria-hidden="true">→</span>
            </NavLink>
          ))}
          <div className="sp-help">
            <p>Need help choosing?</p>
            <strong>Talk to our team</strong>
            <button
              type="button"
              className="sp-btn"
              onClick={() => openConsult()}
            >
              Book a consultation
            </button>
          </div>
        </aside>

        <div className="sp-main">
          <figure className="sp-figure">
            <img src={s.image} alt={s.title} />
          </figure>
          <section className="sp-block">
            <h2>Overview</h2>
            <p>{s.intro}</p>
          </section>

          <section className="sp-block">
            <h2>What we offer</h2>
            <ul className="sp-points">
              {(s.points || []).map((p, i) => (
                <li key={i}>
                  <span className="sp-tick" aria-hidden="true">
                    ✓
                  </span>
                  {txt(p)}
                </li>
              ))}
            </ul>
          </section>

          {(s.gallery || []).length > 0 && (
            <section className="sp-block sp-gallery" ref={galleryRef}>
              <h2>Selected work</h2>
              <div className="sp-g-grid">
                {s.gallery.map((src, i) => (
                  <figure key={src} className="sp-g-item">
                    <div className="sp-g-img">
                      <img
                        src={src}
                        alt={`${s.title} project ${i + 1}`}
                        loading="lazy"
                      />
                    </div>
                    <span className="sp-g-num">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="sp-g-arrow" aria-hidden="true">
                      →
                    </span>
                    <figcaption>{s.title}</figcaption>
                  </figure>
                ))}
              </div>
            </section>
          )}
          <section className="sp-block">
            <h2>Where it's used</h2>
            <div className="sp-chips">
              {(s.scope || []).map((c, i) => (
                <span key={i} className="sp-chip">
                  {txt(c)}
                </span>
              ))}
            </div>
          </section>
        </div>
      </div>

      <nav className="sp-pn">
        <Link to={`/services/${prev.slug}`}>
          <small>Previous</small>
          {prev.title}
        </Link>
        <Link to={`/services/${next.slug}`} className="next">
          <small>Next</small>
          {next.title}
        </Link>
      </nav>

      <Footer onNav={onNav} />
      <BackToTop onNav={onNav} />
    </main>
  );
}
