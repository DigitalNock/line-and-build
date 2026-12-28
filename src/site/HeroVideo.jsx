import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Words } from "../components/Words.jsx";

gsap.registerPlugin(ScrollTrigger);

/* Hero video: one plain, sharp video that scrubs with scroll.
   Desktop file:  public/hero/video_3.mp4
   Phone file:    public/hero/video_3_mobile.mp4  (must be committed to git)
   If the phone file is missing, the desktop file is used instead.
*/
const VIDEO_DESKTOP = "/hero/video_3.mp4";
const VIDEO_MOBILE = "/hero/video_3_mobile.mp4";
const MOBILE_MQ = "(max-width: 900px)";

const STAGES = [
  "Consultation",
  "Ground Work · Slab & Frame · Structure",
  "Finishes",
  "Interiors",
  "Façade",
];

// one entry per screen of text; each owns an equal slice of the scroll
const PANELS = [
  { hero: true },
  {
    eyebrow: "01 — Consultation",
    a: "Every project begins",
    b: "with a conversation.",
    body: "We sit with you to understand the brief, the site and the budget, then turn it into plans, elevations and 3D views.",
  },
  {
    eyebrow: "02 — Ground Work",
    a: "It starts",
    b: "with the ground.",
    body: "Site development, setting-out and foundations, prepared to carry the building for generations.",
  },
  {
    eyebrow: "03 — Slab & Frame",
    a: "The frame rises,",
    b: "floor by floor.",
    body: "Columns, beams and slabs go up on site, supervised by our own team at every stage.",
  },
  {
    eyebrow: "04 — Structure",
    a: "Walls that give",
    b: "shape to space.",
    body: "Brickwork, openings and plastering turn the frame into rooms, ready for services and finishes.",
  },
  {
    eyebrow: "05 — Finishes",
    a: "Finishing touches,",
    b: "coat by coat.",
    body: "Surfaces are prepared and painted with care, so every wall is smooth, even and ready to live with.",
  },
  {
    eyebrow: "06 — Interiors",
    right: true,
    a: "Spaces designed around",
    b: "the way you live.",
    body: "Living rooms and bedrooms planned, detailed and executed in-house, so the finished space matches the design.",
  },
  {
    eyebrow: "06 — Interiors",
    right: true,
    a: "Kitchens and baths,",
    b: "made for everyday life.",
    body: "Modular kitchens, wardrobes and bathrooms, with materials and storage chosen around how you use them.",
  },
  {
    eyebrow: "07 — Façade",
    end: true,
    a: "From foundation",
    b: "to finishing touches.",
    body: "The finished façade, by day and by night: architecture, construction and interiors delivered as one building.",
  },
];
const N = PANELS.length;

export default function HeroVideo({ onReady, onProgress }) {
  const wrap = useRef(null);
  const vid = useRef(null);
  const pct = useRef(null);
  const stNum = useRef(null);
  const stName = useRef(null);
  const trk = useRef(null);
  const rail = useRef(null);
  const cue = useRef(null);

  // phones and tablets start with the portrait cut (if it exists)
  const [src] = useState(() =>
    window.matchMedia(MOBILE_MQ).matches ? VIDEO_MOBILE : VIDEO_DESKTOP,
  );

  useLayoutEffect(() => {
    const video = vid.current;
    const section = wrap.current;
    let duration = 0;
    let target = 0; // 0–1, set by scroll
    let cur = 0; // eased value
    let raf = 0;
    let readyFired = false;
    let lastSent = -1;
    let activeIdx = -1;
    let lastStage = -1;

    const fireReady = () => {
      if (readyFired) return;
      readyFired = true;
      onReady && onReady();
    };
    // never hold the preloader forever on a slow connection
    const maxWait = setTimeout(fireReady, 4000);

    const sendLoad = (k) => {
      if (onProgress && !readyFired && k - lastSent >= 0.02) {
        lastSent = k;
        onProgress(k);
      }
    };

    const onMeta = () => {
      duration = video.duration || 0;
      video.muted = true;
      // iPhone and Android only seek smoothly after the video has played once.
      // A muted play followed by an immediate pause does that, and nothing is shown.
      const p = video.play();
      if (p && p.then) p.then(() => video.pause()).catch(() => {});
    };
    const onData = () => fireReady();
    const onBuffer = () => {
      if (video.buffered.length && video.duration) {
        const end = video.buffered.end(video.buffered.length - 1);
        sendLoad(Math.min(1, end / video.duration));
      }
    };
    video.addEventListener("loadedmetadata", onMeta);
    video.addEventListener("loadeddata", onData);
    video.addEventListener("progress", onBuffer);

    /* ---- scrub the video to the eased scroll position ---- */
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!duration) return;
      cur += (target - cur) * 0.12;
      if (Math.abs(target - cur) < 0.0005) cur = target;
      const t = cur * duration;
      if (!video.seeking && Math.abs(video.currentTime - t) > 0.03) {
        video.currentTime = t;
      }
    };
    tick();

    /* ---- text panels: exactly one visible at a time ---- */
    const panelEls = Array.from(section.querySelectorAll(".panel"));
    const railEls = Array.from(rail.current.children);
    gsap.set(panelEls.slice(1), { autoAlpha: 0 });

    const showPanel = (idx) => {
      if (idx === activeIdx) return;
      panelEls.forEach((el, i) => {
        if (i === idx) {
          gsap.fromTo(
            el,
            { y: 24, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.6,
              ease: "power3.out",
              overwrite: true,
            },
          );
        } else {
          // hide every other caption at once, so two never sit on top of each other
          gsap.killTweensOf(el);
          gsap.set(el, { autoAlpha: 0 });
        }
      });
      activeIdx = idx;
    };

    /* ---- HUD: chapter, percentage, progress bar ---- */
    const hud = (p) => {
      const si = Math.min(STAGES.length - 1, Math.floor(p * STAGES.length));
      if (si !== lastStage) {
        lastStage = si;
        railEls.forEach((el, i) => {
          el.classList.toggle("act", i === si);
          el.classList.toggle("done", i < si);
        });
        stNum.current.textContent = "0" + (si + 1);
        stName.current.textContent = STAGES[si];
      }
      pct.current.innerHTML = Math.round(p * 100) + "<sup>%</sup>";
      trk.current.style.transform = `scaleX(${p})`;
      cue.current.style.opacity = p < 0.01 ? 1 : 0;
    };

    /* ---- pin the section and drive everything from scroll ---- */
    const gctx = gsap.context(() => {
      const mobile = window.matchMedia(MOBILE_MQ).matches;
      const touch = window.matchMedia("(hover: none)").matches;
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          // shorter scroll on phones so the film doesn't feel slow
          end: () => "+=" + window.innerHeight * (mobile ? 9 : 12),
          pin: true,
          // transform pinning stops the section jumping when the mobile address bar moves
          pinType: touch ? "transform" : "fixed",
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          // do not recalculate the layout when the phone's address bar shows or hides
          ignoreMobileResize: true,
        },
        onUpdate() {
          const p = tl.progress();
          target = p;
          showPanel(Math.min(N - 1, Math.floor(p * N)));
          hud(p);
        },
      });
      tl.to({}, { duration: 1 }, 0);
    }, section);

    showPanel(0);
    hud(0);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(maxWait);
      video.removeEventListener("loadedmetadata", onMeta);
      video.removeEventListener("loadeddata", onData);
      video.removeEventListener("progress", onBuffer);
      gctx.revert();
    };
  }, []);

  // jump past the scroll story to the next section
  const skipHero = () => {
    const next =
      document.getElementById("about") || document.getElementById("services");
    next?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="story gl" ref={wrap} id="top">
      <button
        type="button"
        className="hv-skip"
        onClick={skipHero}
        aria-label="Skip the intro and go to About"
      >
        Skip intro
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path
            d="M3 8h9M9 4l4 4-4 4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          />
        </svg>
      </button>

      <video
        ref={vid}
        className="story-canvas"
        src={src}
        muted
        playsInline
        webkit-playsinline="true"
        x5-playsinline="true"
        disablePictureInPicture
        preload="auto"
        aria-hidden="true"
        onError={(e) => {
          // portrait file missing: fall back to the desktop file
          if (e.currentTarget.getAttribute("src") !== VIDEO_DESKTOP) {
            e.currentTarget.src = VIDEO_DESKTOP;
          }
        }}
      />
      <div className="scrim" />

      <div className="panels">
        {PANELS.map((pn, i) =>
          pn.hero ? (
            <div className="panel hero" key={i}>
              <div className="eyebrow">
                Architecture · Construction · Interiors
              </div>
              <h1>
                <Words text="From the first dig" />
                <br />
                <Words text="to the" />{" "}
                <em>
                  <Words text="final detail." />
                </em>
              </h1>
              <p>
                We design, engineer and build premium residential and commercial
                spaces end to end. Scroll to walk through a building as it
                rises.
              </p>
              <div className="cta">
                <a href="#contact" className="btn light fill" data-magnetic>
                  Start your project
                </a>
                <a href="#gallery" className="btn light" data-magnetic>
                  View the project
                </a>
              </div>
            </div>
          ) : (
            <div className={"panel" + (pn.right ? " right" : "")} key={i}>
              <div className="eyebrow">{pn.eyebrow}</div>
              <h2>
                <Words text={pn.a} />{" "}
                <em>
                  <Words text={pn.b} />
                </em>
              </h2>
              <p>{pn.body}</p>
              {pn.end && (
                <div className="cta">
                  <a href="#contact" className="btn light fill" data-magnetic>
                    Build with us
                  </a>
                  <a href="#services" className="btn light" data-magnetic>
                    Our services
                  </a>
                </div>
              )}
            </div>
          ),
        )}
      </div>

      <div className="rail" ref={rail}>
        {STAGES.map((s, i) => (
          <div className="st" key={s}>
            <span className="lbl">{s}</span>
            <b>0{i + 1}</b>
            <span className="dot" />
          </div>
        ))}
      </div>

      <div className="meter">
        <div className="big" ref={pct}>
          0<sup>%</sup>
        </div>
        <div className="meta">
          <div>
            Chapter <b ref={stNum}>01</b> /{" "}
            {String(STAGES.length).padStart(2, "0")} —{" "}
            <b ref={stName}>{STAGES[0]}</b>
          </div>
          <div className="track">
            <i ref={trk} />
          </div>
        </div>
      </div>

      <div className="cue" ref={cue}>
        <span>Scroll to build</span>
        <i />
      </div>
    </section>
  );
}
