import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { SERVICE_PAGES } from "./siteData.js";
import { COMPANY } from "../components/Sections.jsx";
import { openConsult } from "../components/ConsultModal.jsx";
import "./site-header.css";

const NAV = [
  { label: "About", to: "/about" },
  {
    label: "Services",
    children: SERVICE_PAGES.map((s) => ({
      label: s.title,
      to: `/services/${s.slug}`,
    })),
  },
  {
    label: "Projects",
    children: [
      { label: "Completed", to: "/projects/completed" },
      { label: "Ongoing", to: "/projects/ongoing" },
    ],
  },
  { label: "Clients", to: "/clients" },
  { label: "Careers", to: "/careers" },
  { label: "Contact", to: "/contact" },
];

export default function SiteHeader({ loaderDone = true }) {
  const [past, setPast] = useState(false); // scrolled past the hero film
  const [atTop, setAtTop] = useState(true); // at the very top of the page
  const [hideOnDown, setHideOnDown] = useState(false);
  const [open, setOpen] = useState(false); // mobile menu
  const [drop, setDrop] = useState(null); // open dropdown label
  const headerRef = useRef(null);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const isHome = pathname === "/";

  // scroll state: solid bar after the hero, hide while scrolling down
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const story = document.querySelector(".story");
      setAtTop(y < 10);
      setPast(story ? story.getBoundingClientRect().bottom < 90 : y > 60);
      setHideOnDown(y > lastY && y > 300);
      lastY = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  // close menus when the page changes
  useEffect(() => {
    setOpen(false);
    setDrop(null);
  }, [pathname]);

  // close a dropdown when clicking outside the header
  useEffect(() => {
    const onDown = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setDrop(null);
      }
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  // on the home page, hide the bar during the preloader and the hero film
  const hidden = isHome && (!loaderDone || (!atTop && !past));

  const cls = [
    "hdr",
    past ? "solid" : "over-film",
    hideOnDown && !hidden ? "hide" : "",
    hidden ? "lbn-hidden" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const canHover = () => window.matchMedia("(hover: hover)").matches;

  // "About" is a section on the home page
  const goHash = (id) => (e) => {
    e.preventDefault();
    setOpen(false);
    const scrollToId = () =>
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    if (window.location.pathname === "/") {
      scrollToId();
    } else {
      navigate("/");
      setTimeout(scrollToId, 400);
    }
  };

  return (
    <header ref={headerRef} className={cls}>
      <Link to="/" className="logo lb-logo" aria-label={COMPANY.name}>
        <img className="l-light" src={COMPANY.logoLight} alt={COMPANY.name} />
        <img className="l-dark" src={COMPANY.logo} alt="" aria-hidden="true" />
      </Link>

      <nav className={"nav" + (open ? " open" : "")}>
        <NavLink to="/" end>
          Home
        </NavLink>

        {NAV.map((item) => {
          if (item.hash) {
            return (
              <a
                key={item.label}
                href={"/#" + item.hash}
                onClick={goHash(item.hash)}
              >
                {item.label}
              </a>
            );
          }

          if (item.children) {
            const isOpen = drop === item.label;
            return (
              <div
                key={item.label}
                className={"nav-drop" + (isOpen ? " open" : "")}
                onMouseEnter={() => canHover() && setDrop(item.label)}
                onMouseLeave={() => canHover() && setDrop(null)}
              >
                <a
                  href="#"
                  className="nav-trigger"
                  aria-expanded={isOpen}
                  onClick={(e) => {
                    e.preventDefault();
                    setDrop(isOpen ? null : item.label);
                  }}
                >
                  {item.label}
                  <span className="lbn-caret" aria-hidden="true" />
                </a>
                <div className="nav-menu">
                  {item.children.map((c) => (
                    <Link key={c.to} to={c.to}>
                      {c.label}
                    </Link>
                  ))}
                </div>
              </div>
            );
          }

          return (
            <NavLink key={item.label} to={item.to}>
              {item.label}
            </NavLink>
          );
        })}
      </nav>

      <a
        href="#contact"
        className="btn hdr-cta"
        onClick={(e) => {
          e.preventDefault();
          setOpen(false);
          openConsult();
        }}
        data-magnetic
      >
        Book a consultation
      </a>

      <button
        type="button"
        className="menu-btn"
        aria-label="Menu"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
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
