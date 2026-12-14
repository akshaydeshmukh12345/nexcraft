// Homepage section describing the collective, its story, and its principles.
import {
  ArrowUpRight,
  Asterisk,
  CircleDot,
  MoveUpRight,
  Shapes,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { StaggerGroup, StaggerItem } from "../../lib/motion/Stagger";

const principles = [
  {
    number: "01",
    icon: Users,
    title: "Different Minds",
    description:
      "A collective of individual talents, perspectives and creative approaches.",
    tag: "COLLABORATION",
  },
  {
    number: "02",
    icon: Target,
    title: "One Vision",
    description:
      "Bringing design, technology and strategy together with a shared purpose.",
    tag: "DIRECTION",
  },
  {
    number: "03",
    icon: Sparkles,
    title: "Make an Impact",
    description:
      "Creating thoughtful work that people notice, remember and value.",
    tag: "CREATIVITY",
  },
];

function About() {
  const sectionRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const artworkY = useTransform(scrollYProgress, [0, 1], [16, -16]);

  return (
    <section
      className="about-section editorial-paper-surface editorial-paper-surface--microgrid"
      id="about"
      ref={sectionRef}
    >
      <div className="about-container">
        <div className="about-topline">
          <span>01 — WHO WE ARE</span>
          <span>NexCraft / INDEPENDENT CREATIVE COLLECTIVE</span>
        </div>

        <div className="about-hero">
          <div className="about-heading-wrap">
            <span className="about-kicker">
              <span className="about-kicker-dot" />A DIFFERENT KIND OF CREATIVE
              COLLECTIVE
            </span>

            <h2 className="about-heading">
              We think.
              <br />
              We create.
              <br />
              <span>We make</span>
              <br />
              <span className="about-heading-outline">things matter.</span>
            </h2>

            <div className="about-heading-meta">
              <span>DESIGN / DIGITAL / DEVELOPMENT</span>
              <span>SCROLL TO DISCOVER ↓</span>
            </div>
          </div>

          <div className="about-artwork">
            <motion.div
              className="creative-architecture"
              aria-hidden="true"
              style={prefersReducedMotion ? undefined : { y: artworkY }}
            >
              <div className="creative-architecture__light" />
              <svg
                className="creative-architecture__scene"
                viewBox="0 0 520 500"
                fill="none"
              >
                <defs>
                  <linearGradient
                    id="architecture-forest-front"
                    x1="70"
                    y1="170"
                    x2="188"
                    y2="350"
                  >
                    <stop stopColor="#244B38" />
                    <stop offset="1" stopColor="#102D21" />
                  </linearGradient>
                  <linearGradient
                    id="architecture-forest-side"
                    x1="118"
                    y1="170"
                    x2="198"
                    y2="350"
                  >
                    <stop stopColor="#173D2B" />
                    <stop offset="1" stopColor="#102D21" />
                  </linearGradient>
                  <linearGradient
                    id="architecture-forest-top"
                    x1="100"
                    y1="150"
                    x2="190"
                    y2="225"
                  >
                    <stop stopColor="#315641" />
                    <stop offset="1" stopColor="#173D2B" />
                  </linearGradient>
                  <linearGradient
                    id="architecture-gold"
                    x1="193"
                    y1="129"
                    x2="329"
                    y2="305"
                  >
                    <stop stopColor="#806C4F" />
                    <stop offset="0.28" stopColor="#B69A72" />
                    <stop offset="0.5" stopColor="#F5F0E6" />
                    <stop offset="0.72" stopColor="#B69A72" />
                    <stop offset="1" stopColor="#806C4F" />
                  </linearGradient>
                  <linearGradient
                    id="architecture-gold-shadow"
                    x1="248"
                    y1="100"
                    x2="334"
                    y2="326"
                  >
                    <stop stopColor="#F5F0E6" stopOpacity="0.76" />
                    <stop offset="0.44" stopColor="#B69A72" />
                    <stop offset="1" stopColor="#806C4F" />
                  </linearGradient>
                  <linearGradient
                    id="architecture-glass"
                    x1="292"
                    y1="68"
                    x2="446"
                    y2="228"
                  >
                    <stop stopColor="#F5F0E6" stopOpacity="0.72" />
                    <stop
                      offset="0.52"
                      stopColor="#F5F0E6"
                      stopOpacity="0.28"
                    />
                    <stop offset="1" stopColor="#B69A72" stopOpacity="0.12" />
                  </linearGradient>
                  <linearGradient
                    id="architecture-glass-side"
                    x1="365"
                    y1="102"
                    x2="451"
                    y2="246"
                  >
                    <stop stopColor="#F5F0E6" stopOpacity="0.5" />
                    <stop offset="1" stopColor="#173D2B" stopOpacity="0.12" />
                  </linearGradient>
                  <linearGradient
                    id="architecture-platform"
                    x1="120"
                    y1="340"
                    x2="410"
                    y2="430"
                  >
                    <stop stopColor="#315641" />
                    <stop offset="0.5" stopColor="#173D2B" />
                    <stop offset="1" stopColor="#102D21" />
                  </linearGradient>
                  <filter
                    id="architecture-soft-shadow"
                    x="-30%"
                    y="-30%"
                    width="160%"
                    height="180%"
                  >
                    <feGaussianBlur stdDeviation="11" />
                  </filter>
                </defs>

                <ellipse
                  className="creative-architecture__ground-shadow"
                  cx="263"
                  cy="426"
                  rx="166"
                  ry="25"
                  fill="#102D21"
                  opacity="0.16"
                  filter="url(#architecture-soft-shadow)"
                />

                <g className="creative-architecture__glass creative-architecture__glass--rear">
                  <polygon
                    points="306,96 391,47 461,83 376,132"
                    fill="url(#architecture-glass)"
                    stroke="#F5F0E6"
                    strokeOpacity="0.66"
                  />
                  <polygon
                    points="376,132 461,83 461,218 376,269"
                    fill="url(#architecture-glass-side)"
                    stroke="#F5F0E6"
                    strokeOpacity="0.56"
                  />
                  <path
                    d="M391 57L391 178"
                    stroke="#F5F0E6"
                    strokeOpacity="0.44"
                  />
                </g>

                <g className="creative-architecture__block creative-architecture__block--left">
                  <polygon
                    points="62,198 137,154 197,185 119,232"
                    fill="url(#architecture-forest-top)"
                  />
                  <polygon
                    points="62,198 119,232 119,358 62,324"
                    fill="url(#architecture-forest-front)"
                  />
                  <polygon
                    points="119,232 197,185 197,311 119,358"
                    fill="url(#architecture-forest-side)"
                  />
                  <path
                    d="M75 207L75 315"
                    stroke="#F5F0E6"
                    strokeOpacity="0.15"
                  />
                </g>

                <g className="creative-architecture__glass creative-architecture__glass--left">
                  <polygon
                    points="89,122 159,163 159,291 89,250"
                    fill="url(#architecture-glass)"
                    fillOpacity="0.5"
                    stroke="#F5F0E6"
                    strokeOpacity="0.7"
                  />
                  <path
                    d="M102 143L102 253"
                    stroke="#F5F0E6"
                    strokeOpacity="0.6"
                  />
                </g>

                <g className="creative-architecture__block creative-architecture__block--right">
                  <polygon
                    points="338,219 407,179 465,207 397,249"
                    fill="url(#architecture-forest-top)"
                  />
                  <polygon
                    points="338,219 397,249 397,333 338,302"
                    fill="url(#architecture-forest-front)"
                  />
                  <polygon
                    points="397,249 465,207 465,291 397,333"
                    fill="url(#architecture-forest-side)"
                  />
                  <path
                    d="M412 256L412 323"
                    stroke="#F5F0E6"
                    strokeOpacity="0.13"
                  />
                </g>

                <g className="creative-architecture__platform">
                  <polygon
                    points="108,355 267,264 429,344 260,439"
                    fill="url(#architecture-platform)"
                  />
                  <polygon
                    points="108,355 260,439 260,469 108,383"
                    fill="#102D21"
                  />
                  <polygon
                    points="260,439 429,344 429,374 260,469"
                    fill="#173D2B"
                  />
                  <path
                    d="M125 356L267 281L411 351"
                    stroke="#B69A72"
                    strokeOpacity="0.56"
                    strokeWidth="2"
                  />
                  <path
                    d="M133 369L258 437L404 356"
                    stroke="#F5F0E6"
                    strokeOpacity="0.16"
                  />
                </g>

                <g className="creative-architecture__sculpture">
                  <polygon
                    points="247,93 322,137 313,270 276,337 198,296 208,165"
                    fill="url(#architecture-gold)"
                  />
                  <polygon
                    points="247,93 273,143 250,220 198,296 208,165"
                    fill="#F5F0E6"
                    fillOpacity="0.34"
                  />
                  <polygon
                    points="247,93 322,137 275,165 273,143"
                    fill="url(#architecture-gold-shadow)"
                  />
                  <polygon
                    points="322,137 313,270 276,337 275,165"
                    fill="#806C4F"
                    fillOpacity="0.74"
                  />
                  <polygon
                    points="273,143 275,165 250,220 276,337 313,270 296,203"
                    fill="#B69A72"
                    fillOpacity="0.68"
                  />
                  <path
                    className="creative-architecture__reflection"
                    d="M247 106L267 145L247 211"
                    stroke="#F5F0E6"
                    strokeOpacity="0.92"
                    strokeWidth="3"
                  />
                  <path
                    d="M211 169L246 190L220 276"
                    stroke="#806C4F"
                    strokeOpacity="0.66"
                    strokeWidth="2"
                  />
                </g>

                <g className="creative-architecture__glass creative-architecture__glass--front">
                  <polygon
                    points="310,113 348,91 348,223 310,246"
                    fill="url(#architecture-glass)"
                    fillOpacity="0.42"
                    stroke="#F5F0E6"
                    strokeOpacity="0.5"
                  />
                </g>
              </svg>
            </motion.div>
          </div>
        </div>

        <div className="about-marquee" aria-hidden="true">
          <div className="about-marquee-track">
            {Array.from({ length: 4 }).map((_, index) => (
              <span key={index}>
                CRAFTING WHAT'S NEXT
                <Asterisk size={23} />
                CREATIVITY WITHOUT LIMITS
                <Asterisk size={23} />
              </span>
            ))}
          </div>
        </div>

        <div className="about-story">
          <div className="about-story-left">
            <span className="about-kicker">THE STORY BEHIND THE WORK</span>

            <h3>
              Not built around
              <br />
              one skill.
              <br />
              <span>Built around possibility.</span>
            </h3>
          </div>

          <div className="about-story-right">
            <span className="about-story-number">01 / OUR APPROACH</span>

            <p className="about-story-lead">
              NexCraft is an independent creative collective built around
              different talents, shared ambition and a passion for crafting
              meaningful digital experiences.
            </p>

            <p className="about-story-copy">
              From building websites and shaping visual identities to creating
              engaging content and digital strategies, we bring our individual
              strengths together to turn ideas into thoughtful, impactful work.
              Different skills, one shared vision — creating what's next.
            </p>

            <a href="#services" className="about-link">
              EXPLORE WHAT WE DO
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>

        <div className="about-principles">
          <div className="about-principles-heading">
            <div>
              <span className="about-kicker">WHAT DEFINES US</span>
              <h3>
                Our mindset.
                <br />
                <span>Our way of creating.</span>
              </h3>
            </div>

            <div className="about-principles-symbol">
              <Shapes size={40} strokeWidth={1} />
            </div>
          </div>

          <StaggerGroup className="about-principles-grid" stagger={0.08}>
            {principles.map((item) => {
              const Icon = item.icon;

              return (
                <StaggerItem
                  as="article"
                  variant="fade"
                  className="about-principle"
                  key={item.number}
                >
                  <div className="about-principle-top">
                    <span>{item.number}</span>
                    <Icon size={23} strokeWidth={1.4} />
                  </div>

                  <span className="about-principle-tag">{item.tag}</span>

                  <h4>{item.title}</h4>
                  <p>{item.description}</p>

                  <div className="about-principle-bottom">
                    <span>OUR PRINCIPLE</span>
                    <MoveUpRight size={18} />
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>

        <div className="about-endline">
          <span>CRAFTING WHAT'S NEXT.</span>
          <CircleDot size={17} />
          <span>TOGETHER, AS A COLLECTIVE.</span>
        </div>
      </div>
    </section>
  );
}

export default About;
