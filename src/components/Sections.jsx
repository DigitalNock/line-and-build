import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Heading } from "./Words.jsx";
import { frameUrl } from "./SequenceStory.jsx";
import "./sections-brand.css";
import "./gallery.css";
import "./contact.css";
import "./whatwebuild.css";
import { openConsult } from "./ConsultModal.jsx";

/* =====================================================================
   LINE AND BUILD — company details (edit here, used across the site)
   ===================================================================== */
export const COMPANY = {
  name: "Line And Build",
  tagline: "From Foundation to Finishing Touches",
  logo: "brand/logo.png", // dark logo for light backgrounds
  logoLight: "brand/logo.png", // light logo for dark backgrounds
  architects: [
    { name: "Ar. Mohammed Inayath", phone: "+91 74119 31018" },
    { name: "Ar. Sunil Kumar Rathor", phone: "+91 74111 83117" },
  ],
  address:
    "#37, 1st Stage, NTI Layout RMV Extension, Bhoopasandra, Sanjayanagara, Bangalore – 560094",
  phone: "+91 74117 50986",
  email: "design@linenbuild.com", // as printed on the card — check spelling
  web: "www.lineandbuild.com",
};
const tel = (n) => "tel:" + n.replace(/\s/g, "");

/* Client's services */
/* Client's services: images live in public/services/ */
const svcImg = (name) => `services/${encodeURIComponent(name)}`;

export const SERVICES = [
  {
    key: "architecture",
    title: "Architecture",
    lead: "All sorts of design",
    text: "From the first concept sketch to complete working drawings, we design spaces that are practical to build and a pleasure to live and work in.",
    items: [
      "Residential design",
      "Commercial design",
      "Planning & layouts",
      "Elevations & façades",
    ],
    img: svcImg("architecture.jpg"),
  },
  {
    key: "construction",
    title: "Construction",
    lead: "Residential & commercial",
    text: "Our own site teams build homes and commercial spaces from foundation to finish, with quality checks at every stage.",
    items: [
      "Residential construction",
      "Commercial construction",
      "Foundation to finish",
      "Quality supervision",
    ],
    img: svcImg("construction.jpg"),
  },
  {
    key: "interiors",
    title: "Interiors",
    lead: "Residential · commercial · corporate",
    text: "Interiors planned, designed and executed in-house, so the finished space matches the drawing, down to the last detail.",
    items: [
      "Residential interiors",
      "Commercial interiors",
      "Corporate interiors",
      "Turnkey execution",
    ],
    img: svcImg("interiors.jpg"),
  },
];
/* gallery images live in public/gallery/ (file name = title + .png) */
const WORK_CHAPTERS = [
  {
    key: "construction",
    no: "01",
    name: "Construction",
    note: "From the first columns to the finished façade: our sites at work.",
  },
  {
    key: "interiors",
    no: "02",
    name: "Interiors",
    note: "Spaces as we designed them, and as they were delivered.",
  },
];

const WORKS = [
  /* ---- CONSTRUCTION ---- */
  {
    img: "work-01.webp",
    w: 510,
    h: 569,
    chapter: "construction",
    title: "Sculpted concrete villa",
    type: "Residential",
    kind: "On Site",
  },
  {
    img: "work-02.webp",
    w: 495,
    h: 555,
    chapter: "construction",
    title: "Villa with circular cut-outs",
    type: "Residential",
    kind: "On Site",
  },
  {
    img: "work-03.webp",
    w: 416,
    h: 555,
    chapter: "construction",
    title: "Wood-clad façade",
    type: "Residential",
    kind: "On Site",
  },
  {
    img: "work-04.webp",
    w: 825,
    h: 1100,
    chapter: "construction",
    title: "Exposed concrete shell",
    type: "Residential",
    kind: "On Site",
  },
  {
    img: "work-05.webp",
    w: 825,
    h: 1100,
    chapter: "construction",
    title: "Textured façade",
    type: "Residential",
    kind: "On Site",
  },
  {
    img: "work-06.webp",
    w: 619,
    h: 1100,
    chapter: "construction",
    title: "Mixed-use building",
    type: "Commercial",
    kind: "On Site",
  },
  {
    img: "work-07.webp",
    w: 533,
    h: 569,
    chapter: "construction",
    title: "Porthole-window residence",
    type: "Residential",
    kind: "On Site",
  },
  {
    img: "work-08.webp",
    w: 619,
    h: 1100,
    chapter: "construction",
    title: "Villa in RCC frame",
    type: "Residential",
    kind: "On Site",
  },
  {
    img: "work-09.webp",
    w: 1280,
    h: 960,
    chapter: "construction",
    title: "Steel stair & terrace",
    type: "Residential",
    kind: "On Site",
  },
  {
    img: "work-10.webp",
    w: 1280,
    h: 591,
    chapter: "construction",
    title: "Steel-roof commercial hall",
    type: "Commercial",
    kind: "On Site",
  },
  {
    img: "work-11.webp",
    w: 1280,
    h: 591,
    chapter: "construction",
    title: "Blockwork & columns",
    type: "Commercial",
    kind: "On Site",
  },
  {
    img: "work-12.webp",
    w: 319,
    h: 568,
    chapter: "construction",
    title: "Façade under scaffolding",
    type: "Residential",
    kind: "On Site",
  },
  {
    img: "work-13.webp",
    w: 1280,
    h: 591,
    chapter: "construction",
    title: "Columns & steel deck",
    type: "Commercial",
    kind: "On Site",
  },
  {
    img: "work-14.webp",
    w: 1650,
    h: 1100,
    chapter: "construction",
    title: "Finished entrance façade",
    type: "Residential",
    kind: "Completed",
  },
  /* ---- INTERIORS ---- */
  {
    img: "work-15.webp",
    w: 1956,
    h: 1100,
    chapter: "interiors",
    title: "Dining room",
    type: "Residential",
    kind: "3D Design",
  },
  {
    img: "work-16.webp",
    w: 1650,
    h: 1100,
    chapter: "interiors",
    title: "Dining room",
    type: "Residential",
    kind: "Completed",
  },
  {
    img: "work-17.webp",
    w: 1956,
    h: 1100,
    chapter: "interiors",
    title: "Master bedroom",
    type: "Residential",
    kind: "3D Design",
  },
  {
    img: "work-18.webp",
    w: 1956,
    h: 1100,
    chapter: "interiors",
    title: "Master bedroom",
    type: "Residential",
    kind: "3D Design",
  },
  {
    img: "work-19.webp",
    w: 733,
    h: 1100,
    chapter: "interiors",
    title: "Master bedroom",
    type: "Residential",
    kind: "Completed",
  },
  {
    img: "work-20.webp",
    w: 1650,
    h: 1100,
    chapter: "interiors",
    title: "Study & media wall",
    type: "Residential",
    kind: "Completed",
  },
  {
    img: "work-21.webp",
    w: 733,
    h: 1100,
    chapter: "interiors",
    title: "Media wall",
    type: "Residential",
    kind: "Completed",
  },
  {
    img: "work-22.webp",
    w: 825,
    h: 1100,
    chapter: "interiors",
    title: "Wardrobe & study",
    type: "Residential",
    kind: "Completed",
  },
  {
    img: "work-23.webp",
    w: 1956,
    h: 1100,
    chapter: "interiors",
    title: "Bedroom with botanical mural",
    type: "Residential",
    kind: "3D Design",
  },
  {
    img: "work-24.webp",
    w: 831,
    h: 1100,
    chapter: "interiors",
    title: "Kids' storage nook",
    type: "Residential",
    kind: "3D Design",
  },
  {
    img: "work-25.webp",
    w: 1956,
    h: 1100,
    chapter: "interiors",
    title: "Heritage bedroom",
    type: "Residential",
    kind: "3D Design",
  },
  {
    img: "work-26.webp",
    w: 1956,
    h: 1100,
    chapter: "interiors",
    title: "Heritage bedroom",
    type: "Residential",
    kind: "3D Design",
  },
  {
    img: "work-27.webp",
    w: 1956,
    h: 1100,
    chapter: "interiors",
    title: "Study corner",
    type: "Residential",
    kind: "3D Design",
  },
  {
    img: "work-28.webp",
    w: 831,
    h: 1100,
    chapter: "interiors",
    title: "Double-height staircase",
    type: "Residential",
    kind: "3D Design",
  },
  {
    img: "work-29.webp",
    w: 607,
    h: 1079,
    chapter: "interiors",
    title: "Mandala feature wall",
    type: "Residential",
    kind: "Completed",
  },
  {
    img: "work-30.webp",
    w: 831,
    h: 1100,
    chapter: "interiors",
    title: "Balcony with peacock mural",
    type: "Residential",
    kind: "3D Design",
  },
  {
    img: "work-31.webp",
    w: 831,
    h: 1100,
    chapter: "interiors",
    title: "Garden balcony",
    type: "Residential",
    kind: "3D Design",
  },
  {
    img: "work-32.webp",
    w: 1650,
    h: 1100,
    chapter: "interiors",
    title: "Powder vanity",
    type: "Residential",
    kind: "Completed",
  },
  {
    img: "work-33.webp",
    w: 1650,
    h: 1100,
    chapter: "interiors",
    title: "Kitchen hob & quartz",
    type: "Residential",
    kind: "Completed",
  },
  {
    img: "work-34.webp",
    w: 617,
    h: 1100,
    chapter: "interiors",
    title: "Dining chandelier",
    type: "Residential",
    kind: "Completed",
  },
  {
    img: "work-35.webp",
    w: 1496,
    h: 1051,
    chapter: "interiors",
    title: "Formal living",
    type: "Residential",
    kind: "3D Design",
  },
  {
    img: "work-36.webp",
    w: 1280,
    h: 960,
    chapter: "interiors",
    title: "Living hall fit-out",
    type: "Residential",
    kind: "On Site",
  },
  {
    img: "work-37.webp",
    w: 825,
    h: 1100,
    chapter: "interiors",
    title: "Timber skylight",
    type: "Residential",
    kind: "Completed",
  },
  {
    img: "work-38.webp",
    w: 825,
    h: 1100,
    chapter: "interiors",
    title: "Sunlit corridor",
    type: "Residential",
    kind: "Completed",
  },
];
const workUrl = (name) => `gallery/${encodeURIComponent(name)}`;
const wpad = (n) => String(n).padStart(2, "0");
const GALLERY_SPEED = 0.8; // lower = the photos move faster while scrolling
/* ---------- loader (shows real frame-loading progress) ---------- */
export function Loader({ progress, ready, onDone }) {
  const root = useRef(null),
    count = useRef(null),
    bar = useRef(null),
    shown = useRef({ v: 0 }),
    target = useRef(0);
  target.current = ready ? 100 : Math.round((progress || 0) * 96);
  useEffect(() => {
    const o = shown.current;
    let raf,
      finished = false;
    const tick = () => {
      o.v += (target.current - o.v) * 0.2; // counter speed (higher = faster)
      if (Math.abs(target.current - o.v) < 0.3) o.v = target.current;
      if (count.current) count.current.textContent = Math.round(o.v);
      if (bar.current) bar.current.style.transform = `scaleX(${o.v / 100})`;
      if (o.v >= 100 && !finished) {
        finished = true;
        gsap
          .timeline({ onComplete: onDone })
          .to(root.current.querySelectorAll(".mid, .top, .bot"), {
            y: -30,
            autoAlpha: 0,
            stagger: 0.04,
            duration: 0.35,
            ease: "power3.in",
          })
          .to(
            root.current,
            { yPercent: -100, duration: 0.7, ease: "power4.inOut" },
            "-=.15",
          )
          .set(root.current, { display: "none" });
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <div className="loader lb-loader" ref={root}>
      <div className="top">
        <span>{COMPANY.name}</span>
        <span>{COMPANY.tagline}</span>
      </div>
      <div className="mid">
        <img src={COMPANY.logoLight} alt={COMPANY.name} />
      </div>
      <div className="bot">
        <div className="count" ref={count}>
          0
        </div>
        <div className="bar">
          <i ref={bar} />
        </div>
        <span className="lb-loader-city">Bengaluru</span>
      </div>
    </div>
  );
}

/* ---------- custom cursor + magnetic buttons ---------- */
export function Cursor() {
  const dot = useRef(null),
    ring = useRef(null);
  useEffect(() => {
    if (window.matchMedia("(hover:none)").matches) return;
    const xd = gsap.quickTo(dot.current, "x", { duration: 0.12 }),
      yd = gsap.quickTo(dot.current, "y", { duration: 0.12 });
    const xr = gsap.quickTo(ring.current, "x", {
        duration: 0.45,
        ease: "power3",
      }),
      yr = gsap.quickTo(ring.current, "y", { duration: 0.45, ease: "power3" });
    const move = (e) => {
      xd(e.clientX);
      yd(e.clientY);
      xr(e.clientX);
      yr(e.clientY);
      const t =
        e.target.closest &&
        e.target.closest("a,button,[data-magnetic],.g-card,.lb-svc");
      ring.current.classList.toggle("big", !!t);
    };
    const mag = (e) => {
      const b = e.target.closest && e.target.closest("[data-magnetic]");
      document.querySelectorAll("[data-magnetic]").forEach((el) => {
        if (el !== b)
          gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1,.4)" });
      });
      if (!b) return;
      const r = b.getBoundingClientRect();
      gsap.to(b, {
        x: (e.clientX - r.left - r.width / 2) * 0.28,
        y: (e.clientY - r.top - r.height / 2) * 0.35,
        duration: 0.4,
        ease: "power3",
      });
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointermove", mag);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointermove", mag);
    };
  }, []);
  return (
    <>
      <div className="cursor" ref={dot} />
      <div className="cursor-ring" ref={ring} />
    </>
  );
}

/* ---------- header ---------- */
export function Header({ onNav }) {
  const ref = useRef(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        const y = self.scroll();
        const story = document.querySelector(".story");
        const past = story ? story.getBoundingClientRect().bottom < 90 : y > 60;
        ref.current.classList.toggle("solid", past);
        ref.current.classList.toggle("over-film", !past);
        ref.current.classList.toggle("hide", self.direction === 1 && y > 300);
      },
    });
    return () => st.kill();
  }, []);
  const go = (e) => {
    const h = e.currentTarget.getAttribute("href");
    if (h && h[0] === "#") {
      e.preventDefault();
      setOpen(false);
      onNav(h);
    }
  };
  return (
    <header className="hdr over-film" ref={ref}>
      <a
        href="#top"
        className="logo lb-logo"
        onClick={go}
        aria-label={COMPANY.name}
      >
        <img className="l-light" src={COMPANY.logoLight} alt={COMPANY.name} />
        <img className="l-dark" src={COMPANY.logo} alt="" aria-hidden="true" />
      </a>
      <nav className={"nav" + (open ? " open" : "")}>
        {[
          ["#top", "Home"],
          ["#about", "About"],
          ["#services", "Services"],
          ["#sectors", "Homes & Workplaces"],
          ["#gallery", "Projects"],
          ["#contact", "Contact"],
        ].map(([h, l]) => (
          <a key={h} href={h} onClick={go}>
            {l}
          </a>
        ))}
      </nav>
      <a
        href="#contact"
        className="btn hdr-cta"
        onClick={(e) => {
          e.preventDefault();
          openConsult();
        }}
        data-magnetic
      >
        Book a consultation
      </a>
      <button
        className="menu-btn"
        aria-label="Menu"
        onClick={() => setOpen(!open)}
      >
        <svg
          width="26"
          height="26"
          viewBox="0 0 26 26"
          stroke="currentColor"
          strokeWidth="1.4"
        >
          <path d="M3 9h20M3 17h20" />
        </svg>
      </button>
    </header>
  );
}

/* ---------- marquee (client's services) ---------- */
export function Marquee() {
  const track = useRef(null);
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tw = gsap.to(track.current, {
        xPercent: -50,
        ease: "none",
        duration: 34,
        repeat: -1,
      });
      ScrollTrigger.create({
        trigger: track.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          const v = Math.min(6, 1 + Math.abs(self.getVelocity()) / 400);
          gsap.to(tw, {
            timeScale: self.direction === -1 ? -v : v,
            duration: 0.3,
            overwrite: true,
          });
          gsap.to(tw, {
            timeScale: self.direction === -1 ? -1 : 1,
            duration: 1.2,
            delay: 0.3,
          });
        },
      });
    });
    return () => ctx.revert();
  }, []);
  const items = ["Architecture ", " <em>Construction</em>", "Interiors"];
  const row = items.map((t, i) => (
    <span key={i} dangerouslySetInnerHTML={{ __html: t }} />
  ));
  return (
    <div className="marquee lb-marquee">
      <div className="track" ref={track}>
        {row}
        {row.map((r, i) => React.cloneElement(r, { key: "b" + i }))}
      </div>
    </div>
  );
}
/* ---------- what we build: drag-to-compare (construction | interiors) ---------- */
/* images live in public/sectors/ (16:9, e.g. 1920×1080) */
const sectorImg = (name) => `sectors/${encodeURIComponent(name)}`;

const SECTORS = [
  {
    side: "res",
    img: sectorImg("interiors.webp"),
    service: "Interiors",
    tag: "Corporate",
    title: "Interiors, Thoughtfully Designed",
    text: "At Line & Build, we believe a well-designed interior should look considered, feel comfortable and work effortlessly. Every space begins with an understanding of its architecture, the people who use it and the way they live or work.From the first concept and space planning to material selection, detailed design and execution, we bring each element together with care. The result is an interior that feels cohesive, functions beautifully and is made for everyday use.",
    list: [
      "Residential interiors",
      "Apartment and villa interiors",
      "Luxury home interiors",
      "	Modular kitchens and wardrobes",
      "Custom furniture and joinery",
      "Commercial and office interiors",
      "Renovation and remodelling",
      "Lighting, finishes and styling",
    ],
  },
  {
    side: "com",
    img: sectorImg("construction.webp"),
    service: "construction",
    tag: "Residential & Commercial",
    title: "Built with Purpose. Delivered with Care.",
    text: "Line & Build undertakes construction projects across residential, commercial and corporate sectors. From independent homes, villas and luxury residences to commercial buildings, corporate offices, institutional spaces and larger developments, we bring planning, coordination and execution together under one process. Our work spans every stage of construction, including site development, foundations, structural and civil works, engineering coordination, and interior and exterior finishes. With close attention to workmanship, quality and project management, we aim to deliver spaces that are built to perform, endure and serve the people who use them.",
    list: [
      "Corporate offices",
      "Commercial interiors",
      "Space planning",
      "Custom furniture & joinery",
      "Lighting & finishes",
      "Renovation & remodelling",
    ],
  },
];

export function Sectors() {
  const ref = useRef(null),
    frame = useRef(null),
    split = useRef({ v: 50 });

  const setSplit = (v) => {
    split.current.v = Math.min(92, Math.max(8, v));
    ref.current.style.setProperty("--s", split.current.v);
    ref.current.dataset.side =
      split.current.v > 56 ? "res" : split.current.v < 44 ? "com" : "both";
  };
  const goTo = (v) =>
    gsap.to(split.current, {
      v,
      duration: 0.9,
      ease: "power3.inOut",
      overwrite: true,
      onUpdate: () => setSplit(split.current.v),
    });

  useEffect(() => {
    const el = frame.current;

    // when the frame comes on screen: open it up, then sweep the divider once as a hint
    let io = null;
    const reveal = () => {
      ref.current.classList.add("in");
      gsap
        .timeline({ delay: 0.7 })
        .to(split.current, {
          v: 66,
          duration: 0.9,
          ease: "power2.inOut",
          onUpdate: () => setSplit(split.current.v),
        })
        .to(split.current, {
          v: 34,
          duration: 1.1,
          ease: "power2.inOut",
          onUpdate: () => setSplit(split.current.v),
        })
        .to(split.current, {
          v: 50,
          duration: 0.8,
          ease: "power2.out",
          onUpdate: () => setSplit(split.current.v),
        });
    };
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            reveal();
            io.disconnect();
          }
        },
        { threshold: 0.25 },
      );
      io.observe(el);
    } else reveal();

    // drag
    let dragging = false;
    const move = (e) => {
      if (!dragging) return;
      const r = el.getBoundingClientRect();
      setSplit(((e.clientX - r.left) / r.width) * 100);
    };
    const down = (e) => {
      dragging = true;
      gsap.killTweensOf(split.current);
      el.classList.add("is-drag");
      move(e);
    };
    const up = () => {
      dragging = false;
      el.classList.remove("is-drag");
    };
    el.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up); // phones: a vertical swipe cancels the drag
    return () => {
      if (io) io.disconnect();
      el.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
  }, []);

  return (
    <section
      id="sectors"
      className="lbk"
      ref={ref}
      style={{ "--s": 50 }}
      data-side="both"
    >
      <div className="lbk-wrap">
        <div className="lbk-head">
          <div>
            <div className="lbk-eyebrow">What we build</div>
            <Heading a="Homes and" b="workplaces." />
          </div>
          <p data-reveal>
            We build homes and residences from the ground up, and design
            interiors for commercial and corporate spaces, with one team under
            one roof.
          </p>
        </div>

        <div className="lbk-frame" ref={frame}>
          <i className="lbk-crop tl" />
          <i className="lbk-crop tr" />
          <i className="lbk-crop bl" />
          <i className="lbk-crop br" />

          {SECTORS.map((s) => (
            <div className={`lbk-pane ${s.side}`} key={s.side}>
              <div
                className="lbk-img"
                style={{ backgroundImage: `url("${s.img}")` }}
              />
              <div className="lbk-copy">
                <div className="lbk-tags">
                  <small className="svc">{s.service}</small>
                  <small>{s.tag}</small>
                </div>
                <h4>{s.title}</h4>
                <p>{s.text}</p>
                <ul>
                  {s.list.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}

          <div className="lbk-divider" aria-hidden="true">
            <span className="lbk-handle">
              <svg viewBox="0 0 24 24" width="18" height="18">
                <path
                  d="M9 6l-6 6 6 6M15 6l6 6-6 6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
              </svg>
            </span>
          </div>
          <span className="lbk-hint">Drag to compare</span>
        </div>

        {/* phones: both sides described below the photo */}
        <div className="lbk-cap">
          {SECTORS.map((s) => (
            <div className={`lbk-cap-item ${s.side}`} key={s.side}>
              <div className="lbk-tags">
                <small className="svc">{s.service}</small>
                <small>{s.tag}</small>
              </div>
              <h4>{s.title}</h4>
              <p>{s.text}</p>
              <ul>
                {s.list.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="lbk-switch">
          <button onClick={() => goTo(82)}>
            <b>01</b> Construction<span className="lbk-more"> · Homes</span>
          </button>
          <button onClick={() => goTo(50)} className="mid">
            Both
          </button>
          <button onClick={() => goTo(18)}>
            Interiors<span className="lbk-more"> · Commercial</span> <b>02</b>
          </button>
        </div>
      </div>
    </section>
  );
}
/* ---------- services: three expanding panels ---------- */

/* ---------- services: three expanding panels ---------- */
export function Services() {
  const ref = useRef(null);
  const [active, setActive] = useState(0);
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".lb-svc", {
        y: 90,
        autoAlpha: 0,
        duration: 1.1,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: { trigger: ".lb-svcs", start: "top 80%" },
      });
      gsap.fromTo(
        ".lb-svc-icon path",
        { strokeDasharray: 220, strokeDashoffset: 220 },
        {
          strokeDashoffset: 0,
          duration: 1.8,
          ease: "power2.out",
          stagger: 0.1,
          scrollTrigger: { trigger: ".lb-svcs", start: "top 75%" },
        },
      );
    }, ref);
    return () => ctx.revert();
  }, []);
  const ICONS = {
    architecture: "M4 38h34M8 38V14l13-9 13 9v24M15 38V24h12v14M28 8l6 6",
    construction:
      "M6 38h30M10 38V8h6v30M26 38V16h6v22M10 14h6M10 22h6M10 30h6M26 22h6M26 30h6",
    interiors:
      "M6 30h30v6H6zM9 30v-8a4 4 0 0 1 4-4h16a4 4 0 0 1 4 4v8M21 4v6M15 10h12l-2 4H17z",
  };
  return (
    <section id="services" className="pad lb-services" ref={ref}>
      <div className="sec-head">
        <div className="eyebrow">Services</div>
        <Heading a="Architecture | construction" b="& interiors." />
      </div>
      <div className="lb-svcs">
        {SERVICES.map((s, i) => (
          <article
            key={s.key}
            className={"lb-svc" + (i === active ? " on" : "")}
            onMouseEnter={() => setActive(i)}
            onClick={() => setActive(i)}
            onFocus={() => setActive(i)}
            tabIndex={0}
          >
            <div
              className={"lb-svc-img " + (s.imgClass || "")}
              style={{ backgroundImage: `url(${s.img})` }}
            />
            <div className="lb-svc-shade" />
            <div className="lb-svc-top">
              <span className="lb-svc-n">0{i + 1}</span>
              <svg className="lb-svc-icon" viewBox="0 0 42 42">
                <path d={ICONS[s.key]} />
              </svg>
            </div>
            <div className="lb-svc-body">
              <small>{s.lead}</small>
              <h3>{s.title}</h3>
              <div className="lb-svc-more">
                <div>
                  <p>{s.text}</p>
                  <ul>
                    {s.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                  <a href="#contact" className="lb-svc-cta">
                    Enquire about {s.title.toLowerCase()} →
                  </a>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
/* ---------- horizontal gallery ---------- */
export function Gallery() {
  const ref = useRef(null),
    track = useRef(null),
    bar = useRef(null),
    count = useRef(null),
    chapName = useRef(null),
    tabs = useRef(null),
    goTo = useRef(() => {});

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray(".lbg-card", track.current);
      const marks = gsap.utils.toArray(".lbg-chapter", track.current);
      const imgs = cards.map((c) => c.querySelector(".lbg-img"));
      let cardMid = [],
        markLeft = [],
        lastChap = -1,
        lastCount = -1;

      const measure = () => {
        cardMid = cards.map((c) => c.offsetLeft + c.offsetWidth / 2);
        markLeft = marks.map((c) => c.offsetLeft);
      };
      const dist = () =>
        Math.max(0, track.current.scrollWidth - window.innerWidth);

      const update = (progress) => {
        const vw = window.innerWidth;
        const moved = progress * dist(); // how far the track has slid

        bar.current.style.transform = `scaleX(${progress})`;

        // counter (only touch the page when the number really changes)
        const centre = moved + vw * (0.5 + 0.5 * progress); // reaches the last card at the end
        let n = 0;
        while (n < cardMid.length && cardMid[n] <= centre) n++;
        n = Math.max(1, n);
        if (n !== lastCount) {
          lastCount = n;
          count.current.textContent = wpad(n);
        }

        // chapter name + active tab
        let ci = 0;
        markLeft.forEach((x, i) => {
          if (x <= centre) ci = i;
        });
        if (ci !== lastChap) {
          lastChap = ci;
          chapName.current.textContent = WORK_CHAPTERS[ci].name;
          tabs.current
            .querySelectorAll("button")
            .forEach((b, i) => b.classList.toggle("on", i === ci));
        }

        // gentle parallax inside each visible photo, in exact step with the track
        for (let i = 0; i < imgs.length; i++) {
          const d = (cardMid[i] - moved - vw / 2) / vw; // -1 … 1 across the screen
          if (d < -1.3 || d > 1.3) continue; // off screen: skip
          imgs[i].style.transform =
            `translate3d(${(-d * 24).toFixed(1)}px,0,0) scale(1.1)`;
        }
      };

      gsap.set(track.current, { force3D: true });
      const tw = gsap.to(track.current, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "top top",
          end: () => "+=" + dist() * GALLERY_SPEED,
          pin: true,
          scrub: true, // follows Lenis directly (no extra lag = no shaking)
          invalidateOnRefresh: true,
          onRefresh: (self) => {
            measure();
            update(self.progress);
          },
          onUpdate: (self) => update(self.progress),
        },
      });
      measure();
      update(0);

      // clicking "Construction" / "Interiors" scrolls to that chapter
      goTo.current = (i) => {
        const st = tw.scrollTrigger;
        const pad =
          parseFloat(getComputedStyle(track.current).paddingLeft) || 0;
        const top =
          st.start + Math.max(0, markLeft[i] - pad) * GALLERY_SPEED + 2;
        window.scrollTo({ top: Math.min(top, st.end), behavior: "smooth" });
      };

      // re-measure once all photos have loaded (sizes can shift slightly)
      const onLoad = () => ScrollTrigger.refresh();
      window.addEventListener("load", onLoad);
      return () => window.removeEventListener("load", onLoad);
    }, ref);
    return () => ctx.revert();
  }, []);

  let n = 0;
  return (
    <section id="gallery" className="lbg" ref={ref}>
      <div className="lbg-head">
        <div className="lbg-eyebrow">Our Work</div>
        <Heading a="A look at what" b="we've built." />
        <div className="lbg-intro" data-reveal>
          <p className="lbg-lead">
            Every project tells a story of planning, coordination and execution.
          </p>
          <p>
            Explore a selection of our previous projects, showcasing our
            experience across residential, commercial and corporate spaces. Each
            project reflects our approach to design, construction and execution,
            from the initial stages of development to the finer details of
            completion. These works represent the range of spaces we have been
            involved in and the standards we strive to maintain with every
            project.
          </p>
        </div>
      </div>

      <div className="lbg-track" ref={track}>
        {WORK_CHAPTERS.flatMap((ch) => {
          const items = WORKS.filter((p) => p.chapter === ch.key);
          return [
            <div className="lbg-chapter" key={"ch-" + ch.key}>
              <span className="lbg-chapter-no">{ch.no}</span>
              <h5>{ch.name}</h5>
              <p>{ch.note}</p>
              <small>{items.length} photos</small>
            </div>,
            ...items.map((p) => {
              n += 1;
              return (
                <figure
                  className="lbg-card"
                  key={p.img}
                  style={{ "--ar": p.w / p.h }}
                >
                  <div className="lbg-frame">
                    <div
                      className="lbg-img"
                      style={{ backgroundImage: `url("${workUrl(p.img)}")` }}
                      role="img"
                      aria-label={`${p.title}, ${p.type}`}
                    />
                    <span
                      className={
                        "lbg-kind" +
                        (p.kind === "Completed"
                          ? " done"
                          : p.kind === "On Site"
                            ? " site"
                            : "")
                      }
                    >
                      {p.kind}
                    </span>
                  </div>
                  <figcaption className="lbg-cap">
                    <span>
                      <em>{wpad(n)}</em>
                      {p.type}
                    </span>
                    <h6>{p.title}</h6>
                  </figcaption>
                </figure>
              );
            }),
          ];
        })}
      </div>

      <div className="lbg-progress">
        <div className="lbg-tabs" ref={tabs}>
          {WORK_CHAPTERS.map((ch, i) => (
            <button
              key={ch.key}
              type="button"
              className={i === 0 ? "on" : ""}
              onClick={() => goTo.current(i)}
            >
              {ch.name}
            </button>
          ))}
        </div>
        <div className="lbg-count">
          <b ref={count}>01</b>
          <div className="lbg-progress-bar">
            <i ref={bar} />
          </div>
          <span>{wpad(WORKS.length)}</span>
          <em ref={chapName}>{WORK_CHAPTERS[0].name}</em>
        </div>
      </div>
    </section>
  );
}

/* ---------- process ---------- */
const STEPS = [
  ["Consult", "We understand your brief, site and budget."],
  ["Design", "Concepts, plans, elevations and 3D views."],
  ["Approve", "Final drawings, estimate and approvals."],
  ["Build", "Foundation to structure, supervised on site."],
  ["Finish", "Interiors, façade and finishing touches."],
  ["Handover", "Final checks and keys in your hand."],
];
export function Process() {
  const ref = useRef(null),
    path = useRef(null);
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const steps = gsap.utils.toArray(".step");
      gsap.fromTo(
        path.current,
        { attr: { x2: 0 } },
        {
          attr: { x2: 100 },
          ease: "none",
          scrollTrigger: {
            trigger: ".process",
            start: "top 75%",
            end: "bottom 45%",
            scrub: 1,
            onUpdate: (self) =>
              steps.forEach((s, i) =>
                s.classList.toggle(
                  "on",
                  self.progress >= i / steps.length + 0.02,
                ),
              ),
          },
        },
      );
      gsap.from(steps, {
        y: 50,
        autoAlpha: 0,
        stagger: 0.1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: ".process", start: "top 80%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <section id="process" className="pad lb-process" ref={ref}>
      <div className="sec-head">
        <div className="eyebrow">Process</div>
        <Heading a="A calm," b="clear process." />
        <p data-reveal>
          Six stages, one point of contact and complete transparency on cost and
          timelines from day one.
        </p>
      </div>
      <div className="process">
        <svg className="line" viewBox="0 0 100 2" preserveAspectRatio="none">
          <line
            x1="0"
            y1="1"
            x2="100"
            y2="1"
            stroke="rgba(88,88,86,.18)"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />
          <line
            ref={path}
            x1="0"
            y1="1"
            x2="0"
            y2="1"
            stroke="#EFCC18"
            strokeWidth="3"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        {STEPS.map(([t, d], i) => (
          <div className="step" key={t}>
            <div className="d">
              <b>0{i + 1}</b>
            </div>
            <h6>{t}</h6>
            <p>{d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
/* ---------- contact ---------- */
const MAP_QUERY = encodeURIComponent(COMPANY.address);
const MAP_EMBED = `https://maps.google.com/maps?q=${MAP_QUERY}&z=16&output=embed`;
const MAP_DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${MAP_QUERY}`;

export function Contact() {
  const [errs, setErrs] = useState({});
  const [ok, setOk] = useState("");
  const submit = (e) => {
    e.preventDefault();
    const f = e.currentTarget;
    const name = f.nm.value.trim(),
      phone = f.ph.value.replace(/\D/g, "");
    const er = { nm: !name, ph: phone.length < 10 };
    setErrs(er);
    if (er.nm || er.ph) {
      setOk("");
      return;
    }
    // TODO: send to your backend / CRM here, e.g. fetch('/api/enquiry', { method: 'POST', body: new FormData(f) })
    setOk(
      `Thank you, ${name}. Your enquiry is ready. Connect this form to your backend to receive it.`,
    );
  };
  return (
    <section id="contact" className="lbc">
      <div className="lbc-head">
        <div className="lbc-eyebrow">Start a project</div>
        <Heading a="Let's talk about" b="your space" />
      </div>

      <div className="lbc-grid">
        {/* LEFT: map */}
        <div className="lbc-map" data-reveal>
          <iframe
            title={`${COMPANY.name} studio location`}
            src={MAP_EMBED}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <div className="lbc-map-card">
            <small>Studio</small>
            <p>{COMPANY.address}</p>
            <div className="lbc-map-links">
              <a href={tel(COMPANY.phone)}>{COMPANY.phone}</a>
              <a href={MAP_DIRECTIONS} target="_blank" rel="noreferrer">
                Get directions →
              </a>
            </div>
          </div>
        </div>

        {/* RIGHT: form (starts from Full name) */}
        <form className="lbc-form" onSubmit={submit} noValidate data-reveal>
          <div className={"lbc-f" + (errs.nm ? " err" : "")}>
            <label htmlFor="nm">Full name *</label>
            <input id="nm" name="nm" autoComplete="name" />
          </div>
          <div className={"lbc-f" + (errs.ph ? " err" : "")}>
            <label htmlFor="ph">Phone *</label>
            <input id="ph" name="ph" inputMode="tel" autoComplete="tel" />
          </div>
          <div className="lbc-f">
            <label htmlFor="em">Email</label>
            <input id="em" name="em" type="email" autoComplete="email" />
          </div>
          <div className="lbc-f">
            <label htmlFor="loc">Site location</label>
            <input id="loc" name="loc" />
          </div>
          <div className="lbc-f">
            <label htmlFor="sp">Space type</label>
            <select id="sp" name="sp">
              <option>Residential</option>
              <option>Commercial</option>
              <option>Corporate</option>
            </select>
          </div>
          <div className="lbc-f">
            <label htmlFor="sz">Built-up area</label>
            <select id="sz" name="sz">
              <option>Under 2,000 sq ft</option>
              <option>2,000 – 5,000 sq ft</option>
              <option>5,000 – 15,000 sq ft</option>
              <option>15,000+ sq ft</option>
            </select>
          </div>
          <div className="lbc-f full">
            <label htmlFor="msg">Tell us about the project</label>
            <textarea id="msg" name="msg" />
          </div>
          {ok && <div className="lbc-ok">{ok}</div>}
          <div className="lbc-actions">
            <button className="lbc-btn" type="submit" data-magnetic>
              Request consultation{" "}
              <svg viewBox="0 0 14 14" fill="none" stroke="currentColor">
                <path d="M1 7h12M8 2l5 5-5 5" />
              </svg>
            </button>
            <span className="lbc-note">
              Form is not yet connected to a backend.
            </span>
          </div>
        </form>
      </div>
    </section>
  );
}
/* ---------- footer ---------- */
export function Footer({ onNav }) {
  const go = (e) => {
    e.preventDefault();
    onNav(e.currentTarget.getAttribute("href"));
  };
  return (
    <footer className="lb-footer">
      <div className="lb-foot-grid">
        <div className="lb-foot-brand">
          <img src={COMPANY.logoLight} alt={COMPANY.name} />
          <p>
            Architecture · Construction · Interiors
            <br />
            Residential, commercial & corporate projects in Bengaluru.
          </p>
        </div>
        <div>
          <small>Studio</small>
          <p>{COMPANY.address}</p>
        </div>
        <div>
          <small>Contact</small>
          <p>
            <a href={tel(COMPANY.phone)}>{COMPANY.phone}</a>
            <br />
            <a href={"mailto:" + COMPANY.email}>{COMPANY.email}</a>
            <br />
            <a href={"https://" + COMPANY.web} target="_blank" rel="noreferrer">
              {COMPANY.web}
            </a>
          </p>
        </div>
        <div>
          <small>Architects</small>
          <p>
            {COMPANY.architects.map((a) => (
              <React.Fragment key={a.name}>
                {a.name}
                <br />
                <a href={tel(a.phone)}>{a.phone}</a>
                <br />
              </React.Fragment>
            ))}
          </p>
        </div>
      </div>

      <div className="row">
        <span>
          © {new Date().getFullYear()} {COMPANY.name}. All rights reserved.
        </span>
        <nav>
          {[
            ["#top", "Home"],
            ["#about", "About"],
            ["#services", "Services"],
            ["#gallery", "Projects"],
            ["#contact", "Contact"],
          ].map(([h, l]) => (
            <a key={h} href={h} onClick={go}>
              {l}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
