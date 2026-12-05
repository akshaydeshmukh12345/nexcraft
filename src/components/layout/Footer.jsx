import {
  ArrowDownRight,
  ArrowUpRight,
  Instagram,
  Linkedin,
  MoveUpRight,
} from "lucide-react";

import "./Footer.css";

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Our Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

const services = [
  "Web Development",
  "Graphic Design",
  "Digital Marketing",
  "Video Editing",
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

            <a href="#home" className="footer-brand">
              NexCraftEra<span>.</span>
            </a>

            <p className="footer-tagline">CRAFTING WHAT'S NEXT.</p>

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
                <a href={link.href} key={link.label}>
                  {link.label}
                  <ArrowUpRight size={13} />
                </a>
              ))}
            </div>

            <div className="footer-column">
              <span className="footer-column-title">WHAT WE DO</span>

              {services.map((service) => (
                <a href="#services" key={service}>
                  {service}
                  <ArrowUpRight size={13} />
                </a>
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

            <a href="#contact" className="footer-cta-button">
              START A PROJECT
              <MoveUpRight size={19} />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <a href="#home" className="footer-back-top">
            BACK TO TOP
            <ArrowDownRight size={15} />
          </a>

          <span className="footer-copyright">
            © {currentYear} NexCraftEra. ALL RIGHTS RESERVED.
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
