import "./whatsapp-badge.css";
import { COMPANY } from "./Sections.jsx";

const WA_NUMBER = COMPANY.phone.replace(/\D/g, ""); // digits only, e.g. 917411750986
const WA_TEXT = "Hi, I'd like to know more about Line And Build.";

export default function WhatsAppBadge() {
  return (
    <a
      className="wa-badge"
      href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(WA_TEXT)}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp"
    >
      <span className="wa-tip">Chat with us</span>
      <img src="/brand/whatsapp.png" alt="" aria-hidden="true" />
    </a>
  );
}
