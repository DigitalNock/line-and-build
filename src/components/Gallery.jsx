/* ---------- horizontal gallery: one row per chapter, rows move in opposite directions ---------- */
export function Gallery() {
  const ref = useRef(null), // the pinned panel (sticks to the screen while the rows move)
    bar = useRef(null);

  useLayoutEffect(() => {
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);

    const ctx = gsap.context(() => {
      const pin = ref.current;
      const rowEls = gsap.utils.toArray(".lbg-row", pin);

      // one data object per row
      const rows = rowEls.map((el, r) => {
        const track = el.querySelector(".lbg-track");
        const cards = gsap.utils.toArray(".lbg-card", track);
        return {
          // rows 0, 2, … slide left; rows 1, 3, … slide right
          toLeft: r % 2 === 0,
          track,
          cards,
          imgs: cards.map((c) => c.querySelector(".lbg-img")),
          count: el.querySelector(".lbg-row-count b"),
          mids: [],
          lastCount: -1,
        };
      });

      const widthOf = (row) =>
        Math.max(0, row.track.scrollWidth - window.innerWidth);

      const measure = () => {
        rows.forEach((row) => {
          row.mids = row.cards.map((c) => c.offsetLeft + c.offsetWidth / 2);
        });
      };

      const update = (progress) => {
        const vw = window.innerWidth;
        bar.current.style.transform = `scaleX(${progress})`;

        rows.forEach((row) => {
          const dist = widthOf(row);
          // opposite rows count the same progress in opposite directions
          const slid = (row.toLeft ? progress : 1 - progress) * dist;
          row.track.style.transform = `translate3d(${(-slid).toFixed(1)}px,0,0)`;

          // counter for this row (only touch the DOM when the number changes)
          const centre = slid + vw / 2;
          let n = 0;
          while (n < row.mids.length && row.mids[n] <= centre) n++;
          n = Math.max(1, n);
          if (n !== row.lastCount) {
            row.lastCount = n;
            row.count.textContent = wpad(n);
          }

          // gentle parallax inside visible photos
          for (let i = 0; i < row.imgs.length; i++) {
            const d = (row.mids[i] - slid - vw / 2) / vw;
            if (d < -1.3 || d > 1.3) continue;
            row.imgs[i].style.transform =
              `translate3d(${(-d * 24).toFixed(1)}px,0,0) scale(1.1)`;
          }
        });
      };

      ScrollTrigger.create({
        trigger: pin,
        start: "top top",
        end: () => "+=" + Math.max(1, ...rows.map(widthOf)) * GALLERY_SPEED,
        pin: true,
        scrub: true, // follows Lenis directly (no extra lag)
        invalidateOnRefresh: true,
        onRefresh: (self) => {
          measure();
          update(self.progress);
        },
        onUpdate: (self) => update(self.progress),
      });

      measure();
      update(0);
    }, ref);

    return () => {
      window.removeEventListener("load", onLoad);
      ctx.revert();
    };
  }, []);

  let n = 0;
  return (
    <section id="gallery" className="lbg">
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

      <div className="lbg-pin" ref={ref}>
        <div className="lbg-rows">
          {WORK_CHAPTERS.map((ch) => {
            const items = WORKS.filter((p) => p.chapter === ch.key);
            return (
              <div className="lbg-row" key={ch.key}>
                <div className="lbg-row-head">
                  <span className="lbg-row-name">{ch.name}</span>
                  <span className="lbg-row-count">
                    <b>01</b> / {wpad(items.length)}
                  </span>
                </div>

                <div className="lbg-track">
                  <div className="lbg-chapter">
                    <span className="lbg-chapter-no">{ch.no}</span>
                    <h5>{ch.name}</h5>
                    <p>{ch.note}</p>
                    <small>{items.length} photos</small>
                  </div>

                  {items.map((p) => {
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
                            style={{
                              backgroundImage: `url("${workUrl(p.img)}")`,
                            }}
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
                  })}
                </div>
              </div>
            );
          })}
        </div>

        <div className="lbg-progress">
          <div className="lbg-count">
            <em>Scroll</em>
            <div className="lbg-progress-bar">
              <i ref={bar} />
            </div>
            <span>{wpad(WORKS.length)} photos</span>
          </div>
        </div>
      </div>
    </section>
  );
}
