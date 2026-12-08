// Social media marketing page with service details and campaign visualizations.
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowUpRight,
  Instagram,
  Facebook,
  Linkedin,
  Youtube,
  Megaphone,
  Target,
  PenTool,
  TrendingUp,
  BarChart3,
  Check,
  Heart,
  MessageCircle,
  Users,
  Eye,
  MousePointer2,
  Share2,
  Play,
} from "lucide-react";

const services = [
  {
    number: "01",
    icon: Instagram,
    title: "Social Media Management",
    description:
      "Consistent, engaging social presence that builds recognition and keeps your audience connected.",
    tags: ["Profile Management", "Community Engagement", "Monthly Planning"],
  },
  {
    number: "02",
    icon: PenTool,
    title: "Content Strategy & Creation",
    description:
      "Scroll-stopping creatives, thoughtful storytelling and content designed around your brand.",
    tags: ["Content Calendar", "Creative Design", "Reels & Posts"],
  },
  {
    number: "03",
    icon: Target,
    title: "Digital Campaigns",
    description:
      "Purpose-led campaigns that put your brand in front of the right people at the right time.",
    tags: ["Campaign Planning", "Audience Targeting", "Brand Awareness"],
  },
  {
    number: "04",
    icon: Megaphone,
    title: "Paid Ads & Promotion",
    description:
      "Performance-focused advertising that helps turn attention into meaningful action.",
    tags: ["Meta Ads", "Lead Generation", "Ad Optimisation"],
  },
  {
    number: "05",
    icon: TrendingUp,
    title: "Brand Growth",
    description:
      "A clear growth direction that strengthens your digital identity and expands your reach.",
    tags: ["Brand Positioning", "Growth Planning", "Competitor Research"],
  },
  {
    number: "06",
    icon: BarChart3,
    title: "Analytics & Insights",
    description:
      "Understand what works, learn from the numbers and make smarter marketing decisions.",
    tags: ["Performance Reports", "Insights", "Optimisation"],
  },
];

const process = [
  {
    number: "01",
    title: "Discover",
    text: "We understand your brand, audience, goals and current digital presence.",
  },
  {
    number: "02",
    title: "Strategise",
    text: "We shape a clear content and campaign direction around your objectives.",
  },
  {
    number: "03",
    title: "Create",
    text: "We turn ideas into compelling visuals, stories and campaigns.",
  },
  {
    number: "04",
    title: "Grow",
    text: "We publish, measure and refine to keep your brand moving forward.",
  },
];

const platforms = [
  { name: "Instagram", icon: Instagram, detail: "Visual storytelling" },
  { name: "Facebook", icon: Facebook, detail: "Community building" },
  { name: "LinkedIn", icon: Linkedin, detail: "Professional presence" },
  { name: "YouTube", icon: Youtube, detail: "Video-first reach" },
];

const illustrativeBars = [28, 38, 32, 48, 42, 58, 51, 68, 62, 78, 72, 92];

function Reveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function MetricCard({ label, value, growth, icon: Icon, delay = 0 }) {
  return (
    <motion.div
      className="sm-metric-card"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="sm-metric-top">
        <span>{label}</span>
        <Icon size={16} strokeWidth={1.6} />
      </div>

      <motion.strong
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: delay + 0.2 }}
      >
        {value}
      </motion.strong>

      <span className="sm-metric-growth">{growth}</span>
    </motion.div>
  );
}

function MarketingDashboard() {
  return (
    <motion.div
      className="sm-dashboard"
      initial={{ opacity: 0, y: 35, rotateX: 7, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="sm-dashboard-glow" />

      <div className="sm-dashboard-inner">
        {/* Dashboard header */}
        <div className="sm-dashboard-header">
          <div className="sm-dashboard-brand">
            <div className="sm-dashboard-brand-icon">
              <BarChart3 size={17} />
            </div>
            <div>
              <strong>NEXCRAFT / PREVIEW</strong>
              <span>ILLUSTRATIVE INTERFACE</span>
            </div>
          </div>

          <div className="sm-live-status">
            <span className="sm-live-dot" />
            PREVIEW
          </div>
        </div>

        <div className="sm-dashboard-divider" />

        {/* Overview */}
        <div className="sm-dashboard-section-heading">
          <div>
            <span className="sm-dashboard-eyebrow">ILLUSTRATIVE PREVIEW</span>
            <h3>
              Campaign layout<span>.</span>
            </h3>
          </div>
          <span className="sm-dashboard-period">NO REAL DATA</span>
        </div>

        {/* Metrics */}
        <div className="sm-metrics-grid">
          <MetricCard
            label="TOTAL REACH"
            value="—"
            growth="Preview only"
            icon={Eye}
            delay={0.55}
          />
          <MetricCard
            label="ENGAGEMENT"
            value="—"
            growth="Preview only"
            icon={Heart}
            delay={0.68}
          />
          <MetricCard
            label="FOLLOWERS"
            value="—"
            growth="Preview only"
            icon={Users}
            delay={0.81}
          />
          <MetricCard
            label="CLICKS"
            value="—"
            growth="Preview only"
            icon={MousePointer2}
            delay={0.94}
          />
        </div>

        {/* Growth chart */}
        <motion.div
          className="sm-chart-panel"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.7 }}
        >
          <div className="sm-chart-heading">
            <div>
              <span className="sm-dashboard-eyebrow">AUDIENCE ACTIVITY</span>
              <h4>Illustrative chart layout</h4>
            </div>
            <span className="sm-chart-indicator">
              <i /> PREVIEW
            </span>
          </div>

          <div className="sm-chart">
            <div className="sm-chart-grid">
              <span />
              <span />
              <span />
              <span />
            </div>

            <div className="sm-chart-bars">
              {illustrativeBars.map((height, index) => (
                <motion.div
                  className={`sm-chart-bar ${
                    index === illustrativeBars.length - 1 ? "is-highlighted" : ""
                  }`}
                  key={index}
                  initial={{ height: 0 }}
                  animate={{ height: `${height}%` }}
                  transition={{
                    duration: 0.75,
                    delay: 1.05 + index * 0.045,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
              ))}
            </div>
          </div>

          <div className="sm-chart-labels">
            <span>VIEW 01</span>
            <span>VIEW 02</span>
            <span>VIEW 03</span>
            <span>VIEW 04</span>
            <span>VIEW 05</span>
          </div>
        </motion.div>

        {/* Bottom platform row */}
        <div className="sm-dashboard-footer">
          <div className="sm-platform-mini">
            <Instagram size={15} />
            <span>Instagram</span>
          </div>
          <div className="sm-platform-mini">
            <Facebook size={15} />
            <span>Facebook</span>
          </div>
          <div className="sm-platform-mini">
            <Linkedin size={15} />
            <span>LinkedIn</span>
          </div>
          <div className="sm-platform-mini">
            <Youtube size={15} />
            <span>YouTube</span>
          </div>
        </div>
      </div>

      {/* Floating notification */}
      <motion.div
        className="sm-floating-notification"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="sm-notification-icon">
          <Heart size={16} fill="currentColor" />
        </div>
        <div>
          <strong>Content preview</strong>
          <span>Illustrative interface only.</span>
        </div>
        <span className="sm-notification-plus">DEMO</span>
      </motion.div>

      {/* Floating campaign badge */}
      <motion.div
        className="sm-floating-campaign"
        animate={{ y: [0, 7, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="sm-campaign-icon">
          <Share2 size={16} />
        </div>
        <div>
          <strong>Campaign planning</strong>
          <span>Illustrative layout</span>
        </div>
      </motion.div>

      <motion.div
        className="sm-dashboard-cursor"
        animate={{ x: [0, 12, 0], y: [0, -9, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <MousePointer2 size={21} fill="#D8BC8C" />
      </motion.div>
    </motion.div>
  );
}

export default function SocialMediaMarketing() {
  return (
    <main className="sm-page">
      <section className="sm-hero">
        <div className="sm-hero-glow" />

        <div className="sm-hero-inner">
          <div className="sm-hero-copy">
            <div className="sm-kicker">
              <span />
              SOCIAL MEDIA & DIGITAL MARKETING
              <b>/ 002</b>
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.2 }}
            >
              Make your
              <br />
              <em>brand</em> impossible
              <br />
              to ignore<span>.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.55 }}
            >
              We create meaningful digital connections through strategic
              content, bold creativity and campaigns that help your brand reach
              the right audience.
            </motion.p>

            <motion.div
              className="sm-hero-actions"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.75 }}
            >
              <a href="#sm-services" className="sm-btn sm-btn-primary">
                Explore Marketing <ArrowUpRight size={17} />
              </a>
              <a href="#sm-process" className="sm-btn sm-btn-outline">
                Our Approach <ArrowDown size={16} />
              </a>
            </motion.div>

            <div className="sm-hero-footnote">
              <span /> STRATEGY MEETS CREATIVITY
            </div>
          </div>

          <MarketingDashboard />
        </div>

        <div className="sm-hero-index">
          <span>02 / 05</span>
          <span className="sm-index-line" />
          <span>MAKE CONNECTIONS</span>
        </div>
      </section>

      <section className="sm-intro">
        <Reveal className="sm-intro-label">
          <span>OUR POINT OF VIEW / 01</span>
          <span>ATTENTION IS EARNED.</span>
        </Reveal>

        <Reveal className="sm-intro-content" delay={0.1}>
          <h2>
            Don't just
            <br />
            <span>show up.</span> Stand out.
          </h2>
          <p>
            Your audience is already scrolling. We help give them a reason to
            stop, connect and remember your brand. From everyday content to
            larger campaigns, every move has a purpose.
          </p>
        </Reveal>
      </section>

      <section className="sm-services" id="sm-services">
        <div className="sm-section-heading">
          <Reveal>
            <span className="sm-section-kicker">WHAT WE DO / 02</span>
            <h2>
              Attention into
              <br />
              <em>action.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p>
              A complete creative and strategic approach to building your
              brand's digital presence.
            </p>
          </Reveal>
        </div>

        <div className="sm-service-grid">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <Reveal key={service.number} delay={(index % 3) * 0.08}>
                <article className="sm-service-card">
                  <div className="sm-card-top">
                    <span>{service.number} / 06</span>
                    <Icon size={23} strokeWidth={1.5} />
                  </div>

                  <h3>{service.title}</h3>
                  <p>{service.description}</p>

                  <div className="sm-tags">
                    {service.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  <div className="sm-card-arrow">
                    <ArrowUpRight size={18} />
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="sm-process" id="sm-process">
        <div className="sm-process-heading">
          <Reveal>
            <span className="sm-section-kicker">
              HOW WE MAKE IT HAPPEN / 03
            </span>
            <h2>
              From first idea
              <br />
              to <em>real impact.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p>
              Good marketing isn't guesswork. It's a process built around
              understanding, creativity and continuous improvement.
            </p>
          </Reveal>
        </div>

        <div className="sm-process-list">
          {process.map((item, index) => (
            <Reveal key={item.number} delay={index * 0.08}>
              <div className="sm-process-item">
                <span className="sm-process-number">{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <Check size={19} />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="sm-platforms">
        <Reveal>
          <span className="sm-section-kicker">WHERE WE CONNECT / 04</span>
          <h2>
            Your brand.
            <br />
            <em>Everywhere it matters.</em>
          </h2>
        </Reveal>

        <div className="sm-platform-grid">
          {platforms.map((platform, index) => {
            const Icon = platform.icon;

            return (
              <Reveal key={platform.name} delay={index * 0.08}>
                <div className="sm-platform-card">
                  <Icon size={27} strokeWidth={1.5} />
                  <div>
                    <h3>{platform.name}</h3>
                    <p>{platform.detail}</p>
                  </div>
                  <ArrowUpRight size={17} />
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="sm-campaign">
        <div className="sm-campaign-visual">
          <div className="sm-campaign-orbit" />
          <div className="sm-campaign-core">
            <span>NC</span>
            <small>CAMPAIGN / 001</small>
          </div>
          <div className="sm-campaign-float sm-campaign-float-one">
            <TrendingUp size={17} /> GROWTH
          </div>
          <div className="sm-campaign-float sm-campaign-float-two">
            <Target size={17} /> IMPACT
          </div>
        </div>

        <Reveal className="sm-campaign-copy">
          <span className="sm-section-kicker">THE NEXT BIG THING / 05</span>
          <h2>
            Let's make
            <br />
            some <em>noise.</em>
          </h2>
          <p>
            Have a brand to build, an audience to reach or a campaign to bring
            to life? Let's make it happen.
          </p>
          <Link to="/start-a-project" className="sm-btn sm-btn-primary">
            Start a Conversation <ArrowUpRight size={17} />
          </Link>
        </Reveal>
      </section>
    </main>
  );
}
