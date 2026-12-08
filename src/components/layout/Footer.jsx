// Shared footer with exploration links, project CTA, and current-year notice.
import {
  ArrowDownRight,
  ArrowUpRight,
  MoveUpRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import { serviceCatalog } from "../../data/serviceCatalog";

const footerLinks = [
  { label: "About", to: "/about" },
  { label: "All Services", to: "/services" },
  { label: "Portfolio", to: "/work" },
  { label: "FAQs", to: "/faq" },
  { label: "Reviews", to: "/reviews" },
  { label: "Contact", to: "/contact" },
  { label: "Privacy Policy", to: "/privacy" },
  { label: "Terms & Conditions", to: "/terms" },
];

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-brand-block">
            <span className="footer-eyebrow">
              INDEPENDENT CREATIVE COLLECTIVE
            </span>

            <Link to="/" className="footer-brand" aria-label="NexCraft home">
              <img
                src="/images/nexcraft-nc-mark.png"
                alt="NexCraft NC monogram"
                className="footer-brand-image"
              />
            </Link>

            <p className="footer-description">
              Different minds. Different skills. One shared vision. We bring
              creativity, design and technology together to build meaningful
              digital experiences.
            </p>
          </div>

          <div className="footer-links-group">
            <div className="footer-column">
              <span className="footer-column-title">EXPLORE</span>

              {footerLinks.map((link) => (
                <Link to={link.to} key={link.label}>
                  {link.label}
                  <ArrowUpRight size={13} />
                </Link>
              ))}
            </div>

            <div className="footer-column">
              <span className="footer-column-title">WHAT WE DO</span>

              {serviceCatalog.map((service) => (
                <Link to={service.path} key={service.category}>
                  {service.category}
                  <ArrowUpRight size={13} />
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-cta" id="contact">
          <span className="footer-eyebrow">HAVE SOMETHING IN MIND?</span>

          <div className="footer-cta-content">
            <h2>
              Let's create
              <br />
              <span>something meaningful.</span>
            </h2>

            <Link to="/start-a-project" className="footer-cta-button">
              START A PROJECT
              <MoveUpRight size={19} />
            </Link>
          </div>
        </div>

        <div className="footer-bottom">
          <a href="#root" className="footer-back-top">
            BACK TO TOP
            <ArrowDownRight size={15} />
          </a>

          <span className="footer-copyright">
            © {currentYear} NexCraft. ALL RIGHTS RESERVED.
          </span>

          <span className="footer-made">
            MADE WITH INTENTION <span>✳</span>
          </span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
