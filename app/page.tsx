import Image from "next/image";
import Link from "next/link";
import { Portfolio, Preview, email, resume } from "../components/portfolio";

const projects = [
  {
    slug: "kirkit", name: "Kirkit", title: "Offline cricket scoring",
    tags: ["User research", "MVP scope", "Offline UX"],
    summary: "I interviewed 20 people at local grounds and built a scorebook that lets scorers log each ball, undo a mistake and share a PDF after the match.",
    result: "Used by 10+ local cricket teams",
  },
  {
    slug: "setmeow", name: "SetMeow", title: "Real-time Kanban for small teams",
    tags: ["User journeys", "Onboarding", "Metrics"],
    summary: "I built a shared board that keeps the task, its owner and the conversation together, so reviewers can see what changed and what to check next.",
    result: "Live updates and in-card discussions",
  },
];
const skills = [
  ["User research", "Problem framing", "Journey mapping", "MVP scoping", "Success metrics"],
  ["React Native", "TypeScript", "Expo", "SQLite", "Express", "PostgreSQL"],
];

export default function Home() {
  return <Portfolio home>
    <div className="motto"><span>I find problems. I talk to people. <span>I build products.</span></span></div>
    <div className="profile">
      <Image className="portrait" src="/images/ashish-pundir.jpg" width={112} height={112} alt="Ashish Pundir" priority />
      <div>
        <h1>Ashish Pundir</h1>
        <p>Product builder with a technical background</p>
        <div className="buttons">
          <a href="#work" className="press">View products</a>
          <a href={"mailto:" + email} className="outline">Send an email</a>
        </div>
      </div>
    </div>
    <section id="about">
      <h2>About</h2>
      <ul>
        <li>I’m Ashish. I like finding the little workarounds people use every day and asking what made them necessary.</li>
        <li>I talk to people, sketch a few ideas and build the smallest version I can put in their hands. Then I watch where they get stuck.</li>
        <li>I’m studying computer science at AKTU and looking for opportunities in product management.</li>
      </ul>
    </section>
    <section>
      <h2>Connect</h2>
      <div className="connect">
        <a href={resume} target="_blank">Résumé</a>
        <a href="https://www.linkedin.com/in/ashish-pundir-9208662a1/" target="_blank">LinkedIn</a>
        <a href="https://github.com/ASHISHPUNDIR12" target="_blank">GitHub</a>
        <a href={"mailto:" + email}>Email</a>
      </div>
    </section>
    <section>
      <h2>Experience</h2>
      <div className="job">
        <b aria-hidden="true">SONY</b>
        <div><strong>Sony India</strong>Operations Intern</div>
        <span>Feb 2026 – Aug 2026</span>
      </div>
    </section>
    <section id="work">
      <h2>Products</h2>
      <div className="projects">
        {projects.map(p => <Link key={p.slug} href={"/products/" + p.slug} className={"project " + p.slug}>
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
        <div><b>B.Tech in Computer Science and Engineering, AKTU</b>2025 – 2028</div>
        <div><b>Diploma in Computer Science</b>2023 – 2025</div>
      </div>
    </section>
    <div id="contact">
      <p>Let’s build something useful.</p>
      <a className="press" href={"mailto:" + email}>{email}</a>
    </div>
  </Portfolio>
}
