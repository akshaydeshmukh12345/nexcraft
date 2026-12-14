// Homepage portfolio cards and the illustrative project previews they contain.
import {
  ArrowUpRight,
  Code2,
  Palette,
  Clapperboard,
  Layers3,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";
import { StaggerGroup, StaggerItem } from "../../lib/motion/Stagger";

const projects = [
  {
    number: "01",
    category: "ILLUSTRATIVE / WEB",
    title: "Digital Experience Study",
    description: "An original visual concept, not a published client project.",
    className: "work-card-one",
    label: "CONCEPT / 001",
    meta: "DESIGN × TECHNOLOGY",
    icon: Code2,
    visualType: "browser",
  },
  {
    number: "02",
    category: "ILLUSTRATIVE / IDENTITY",
    title: "Visual Identity Study",
    description: "An original visual concept, not a published client project.",
    className: "work-card-two",
    label: "CONCEPT / 002",
    meta: "FORM × IDENTITY",
    icon: Palette,
    visualType: "identity",
  },
  {
    number: "03",
    category: "ILLUSTRATIVE / MOTION",
    title: "Motion Story Study",
    description: "An original visual concept, not a published client project.",
    className: "work-card-three",
    label: "CONCEPT / 003",
    meta: "MOTION × EMOTION",
    icon: Clapperboard,
    visualType: "motion",
  },
];

function BrowserVisual() {
  return (
    <div className="work-browser">
      <div className="browser-topbar">
        <div className="browser-dots">
          <i />
          <i />
          <i />
        </div>

        <span>YOURBRAND.STUDIO</span>
        <Layers3 size={15} />
      </div>

      <div className="browser-content">
        <span className="browser-small">DIGITAL EXPERIENCE / 001</span>

        <span className="browser-heading">
          Make your
          <br />
          <em>presence</em>
          <br />
          matter.
        </span>

        <div className="browser-bottom">
          <span>DESIGN WITH PURPOSE.</span>

          <span className="browser-circle">
            <ArrowUpRight size={20} />
          </span>
        </div>
      </div>

      <div className="browser-side-shape" />
    </div>
  );
}

function IdentityVisual() {
  return (
    <div className="identity-poster">
      <span className="poster-top">STUDIO / VISUAL CULTURE</span>

      <div className="poster-symbol">
        <div className="poster-ring poster-ring-one" />
        <div className="poster-ring poster-ring-two" />
        <span>C.</span>
      </div>

      <span className="poster-word">FORM</span>

      <div className="poster-bottom">
        <span>BUILT TO BE DISTINCT.</span>
        <span>EST. 001</span>
      </div>
    </div>
  );
}

function MotionVisual() {
  return (
    <div className="motion-poster">
      <div className="motion-orbit motion-orbit-one" aria-hidden="true" />
      <div className="motion-orbit motion-orbit-two" aria-hidden="true" />
      <div className="motion-orbit motion-orbit-three" aria-hidden="true" />

      <span className="motion-particle motion-particle-one" aria-hidden="true" />
      <span className="motion-particle motion-particle-two" aria-hidden="true" />
      <span className="motion-particle motion-particle-three" aria-hidden="true" />
      <span className="motion-particle motion-particle-four" aria-hidden="true" />

      <div className="motion-center">
        <span>PLAY</span>
        <Sparkles size={23} aria-hidden="true" />
      </div>

      <span className="motion-word" aria-hidden="true">
        MOVE
      </span>
      <span className="motion-top">FRAME / FEEL / FLOW</span>
      <span className="motion-bottom">EVERY FRAME TELLS A STORY.</span>
    </div>
  );
}

function ProjectVisual({ project }) {
  if (project.visualType === "browser") {
    return <BrowserVisual />;
  }

  if (project.visualType === "identity") {
    return <IdentityVisual />;
  }

  return <MotionVisual />;
}

function Work() {
  return (
    <section
      className="work-section section-padding editorial-paper-surface"
      id="work"
    >
      <div className="work-container">
        <div className="work-topline">
          <span className="section-eyebrow">03 — CREATIVE EXPLORATIONS</span>

          <span className="work-topline-note">
            ILLUSTRATIVE CONCEPTS / NOT CLIENT PROJECTS
          </span>
        </div>

        <div className="work-header">
          <div className="work-heading-wrap">
            <span className="work-kicker">OUR CREATIVE UNIVERSE</span>

            <h2 className="work-heading">
              Ideas made
              <br />
              <span>visible.</span>
            </h2>
          </div>

          <div className="work-intro-wrap">
            <span className="work-intro-index">A NOTE ON OUR WORK</span>

            <p className="work-intro">
              Different disciplines. Different perspectives. One shared ambition
              to create work that feels thoughtful, distinctive and impossible
              to ignore.
            </p>

            <span className="work-intro-mark">
              <span />
              CREATIVE THINKING / 2026
            </span>
          </div>
        </div>

        <StaggerGroup className="work-grid" stagger={0.1}>
          {projects.map((project) => {
            const Icon = project.icon;

            return (
              <StaggerItem
                as="article"
                className={`work-card ${project.className}`}
                key={project.number}
              >
                <div className="work-artwork">
                  <div className="work-art-grid" />
                  <div className="work-art-glow" />

                  <div className="work-art-top">
                    <span>{project.label}</span>
                    <span>{project.number}</span>
                  </div>

                  <ProjectVisual project={project} />

                  <div className="work-art-bottom">
                    <span>{project.meta}</span>
                    <span>CREATIVE COLLECTIVE</span>
                  </div>

                  <span className="work-art-watermark">{project.number}</span>
                </div>

                <div className="work-card-info">
                  <div className="work-card-copy">
                    <div className="work-category-row">
                      <span className="work-category">{project.category}</span>

                      <Icon size={17} strokeWidth={1.5} />
                    </div>

                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                  </div>

                  <Link
                    to="/start-a-project"
                    className="work-card-arrow"
                    aria-label={`Enquire about ${project.title}`}
                    title={`Enquire about ${project.title}`}
                  >
                    <ArrowUpRight size={22} />
                  </Link>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>

        <div className="work-bottom">
          <span>MORE STORIES. MORE POSSIBILITIES.</span>
          <span>CONCEPT VISUALS ONLY / PORTFOLIO IN PROGRESS</span>
        </div>
      </div>
    </section>
  );
}

export default Work;
