import Link from "next/link";
import { Portfolio, Preview, email, resume } from "../components/portfolio";
import { Copy } from "../components/controls";
import { PortraitSwitcher } from "../components/portrait-switcher";

const projects = [
  {
    slug: "kirkit", name: "Kirkit", title: "Offline cricket scoring",
    tags: ["User research", "MVP scope", "Offline UX"],
    summary: "I interviewed 20 people at local grounds and built a scorebook that lets scorers log each ball, undo a mistake and share a PDF after the match.",
    result: "Used by 10+ local cricket teams",
  },
  {
    slug: "setmeow", name: "setMeow", title: "Real-time Kanban for small teams",
    tags: ["User journeys", "Onboarding", "Metrics"],
    summary: "I built a shared board that keeps the task, its owner and the conversation together, so reviewers can see what changed and what to check next.",
    result: "Live updates and in-card discussions",
  },
];
const skills = [
  ["User research", "Problem framing", "Journey mapping", "MVP scoping", "A/B testing", "Success metrics"],
];

export default function Home() {
  return <Portfolio home>
    <div className="motto"><span>I like figuring out what’s <span>worth building</span> and why.</span></div>
    <PortraitSwitcher name="Ashish Pundir">
      <p>Product builder with a technical background</p>
      <div className="buttons">
        <a href="#work" className="press">View products</a>
        <a href={"mailto:" + email} className="outline">Send an email</a>
      </div>
    </PortraitSwitcher>
    <section id="about">
      <h2>About</h2>
      <ul>
        <li>I’m Ashish, a computer science student based in Delhi who enjoys understanding how people work and building simpler tools around them.</li>
        <li>I care about getting the problem right first - listening carefully, keeping solutions minimal, and learning from real use rather than assumptions.</li>
        <li>I’m looking for opportunities in product management where I can sit between users, design, and engineering.</li>
      </ul>
    </section>
    <section>
      <h2>Connect</h2>
      <div className="connect">
        <a href={resume} target="_blank" rel="noopener noreferrer">
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 1.5h6.5L13 5v9.5H3V1.5ZM9.5 1.5V5H13M5.5 8h5m-5 3h5" />
          </svg>
          Résumé <span aria-hidden="true">↗</span>
        </a>
        <a href="https://www.linkedin.com/in/ashish-pundir-9208662a1/" target="_blank" rel="noopener noreferrer">
          <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d="M14.8 0H1.2C.54 0 0 .52 0 1.17v13.66C0 15.48.54 16 1.2 16h13.6c.66 0 1.2-.52 1.2-1.17V1.17C16 .52 15.46 0 14.8 0ZM4.75 13.64H2.38V6h2.37v7.64ZM3.57 4.96a1.37 1.37 0 1 1 0-2.74 1.37 1.37 0 0 1 0 2.74Zm10.07 8.68h-2.37V9.92c0-.89-.02-2.03-1.23-2.03-1.24 0-1.43.96-1.43 1.96v3.79H6.24V6h2.28v1.04h.03a2.5 2.5 0 0 1 2.24-1.23c2.41 0 2.85 1.58 2.85 3.64v4.19Z" />
          </svg>
          LinkedIn <span aria-hidden="true">↗</span>
        </a>
        <a href="https://github.com/ASHISHPUNDIR12" target="_blank" rel="noopener noreferrer">
          <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82A7.65 7.65 0 0 1 8 3.86c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
          </svg>
          GitHub <span aria-hidden="true">↗</span>
        </a>
        <a href={"mailto:" + email}>
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="1.5" y="3" width="13" height="10" rx="1.5" />
            <path d="m2 4 6 4.5L14 4" />
          </svg>
          Email <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
    <section>
      <h2>Experience</h2>
      <div className="jobEntry">
        <div className="job">
          <b aria-hidden="true">SONY</b>
          <div><strong>Sony India</strong>Operations Intern · New Delhi</div>
          <span>Feb 2026 – Aug 2026</span>
        </div>
        <ul>
          <li>Managed customer escalations from initial complaint to resolution, coordinating with service and support teams to resolve high-priority cases.</li>
          <li>Prioritized aging tickets and followed up with case owners to improve SLA adherence.</li>
          <li>Analyzed customer complaint records to identify recurring issues and guide improvements to the escalation process.</li>
        </ul>
      </div>
    </section>
    <section id="work">
      <h2>Products</h2>
      <div className="projects">
        {projects.map(p => <Link key={p.slug} href={"/products/" + p.slug + "/full"} className={"project " + p.slug}>
          <Preview slug={p.slug}/>
          <div className="details">
            <h3>{p.name}</h3>{p.title}
            <div className="chips">{p.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
            <p>{p.summary}</p>
            <strong>{p.result}</strong>
            <b>Read case study <span>→</span></b>
          </div>
        </Link>)}
      </div>
    </section>
    <section>
      <h2>Skills</h2>
      <div className="skillList">{skills.map(row => <div key={row[0]} className="chips">
        {row.map(skill => <span key={skill}>{skill}</span>)}
      </div>)}</div>
    </section>
    <section>
      <h2>Education</h2>
      <div className="degrees">
        <div><span><b>B.Tech in Computer Science, AKTU</b><small>Dr. A.P.J. Abdul Kalam Technical University</small></span><span>2025 – 2028</span></div>
        <div><span><b>Diploma in Computer Engineering, DSEU</b><small>Delhi Skill and Entrepreneurship University</small></span><span>2023 – 2025</span></div>
      </div>
    </section>
    <div id="contact">
      <p>Let’s build something useful.</p>
      <div className="contactActions">
        <a className="press" href={"mailto:" + email}>Email Ashish ↗</a>
        <Copy email={email} className="outline" />
      </div>
    </div>
  </Portfolio>
}
