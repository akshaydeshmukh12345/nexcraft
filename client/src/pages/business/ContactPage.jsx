import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  Compass,
  Layers3,
  Mail,
  MapPin,
  Monitor,
  Palette,
  Phone,
  Share2,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import Reveal from "../../lib/motion/Reveal";
import { StaggerGroup, StaggerItem } from "../../lib/motion/Stagger";

const contactChannels = [
  {
    label: "Email Us",
    value: "Available via project enquiry",
    icon: Mail,
  },
  {
    label: "Call Us",
    value: "Scheduled after brief review",
    icon: Phone,
  },
  {
    label: "Our Location",
    value: "Remote-first creative collective",
    icon: MapPin,
  },
  {
    label: "Follow Us",
    value: "Channels to be confirmed",
    icon: Share2,
  },
];

const expectations = [
  {
    title: "Quick Response",
    description:
      "Every enquiry is reviewed by our team so we can follow up with clear, relevant next steps.",
    icon: Zap,
  },
  {
    title: "Right Approach",
    description:
      "We align on goals, scope, and creative direction before recommending a tailored path forward.",
    icon: Compass,
  },
  {
    title: "Confidential & Secure",
    description:
      "Your project brief and ideas are handled with care and used solely to evaluate your enquiry.",
    icon: ShieldCheck,
  },
];

export default function ContactPage() {
  return (
    <main className="business-page contact-page">
      {/* 1. Hero */}
      <section
        className="business-hero contact-hero"
        aria-labelledby="contact-hero-title"
      >
        <div className="business-container contact-hero-grid">
          <StaggerGroup className="contact-hero-copy" amount={0.1}>
            <StaggerItem as="span" className="business-eyebrow">
              GET IN TOUCH
            </StaggerItem>
            <StaggerItem as="h1" id="contact-hero-title">
              Let&apos;s Build{" "}
              <span className="contact-hero-italic">Something Great</span>
            </StaggerItem>
            <StaggerItem as="p">
              Whether you have a clear brief or an early idea, we&apos;d love to
              hear what you&apos;re building and explore how NexCraft can help.
            </StaggerItem>
          </StaggerGroup>

          <motion.div
            className="contact-hero-visual"
            aria-hidden="true"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="contact-visual-glow" />
            <div className="contact-visual-card contact-studio-panel">
              <div className="contact-studio-header">
                <span className="contact-visual-tag">NEXCRAFT STUDIO</span>
                <span className="contact-studio-status">
                  <span className="contact-studio-dot" />
                  CREATIVE MODE
                </span>
              </div>

              <div className="contact-studio-center">
                <h2 className="contact-studio-headline">
                  Ideas into Experiences
                </h2>
                <p className="contact-studio-sub">
                  Design • Develop • Create
                </p>
                <div className="contact-studio-accent-line" />
              </div>

              <div className="contact-studio-chips">
                <div className="contact-studio-chip contact-studio-chip--1">
                  <Palette size={14} />
                  <span>Creative Design</span>
                </div>
                <div className="contact-studio-chip contact-studio-chip--2">
                  <Code2 size={14} />
                  <span>Development</span>
                </div>
                <div className="contact-studio-chip contact-studio-chip--3">
                  <Layers3 size={14} />
                  <span>Digital Experiences</span>
                </div>
                <div className="contact-studio-chip contact-studio-chip--4">
                  <Sparkles size={14} />
                  <span>Innovation</span>
                </div>
                <div className="contact-studio-chip contact-studio-chip--5">
                  <Monitor size={14} />
                  <span>Web Experiences</span>
                </div>
              </div>

              <span className="contact-studio-footer">
                CRAFTING WHAT&apos;S NEXT
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Contact Channels */}
      <section className="business-section">
        <div className="business-container">
          <StaggerGroup className="contact-channels-grid" stagger={0.07}>
            {contactChannels.map((channel) => {
              const Icon = channel.icon;
              return (
                <StaggerItem
                  as="article"
                  variant="fade"
                  className="contact-channel-card"
                  key={channel.label}
                >
                  <span className="contact-channel-icon" aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <h3>{channel.label}</h3>
                  <p>{channel.value}</p>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* 3. Project CTA */}
      <section className="business-section">
        <div className="business-container">
          <Reveal className="contact-project-cta">
            <div className="contact-project-cta-copy">
              <span className="business-eyebrow">PROJECT ENQUIRY</span>
              <h2>Want to start a project with us?</h2>
              <p>
                Share your goals, preferred services, and timeline through our
                structured enquiry form.
              </p>
            </div>
            <Link
              className="business-action contact-primary-cta"
              to="/start-a-project"
            >
              Start a Project
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 4. How We Work */}
      <section className="business-section">
        <div className="business-container">
          <StaggerGroup className="contact-section-head">
            <StaggerItem as="span" className="business-eyebrow">
              HOW WE WORK
            </StaggerItem>
            <StaggerItem as="h2">Here&apos;s what you can expect</StaggerItem>
          </StaggerGroup>

          <StaggerGroup className="contact-expectations-grid" stagger={0.07}>
            {expectations.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem
                  as="article"
                  variant="fade"
                  className="contact-expectation-card"
                  key={item.title}
                >
                  <span className="contact-channel-icon" aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* 5. Bottom Help CTA */}
      <section className="business-section">
        <div className="business-container">
          <Reveal className="contact-help-cta">
            <div>
              <h2>Need help choosing the right service?</h2>
              <p>
                Tell us what you&apos;re aiming to achieve and our team will
                help identify the right starting point.
              </p>
            </div>
            <button
              type="button"
              className="business-action contact-primary-cta contact-talk-disabled"
              disabled
              aria-disabled="true"
              title="Direct team contact details will be added soon"
            >
              Talk to Our Team
              <ArrowUpRight size={17} aria-hidden="true" />
            </button>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
