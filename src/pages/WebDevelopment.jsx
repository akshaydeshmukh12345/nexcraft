// Web development service page, including capabilities, process, and examples.
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  Braces,
  Check,
  Code2,
  Database,
  Globe2,
  Layers3,
  MonitorSmartphone,
  Rocket,
  Server,
  ShoppingCart,
  Sparkles,
  Zap,
} from "lucide-react";

const services = [
  {
    n: "01",
    title: "Business Websites",
    text: "A confident digital home for your brand, designed to turn visits into meaningful enquiries.",
    icon: Globe2,
    tags: ["Responsive design", "Business websites"],
  },
  {
    n: "02",
    title: "Web Applications",
    text: "Purpose-built applications that make complex workflows feel simple and intuitive.",
    icon: Braces,
    tags: ["Frontend & backend", "Custom functionality"],
  },
  {
    n: "03",
    title: "E-commerce Stores",
    text: "Smooth online shopping experiences with clear journeys from discovery to checkout.",
    icon: ShoppingCart,
    tags: ["Product catalogue", "Checkout experience"],
  },
  {
    n: "04",
    title: "Dashboards & Portals",
    text: "Useful interfaces that bring data, tools and people together in one place.",
    icon: MonitorSmartphone,
    tags: ["Admin dashboards", "Client portals"],
  },
];

const process = [
  {
    n: "01",
    title: "Discover",
    text: "Understand the audience, goals and real problem behind the idea.",
    icon: Sparkles,
  },
  {
    n: "02",
    title: "Design",
    text: "Shape the structure and visual experience before development begins.",
    icon: Layers3,
  },
  {
    n: "03",
    title: "Develop",
    text: "Build responsive, accessible and reliable functionality.",
    icon: Code2,
  },
  {
    n: "04",
    title: "Launch",
    text: "Test, refine and prepare the experience for the real world.",
    icon: Rocket,
  },
];

const stack = [
  "React",
  "JavaScript",
  "Node.js",
  "Express",
  "MongoDB",
  "REST APIs",
  "Responsive UI",
  "Performance",
];

function Reveal({ children, className = "", delay = 0 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{
        duration: 0.7,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

function CodePreview() {
  const lines = [
    [
      "01",
      <>
        <b>const</b> experience = <i>{"{"}</i>
      </>,
    ],
    [
      "02",
      <>
        {" "}
        brand: <em>"NexCraft"</em>,
      </>,
    ],
    [
      "03",
      <>
        {" "}
        design: <em>"intentional"</em>,
      </>,
    ],
    [
      "04",
      <>
        {" "}
        performance: <em>"fast"</em>,
      </>,
    ],
    [
      "05",
      <>
        {" "}
        experience: <em>"seamless"</em>
      </>,
    ],
    ["06", <i>{"}"};</i>],
    ["07", <>&nbsp;</>],
    [
      "08",
      <>
        <b>build</b>(experience);
      </>,
    ],
  ];

  return (
    <motion.div
      className="wd-editor"
      initial={{ opacity: 0, y: 45, rotateY: -12 }}
      animate={{ opacity: 1, y: 0, rotateY: 0 }}
      transition={{
        duration: 1,
        delay: 0.45,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <div className="wd-editor-bar">
        <div className="wd-window-dots">
          <i />
          <i />
          <i />
        </div>

        <span>nexcraft / experience.jsx</span>

        <span className="wd-live">
          <i /> LIVE
        </span>
      </div>

      <div className="wd-editor-body">
        <aside>
          <Code2 />
          <Layers3 />
          <Database />
          <Server />
        </aside>

        <div className="wd-code-lines">
          {lines.map(([number, code]) => (
            <motion.div
              key={number}
              className="wd-code-line"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.9 + Number(number) * 0.12 }}
            >
              <small>{number}</small>
              <code>{code}</code>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="wd-editor-footer">
        <span>
          <i /> Build status: ready
        </span>
        <span>JSX · UTF-8</span>
      </div>
    </motion.div>
  );
}

function Hero() {
  return (
    <section className="wd-hero" id="wd-top">
      <div className="wd-grid-bg" />
      <div className="wd-hero-glow" />

      <div className="wd-hero-inner">
        <div className="wd-hero-copy">
          <motion.div
            className="wd-kicker"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            <span />
            WEB DEVELOPMENT <b>/</b> 001
          </motion.div>

          <h1>
            <motion.span
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              We build
            </motion.span>

            <motion.em
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.52 }}
            >
              digital
            </motion.em>

            <motion.span
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.74 }}
            >
              experiences<span className="wd-period">.</span>
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
          >
            Designed with intent. Engineered for what's next. We turn ambitious
            ideas into meaningful digital products.
          </motion.p>

          <motion.div
            className="wd-hero-actions"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
          >
            <a className="wd-btn wd-btn-gold" href="#wd-services">
              Explore Services <ArrowUpRight size={17} />
            </a>

            <a className="wd-btn wd-btn-outline" href="#wd-process">
              Our Process <ArrowDown size={16} />
            </a>
          </motion.div>

          <div className="wd-hero-note">
            <span>INDEPENDENT BY DESIGN.</span>
            <span>BUILT TO MAKE AN IMPACT.</span>
          </div>
        </div>

        <div className="wd-visual">
          <div className="wd-orbit wd-orbit-a" />
          <div className="wd-orbit wd-orbit-b" />
          <div className="wd-orbit wd-orbit-c" />

          <motion.div
            className="wd-visual-core"
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <CodePreview />
          </motion.div>

          <motion.div
            className="wd-float-chip wd-chip-top"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.1 }}
          >
            <Zap size={15} /> BUILT FOR SPEED
          </motion.div>

          <motion.div
            className="wd-float-chip wd-chip-bottom"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.35 }}
          >
            <Check size={15} /> RESPONSIVE BY DESIGN
          </motion.div>

          <span className="wd-visual-index">FIG. 01 — DIGITAL CRAFT</span>
        </div>
      </div>

      <a className="wd-scroll" href="#wd-intro">
        SCROLL TO EXPLORE <ArrowDownRight size={15} />
      </a>

      <span className="wd-hero-code">NXC / DIGITAL / 2026</span>
    </section>
  );
}

function Intro() {
  return (
    <section
      className="wd-intro wd-section editorial-paper-surface"
      id="wd-intro"
    >
      <div className="wd-container">
        <div className="wd-section-label">
          <span>01 — THE APPROACH</span>
          <span>THOUGHTFUL BY DESIGN</span>
        </div>

        <div className="wd-intro-grid">
          <Reveal>
            <h2>
              Not just another website.
              <em> A better way to experience your brand.</em>
            </h2>
          </Reveal>

          <Reveal delay={0.15}>
            <p>
              Great digital experiences bring clarity, creativity and technology
              together. We focus on what your audience needs, then build an
              experience that feels effortless to use and is made to perform.
            </p>

            <a className="wd-text-link" href="#wd-services">
              Explore our capabilities <ArrowDownRight size={16} />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="wd-services wd-section" id="wd-services">
      <div className="wd-container">
        <Reveal>
          <div className="wd-section-label">
            <span>02 — WHAT WE BUILD</span>
            <span>FROM CONCEPT TO CREATION</span>
          </div>

          <div className="wd-heading-row">
            <h2>
              Digital, built <em>differently.</em>
            </h2>
            <p>
              The right thinking, the right tools and attention to every detail.
            </p>
          </div>
        </Reveal>

        <div className="wd-service-grid">
          {services.map((item, index) => {
            const Icon = item.icon;

            return (
              <Reveal key={item.n} delay={index * 0.08}>
                <motion.article
                  className="wd-service-card"
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="wd-service-top">
                    <span>{item.n} / 04</span>
                    <Icon size={22} />
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.text}</p>

                  <div className="wd-tags">
                    {item.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  <div className="wd-card-foot">
                    <span>BUILT AROUND YOUR GOALS</span>
                    <ArrowUpRight size={18} />
                  </div>
                </motion.article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="wd-process wd-section" id="wd-process">
      <div className="wd-container">
        <Reveal>
          <div className="wd-section-label">
            <span>03 — HOW WE WORK</span>
            <span>OUR DEVELOPMENT PROCESS</span>
          </div>

          <div className="wd-heading-row">
            <h2>
              From first thought
              <br />
              to <em>final launch.</em>
            </h2>
            <p>
              A clear process. Collaborative thinking. No unnecessary
              complexity.
            </p>
          </div>
        </Reveal>

        <div className="wd-process-grid">
          {process.map((item, index) => {
            const Icon = item.icon;

            return (
              <Reveal key={item.n} delay={index * 0.1}>
                <article className="wd-process-card">
                  <div className="wd-process-icon">
                    <Icon size={21} />
                  </div>

                  <span>{item.n}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function TechStack() {
  return (
    <section className="wd-tech wd-section editorial-paper-surface editorial-paper-surface--microgrid">
      <div className="wd-container wd-tech-layout">
        <Reveal>
          <div className="wd-section-label">
            <span>04 — THE TOOLKIT</span>
            <span>TECHNOLOGY WITH PURPOSE</span>
          </div>

          <h2>
            Built on the right <em>foundation.</em>
          </h2>

          <p>
            We choose technology around your goals, not trends. The result:
            reliable, maintainable and scalable digital experiences.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="wd-tech-panel">
            <div className="wd-tech-head">
              <span>OUR TECHNOLOGY STACK</span>
              <span>
                <i /> READY TO BUILD
              </span>
            </div>

            <div className="wd-tech-list">
              {stack.map((item, index) => (
                <div key={item}>
                  <small>0{index + 1}</small>
                  <strong>{item}</strong>
                  <ArrowUpRight size={15} />
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section className="wd-work wd-section" id="wd-work">
      <div className="wd-container">
        <Reveal>
          <div className="wd-section-label">
            <span>05 — SELECTED WORK</span>
            <span>THE NEXT PROJECT COULD BE YOURS</span>
          </div>

          <div className="wd-work-panel">
            <div className="wd-work-orbit" />

            <div className="wd-work-copy">
              <span>A SPACE FOR WHAT'S NEXT</span>
              <h2>
                Good work.
                <br />
                <em>Great stories.</em>
              </h2>

              <p>
                Our project showcase is taking shape. Soon, this space will
                feature selected digital experiences created by NexCraft.
              </p>

              <span className="wd-work-status">
                <i /> PROJECT SHOWCASE IN PROGRESS
              </span>
            </div>

            <div className="wd-work-mark">
              <Code2 size={88} strokeWidth={0.8} />
              <span>WEB / 001</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="wd-final">
      <div className="wd-container">
        <Reveal>
          <span>HAVE AN IDEA?</span>

          <h2>
            Let's make
            <br />
            <em>it happen.</em>
          </h2>

          <p>
            Tell us what you're imagining. We'll help you turn it into something
            real.
          </p>

          <Link className="wd-btn wd-btn-gold" to="/start-a-project">
            Start a Conversation <ArrowUpRight size={18} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

export default function WebDevelopment() {
  return (
    <main className="web-development-page">
      <Hero />
      <Intro />
      <Services />
      <Process />
      <TechStack />
      <Work />
      <FinalCTA />
    </main>
  );
}
