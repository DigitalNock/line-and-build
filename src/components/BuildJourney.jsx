import React, { useEffect, useRef, useState } from "react";
import "./journey.css";

/* ---------- from scratch to completion: a scroll-driven build ----------
   Photos come from public/gallery/ (the Our Work images).
   Change img / title / text below to use other photos or wording. */
const JOURNEY = [
  {
    phase: "Construction",
    label: "Foundation & columns",
    title: "It starts with the ground.",
    text: "Site development, footings and the first columns rise from an empty plot.",
    img: "gallery/work-11.webp",
    kind: "On Site",
  },
  {
    phase: "Construction",
    label: "RCC structure",
    title: "The frame takes shape.",
    text: "Columns, beams and slabs go up floor by floor, checked at every stage.",
    img: "gallery/work-04.webp",
    kind: "On Site",
  },
  {
    phase: "Construction",
    label: "Walls & façade",
    title: "Walls, openings and a face.",
    text: "Blockwork, windows and the exterior finish give the building its character.",
    img: "gallery/work-03.webp",
    kind: "On Site",
  },
  {
    phase: "Construction",
    label: "Completed exterior",
    title: "Built to stand the test of time.",
    text: "The finished façade, landscaped and ready for the people who will use it.",
    img: "gallery/work-14.webp",
    kind: "Completed",
  },
  {
    phase: "Interiors",
    label: "Interior design",
    title: "Planned before it's built.",
    text: "Concepts, space planning and 3D views fix every material and detail first.",
    img: "gallery/work-15.webp",
    kind: "3D Design",
  },
  {
    phase: "Interiors",
    label: "Interior completed",
    title: "The space, delivered.",
    text: "Furniture, lighting and finishes executed in-house to match the design.",
    img: "gallery/work-16.webp",
    kind: "Completed",
  },
];
const N = JOURNEY.length;
const pad = (n) => String(n).padStart(2, "0");

/* the building drawing: each <g data-stage> draws in during its stage */
function BuildDrawing({ svgRef }) {
  const L = { pathLength: 1 };
  return (
    <svg ref={svgRef} className="bj-svg" viewBox="0 0 420 290" aria-hidden="true">
      {/* 3 · solid wall tint (fades in when the building is complete) */}
      <g data-stage="3">
        <rect className="fill" x="70" y="86" width="290" height="150" />
      </g>

      {/* 0 · ground, footings, plinth */}
      <g data-stage="0">
        <path {...L} d="M10 250H410" />
        {[80, 170, 260, 350].map((x) => (
          <rect {...L} key={x} x={x - 12} y="250" width="24" height="18" />
        ))}
        <rect {...L} x="70" y="236" width="290" height="8" />
        <path {...L} className="thin" d="M10 258l8-8M30 258l8-8M50 258l8-8M380 258l8-8M400 258l8-8" />
      </g>

      {/* 1 · columns and slabs */}
      <g data-stage="1">
        {[80, 170, 260, 350].map((x) => (
          <rect {...L} key={x} x={x - 3} y="86" width="6" height="150" />
        ))}
        <rect {...L} x="70" y="160" width="290" height="6" />
        <rect {...L} x="66" y="80" width="298" height="6" />
      </g>

      {/* 2 · walls, windows, fins, parapet */}
      <g data-stage="2">
        <path {...L} d="M66 80V64H364V80" />
        <rect {...L} x="100" y="182" width="50" height="40" />
        <rect {...L} x="100" y="102" width="50" height="40" />
        <rect {...L} x="278" y="102" width="54" height="40" />
        <path {...L} d="M125 182v40M125 102v40M305 102v40" className="thin" />
        <path {...L} d="M190 92v62M205 92v62M220 92v62M235 92v62M250 92v62" />
      </g>

      {/* 3 · door, landscape, glass */}
      <g data-stage="3">
        <rect {...L} x="285" y="180" width="40" height="56" />
        <circle {...L} cx="318" cy="210" r="2" />
        <circle {...L} cx="392" cy="208" r="22" />
        <path {...L} d="M392 230v20M20 250c6-14 18-14 24 0M44 250c6-12 16-12 22 0" />
        <rect className="fill glass" x="100" y="102" width="50" height="40" />
        <rect className="fill glass" x="278" y="102" width="54" height="40" />
        <rect className="fill glass" x="100" y="182" width="50" height="40" />
      </g>

      {/* 4 · interior design (yellow outlines inside) */}
      <g data-stage="4" className="acc">
        <path {...L} d="M215 166v16" />
        <circle {...L} cx="215" cy="187" r="5" />
        <rect {...L} x="188" y="208" width="54" height="5" />
        <path {...L} d="M194 213v23M236 213v23M180 236v-20h6v20M244 236v-20h6v20" />
        <rect {...L} x="182" y="110" width="76" height="4" />
        <rect {...L} x="182" y="132" width="76" height="4" />
        <path {...L} d="M190 110v-10h10v10M220 132v-12h8v12M240 110v-8h8v8" />
      </g>

      {/* 5 · interior completed (fills + light) */}
      <g data-stage="5">
        <circle className="fill glow" cx="215" cy="190" r="26" />
        <rect className="fill yel" x="188" y="208" width="54" height="5" />
        <rect className="fill yel" x="180" y="216" width="6" height="20" />
        <rect className="fill yel" x="244" y="216" width="6" height="20" />
        <circle className="fill yel" cx="215" cy="187" r="5" />
        <rect className="fill yel" x="190" y="100" width="10" height="10" />
        <rect className="fill yel" x="220" y="120" width="8" height="12" />
      </g>

      {/* drawing labels */}
      <g className="bj-lbl">
        <text x="12" y="284">± 0.00 GL</text>
        <text x="370" y="158">GF</text>
        <text x="370" y="78">FF</text>
      </g>
    </svg>
  );
}

export default function BuildJourney() {
  const ref = useRef(null),
    svg = useRef(null),
    bar = useRef(null),
    pct = useRef(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const groups = Array.from(svg.current.querySelectorAll("[data-stage]"));
    let raf = 0,
      last = -1;
    const run = () => {
      raf = 0;
      const r = ref.current.getBoundingClientRect();
      const total = Math.max(1, r.height - window.innerHeight);
      const p = Math.min(1, Math.max(0, -r.top / total));
      const f = p * N; // 0 … 6
      groups.forEach((g) => {
        const t = Math.min(1, Math.max(0, (f - +g.dataset.stage) * 1.15));
        g.style.strokeDashoffset = String(1 - t);
        g.style.setProperty("--t", t);
      });
      bar.current.style.transform = `scaleX(${p})`;
      pct.current.textContent = Math.round(p * 100);
      const a = Math.min(N - 1, Math.floor(f));
      if (a !== last) {
        last = a;
        setActive(a);
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(run);
    };
    run();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // click a stage to jump to it
  const jump = (i) => {
    const r = ref.current.getBoundingClientRect();
    const total = r.height - window.innerHeight;
    const top = window.scrollY + r.top + ((i + 0.55) / N) * total;
    window.scrollTo({ top, behavior: "smooth" });
  };

  const s = JOURNEY[active];
  return (
    <section id="journey" className="bj" ref={ref} style={{ "--n": N }}>
      <div className="bj-sticky">
        <div className="bj-grid">
          {/* LEFT: text + drawing */}
          <div className="bj-left">
            <div className="bj-eyebrow">From scratch to completion</div>
            <div className="bj-stage" key={active}>
              <div className="bj-num">
                <b>{pad(active + 1)}</b>
                <span>/ {pad(N)}</span>
                <em className={s.phase === "Interiors" ? "int" : ""}>{s.phase}</em>
              </div>
              <small>{s.label}</small>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
            <div className="bj-sheet">
              <BuildDrawing svgRef={svg} />
              <span className="bj-sheet-tag">Section · elevation</span>
            </div>
          </div>

          {/* RIGHT: real photos */}
          <div className="bj-right">
            <div className="bj-photos">
              {JOURNEY.map((j, i) => (
                <div
                  key={j.img}
                  className={"bj-shot" + (i <= active ? " on" : "")}
                  style={{ backgroundImage: `url("${j.img}")`, zIndex: i + 1 }}
                  role="img"
                  aria-label={j.label}
                />
              ))}
              <span className={"bj-kind" + (s.kind === "Completed" ? " done" : s.kind === "On Site" ? " site" : "")}>{s.kind}</span>
              <span className="bj-pct">
                <b ref={pct}>0</b>% complete
              </span>
            </div>
          </div>
        </div>

        {/* stage rail */}
        <div className="bj-rail">
          <div className="bj-rail-bar">
            <i ref={bar} />
          </div>
          <ol>
            {JOURNEY.map((j, i) => (
              <li key={j.label} className={i < active ? "done" : i === active ? "on" : ""}>
                <button type="button" onClick={() => jump(i)}>
                  <b>{pad(i + 1)}</b>
                  <span>{j.label}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
