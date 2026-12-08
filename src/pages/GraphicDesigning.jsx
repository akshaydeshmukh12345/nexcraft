// Graphic design service page, from visual identity services to delivery process.
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  PenTool,
  Palette,
  Type,
  Layers3,
  Shapes,
  Scan,
  MousePointer2,
  Sparkles,
  Figma,
  Image,
} from "lucide-react";

const services = [
  {
    number: "01",
    icon: Shapes,
    title: "Brand Identity",
    description:
      "Distinctive visual identities that give your brand a recognisable and consistent presence.",
    tags: ["Logo Design", "Brand Guidelines", "Visual Systems"],
  },
  {
    number: "02",
    icon: Palette,
    title: "Creative Design",
    description:
      "Thoughtful graphics and creative assets that communicate your message with clarity.",
    tags: ["Social Creatives", "Digital Graphics", "Ad Creatives"],
  },
  {
    number: "03",
    icon: Type,
    title: "Typography & Layout",
    description:
      "Carefully balanced typography and layouts that make every visual feel intentional.",
    tags: ["Typography", "Editorial Layout", "Print Design"],
  },
  {
    number: "04",
    icon: Image,
    title: "Marketing Collateral",
    description:
      "Professional brand materials designed to make your business look consistent everywhere.",
    tags: ["Brochures", "Presentations", "Business Stationery"],
  },
];

const process = [
  {
    number: "01",
    title: "Discover",
    description:
      "We understand your brand, audience, objectives and creative direction.",
    icon: Scan,
  },
  {
    number: "02",
    title: "Concept",
    description:
      "We explore ideas, references, colours and visual possibilities.",
    icon: Sparkles,
  },
  {
    number: "03",
    title: "Design",
    description:
      "We transform the selected direction into polished visual assets.",
    icon: PenTool,
  },
  {
    number: "04",
    title: "Deliver",
    description: "We refine, prepare and deliver your final creative assets.",
    icon: Check,
  },
];

const capabilities = [
  "Logo & Brand Identity",
  "Typography Systems",
  "Social Media Creatives",
  "Marketing Materials",
  "Print & Editorial Design",
  "Digital Campaign Graphics",
  "Visual Guidelines",
  "Creative Direction",
];

const palette = ["#B69A72", "#F3F0E9", "#263A36", "#A7B6A2", "#D9B9A4"];

function Reveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.75,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

function DesignArtwork() {
  return (
    <div className="gd-hero-visual">
      <div className="gd-art-coordinate">
        <span>VISUAL IDENTITY SYSTEM</span>
        <span>GD / 003</span>
      </div>

      <div className="gd-art-glow" />

      <div className="gd-canvas-guides">
        <div className="gd-guide gd-guide-one" />
        <div className="gd-guide gd-guide-two" />
        <div className="gd-guide gd-guide-three" />
        <div className="gd-guide-cross gd-cross-one" />
        <div className="gd-guide-cross gd-cross-two" />
      </div>

      <motion.div
        className="gd-design-board"
        initial={{ opacity: 0, scale: 0.8, rotate: -8, y: 35 }}
        animate={{ opacity: 1, scale: 1, rotate: 0, y: 0 }}
        transition={{
          duration: 1.2,
          delay: 0.35,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        <div className="gd-board-window">
          <div className="gd-board-toolbar">
            <div className="gd-board-window-dots">
              <i />
              <i />
              <i />
            </div>
            <span>STUDIO / CANVAS 01</span>
            <Figma size={14} aria-hidden="true" />
          </div>

          <div className="gd-board-artboard">
            <div className="gd-board-arch" />
            <div className="gd-board-sun" />
            <div className="gd-board-orbit" />
            <div className="gd-board-copy">
              <span>VISUAL STUDY / 01</span>
              <strong>
                MAKE
                <br />
                IT <em>MATTER.</em>
              </strong>
            </div>
            <span className="gd-board-note">DESIGN WITH INTENT</span>
          </div>

          <div className="gd-board-footer">
            <div className="gd-board-tools" aria-hidden="true">
              <MousePointer2 size={13} />
              <PenTool size={13} />
              <Type size={13} />
              <Layers3 size={13} />
            </div>
            <span>ARTBOARD 01</span>
          </div>
        </div>
      </motion.div>

      <motion.div
        className="gd-type-card"
        animate={{ y: [0, -9, 0], rotate: [-5, -3, -5] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="gd-card-label">TYPE STUDY / 01</span>
        <strong>Aa</strong>
        <div className="gd-type-lines">
          <i />
          <i />
          <i />
        </div>
        <span className="gd-type-caption">FORM MEETS FUNCTION</span>
      </motion.div>

      <motion.div
        className="gd-palette-card"
        animate={{ y: [0, 8, 0], rotate: [5, 3, 5] }}
        transition={{
          duration: 5.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <span>COLOUR SYSTEM</span>
        <div className="gd-palette-swatches">
          {palette.map((color) => (
            <i key={color} style={{ backgroundColor: color }} />
          ))}
        </div>
        <small>PALETTE / 05</small>
      </motion.div>

      <motion.div
        className="gd-vector-card"
        animate={{ y: [0, -7, 0], rotate: [-4, -2, -4] }}
        transition={{
          duration: 4.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <div className="gd-vector-top">
          <span>VECTOR / 002</span>
          <Shapes size={14} />
        </div>
        <div className="gd-vector-symbol">
          <div />
          <div />
          <div />
        </div>
        <span className="gd-vector-caption">GEOMETRIC STUDY</span>
      </motion.div>

      <motion.div
        className="gd-art-stamp"
        animate={{ rotate: [0, 8, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      >
        <Sparkles size={16} />
      </motion.div>

      <div className="gd-art-measure">
        <span>01 — 04</span>
        <span>DESIGN WITH INTENT</span>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="gd-hero">
      <div className="gd-hero-noise" />
      <div className="gd-hero-grid" />
      <div className="gd-hero-glow" />

      <div className="gd-hero-inner">
        <div className="gd-hero-copy">
          <motion.div
            className="gd-eyebrow"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <span className="gd-eyebrow-line" />
            GRAPHIC DESIGNING <span>/</span> 003
          </motion.div>

          <h1 className="gd-main-heading">
            <motion.span
              initial={{ opacity: 0, y: 45 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35 }}
            >
              Make your
            </motion.span>

            <motion.span
              className="gd-heading-editorial"
              initial={{ opacity: 0, y: 45 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.55 }}
            >
              visuals
            </motion.span>

            <motion.span
              initial={{ opacity: 0, y: 45 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.75 }}
            >
              speak louder<span>.</span>
            </motion.span>
          </h1>

          <motion.p
            className="gd-hero-description"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            We create meaningful visual experiences through thoughtful design,
            bold typography and distinctive brand identities.
          </motion.p>

          <motion.div
            className="gd-hero-actions"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.7 }}
          >
            <a href="#gd-services" className="gd-button gd-button-primary">
              Explore Design <ArrowUpRight size={17} />
            </a>

            <a href="#gd-process" className="gd-button gd-button-outline">
              Our Process <ArrowDown size={16} />
            </a>
          </motion.div>

          <div className="gd-hero-footnote">
            <span />
            IDEAS INTO VISUAL EXPERIENCES
          </div>
        </div>

        <DesignArtwork />
      </div>

      <div className="gd-hero-index">
        <span>03 / 05</span>
        <span className="gd-index-line" />
        <span>DESIGN WITH PURPOSE</span>
      </div>
    </section>
  );
}

function IntroSection() {
  return (
    <section className="gd-section gd-intro editorial-paper-surface">
      <div className="gd-container">
        <div className="gd-section-label">
          <span>OUR POINT OF VIEW / 01</span>
          <span>GOOD DESIGN IS FELT.</span>
        </div>

        <div className="gd-intro-grid">
          <Reveal>
            <h2 className="gd-intro-heading">
              Design isn't just
              <br />
              how it <span>looks.</span>
              <br />
              It's how it connects.
            </h2>
          </Reveal>

          <Reveal delay={0.12} className="gd-intro-copy">
            <p>
              Great design gives your brand a voice before a single word is
              spoken. We combine creative thinking, visual consistency and
              purposeful execution to make your brand memorable.
            </p>
            <p>
              From a single creative to a complete visual identity, every detail
              has a reason to exist.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section className="gd-section gd-services" id="gd-services">
      <div className="gd-container">
        <div className="gd-section-label">
          <span>WHAT WE CREATE / 02</span>
          <span>BUILT AROUND YOUR BRAND.</span>
        </div>

        <div className="gd-section-heading-row">
          <Reveal>
            <h2 className="gd-section-heading">
              Visuals with
              <br />
              <em>meaning.</em>
            </h2>
          </Reveal>

          <Reveal delay={0.12}>
            <p>
              A complete creative approach to building a consistent and
              recognisable visual language for your brand.
            </p>
          </Reveal>
        </div>

        <div className="gd-service-grid">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <Reveal key={service.number} delay={(index % 2) * 0.1}>
                <article className="gd-service-card">
                  <div className="gd-service-top">
                    <span>{service.number} / 04</span>
                    <Icon size={23} strokeWidth={1.5} />
                  </div>

                  <h3>{service.title}</h3>
                  <p>{service.description}</p>

                  <div className="gd-service-tags">
                    {service.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  <div className="gd-service-bottom">
                    <span>EXPLORE SERVICE</span>
                    <ArrowUpRight size={18} />
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ProcessSection() {
  return (
    <section className="gd-section gd-process" id="gd-process">
      <div className="gd-container">
        <div className="gd-section-label">
          <span>HOW WE WORK / 03</span>
          <span>FROM IDEA TO EXECUTION.</span>
        </div>

        <div className="gd-section-heading-row">
          <Reveal>
            <h2 className="gd-section-heading">
              A thoughtful
              <br />
              <em>creative process.</em>
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p>
              Every strong visual begins with a clear idea. Our process keeps
              creativity focused and purposeful.
            </p>
          </Reveal>
        </div>

        <div className="gd-process-track">
          <div className="gd-process-line">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: "easeInOut" }}
            />
          </div>

          {process.map((item, index) => {
            const Icon = item.icon;

            return (
              <Reveal
                key={item.number}
                delay={index * 0.1}
                className="gd-process-card"
              >
                <div className="gd-process-icon">
                  <Icon size={22} strokeWidth={1.5} />
                </div>

                <span className="gd-process-number">{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function CapabilitiesSection() {
  return (
    <section className="gd-section gd-capabilities editorial-paper-surface editorial-paper-surface--microgrid">
      <div className="gd-container gd-capabilities-grid">
        <div>
          <div className="gd-section-label">
            <span>OUR CREATIVE TOOLKIT / 04</span>
            <span>THE DETAILS MATTER.</span>
          </div>

          <Reveal>
            <h2 className="gd-section-heading">
              Every element.
              <br />
              <em>One identity.</em>
            </h2>

            <p className="gd-capabilities-description">
              We bring together the essential parts of visual communication to
              create a coherent brand experience across every touchpoint.
            </p>
          </Reveal>
        </div>

        <div className="gd-capabilities-panel">
          <div className="gd-panel-top">
            <span>DESIGN CAPABILITIES</span>
            <span>
              <i /> CREATIVE SYSTEM
            </span>
          </div>

          <div className="gd-capabilities-list">
            {capabilities.map((item, index) => (
              <Reveal key={item} delay={index * 0.04}>
                <div className="gd-capability-item">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <strong>{item}</strong>
                  <ArrowUpRight size={16} />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="gd-final-cta">
      <div className="gd-container">
        <Reveal>
          <span className="gd-final-kicker">HAVE AN IDEA? / 05</span>
          <h2>
            Let's make
            <br />
            it <em>visible.</em>
          </h2>
          <p>
            Have a brand to build or a creative idea to bring to life? Let's
            create something worth remembering.
          </p>
          <Link to="/start-a-project" className="gd-button gd-button-primary">
            Start a Conversation <ArrowUpRight size={17} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

export default function GraphicDesigning() {
  return (
    <main className="gd-page">
      <Hero />
      <IntroSection />
      <ServicesSection />
      <ProcessSection />
      <CapabilitiesSection />
      <FinalCTA />
    </main>
  );
}
