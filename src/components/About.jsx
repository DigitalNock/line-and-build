import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./about.css";

/* =====================================================================
   ABOUT — "Drawing Sheet"
   The section is an architect's drawing sheet. A sketch-to-photo
   transition plays automatically in three stages that follow the brand line
   "From Foundation to Finishing Touches", while the story changes beside it.
   Contact details live in the sheet's title block, which gets stamped.
   ===================================================================== */

const COMPANY = {
  name: "Line And Build",
  tagline: "From Foundation to Finishing Touches",
  logo: "brand/logo.png",
  architects: [
    { name: "Ar. Mohammed Inayath", phone: "+91 74119 31018" },
    { name: "Ar. Sunil Kumar Rathor", phone: "+91 74111 83117" },
  ],
  address:
    "#37, 1st Stage, NTI Layout RMV Extension, Bhoopasandra, Sanjayanagara, Bangalore – 560094",
  phone: "+91 74117 50986",
  email: "design@linenbuild.com", // as printed on the card — check spelling (domain is lineandbuild.com)
  web: "www.lineandbuild.com",
};

const STEPS = [
  {
    k: "01",
    t: "Consult",
    h: "Who we are",
    p: `Line & Build is an architecture, construction and interiors company founded by Ar. Mohammed Inayath and Ar.Sunil Kumar Rathor. We bring design expertise, technical knowledge and an experienced, multidisciplinary team under one roof. With a focus on quality, transparency and accountability, we create spaces that are built to last, not just designed to impress.`,
  },
  {
    k: "02",
    t: "Design",
    h: "What we do",
    p: "We undertake architecture, structural coordination, construction and interior projects for homes, bringing every stage together under one roof. Our team handles design development, drafting, structural coordination, estimation, site inspections and project execution. From the initial soil test and groundwork to the final finishes, we take responsibility for bringing the entire project together.",
  },
  {
    k: "03",
    t: "Execute",
    h: "How we work",
    p: "We believe a good project depends on clear communication and consistent execution. Our clients receive transparent estimates, regular site updates and a team that remains accountable at every stage. We coordinate every detail, monitor workmanship and maintain quality standards throughout. We believe in finishes we are proud to live with. That is the Line & Build standard.",
  },
];

const tel = (n) => "tel:" + n.replace(/\s/g, "");

/* ---------- sketch → reality panel ----------
   Each stage shows an architect's pencil sketch of the real site photo.
   The sketch draws itself, then a yellow scan line turns it into the photo. */
/* ✏️ Stages shown in the panel, in order. Each needs about/<k>.webp and about/<k>-sketch.webp.
   Add or remove entries freely — the animation adapts to however many there are. */
const SHOTS = [
  { k: "structure", label: "RCC frame topping out", lvl: "Structure" },
  { k: "finishing", label: "Façade, glazing & finishes", lvl: "Façade" },
  { k: "interior", label: "Interiors & finishing touches", lvl: "Interiors" },
];

function Reality() {
  return (
    <div className="lab-real">
      {SHOTS.map((s, i) => (
        <figure className="lab-shot" key={s.k}>
          <img className="photo" src={`about/${s.k}.webp`} alt={s.label} />
          <img
            className="sketch"
            src={`about/${s.k}-sketch.webp`}
            alt=""
            aria-hidden="true"
          />
          <i className="scan" />
        </figure>
      ))}
      <span className="lab-crop tl" />
      <span className="lab-crop tr" />
      <span className="lab-crop bl" />
      <span className="lab-crop br" />
      <div className="lab-callouts">
        {SHOTS.map((s, i) => (
          <div className="lab-callout" key={s.k}>
            <b>0{i + 1}</b>
            <span>{s.label}</span>
            <em>{s.lvl}</em>
          </div>
        ))}
      </div>
      <div className="lab-mode">
        <span className="m-sketch">Sketch</span>
        <span className="m-real">Reality</span>
      </div>
    </div>
  );
}

export function About() {
  const root = useRef(null);

  useLayoutEffect(() => {
    const q = gsap.utils.selector(root);
    const STAGE_SECONDS = 6; // ⏱ how long each stage (sketch → scan → photo) lasts
    const N = SHOTS.length; // number of stages in the panel

    // wait until every photo and sketch is decoded, so no stage starts with a blank image
    let tl = null;
    let onScreen = false;
    let imagesReady = false;
    const shotImgs = Array.from(root.current.querySelectorAll(".lab-shot img"));
    Promise.all(
      shotImgs.map((img) =>
        img.decode ? img.decode().catch(() => {}) : Promise.resolve(),
      ),
    ).then(() => {
      imagesReady = true;
      if (tl) {
        tl.restart();
        if (!onScreen) tl.pause();
      }
    });

    const ctx = gsap.context(() => {
      // starting state
      gsap.set(q(".lab-shot"), { autoAlpha: 0 });
      gsap.set(q(".lab-shot .sketch"), {
        clipPath: "inset(0% 0% 100% 0%)",
        autoAlpha: 1,
      });
      gsap.set(q(".lab-shot .photo"), {
        clipPath: "inset(0% 100% 0% 0%)",
        scale: 1.1,
      });
      gsap.set(q(".lab-shot .scan"), { left: "0%", autoAlpha: 0 });
      gsap.set(q(".lab-callout"), { autoAlpha: 0, y: 12 });
      gsap.set(q(".lab-stamp"), { autoAlpha: 0, scale: 2.4, rotate: -28 });

      const setStep = (i) => {
        q(".lab-step").forEach((el, k) => el.classList.toggle("on", k === i));
        q(".lab-tab").forEach((el, k) => {
          el.classList.toggle("on", k === i);
          el.classList.toggle("done", k < i);
        });
      };
      setStep(0);

      // one looping timeline: same sketch → yellow scan → photo transition, played automatically
      const shots = q(".lab-shot"),
        calls = q(".lab-callout"),
        mode = q(".lab-mode")[0];
      tl = gsap.timeline({
        paused: true,
        repeat: -1,
        onUpdate() {
          const p = tl.progress();
          setStep(Math.min(STEPS.length - 1, Math.floor(p * STEPS.length)));
          gsap.set(q(".lab-bar i"), { scaleX: p });
        },
      });
      tl.to({}, { duration: 1 }, 0);
      const k = 3 / N; // keeps each stage's internal timing identical however many stages there are
      shots.forEach((fig, i) => {
        const t = i / N,
          sk = fig.querySelector(".sketch"),
          ph = fig.querySelector(".photo"),
          sc = fig.querySelector(".scan");
        if (i > 0)
          tl.to(
            [shots[i - 1], calls[i - 1]],
            { autoAlpha: 0, duration: 0.03 * k },
            t,
          );
        // reset this stage's layers, so every loop starts clean
        tl.set(sk, { autoAlpha: 1, clipPath: "inset(0% 0% 100% 0%)" }, t)
          .set(ph, { clipPath: "inset(0% 100% 0% 0%)", scale: 1.1 }, t)
          .set(sc, { left: "0%", autoAlpha: 0 }, t);
        tl.to(fig, { autoAlpha: 1, duration: 0.02 * k }, t)
          .to(
            calls[i],
            { autoAlpha: 1, y: 0, duration: 0.04 * k },
            t + 0.02 * k,
          )
          .call(() => mode && mode.classList.remove("real"), null, t + 0.01 * k)
          .to(
            sk,
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 0.12 * k,
              ease: "none",
            },
            t,
          ) // sketch draws top → bottom
          .to(sc, { autoAlpha: 1, duration: 0.01 * k }, t + 0.14 * k)
          .call(() => mode && mode.classList.add("real"), null, t + 0.15 * k)
          .to(
            sc,
            { left: "100%", duration: 0.13 * k, ease: "power1.inOut" },
            t + 0.14 * k,
          ) // yellow scan line sweeps
          .to(
            ph,
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 0.13 * k,
              ease: "power1.inOut",
            },
            t + 0.14 * k,
          ) // photo revealed behind the line
          .to(
            sk,
            {
              clipPath: "inset(0% 0% 0% 100%)",
              duration: 0.13 * k,
              ease: "power1.inOut",
            },
            t + 0.14 * k,
          ) // sketch is wiped away with the line, so the photo shows at the same pace
          .to(sk, { autoAlpha: 0, duration: 0.01 * k }, t + 0.27 * k)
          .to(sc, { autoAlpha: 0, duration: 0.01 * k }, t + 0.27 * k)
          .to(ph, { scale: 1, duration: 1 / N, ease: "none" }, t); // slow push-in
      });
      // fade the last photo out so the loop restarts cleanly
      tl.to(
        [shots[shots.length - 1], calls[calls.length - 1]],
        { autoAlpha: 0, duration: 0.025 },
        0.975,
      );
      tl.duration(STAGE_SECONDS * N);

      // play only while the section is on screen, and only once the images are ready
      ScrollTrigger.create({
        trigger: root.current,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => {
          onScreen = self.isActive;
          if (self.isActive && imagesReady) tl.play();
          else tl.pause();
        },
      });

      // stamp lands once
      gsap.to(q(".lab-stamp"), {
        autoAlpha: 1,
        scale: 1,
        rotate: -12,
        duration: 0.6,
        ease: "back.out(2)",
        delay: 0.8,
        scrollTrigger: { trigger: root.current, start: "top 60%", once: true },
      });
      // heading reveal
      gsap.from(q(".lab-h .w"), {
        yPercent: 115,
        duration: 1.2,
        ease: "power4.out",
        stagger: 0.05,
        scrollTrigger: { trigger: root.current, start: "top 75%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const words = (s) =>
    s.split(" ").map((w, i) => (
      <React.Fragment key={i}>
        <span className="wl">
          <span className="w">{w}</span>
        </span>{" "}
      </React.Fragment>
    ));

  return (
    <section id="about" className="lab-about" ref={root}>
      <div className="lab-pin">
        <div className="lab-sheet">
          <span className="lab-corner tl" />
          <span className="lab-corner tr" />
          <span className="lab-corner bl" />
          <span className="lab-corner br" />

          <header className="lab-top">
            <div className="lab-eyebrow">
              <i />
              About {COMPANY.name}
            </div>
          </header>

          <div className="lab-grid">
            <div className="lab-draw">
              <div className="lab-draw-tag">
                Site Record — Sketch to Reality
              </div>
              <Reality />
            </div>

            <div className="lab-side">
              <h2 className="lab-h">
                {words("From foundation")}{" "}
                <em>{words("to finishing touches.")}</em>
              </h2>
              <div className="lab-tabs">
                {STEPS.map((s) => (
                  <div className="lab-tab" key={s.k}>
                    <b>{s.k}</b>
                    <span>{s.t}</span>
                  </div>
                ))}
              </div>
              <div className="lab-bar">
                <i />
              </div>
              <div className="lab-steps">
                {STEPS.map((s) => (
                  <div className="lab-step" key={s.k}>
                    <h3>{s.h}</h3>
                    <p>{s.p}</p>
                  </div>
                ))}
              </div>

              {/* title block = company card */}
              <div className="lab-tb">
                <div className="lab-tb-logo">
                  <img src={COMPANY.logo} alt={COMPANY.name} />
                </div>
                <div className="lab-tb-row two">
                  {COMPANY.architects.map((a) => (
                    <div key={a.name}>
                      <small>Principal Architect</small>
                      <b>{a.name}</b>
                      <a href={tel(a.phone)}>{a.phone}</a>
                    </div>
                  ))}
                </div>
                <div className="lab-tb-row">
                  <div>
                    <small>Studio</small>
                    <span>{COMPANY.address}</span>
                  </div>
                </div>
                <div className="lab-tb-row three">
                  <div>
                    <small>Call</small>
                    <a href={tel(COMPANY.phone)}>{COMPANY.phone}</a>
                  </div>
                  <div>
                    <small>Email</small>
                    <a href={"mailto:" + COMPANY.email}>{COMPANY.email}</a>
                  </div>
                  <div>
                    <small>Web</small>
                    <a
                      href={"https://" + COMPANY.web}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {COMPANY.web}
                    </a>
                  </div>
                </div>
                <div className="lab-stamp">
                  <span>Approved</span>
                  <em>Foundation to Finishing</em>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
