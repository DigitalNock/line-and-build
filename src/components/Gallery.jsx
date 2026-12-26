export function Gallery() {
  let n = 0;
  return (
    <section id="gallery" className="lbg lbg-static">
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

      <div className="lbg-static-rows">
        {WORK_CHAPTERS.map((ch) => {
          const items = WORKS.filter((p) => p.chapter === ch.key);
          return (
            <div className="lbg-static-row" key={ch.key}>
              <div className="lbg-row-head">
                <span className="lbg-row-name">
                  {ch.no} — {ch.name}
                </span>
                <span className="lbg-row-count">
                  {wpad(items.length)} photos
                </span>
              </div>

              <div className="lbg-static-grid">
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
    </section>
  );
}
