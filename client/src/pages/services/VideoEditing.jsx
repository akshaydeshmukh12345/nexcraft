// Video editing service page with editing workflow and deliverable examples.
import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Play,
  Clapperboard,
  Film,
  Scissors,
  AudioLines,
  Palette,
  Sparkles,
  MonitorPlay,
  Instagram,
  Youtube,
  Video,
  Check,
  MoveUpRight,
  Clock3,
  Layers3,
} from "lucide-react";

const services = [
  {
    number: "01",
    icon: <Video />,
    title: "Social Media Reels",
    description:
      "Scroll-stopping short-form videos designed to capture attention and keep your audience watching.",
    tags: ["Instagram Reels", "YouTube Shorts", "TikTok"],
  },
  {
    number: "02",
    icon: <Youtube />,
    title: "YouTube Video Editing",
    description:
      "Engaging long-form edits with smooth storytelling, clean cuts, transitions and thoughtful pacing.",
    tags: ["Long-form", "Vlogs", "Talking Head"],
  },
  {
    number: "03",
    icon: <Film />,
    title: "Cinematic Editing",
    description:
      "Give your footage a cinematic identity with carefully crafted sequences and visual storytelling.",
    tags: ["Brand Films", "Promos", "Montages"],
  },
  {
    number: "04",
    icon: <AudioLines />,
    title: "Motion & Sound Design",
    description:
      "Bring your content to life with motion graphics, sound effects and perfectly timed audio.",
    tags: ["Motion Graphics", "SFX", "Audio Sync"],
  },
  {
    number: "05",
    icon: <Palette />,
    title: "Color Grading",
    description:
      "Create a consistent visual mood with balanced colors, cinematic tones and professional finishing.",
    tags: ["Color Correction", "Color Grade", "Look Development"],
  },
  {
    number: "06",
    icon: <Scissors />,
    title: "Commercial & Ads",
    description:
      "Purpose-driven video edits that communicate your message and make your brand memorable.",
    tags: ["Product Ads", "Brand Promos", "Campaign Videos"],
  },
];

const workflow = [
  {
    number: "01",
    title: "Understand",
    description:
      "We understand your vision, audience, footage and the purpose behind your video.",
  },
  {
    number: "02",
    title: "Edit",
    description:
      "Our editing process brings together storytelling, visuals, sound and motion.",
  },
  {
    number: "03",
    title: "Refine",
    description:
      "We polish the details, take your feedback and make the final adjustments.",
  },
  {
    number: "04",
    title: "Deliver",
    description:
      "Your final video is exported in the right format, ready to make an impact.",
  },
];

function Reveal({ children, className = "" }) {
  return <div className={`ve-reveal ${className}`}>{children}</div>;
}

function TimelineArtwork() {
  return (
    <div className="ve-visual">
      <div className="ve-visual-glow" />

      <div className="ve-floating-label ve-label-top">
        <span className="ve-live-dot" />
        FRAME BY FRAME
      </div>

      <div className="ve-floating-label ve-label-bottom">
        <AudioLines size={15} />
        SOUND DESIGN
      </div>

      <div className="ve-editor-window">
        <div className="ve-window-top">
          <div className="ve-window-dots">
            <span />
            <span />
            <span />
          </div>
          <span className="ve-window-title">NEXCRAFT / EDITOR_01</span>
          <span className="ve-window-status">● LIVE PREVIEW</span>
        </div>

        <div className="ve-preview">
          <div className="ve-preview-grid" />
          <div className="ve-preview-content">
            <span className="ve-preview-kicker">VISUAL STORYTELLING</span>
            <h3>
              MAKE
              <br />
              IT <em>MOVE.</em>
            </h3>
            <div className="ve-preview-line" />
            <span className="ve-preview-caption">
              A DIFFERENT FRAME OF MIND.
            </span>
          </div>
          <div className="ve-play-button">
            <Play size={18} fill="currentColor" />
          </div>
          <span className="ve-preview-time">00:14 / 00:32</span>
          <span className="ve-preview-corner">N° 001</span>
        </div>

        <div className="ve-editor-controls">
          <div className="ve-control-left">
            <span className="ve-control-play">
              <Play size={12} fill="currentColor" />
            </span>
            <span>00:14:08</span>
          </div>
          <div className="ve-control-right">
            <span>4K</span>
            <span>24 FPS</span>
            <span>
              <Layers3 size={13} />
            </span>
          </div>
        </div>

        <div className="ve-timeline">
          <div className="ve-timeline-ruler">
            <span>00:00</span>
            <span>00:05</span>
            <span>00:10</span>
            <span>00:15</span>
            <span>00:20</span>
            <span>00:25</span>
          </div>

          <div className="ve-track">
            <span className="ve-track-name">V1</span>
            <div className="ve-track-content">
              <div className="ve-clip ve-clip-one">INTRO</div>
              <div className="ve-clip ve-clip-two">SCENE 02</div>
              <div className="ve-clip ve-clip-three">OUTRO</div>
            </div>
          </div>

          <div className="ve-track">
            <span className="ve-track-name">V2</span>
            <div className="ve-track-content">
              <div className="ve-clip ve-clip-overlay">TEXT / GRAPHICS</div>
            </div>
          </div>

          <div className="ve-track">
            <span className="ve-track-name">A1</span>
            <div className="ve-track-content">
              <div className="ve-audio-clip">
                {Array.from({ length: 42 }).map((_, index) => (
                  <i
                    key={index}
                    style={{ "--bar-height": `${20 + ((index * 17) % 70)}%` }}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="ve-playhead" />
        </div>
      </div>

      <div className="ve-floating-card ve-card-grade">
        <div className="ve-card-icon">
          <Palette size={16} />
        </div>
        <div>
          <span>COLOR GRADE</span>
          <strong>Cinematic look</strong>
        </div>
        <div className="ve-grade-dots">
          <i />
          <i />
          <i />
        </div>
      </div>

      <div className="ve-floating-card ve-card-export">
        <div className="ve-export-icon">
          <Check size={15} />
        </div>
        <div>
          <span>FINAL EXPORT</span>
          <strong>Ready to publish</strong>
        </div>
      </div>

      <div className="ve-orbit ve-orbit-one" />
      <div className="ve-orbit ve-orbit-two" />
    </div>
  );
}

export default function VideoEditing() {
  return (
    <main className="ve-page editorial-paper-surface">
      {/* HERO */}
      <section className="ve-hero">
        <div className="ve-hero-grid" />
        <div className="ve-hero-glow ve-glow-one" />
        <div className="ve-hero-glow ve-glow-two" />

        <div className="ve-hero-inner">
          <div className="ve-hero-copy">
            <div className="ve-eyebrow">
              <span />
              VIDEO EDITING & POST PRODUCTION
            </div>

            <h1>
              Every frame.
              <br />
              <span>Every feeling.</span>
              <br />
              <em>One story.</em>
            </h1>

            <p className="ve-hero-description">
              We turn raw footage into powerful visual experiences. From
              scroll-stopping reels to cinematic brand films, we make every
              second count.
            </p>

            <div className="ve-hero-actions">
              <a href="#ve-contact" className="ve-btn ve-btn-primary">
                Let's create <ArrowUpRight size={17} />
              </a>
              <a href="#ve-services" className="ve-btn ve-btn-secondary">
                Explore services <ArrowDown size={16} />
              </a>
            </div>

            <div className="ve-hero-note">
              <span className="ve-note-line" />
              <span>YOUR VISION. OUR EDIT. A BETTER STORY.</span>
            </div>
          </div>

          <TimelineArtwork />
        </div>

        <div className="ve-hero-bottom">
          <span>01 — THE ART OF MOTION</span>
          <span>
            SCROLL TO EXPLORE <ArrowDown size={13} />
          </span>
        </div>
      </section>

      {/* INTRO */}
      <section className="ve-intro editorial-paper-surface">
        <div className="ve-container ve-intro-grid">
          <Reveal>
            <span className="ve-section-label">MORE THAN JUST EDITING</span>
            <h2>
              Don't just show
              <br />
              something. <em>Make</em>
              <br />
              them <em>feel it.</em>
            </h2>
          </Reveal>

          <Reveal className="ve-intro-right">
            <p>
              Great video editing is not about adding more effects. It is about
              knowing what to show, when to show it and how to make every moment
              meaningful.
            </p>
            <p>
              We combine creative storytelling, precise editing and thoughtful
              visual details to turn your footage into content people actually
              want to watch.
            </p>
            <a href="#ve-services" className="ve-text-link">
              DISCOVER WHAT WE DO <ArrowUpRight size={16} />
            </a>
          </Reveal>
        </div>
      </section>

      {/* SERVICES */}
      <section className="ve-services" id="ve-services">
        <div className="ve-container">
          <Reveal className="ve-section-heading">
            <div>
              <span className="ve-section-label">WHAT WE CREATE</span>
              <h2>
                The right edit.
                <br />
                <em>The right impact.</em>
              </h2>
            </div>
            <p>
              Different formats. Different stories. One consistent focus on
              quality.
            </p>
          </Reveal>

          <div className="ve-services-grid">
            {services.map((service) => (
              <Reveal key={service.number}>
                <article className="ve-service-card">
                  <div className="ve-service-top">
                    <span className="ve-service-number">{service.number}</span>
                    <span className="ve-service-icon">{service.icon}</span>
                  </div>

                  <h3>{service.title}</h3>
                  <p>{service.description}</p>

                  <div className="ve-service-tags">
                    {service.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  <div className="ve-service-arrow">
                    <ArrowUpRight size={19} />
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURE STRIP */}
      <section className="ve-feature">
        <div className="ve-feature-grid" />
        <div className="ve-container ve-feature-inner">
          <Reveal>
            <span className="ve-section-label">THE DETAILS MATTER</span>
            <h2>
              Precision in
              <br />
              every <em>second.</em>
            </h2>
            <p>
              Smooth transitions. Intentional pacing. Clean audio. Rich color.
              Every detail works together to make your video feel complete.
            </p>
            <a href="#ve-contact" className="ve-btn ve-btn-light">
              Bring your footage <ArrowUpRight size={17} />
            </a>
          </Reveal>

          <div className="ve-feature-list">
            <div>
              <span>01</span>
              <strong>Story-first editing</strong>
              <Clapperboard />
            </div>
            <div>
              <span>02</span>
              <strong>Seamless transitions</strong>
              <MoveUpRight />
            </div>
            <div>
              <span>03</span>
              <strong>Sound that connects</strong>
              <AudioLines />
            </div>
            <div>
              <span>04</span>
              <strong>Consistent color language</strong>
              <Palette />
            </div>
            <div>
              <span>05</span>
              <strong>Platform-ready delivery</strong>
              <MonitorPlay />
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="ve-process editorial-paper-surface editorial-paper-surface--microgrid">
        <div className="ve-container">
          <Reveal className="ve-process-heading">
            <span className="ve-section-label">HOW WE WORK</span>
            <h2>
              From raw to
              <br />
              <em>remarkable.</em>
            </h2>
            <p>A clear creative process. A polished final result.</p>
          </Reveal>

          <div className="ve-process-grid">
            {workflow.map((step, index) => (
              <Reveal key={step.number}>
                <article className="ve-process-card">
                  <div className="ve-process-number">
                    {step.number}
                    {index === 0 && <span className="ve-process-dot" />}
                  </div>
                  <div className="ve-process-line" />
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PLATFORMS */}
      <section className="ve-platforms">
        <div className="ve-container ve-platforms-inner">
          <Reveal>
            <span className="ve-section-label">MADE FOR EVERY SCREEN</span>
            <h2>
              One story.
              <br />
              <em>Every platform.</em>
            </h2>
          </Reveal>

          <Reveal className="ve-platforms-right">
            <p>
              We shape your content for the platform it belongs on, keeping the
              format, pacing and viewing experience in mind.
            </p>
            <div className="ve-platform-list">
              <span>
                <Instagram size={17} /> Instagram
              </span>
              <span>
                <Youtube size={18} /> YouTube
              </span>
              <span>
                <Video size={17} /> Shorts & Reels
              </span>
              <span>
                <MonitorPlay size={17} /> Websites & Ads
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="ve-contact" id="ve-contact">
        <div className="ve-contact-glow" />
        <div className="ve-container ve-contact-inner">
          <Reveal>
            <span className="ve-section-label">
              HAVE FOOTAGE? HAVE AN IDEA?
            </span>
            <h2>
              Let's make
              <br />
              something <em>move.</em>
            </h2>
            <p>
              Your next great video starts with an idea. Let's turn yours into
              something worth watching.
            </p>
            <Link
                to="/start-a-project"
              className="ve-btn ve-btn-primary"
            >
              Start a project <ArrowUpRight size={17} />
            </Link>
          </Reveal>

          <div className="ve-contact-mark">
            <span>N</span>
            <i />
            <small>CRAFTING WHAT'S NEXT.</small>
          </div>
        </div>
      </section>
    </main>
  );
}
