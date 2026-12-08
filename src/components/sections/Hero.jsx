// Homepage introduction, service links, and animated brand artwork.
import {
  ArrowDown,
  ArrowUpRight,
  Clapperboard,
  Code2,
  Megaphone,
  Palette,
} from "lucide-react";
import { Link } from "react-router-dom";

const serviceCards = [
  {
    title: "WEB DEVELOPMENT",
    className: "float-card-one",
    icon: Code2,
    href: "/services/web-development",
  },
  {
    title: "DIGITAL MARKETING",
    className: "float-card-two",
    icon: Megaphone,
    href: "/services/social-media-marketing",
  },
  {
    title: "VIDEO EDITING",
    className: "float-card-three",
    icon: Clapperboard,
    href: "/services/video-editing",
  },
  {
    title: "GRAPHIC DESIGN",
    className: "float-card-four",
    icon: Palette,
    href: "/services/graphic-designing",
  },
];

function ServiceCard({ card }) {
  const Icon = card.icon;
  const className = `hero-float-card ${card.className}`;
  const content = (
    <>
      <span className="float-card-icon" aria-hidden="true">
        <Icon size={19} strokeWidth={1.6} />
      </span>
      <span>{card.title}</span>
    </>
  );

  if (card.href) {
    return (
      <Link
        className={`${className} hero-float-card-link`}
        to={card.href}
        aria-label={`Explore ${card.title}`}
      >
        {content}
      </Link>
    );
  }

  return <div className={className}>{content}</div>;
}

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      {/* Atmospheric layers are decorative; the content stays independently readable. */}
      <div className="hero-background" aria-hidden="true">
        <div className="hero-grid" />
        <div className="hero-glow hero-glow-one" />
        <div className="hero-glow hero-glow-two" />
        <div className="hero-grain" />
      </div>

      <div className="hero-content">
        <span className="hero-eyebrow">
          <span className="hero-eyebrow-dot" aria-hidden="true" />
          INDEPENDENT CREATIVE COLLECTIVE
        </span>

        <h1 className="hero-title" id="hero-title">
          <span className="hero-title-line">
            <span className="hero-word-mask">
              <span className="hero-word hero-word-one">Ideas</span>
            </span>{" "}
            <span className="hero-word-mask">
              <span className="hero-word hero-word-two">into</span>
            </span>
          </span>
          <span className="hero-title-line">
            <span className="hero-word-mask">
              <span className="hero-word hero-word-three hero-title-highlight">
                impactful
              </span>
            </span>
          </span>
          <span className="hero-title-line">
            <span className="hero-word-mask">
              <span className="hero-word hero-word-four">experiences</span>
            </span>
            <span className="hero-title-period">.</span>
          </span>
        </h1>

        <div className="hero-bottom">
          <p className="hero-description">
            We bring together creative minds, technical skills and bold ideas to
            build powerful digital experiences, meaningful brands and creative
            solutions that make an impact.
          </p>

          <div className="hero-actions">
            <a href="#work" className="hero-primary-btn">
              Explore Our Work
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a href="#about" className="hero-secondary-btn">
              Discover Us
              <ArrowDown size={16} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="hero-trust-line">
          <span className="hero-trust-dot" aria-hidden="true" />
          CREATIVITY MEETS TECHNOLOGY
        </div>
      </div>

      {/* Brand artwork uses the approved logo asset and CSS-only orbit details. */}
      <div className="hero-visual">
        <div className="hero-visual-top">
          <span>NEXCRAFTERA / 001</span>
          <span>INDEPENDENT BY DESIGN</span>
        </div>

        <div className="hero-artwork">
          <div className="artwork-orbit artwork-orbit-one" />
          <div className="artwork-orbit artwork-orbit-two" />
          <div className="artwork-orbit artwork-orbit-three" />
          <div className="artwork-circle artwork-circle-one" />
          <div className="artwork-circle artwork-circle-two" />

          <div className="nex-logo-stage">
            <div className="nex-logo-aura" />
            <img
              className="nex-logo-image"
              src="/images/nexcraft-nc-mark.png"
              alt="NexCraft NC monogram"
            />
          </div>

          <div className="artwork-caption">
            DIFFERENT MINDS.
            <br />
            ONE CREATIVE VISION.
          </div>
        </div>

        {/* All service cards link to their existing pages. */}
        {serviceCards.map((card) => (
          <ServiceCard card={card} key={card.title} />
        ))}

        <div className="hero-visual-bottom">
          <span>CRAFTING WHAT'S NEXT.</span>
          <span>DESIGN WITH PURPOSE.</span>
        </div>
      </div>

      <div className="hero-index" aria-hidden="true">
        <span>SCROLL TO EXPLORE</span>
        <span className="hero-index-line" />
        <span>01 / 05</span>
      </div>
    </section>
  );
}

export default Hero;
