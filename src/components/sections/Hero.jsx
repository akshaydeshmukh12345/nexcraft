import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Megaphone,
  Clapperboard,
  Palette,
} from "lucide-react";

import { Link } from "react-router-dom";
import "./Hero.css";

const floatingItems = [
  {
    icon: Code2,
    label: "WEB DEVELOPMENT",
    className: "float-card-one",
    path: "/services/web-development",
  },
  {
    icon: Megaphone,
    label: "DIGITAL MARKETING",
    className: "float-card-two",
    path: "/services/social-media-marketing",
  },
  {
    icon: Clapperboard,
    label: "VIDEO EDITING",
    className: "float-card-three",
  },
  {
    icon: Palette,
    label: "GRAPHIC DESIGN",
    className: "float-card-four",
  },
];

function NexCraftEraLogo() {
  return (
    <svg
      className="nex-logo-svg"
      viewBox="0 0 600 420"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="NexCraftEra logo"
    >
      <defs>
        <linearGradient id="nex-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ead9b5" />
          <stop offset="55%" stopColor="#c9aa75" />
          <stop offset="100%" stopColor="#b99760" />
        </linearGradient>

        <linearGradient id="nex-ivory" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff8e9" />
          <stop offset="100%" stopColor="#e8dfcc" />
        </linearGradient>

        <linearGradient id="nex-green" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#164d3d" />
          <stop offset="100%" stopColor="#0d382e" />
        </linearGradient>
      </defs>

      <g className="logo-n">
        <path
          d="M90 105 L90 320 L143 320 L143 190 L315 320 L315 105 L263 105 L263 235 L90 105Z"
          fill="url(#nex-ivory)"
        />
      </g>

      <g className="logo-e">
        <path
          className="logo-e-top"
          d="M278 78 L510 78 L478 123 L278 123Z"
          fill="url(#nex-green)"
        />

        <path
          className="logo-e-middle"
          d="M337 183 L532 183 L502 225 L337 225Z"
          fill="url(#nex-gold)"
        />

        <path
          className="logo-e-bottom"
          d="M337 282 L505 282 L545 326 L337 326Z"
          fill="url(#nex-green)"
        />
      </g>

      <g className="logo-orbit">
        <path
          className="logo-orbit-shadow"
          d="M180 300 C250 257 345 209 430 143 C485 101 512 64 465 44 C405 18 306 56 235 104"
          fill="none"
          stroke="#b99660"
          strokeWidth="20"
          strokeLinecap="round"
        />

        <path
          className="logo-orbit-stroke"
          d="M180 300 C250 257 345 209 430 143 C485 101 512 64 465 44 C405 18 306 56 235 104"
          fill="none"
          stroke="url(#nex-gold)"
          strokeWidth="13"
          strokeLinecap="round"
        />
      </g>

      <g className="logo-sparkle">
        <path
          d="M515 4 C520 43 526 49 565 55 C526 61 520 68 515 107 C509 68 503 61 464 55 C503 49 509 43 515 4Z"
          fill="url(#nex-gold)"
        />
      </g>
    </svg>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-background">
        <div className="hero-grid" />
        <div className="hero-glow hero-glow-one" />
        <div className="hero-glow hero-glow-two" />
        <div className="hero-grain" />
      </div>

      <div className="hero-content">
        <div className="hero-eyebrow">
          <span className="hero-eyebrow-dot" />
          INDEPENDENT CREATIVE COLLECTIVE
        </div>

        <h1 className="hero-title">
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
              <span className="hero-word hero-title-highlight hero-word-three">
                impactful
              </span>
            </span>
          </span>

          <span className="hero-title-line">
            <span className="hero-word-mask">
              <span className="hero-word hero-word-four">
                experiences<span className="hero-title-period">.</span>
              </span>
            </span>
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
              <ArrowUpRight size={18} />
            </a>

            <a href="#about" className="hero-secondary-btn">
              Discover Us
              <ArrowDown size={16} />
            </a>
          </div>
        </div>

        <div className="hero-trust-line">
          <span className="hero-trust-dot" />
          CREATIVITY MEETS TECHNOLOGY
        </div>
      </div>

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
            <NexCraftEraLogo />
          </div>

          <div className="artwork-caption">
            DIFFERENT MINDS.
            <br />
            ONE CREATIVE VISION.
          </div>
        </div>

        {floatingItems.map((item) => {
          const Icon = item.icon;

          const cardContent = (
            <>
              <span className="float-card-icon">
                <Icon size={19} />
              </span>
              <span>{item.label}</span>
            </>
          );

          return item.path ? (
            <Link
              to={item.path}
              className={`hero-float-card ${item.className} hero-float-card-link`}
              key={item.label}
              aria-label={`Explore ${item.label}`}
            >
              {cardContent}
            </Link>
          ) : (
            <div
              className={`hero-float-card ${item.className}`}
              key={item.label}
            >
              {cardContent}
            </div>
          );
        })}

        <div className="hero-visual-bottom">
          <span>CRAFTING WHAT'S NEXT.</span>
          <span>DESIGN WITH PURPOSE.</span>
        </div>
      </div>

      <div className="hero-index">
        <span>SCROLL TO EXPLORE</span>
        <span className="hero-index-line" />
        <span>01 / 05</span>
      </div>
    </section>
  );
}

export default Hero;
