import { ArrowUpRight, Lightbulb, Target, Users } from "lucide-react";
import { Link } from "react-router-dom";
import {
  ActionLink,
  EmptyState,
  PageHero,
  ProjectCTA,
  SectionHeading,
} from "../../components/ui";
import Reveal from "../../lib/motion/Reveal";
import { StaggerGroup, StaggerItem } from "../../lib/motion/Stagger";
import { serviceCatalog } from "../../data/serviceCatalog";

const values = [
  {
    title: "Creativity",
    description:
      "Exploring thoughtful possibilities and finding clear ways to express ideas.",
    icon: Lightbulb,
  },
  {
    title: "Collaboration",
    description:
      "Bringing different perspectives together around a shared purpose.",
    icon: Users,
  },
  {
    title: "Purposeful design",
    description:
      "Making considered choices that support the message and the people using it.",
    icon: Target,
  },
  {
    title: "Innovation",
    description:
      "Staying curious about new tools and approaches without following trends blindly.",
    icon: Lightbulb,
  },
  {
    title: "Continuous learning",
    description:
      "Learning from the process and applying that perspective to future work.",
    icon: Users,
  },
  {
    title: "Quality execution",
    description:
      "Giving the details care from the first conversation through delivery.",
    icon: Target,
  },
];

const teamProfiles = [];

export default function AboutPage() {
  return (
    <main className="business-page">
      <PageHero
        eyebrow="ABOUT NEXCRAFT / 01"
        title="Different minds. One shared vision."
        description="NexCraft is an independent creative collective bringing together creative thinking, design and technology to create meaningful digital experiences and brand solutions."
      >
        <ActionLink>Let's build something together</ActionLink>
      </PageHero>

      <section className="business-section editorial-paper-surface">
        <div className="business-container">
          <SectionHeading
            eyebrow="OUR STORY"
            title="A collective built around possibility."
          />
          <div className="business-prose">
            <p>
              NexCraft brings different creative perspectives and technical
              skills into one collaborative practice. We believe ideas become
              more meaningful when design decisions and technology work toward
              the same purpose.
            </p>
            <p>
              Our work is guided by curiosity, clear communication and the
              intention to make digital experiences and brand solutions that
              matter to the people they are made for.
            </p>
          </div>
        </div>
      </section>

      <section className="business-section business-section--dark">
        <StaggerGroup className="business-container business-two-column">
          <StaggerItem as="article">
            <span className="business-eyebrow">OUR VISION</span>
            <h2>Turn bold ideas into meaningful experiences.</h2>
            <p>
              To help brands communicate, connect and grow through creativity
              and technology.
            </p>
          </StaggerItem>
          <StaggerItem as="article">
            <span className="business-eyebrow">OUR MISSION</span>
            <h2>Bring creative thinking and execution together.</h2>
            <p>
              To develop thoughtful digital solutions by combining creative
              perspectives with purposeful technical execution.
            </p>
          </StaggerItem>
        </StaggerGroup>
      </section>

      <section className="business-section editorial-paper-surface business-section--microgrid">
        <div className="business-container">
          <SectionHeading
            eyebrow="OUR PHILOSOPHY"
            title="Make the work matter."
            description="A clear purpose, collaborative thinking and careful execution shape how we approach each idea."
          />
          <StaggerGroup className="business-card-grid business-card-grid--three">
            {values.map((value, index) => {
              const Icon = value.icon;

              return (
                <StaggerItem
                  as="article"
                  variant="fade"
                  className="business-card"
                  key={value.title}
                >
                  <div className="business-card-top">
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <Icon aria-hidden="true" size={22} />
                  </div>
                  <h3>{value.title}</h3>
                  <p>{value.description}</p>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      <section className="business-section">
        <div className="business-container">
          <SectionHeading
            eyebrow="WHAT MAKES OUR APPROACH DIFFERENT"
            title="Different skills, connected by purpose."
            description="Our approach brings creative perspectives and technical execution into the same conversation."
          />
          <StaggerGroup className="business-card-grid business-card-grid--three">
            <StaggerItem as="article" variant="fade" className="business-card">
              <span className="business-eyebrow">01 / TOGETHER</span>
              <h3>Disciplines collaborate.</h3>
              <p>
                Design, technology and strategy can inform one another instead
                of working in isolation.
              </p>
            </StaggerItem>
            <StaggerItem as="article" variant="fade" className="business-card">
              <span className="business-eyebrow">02 / WITH INTENT</span>
              <h3>Purpose guides choices.</h3>
              <p>
                We look for a clear reason behind the creative and technical
                decisions in a project.
              </p>
            </StaggerItem>
            <StaggerItem as="article" variant="fade" className="business-card">
              <span className="business-eyebrow">03 / IN THE OPEN</span>
              <h3>Scope is discussed.</h3>
              <p>
                Requirements and deliverables are clarified together before
                work is agreed.
              </p>
            </StaggerItem>
          </StaggerGroup>
        </div>
      </section>

      <section className="business-section">
        <div className="business-container">
          <SectionHeading
            eyebrow="OUR CAPABILITIES"
            title="Different disciplines, one collective."
          />
          <Reveal className="business-list">
            {serviceCatalog.map((service) => (
              <Link
                className="business-list-link"
                key={service.category}
                to={service.path}
              >
                <span>{service.category}</span>
                <ArrowUpRight aria-hidden="true" size={19} />
              </Link>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="business-section editorial-paper-surface">
        <div className="business-container">
          <SectionHeading
            eyebrow="THE PEOPLE BEHIND THE WORK"
            title="A collective of different perspectives."
          />
          {teamProfiles.length ? (
            <StaggerGroup className="business-card-grid">
              {teamProfiles.map((profile) => (
                <StaggerItem
                  as="article"
                  variant="fade"
                  className="business-card"
                  key={profile.name}
                >
                  <h3>{profile.name}</h3>
                  <p>{profile.role}</p>
                  <p>{profile.bio}</p>
                </StaggerItem>
              ))}
            </StaggerGroup>
          ) : (
            <EmptyState
              eyebrow="TEAM PROFILES TO BE ADDED"
              title="We need approved team details before publishing profiles."
            >
              Add confirmed names, roles and biographies to the editable team
              data before this section is populated.
            </EmptyState>
          )}
        </div>
      </section>

      <ProjectCTA />
    </main>
  );
}
