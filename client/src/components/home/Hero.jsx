// Homepage hero: headline and primary routes over the emerald stage.
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

const heroEase = [0.16, 1, 0.3, 1];

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      {/* Layered emerald atmosphere: grid, soft light, grain and vignette. */}
      <div className="hero-background" aria-hidden="true">
        <div className="hero-grid" />
        <div className="hero-glow hero-glow-one" />
        <div className="hero-glow hero-glow-two" />
        <div className="hero-grain" />
        <div className="hero-vignette" />
      </div>

      <div className="hero-layout">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: heroEase }}
        >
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

          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.22, ease: heroEase }}
          >
            We bring together creative minds, technical skills and bold ideas to
            build powerful digital experiences, meaningful brands and creative
            solutions that make an impact.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.34, ease: heroEase }}
          >
            <a href="#work" className="hero-primary-btn">
              Explore Our Work
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a href="#about" className="hero-secondary-btn">
              Discover Us
              <ArrowDown size={16} aria-hidden="true" />
            </a>
          </motion.div>

          <motion.div
            className="hero-trust-line"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.48, ease: heroEase }}
          >
            <span className="hero-trust-dot" aria-hidden="true" />
            CREATIVITY MEETS TECHNOLOGY
          </motion.div>
        </motion.div>

        {/* Architectural CSS-based geometric & gold-lighting stage (no stock photo) */}
        <motion.div
          className="hero-stage"
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.05, delay: 0.18, ease: heroEase }}
        >
          <div className="hero-stage-ring hero-stage-ring--outer" />
          <div className="hero-stage-ring hero-stage-ring--inner" />
          <div className="hero-stage-prism">
            <div className="hero-stage-prism-face hero-stage-prism-face--top" />
            <div className="hero-stage-prism-face hero-stage-prism-face--front" />
            <div className="hero-stage-orb" />
            <div className="hero-stage-node hero-stage-node--one" />
            <div className="hero-stage-node hero-stage-node--two" />
          </div>
        </motion.div>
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
