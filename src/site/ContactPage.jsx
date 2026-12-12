import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { COMPANY, Footer } from "../components/Sections.jsx";
import { BackToTop } from "../components/BackToTop.jsx";
import { openConsult } from "../components/ConsultModal.jsx";
import "./contact-page.css";

const NEEDS = ["Architecture", "Construction", "Interiors", "Other"];
const HOURS = "Mon – Sat · 9:30 AM – 6:30 PM"; // placeholder: change to your real hours

const digits = COMPANY.phone.replace(/\D/g, "");
const addressQuery = encodeURIComponent(COMPANY.address);
const EMPTY = {
  name: "",
  company: "",
  phone: "",
  email: "",
  area: "",
  location: "",
  message: "",
};

const INFO = [
  { label: "Call us", value: COMPANY.phone, href: `tel:+${digits}` },
  {
    label: "WhatsApp",
    value: "Chat with our team",
    href: `https://wa.me/${digits}`,
  },
  { label: "Email", value: COMPANY.email, href: `mailto:${COMPANY.email}` },
  { label: "Working hours", value: HOURS },
];

function Field({ label, error, required, children }) {
  return (
    <div className="ct-field">
      <label>
        {label}
        {required && " *"}
      </label>
      {children}
      {error && <span className="ct-err">{error}</span>}
    </div>
  );
}

export default function ContactPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState(EMPTY);
  const [needs, setNeeds] = useState([]);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const toggleNeed = (n) =>
    setNeeds((list) =>
      list.includes(n) ? list.filter((x) => x !== n) : [...list, n],
    );

  const onSubmit = (e) => {
    e.preventDefault();
    const err = {};
    if (!form.name.trim()) err.name = "Please enter your name.";
    if (form.phone.replace(/\D/g, "").length < 10)
      err.phone = "Please enter a valid phone number.";
    if (!/^\S+@\S+\.\S+$/.test(form.email))
      err.email = "Please enter a valid email.";
    setErrors(err);
    if (Object.keys(err).length) return;

    const body = [
      `Name: ${form.name}`,
      `Company: ${form.company || "-"}`,
      `Phone: ${form.phone}`,
      `Email: ${form.email}`,
      `Needs: ${needs.join(", ") || "-"}`,
      `Approx. area (sq ft): ${form.area || "-"}`,
      `Project location: ${form.location || "-"}`,
      "",
      form.message,
    ].join("\n");
    const subject = `Project enquiry: ${needs.join(", ") || "General"}`;

    // opens the visitor's email app with the enquiry filled in (no backend yet)
    window.location.href = `mailto:${COMPANY.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
    setForm(EMPTY);
    setNeeds([]);
  };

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

  return (
    <main className="ct">
      <section className="ct-hero">
        <nav className="ct-crumbs">
          <Link to="/">Home</Link> <span>/</span> <span>Contact</span>
        </nav>
        <p className="ct-eyebrow">Get in touch</p>
        <h1>
          Let's build <em>together.</em>
        </h1>
      </section>

      <section className="ct-info">
        {INFO.map((c, i) => (
          <div className="ct-card" key={c.label}>
            <span className="ct-num">{String(i + 1).padStart(2, "0")}</span>
            <p className="ct-label">{c.label}</p>
            {c.href ? (
              <a
                className="ct-value"
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
              >
                {c.value}
              </a>
            ) : (
              <p className="ct-value">{c.value}</p>
            )}
          </div>
        ))}
      </section>

      <div className="ct-main">
        <section className="ct-form">
          <p className="ct-eyebrow dark">Project enquiry</p>
          <h2>Tell us about your project</h2>
          <p className="ct-sub">Fields marked * are required.</p>

          {sent && (
            <p className="ct-thanks">
              Your email app should open with your enquiry. If it doesn't, call
              us on {COMPANY.phone}.
            </p>
          )}

          <form onSubmit={onSubmit} noValidate>
            <div className="ct-grid2">
              <Field label="Full name" required error={errors.name}>
                <input
                  value={form.name}
                  onChange={set("name")}
                  aria-invalid={!!errors.name}
                />
              </Field>
              <Field label="Company">
                <input value={form.company} onChange={set("company")} />
              </Field>
              <Field label="Phone" required error={errors.phone}>
                <input
                  value={form.phone}
                  onChange={set("phone")}
                  aria-invalid={!!errors.phone}
                />
              </Field>
              <Field label="Email" required error={errors.email}>
                <input
                  type="email"
                  value={form.email}
                  onChange={set("email")}
                  aria-invalid={!!errors.email}
                />
              </Field>
            </div>

            <p className="ct-label">What do you need?</p>
            <div className="ct-chips">
              {NEEDS.map((n) => (
                <button
                  type="button"
                  key={n}
                  className={"ct-chip" + (needs.includes(n) ? " on" : "")}
                  aria-pressed={needs.includes(n)}
                  onClick={() => toggleNeed(n)}
                >
                  {n}
                </button>
              ))}
            </div>

            <div className="ct-grid2">
              <Field label="Approx. area (sq ft)">
                <input value={form.area} onChange={set("area")} />
              </Field>
              <Field label="Project location">
                <input value={form.location} onChange={set("location")} />
              </Field>
            </div>

            <Field label="Tell us about your project">
              <textarea value={form.message} onChange={set("message")} />
            </Field>

            <button type="submit" className="ct-submit">
              Send enquiry
            </button>
          </form>
          <p className="ct-note">
            Prefer to talk now?{" "}
            <button
              type="button"
              className="ct-link"
              onClick={() => openConsult()}
            >
              Book a consultation
            </button>
          </p>
        </section>

        <aside className="ct-side">
          <section className="ct-office">
            <p className="ct-eyebrow dark">Our studio</p>
            <h3>Visit us in Bengaluru</h3>
            <p>{COMPANY.address}</p>
            <p>
              <a href={`tel:+${digits}`}>{COMPANY.phone}</a>
              <br />
              <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
              <br />
              <a
                href={`https://${COMPANY.web.replace(/^https?:\/\//, "")}`}
                target="_blank"
                rel="noreferrer"
              >
                {COMPANY.web}
              </a>
            </p>
            <a
              className="ct-dir"
              href={`https://www.google.com/maps/dir/?api=1&destination=${addressQuery}`}
              target="_blank"
              rel="noreferrer"
            >
              Get directions
            </a>
          </section>

          <div className="ct-map">
            <iframe
              title="Line And Build office location"
              src={`https://www.google.com/maps?q=${addressQuery}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </aside>
      </div>

      <Footer onNav={onNav} />
      <BackToTop onNav={onNav} />
    </main>
  );
}
