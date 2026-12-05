import {
  ArrowUpRight,
  Code2,
  Megaphone,
  Palette,
  Clapperboard,
  Sparkles,
} from "lucide-react";

import { Link } from "react-router-dom";
import "./Services.css";

const services = [
  {
    number: "01",
    title: "Web Development",
    shortTitle: "DIGITAL EXPERIENCES",
    description:
      "Modern, responsive and high-performance websites built around your brand and business goals.",
    details: [
      "Frontend Development",
      "Backend Development",
      "Full-Stack Solutions",
    ],
    icon: Code2,
    visual: "web",
    visualLabel: "CODE / BUILD / LAUNCH",
    path: "/services/web-development",
  },
  {
    number: "02",
    title: "Social Media & Digital Marketing",
    shortTitle: "BRAND CONNECTIONS",
    description:
      "Strategic digital presence and creative campaigns that help brands connect with the right audience.",
    details: [
      "Social Media Management",
      "Content Strategy",
      "Digital Campaigns",
    ],
    icon: Megaphone,
    visual: "marketing",
    visualLabel: "REACH / ENGAGE / GROW",
    path: "/services/social-media-marketing",
  },
  {
    number: "03",
    title: "Graphic Designing",
    shortTitle: "VISUAL IDENTITIES",
    description:
      "Thoughtful visual communication and distinctive design systems that give brands their identity.",
    details: ["Brand Identity", "Social Media Creatives", "Marketing Design"],
    icon: Palette,
    visual: "design",
    visualLabel: "IMAGINE / DESIGN / DEFINE",
    path: "/services/graphic-designing",
  },
  {
    number: "04",
    title: "Video Editing",
    shortTitle: "MOTION & STORYTELLING",
    description:
      "Purposeful visual storytelling through engaging edits, motion and polished video content.",
    details: ["Reels & Shorts", "Promotional Videos", "Video Post-Production"],
    icon: Clapperboard,
    visual: "video",
    visualLabel: "FRAME / MOTION / STORY",
    path: "/services/video-editing",
  },
];

function ServiceArtwork({ visual, label, Icon }) {
  const departmentNumber = {
    web: "01",
    marketing: "02",
    design: "03",
    video: "04",
  };

  return (
    <div className={`service-artwork service-artwork-${visual}`}>
      <div className="service-art-grid" />

      <div className="service-art-top">
        <span>CREATIVE DEPARTMENT</span>
        <span>{departmentNumber[visual]}</span>
      </div>

      {visual === "web" && (
        <div className="service-web-visual">
          <div className="web-window">
            <div className="web-window-bar">
              <i />
              <i />
              <i />
              <span>yourbrand.website</span>
            </div>

            <div className="web-window-content">
              <div className="web-window-nav">
                <b>BRAND.</b>
                <span />
                <span />
                <span />
              </div>

              <div className="web-window-copy">
                <span>DESIGN THE FUTURE.</span>

                <strong>
                  Build
                  <br />
                  something
                  <br />
                  <em>meaningful.</em>
                </strong>

                <div className="web-window-button">
                  EXPLORE <ArrowUpRight size={12} />
                </div>
              </div>

              <div className="web-window-orb" />
            </div>
          </div>

          <div className="web-code-chip">&lt; / &gt;</div>
          <div className="web-floating-label">RESPONSIVE BY DESIGN</div>
        </div>
      )}

      {visual === "marketing" && (
        <div className="service-marketing-visual">
          <div className="marketing-orbit marketing-orbit-one" />
          <div className="marketing-orbit marketing-orbit-two" />
          <div className="marketing-sun" />

          <div className="marketing-main-word">
            REACH<span>.</span>
          </div>

          <div className="marketing-side-label">
            MAKE
            <br />
            NOISE.
          </div>

          <div className="marketing-stats">
            <span>IDEAS THAT TRAVEL</span>
            <strong>+∞</strong>
          </div>

          <div className="marketing-spark">
            <Sparkles size={24} />
          </div>
        </div>
      )}

      {visual === "design" && (
        <div className="service-design-visual">
          <div className="design-circle" />
          <div className="design-square" />
          <div className="design-ring" />
          <div className="design-type">Aa</div>

          <div className="design-mini-card">
            <span>TYPE STUDY</span>
            <strong>Ag</strong>
            <i />
            <i />
            <i />
          </div>

          <div className="design-side-text">
            FORM
            <br />
            MEETS
            <br />
            FEELING.
          </div>

          <span className="design-plus">+</span>
        </div>
      )}

      {visual === "video" && (
        <div className="service-video-visual">
          <div className="video-frame video-frame-back" />

          <div className="video-frame video-frame-front">
            <div className="video-frame-image">
              <div className="video-frame-sun" />
              <div className="video-frame-mountain mountain-one" />
              <div className="video-frame-mountain mountain-two" />
            </div>

            <div className="video-frame-controls">
              <span>00:12</span>

              <div className="video-timeline">
                <i />
              </div>

              <span>00:30</span>
            </div>
          </div>

          <div className="video-play">▶</div>
          <div className="video-floating-tag">FRAME 024</div>
          <div className="video-side-line" />
        </div>
      )}

      <div className="service-art-bottom">
        <span>{label}</span>
        <Icon size={19} strokeWidth={1.5} />
      </div>
    </div>
  );
}

function Services() {
  return (
    <section className="services-section" id="services">
      <div className="services-container">
        <div className="services-topline">
          <span>02 — WHAT WE DO</span>
          <span>OUR CREATIVE CAPABILITIES / 2026</span>
        </div>

        <div className="services-header">
          <div className="services-heading-wrap">
            <span className="services-eyebrow">
              <span className="services-eyebrow-dot" />
              IDEAS, MADE REAL
            </span>

            <h2 className="services-heading">
              Creative skills.
              <br />
              <span>Meaningful impact.</span>
            </h2>
          </div>

          <div className="services-intro-wrap">
            <span className="services-intro-index">A COLLECTIVE OF SKILLS</span>

            <p className="services-intro">
              Different disciplines, one creative approach. We bring together
              the right skills to take ideas from concept to completion.
            </p>
          </div>
        </div>

        <div className="services-grid">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <Link
                to={service.path}
                className={`service-card service-card-${service.visual}`}
                key={service.number}
                aria-label={`Explore ${service.title}`}
              >
                <ServiceArtwork
                  visual={service.visual}
                  label={service.visualLabel}
                  Icon={Icon}
                />

                <div className="service-card-content">
                  <div className="service-card-meta">
                    <span>{service.number} / 04</span>
                    <span>{service.shortTitle}</span>
                  </div>

                  <div className="service-title-row">
                    <h3>{service.title}</h3>

                    <span
                      className="service-arrow"
                      aria-hidden="true"
                      title={`Explore ${service.title}`}
                    >
                      <ArrowUpRight size={21} />
                    </span>
                  </div>

                  <p className="service-description">{service.description}</p>

                  <div className="service-tags">
                    {service.details.map((detail) => (
                      <span key={detail}>{detail}</span>
                    ))}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="services-footer">
          <span>GOOD IDEAS DESERVE GREAT EXECUTION.</span>

          <a href="#contact">
            HAVE A PROJECT IN MIND?
            <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Services;
