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

import "./About.css";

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
  return (
    <section className="about-section" id="about">
      <div className="about-container">
        <div className="about-topline">
          <span>01 — WHO WE ARE</span>
          <span>NexCraftEra / INDEPENDENT CREATIVE COLLECTIVE</span>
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
            <div className="about-art-grid" />

            <div className="about-art-top">
              <span>NexCraftEra</span>
              <span>CRAFTING WHAT'S NEXT.</span>
            </div>

            <div className="about-art-center">
              <div className="about-art-orbit about-art-orbit-one" />
              <div className="about-art-orbit about-art-orbit-two" />
              <div className="about-art-orbit about-art-orbit-three" />

              <div className="about-art-shape shape-large" />
              <div className="about-art-shape shape-small" />
              <div className="about-art-shape shape-square" />

              <span className="about-art-letter">N</span>

              <span className="about-art-cross art-cross-one">✳</span>
              <span className="about-art-cross art-cross-two">+</span>
              <span className="about-art-cross art-cross-three">✳</span>

              <div className="about-art-sticker">
                <span>THINK</span>
                <Asterisk size={18} />
                <span>CREATE</span>
              </div>
            </div>

            <div className="about-art-bottom">
              <span>DIFFERENT PERSPECTIVES.</span>
              <span>ONE CREATIVE COLLECTIVE.</span>
            </div>

            <div className="about-topline">
              <span>01 — WHO WE ARE</span>
              <span>NexCraftEra / INDEPENDENT CREATIVE COLLECTIVE</span>
            </div>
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
              NexCraftEra is an independent creative collective built around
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

          <div className="about-principles-grid">
            {principles.map((item) => {
              const Icon = item.icon;

              return (
                <article className="about-principle" key={item.number}>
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
                </article>
              );
            })}
          </div>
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
