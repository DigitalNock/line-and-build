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
        <Heading a="SPACES WE HAVE" b="BROUGHT TO LIFE" />
        <div className="lbg-intro" data-reveal>
          <p className="lbg-lead">SPACES WE HAVE BROUGHT TO LIFE</p>
          <p>
            Every project tells a story of an idea brought to life. From
            thoughtfully designed homes to carefully executed commercial and
            interior spaces, our work reflects the way we approach every project
            — with attention to detail, quality craftsmanship and a clear
            understanding of our clients' needs. Explore a selection of our
            completed projects, each shaped by its own vision, requirements and
            design approach. From the initial groundwork to the finishing
            details, these spaces represent our commitment to creating places
            that are functional, well-crafted and built to stand the test of
            time.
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
