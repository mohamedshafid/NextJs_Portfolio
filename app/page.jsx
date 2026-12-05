import Image from "next/image";
import {
  FaArrowUpRightFromSquare,
  FaGithub,
  FaLinkedinIn,
} from "react-icons/fa6";
import Navbar from "@/components/Navbar";
import ContactForm from "@/components/ContactForm";
import portrait from "@/public/images/my-profile.jpg";

export const metadata = {
  title: "Mohamed Hafid — Software Engineer",
  description:
    "Mohamed Hafid builds thoughtful digital products with React, Next.js, and modern full-stack tools.",
  manifest: "/web.manifest",
};

const projects = [
  {
    no: "01",
    title: "EduFin Manager",
    category: "FINTECH / FULL STACK",
    description:
      "A fee and expense management dashboard built with Next.js, TypeScript, Prisma and PostgreSQL. Query optimization and caching reduced first contentful paint from 900ms to 400ms.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "AWS"],
    href: "https://github.com/mohamedshafid/techBase",
    className: "edufin",
    metric: "55% faster FCP",
  },
  {
    no: "02",
    title: "Trendz",
    category: "COMMERCE / FULL STACK",
    description:
      "A complete shopping experience with product browsing, cart, wishlist and JWT authentication. Built with React, Express and MongoDB, with validated forms and automated deployment.",
    stack: ["React", "Express", "MongoDB", "Docker"],
    href: "https://github.com/mohamedshafid/trendZ",
    className: "trendz",
    metric: "End-to-end commerce",
  },
];
const archive = [
  {
    title: "E-Commerce Website",
    href: "https://github.com/mohamedshafid/food_delivery",
    number: "03",
  },
  {
    title: "Gym Website",
    href: "https://github.com/mohamedshafid/gym_website",
    number: "04",
  },
  {
    title: "ChatGPT Clone",
    href: "https://github.com/mohamedshafid/chatgpt_clone",
    number: "05",
  },
  {
    title: "Weather App",
    href: "https://github.com/mohamedshafid/weather_app",
    number: "06",
  },
  {
    title: "Movie Website",
    href: "https://github.com/mohamedshafid/movie_website",
    number: "07",
  },
];
const experience = [
  {
    role: "Software Engineering Intern",
    company: "Cognizant",
    date: "FEB — JUL 2026",
    detail:
      "Completed internship training in Java full-stack development and performance engineering, building a foundation in end-to-end application development and performance-focused engineering practices.",
  },
  {
    role: "Frontend Developer Intern",
    company: "Vebbox Software Solutions",
    date: "JUN — JUL 2025",
    place: "Kumbakonam, India",
    detail:
      "Built a fitness platform interface with React 19 and Tailwind CSS, reaching a 95%+ Lighthouse accessibility score. Integrated React Query with a REST API for efficient data fetching and caching.",
  },
  {
    role: "Web Developer Intern",
    company: "OneYes Infotech Solution",
    date: "JUN — JUL 2024",
    place: "Chennai, India",
    detail:
      "Delivered responsive interfaces and reusable components from Figma designs, and built REST APIs with Node.js and Express. Worked across Agile sprints and code reviews.",
  },
];
const skills = [
  {
    title: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "GSAP", "Figma"],
  },
  {
    title: "Backend & data",
    items: [
      "Java",
      "Node.js",
      "Express",
      "Prisma",
      "PostgreSQL",
      "MongoDB",
      "REST APIs",
    ],
  },
  {
    title: "Shipping & tools",
    items: [
      "Performance engineering",
      "Docker",
      "Kubernetes",
      "Jenkins",
      "AWS",
      "Git",
      "Linux",
    ],
  },
];
const socialProfiles = [
  {
    name: "GeeksforGeeks",
    handle: "ne8nzxe",
    href: "https://www.geeksforgeeks.org/profile/ne8nzxe",
  },
  {
    name: "LeetCode",
    handle: "thep1ayy3r",
    href: "https://leetcode.com/u/thep1ayy3r/",
  },
  {
    name: "HackerRank",
    handle: "thep1ayy3r",
    href: "https://www.hackerrank.com/profile/thep1ayy3r",
  },
  {
    name: "CodeYes",
    handle: "thep1ayy3r",
    href: "https://codeyes.in/u/thep1ayy3r",
  },
  {
    name: "Medium",
    handle: "@thep1ayy3r",
    href: "https://medium.com/@thep1ayy3r",
  },
  { name: "X", handle: "@thep1ayy3r", href: "https://x.com/thep1ayy3r" },
  {
    name: "Reddit",
    handle: "u/mohameds_hafid",
    href: "https://www.reddit.com/user/mohameds_hafid/",
  },
  {
    name: "Instagram",
    handle: "@mohd_haf1d__",
    href: "https://www.instagram.com/mohd_haf1d__/",
  },
];
function Heading({ index, label, children, detail }) {
  return (
    <div className="section-heading">
      <div>
        <span className="eyebrow">
          <i />
          {index} / {label}
        </span>
        <h2>{children}</h2>
      </div>
      {detail && <p>{detail}</p>}
    </div>
  );
}
function ProjectVisual({ type }) {
  return (
    <div className={`project-visual ${type}`} aria-hidden="true">
      <div className="visual-window">
        <div className="window-bar">
          <span>● ● ●</span>
          <b>{type === "edufin" ? "edufin." : "trendz."}</b>
        </div>
        {type === "edufin" ? (
          <div className="dashboard">
            <small>OVERVIEW / DASHBOARD</small>
            <strong>Financial overview</strong>
            <div className="dashboard-stats">
              <span>
                ₹ 12,48,300<small>Total collected</small>
              </span>
              <span>
                +24.8%<small>This month</small>
              </span>
            </div>
            <div className="bars">
              {[40, 56, 45, 72, 62, 87, 68, 92, 78].map((height, i) => (
                <i key={i} style={{ height: `${height}%` }} />
              ))}
            </div>
          </div>
        ) : (
          <div className="shop">
            <small>THE NEW EDIT / 2025</small>
            <strong>
              Style meets
              <br />
              <em>everyday.</em>
            </strong>
            <span>EXPLORE COLLECTION ↗</span>
            <div className="shop-shape" />
          </div>
        )}
      </div>
    </div>
  );
}
export default function Home() {
  return (
    <main id="top">
      <div className="ambient ambient-a" />
      <div className="ambient ambient-b" />
      <Navbar />
      <section className="hero container">
        <div className="hero-copy">
          <div className="availability">
            <i /> OPEN TO OPPORTUNITIES <span>✦</span> BASED IN INDIA
          </div>
          <span className="hero-kicker">
            HELLO, I’M MOHAMED HAFID <b>✳</b>
          </span>
          <h1>
            Building digital
            <br />
            <em>experiences</em>
            <br />
            that feel alive<span>.</span>
          </h1>
          <p>
            Software engineer who brings thoughtful design and solid engineering
            together. I turn complex ideas into clean, fast, human-centered
            products.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#work">
              Explore my work <FaArrowUpRightFromSquare />
            </a>
            <a
              className="button secondary"
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              View résumé <FaArrowUpRightFromSquare />
            </a>
          </div>
          <div className="socials">
            <span>FIND ME ON</span>
            <a
              href="https://github.com/mohamedshafid"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
            <a
              href="https://linkedin.com/in/mohamedhafid"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedinIn />
            </a>
            <a
              href="https://leetcode.com/u/thep1ayy3r/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode"
            >
              LC
            </a>
          </div>
        </div>
        <div className="hero-art">
          <div className="portrait-halo" />
          <div className="portrait-frame">
            <Image
              src={portrait}
              alt="Mohamed Hafid"
              fill
              priority
              sizes="(max-width: 900px) 80vw, 390px"
              className="portrait-image"
            />
          </div>
          <div className="floating-card code-card">
            <b>&lt;/&gt;</b>
            <span>
              Code with purpose<small>DESIGN × ENGINEERING</small>
            </span>
          </div>
          <div className="floating-card idea-card">
            <i />
            <span>
              Available for the next
              <br />
              <b>big idea</b>
            </span>
          </div>
          <span className="hero-star star-a">✳</span>
          <span className="hero-star star-b">✦</span>
        </div>
        <a href="#about" className="scroll-cue">
          SCROLL TO DISCOVER ↓
        </a>
      </section>
      <div className="marquee" aria-hidden="true">
        <div>
          DESIGN MINDED <span>✳</span> ENGINEERING DRIVEN <span>✳</span> ALWAYS
          CURIOUS <span>✳</span> DESIGN MINDED <span>✳</span> ENGINEERING DRIVEN{" "}
          <span>✳</span> ALWAYS CURIOUS <span>✳</span>
        </div>
      </div>
      <section id="about" className="section container">
        <Heading
          index="01"
          label="ABOUT"
          detail="I care about the details that make software feel effortless."
        >
          A little about <em>me.</em>
        </Heading>
        <div className="about-grid">
          <div className="glass about-story">
            <span className="card-label">THE SHORT VERSION</span>
            <p>
              I’m a software engineer and Computer Science graduate from Sri
              Sairam Engineering College. I enjoy the space where{" "}
              <strong>beautiful interfaces meet dependable systems</strong>—from
              a polished first interaction to the APIs and infrastructure behind
              it.
            </p>
            <p>
              I’ve explored Java full-stack and performance engineering at
              Cognizant, shipped responsive web products during earlier
              internships, and built full-stack applications from the ground up.
            </p>
            <a className="text-link" href="mailto:mohamedhafid825@gmail.com">
              Let’s make something together ↗
            </a>
          </div>
          <div className="about-side">
            <div className="glass stat-card">
              <strong>
                03<span>+</span>
              </strong>
              <p>
                Industry internships
                <br />
                across software engineering
              </p>
            </div>
            <div className="glass education-card">
              <span className="card-label">EDUCATION</span>
              <strong>
                B.E. Computer Science
                <br />& Engineering
              </strong>
              <p>Sri Sairam Engineering College</p>
              <small>2022 — 2026　·　CGPA 8.26 / 10</small>
            </div>
          </div>
        </div>
      </section>
      <section id="work" className="section container">
        <Heading
          index="02"
          label="SELECTED WORK"
          detail="Projects where I owned both the experience and the engineering."
        >
          Work that <em>speaks.</em>
        </Heading>
        <div className="projects-list">
          {projects.map((project) => (
            <article className="glass project-card" key={project.title}>
              <ProjectVisual type={project.className} />
              <div className="project-info">
                <div className="project-top">
                  <span>{project.category}</span>
                  <span>{project.no} / 02</span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tag-list">
                  {project.stack.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <div className="project-bottom">
                  <span>✳ {project.metric}</span>
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} on GitHub`}
                  >
                    <FaArrowUpRightFromSquare />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="archive">
          <div className="archive-heading">
            <span>MORE EXPLORATIONS</span>
            <span>03 — 07</span>
          </div>
          <div className="archive-grid">
            {archive.map((item) => (
              <a
                className="glass archive-card"
                key={item.title}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>{item.number}</span>
                <strong>{item.title}</strong>
                <FaArrowUpRightFromSquare />
              </a>
            ))}
          </div>
        </div>
        <a
          className="all-projects"
          href="https://github.com/mohamedshafid"
          target="_blank"
          rel="noopener noreferrer"
        >
          See more on GitHub ↗
        </a>
      </section>
      <section id="experience" className="section container">
        <Heading
          index="03"
          label="EXPERIENCE"
          detail="Practical work, thoughtful collaboration, measurable results."
        >
          The journey <em>so far.</em>
        </Heading>
        <div className="timeline">
          {experience.map((item, index) => (
            <article className="timeline-row" key={item.company}>
              <div className="timeline-index">0{index + 1}</div>
              <div className="glass experience-card">
                <div className="experience-head">
                  <div>
                    <span className="card-label">{item.company}</span>
                    <h3>{item.role}</h3>
                  </div>
                  <span>{item.date}</span>
                </div>
                <p>{item.detail}</p>
                {item.place && <small>↗ {item.place}</small>}
              </div>
            </article>
          ))}
        </div>
      </section>
      <section id="skills" className="section container">
        <Heading
          index="04"
          label="TOOLKIT"
          detail="A versatile toolkit for building, refining, and shipping digital products."
        >
          The tools behind <em>the work.</em>
        </Heading>
        <div className="skills-grid">
          {skills.map((group, index) => (
            <div className="glass skill-card" key={group.title}>
              <span>0{index + 1} /</span>
              <h3>{group.title}</h3>
              <div className="tag-list">
                {group.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="section container">
        <div className="glass recognition">
          <div>
            <span className="eyebrow">
              <i />A LITTLE EXTRA
            </span>
            <h2>
              Beyond the <em>code.</em>
            </h2>
          </div>
          <div>
            <p>
              <span>✦</span>
              <strong>Runner-up · SRCAS Hackathon</strong>
              <br />
              Built a CNN-powered pest detection concept for agriculture.
            </p>
            <p>
              <span>✦</span>
              <strong>Department Excellence Certificate</strong>
              <br />
              Recognized for academic performance and technical contributions.
            </p>
          </div>
        </div>
      </section>
      <section id="socials" className="section container social-section">
        <Heading
          index="05"
          label="AROUND THE WEB"
          detail="Coding challenges, writing, and the occasional update. Find me where you like to connect."
        >
          Find me <em>online.</em>
        </Heading>
        <div className="social-grid">
          {socialProfiles.map((profile, index) => (
            <a
              className="glass social-card"
              key={profile.href}
              href={profile.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit Mohamed Hafid on ${profile.name}`}
            >
              <span className="social-card-index">0{index + 1}</span>
              <span className="social-card-copy">
                <strong>{profile.name}</strong>
                <small>{profile.handle}</small>
              </span>
              <FaArrowUpRightFromSquare aria-hidden="true" />
            </a>
          ))}
        </div>
      </section>
      <section id="contact" className="section container contact">
        <span className="eyebrow">
          <i />
          06 / GET IN TOUCH
        </span>
        <h2>
          Have something
          <br />
          <em>great in mind?</em>
        </h2>
        <p>
          I’m open to software engineering roles, collaborations, and
          interesting ideas. Let’s start a conversation.
        </p>
        <ContactForm />
        <a className="contact-email" href="mailto:mohamedhafid825@gmail.com">
          mohamedhafid825@gmail.com ↗
        </a>
      </section>
      <footer className="footer container">
        <a className="brand" href="#top">
          mh<span>.</span>
        </a>
        <p>Designed & built by Mohamed Hafid © 2026</p>
        <div>
          <a
            href="https://github.com/mohamedshafid"
            target="_blank"
            rel="noopener noreferrer"
          >
            GITHUB
          </a>
          <a
            href="https://linkedin.com/in/mohamedhafid"
            target="_blank"
            rel="noopener noreferrer"
          >
            LINKEDIN
          </a>
          <a href="#top">BACK TO TOP ↑</a>
        </div>
      </footer>
    </main>
  );
}
