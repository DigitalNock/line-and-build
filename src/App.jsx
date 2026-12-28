import { useState, useRef, useEffect, useLayoutEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import HeroVideo from "./site/HeroVideo.jsx";
import { About } from "./components/About.jsx";
import WhatsAppBadge from "./components/WhatsAppBadge.jsx";
import {
  Loader,
  Cursor,
  Marquee,
  Sectors,
  Services,
  Gallery,
  Contact,
  Footer,
  COMPANY,
} from "./components/Sections.jsx";
import { Process } from "./components/Process.jsx";
import { VideoGallery } from "./components/VideoGallery.jsx";
import { BrandPartners } from "./components/BrandPartners.jsx";
import { ConsultModal } from "./components/ConsultModal.jsx";
import { BackToTop } from "./components/BackToTop.jsx";
import SiteHeader from "./site/SiteHeader.jsx";
import { ServicePage } from "./site/InnerPages.jsx";
import {
  ScrollToTop,
  ProjectsPage,
  ClientsPage,
  CareersPage,
  NotFound,
} from "./site/InnerPages.jsx";
import ContactPage from "./site/ContactPage.jsx";
import AboutPage from "./site/AboutPage.jsx";

export default function App() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  const [loadP, setLoadP] = useState(0);
  const [ready, setReady] = useState(false);
  const [entered, setEntered] = useState(false);
  const lenisRef = useRef(null);
  const mobile =
    typeof window !== "undefined" &&
    window.matchMedia("(max-width:980px)").matches;

  // the intro loader only exists on the home page, so only lock scrolling there
  const locked = isHome && !entered;

  /* smooth scrolling (Lenis) synced with GSAP ScrollTrigger */
  useEffect(() => {
    if (typeof Lenis !== "function") return;
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);
  useEffect(() => {
    if (typeof Lenis !== "function") return;
    // phones and tablets use the browser's own scrolling, which is smoother with the pinned hero
    if (window.matchMedia("(hover: none)").matches) return;
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);
  useEffect(() => {
    if (lenisRef.current)
      locked ? lenisRef.current.stop() : lenisRef.current.start();
    document.body.style.overflow = locked ? "hidden" : "";
  }, [locked]);

  /* generic reveals: split headings + fade-up blocks */
  useLayoutEffect(() => {
    if (!ready) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray("[data-split]").forEach((h) =>
        gsap.from(h.querySelectorAll(".w"), {
          yPercent: 115,
          duration: 1.2,
          ease: "power4.out",
          stagger: 0.05,
          scrollTrigger: { trigger: h, start: "top 86%" },
        }),
      );
      gsap.utils.toArray("[data-reveal]").forEach((el) =>
        gsap.from(el, {
          y: 50,
          autoAlpha: 0,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%" },
        }),
      );
      gsap.utils.toArray(".eyebrow").forEach((el) => {
        if (el.closest(".story")) return;
        gsap.from(el, {
          x: -30,
          autoAlpha: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%" },
        });
      });
    });
    requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => ctx.revert();
  }, [ready]);

  /* hero entrance once the loader lifts (home page only) */
  useEffect(() => {
    if (!entered || !isHome) return;
    gsap.fromTo(
      ".panel.hero .w",
      { yPercent: 115 },
      { yPercent: 0, duration: 1.4, ease: "power4.out", stagger: 0.06 },
    );
    gsap.fromTo(
      ".panel.hero .eyebrow, .panel.hero p, .panel.hero .cta, .meter",
      { y: 26, autoAlpha: 0 },
      {
        y: 0,
        autoAlpha: 1,
        duration: 1.2,
        ease: "power3.out",
        stagger: 0.08,
        delay: 0.3,
      },
    );
    gsap.fromTo(
      ".rail",
      { autoAlpha: 0 },
      { autoAlpha: 1, duration: 1.2, delay: 0.6 },
    );
  }, [entered, isHome]);

  const onNav = (hash) => {
    if (hash === "#top") {
      if (lenisRef.current) lenisRef.current.scrollTo(0, { duration: 1.6 });
      else window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.querySelector(hash);
    if (!el) return;
    if (lenisRef.current) lenisRef.current.scrollTo(el, { duration: 1.6 });
    else el.scrollIntoView({ behavior: "smooth" });
  };

  /* in-page links (href="#...") on the home page */
  useEffect(() => {
    const h = (e) => {
      const a = e.target.closest && e.target.closest('a[href^="#"]');
      if (!a || a.closest(".hdr") || a.closest("footer")) return;
      e.preventDefault();
      onNav(a.getAttribute("href"));
    };
    document.addEventListener("click", h);
    return () => document.removeEventListener("click", h);
  }, []);

  return (
    <>
      <Cursor />
      <ScrollToTop />
      <SiteHeader loaderDone={entered} />

      <Routes>
        <Route
          path="/"
          element={
            <Home
              loadP={loadP}
              ready={ready}
              setEntered={setEntered}
              setLoadP={setLoadP}
              setReady={setReady}
              mobile={mobile}
              onNav={onNav}
            />
          }
        />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services/:slug" element={<ServicePage />} />
        <Route
          path="/projects/completed"
          element={<ProjectsPage status="completed" />}
        />
        <Route
          path="/projects/ongoing"
          element={<ProjectsPage status="ongoing" />}
        />
        <Route path="/clients" element={<ClientsPage />} />
        <Route path="/careers" element={<CareersPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      <ConsultModal lenisRef={lenisRef} company={COMPANY} />
    </>
  );
}

function Home({ loadP, ready, setEntered, setLoadP, setReady, mobile, onNav }) {
  return (
    <>
      <Loader progress={loadP} ready={ready} onDone={() => setEntered(true)} />
      <HeroVideo
        onReady={() => setReady(true)}
        onProgress={(p) => setLoadP(p)}
      />
      <Marquee />
      <About />

      <Sectors />
      <Services />
      <Gallery />
      <VideoGallery />
      <Process />
      <BrandPartners />
      <Contact />
      <Footer onNav={onNav} />
      <BackToTop onNav={onNav} />
      <WhatsAppBadge />
    </>
  );
}
