import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "../../../content/products";
import { Portfolio, Preview } from "../../../components/portfolio";

const studies = {
  kirkit: {
    type: "Mobile app",
    intro: "Keeping score when the cricket ground has no signal.",
    media: "Demo",
    url: "https://drive.google.com/file/d/1VU1ojjmMjn-h6QQcY18xUyPUvdWmiGi9/view",
    stats: [["20 people", "Interviewed at local grounds"], ["10+ teams", "Using Kirkit, self-reported"]],
    title: "The problem at the ground",
    problem: "The next ball can be bowled while the scorer is still adding up the last one. At local grounds, players told me that manual scoring took too long. Some found other apps too complicated or expensive.",
    question: "Can a scorer fix a mistake before the next delivery?",
    journey: "From first ball to scorecard",
    steps: ["Sign in online", "Score offline", "Review the match", "Share or export"],
    flow: "The scorer records each delivery. Kirkit calculates the total and keeps the latest ball easy to undo. At the end, the scorer can save a PDF or share a public link.",
    decisions: [
      ["Keep the match on the phone", "After the first online sign-in, a scorer can record a match without a signal. SQLite stores the score locally, with cloud backup as a second copy."],
      ["Put undo beside scoring", "A mistaken tap should cost the scorer seconds. I kept the correction close to the controls they already use for every ball."],
      ["Let the scorer choose what to share", "A PDF gives the team a copy to take home. A public link lets spectators follow along. The scorer can also keep the match private."],
    ],
    closing: "What I’d test next",
    thoughts: ["More than ten local teams have used Kirkit. I still want to know whether a first-time scorer can finish a match without help. I’d watch them score a full game and note which interruptions come from the app and which come from play."],
    link: "Full study, research and requirements",
  },
  setmeow: {
    type: "Web app",
    intro: "Giving the next reviewer everything they need on one card.",
    media: "Full board",
    url: "/images/setmeow-board.png",
    stats: [["Small teams", "Who I designed for"], ["First handoff", "Activation goal"]],
    title: "The moment work changes hands",
    problem: "A designer moves a landing page into review. The reviewer can see the new status, but still has to ask what changed and which screen to check. I wanted that request to travel with the work.",
    question: "Can the reviewer start without sending a follow-up message?",
    journey: "A design review in setMeow",
    steps: ["Assign a reviewer", "Add a request", "Move to Review", "Reply and close"],
    flow: "The designer assigns a reviewer and adds “Please check the mobile layout” to the card. When it moves to Review, the team sees the change immediately. The reviewer replies there and moves it to Done.",
    decisions: [
      ["Keep the conversation on the card", "The reviewer can read the request and respond alongside the assignment. The next person to open the card can see the discussion too."],
      ["Offer a move menu alongside dragging", "Dragging works well when both columns are visible. On a wide board, the menu lets people move a card to a column they can’t see."],
      ["Show who is working on the board", "I fixed a timing issue that delayed presence updates. Teammates can now appear on the board while a separate request is still loading."],
    ],
    closing: "How I’d measure a successful handoff",
    thoughts: [
      "I’d count a workspace as active for the week when at least two members assign, comment on or move the same card. For activation, I’d track how many new workspaces complete a handoff within seven days.",
      "Today, invitees need an existing account. I’d test an invitation link that lets a new teammate sign up and land directly in the right workspace.",
    ],
    link: "Read the full case study",
  },
};

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(studies).map(slug => ({ slug }));
}
async function product({ params }: Props) {
  const { slug } = await params;
  if (slug !== "kirkit" && slug !== "setmeow") notFound();
  const current = products.find(p => p.slug === slug) ?? notFound();
  return { ...current, ...studies[slug] };
}
export async function generateMetadata(props: Props) {
  const p = await product(props);
  return { title: p.name + " — Ashish Pundir", description: p.intro };
}

export default async function Study(props: Props) {
  const p = await product(props);
  const next = products.find(item => item.slug !== p.slug) ?? notFound();
  return <Portfolio>
    <article className={"brief " + p.slug}>
      <div className="intro">
        <div>
          <b>Case study / {p.type}</b>
          <h1>{p.name}</h1>
          <p>{p.intro}</p>
          <div className="buttons">
            <a className="press" href={p.live} target="_blank" rel="noopener noreferrer">Live product</a>
            <a href={p.url} target="_blank" rel="noopener noreferrer">{p.media}</a>
            {p.repo && <a href={p.repo} target="_blank" rel="noopener noreferrer">GitHub ↗</a>}
          </div>
        </div>
        <Preview slug={p.slug}/>
      </div>
      <div className="stats">
        <div><strong>Product builder</strong>My role</div>
        {p.stats.map(([title, label]) => <div key={title}><strong>{title}</strong>{label}</div>)}
      </div>
      <section>
        <h2>{p.title}</h2>
        <div className="prose"><p>{p.problem}</p><strong>{p.question}</strong></div>
      </section>
      <section>
        <h2>{p.journey}</h2>
        <div className="prose">
          <ol className="steps">{p.steps.map(step => <li key={step}>{step}</li>)}</ol>
          <p>{p.flow}</p>
        </div>
      </section>
      <section>
        <h2>Three product decisions</h2>
        <ol className="choices">
          {p.decisions.map(([title, copy]) => <li key={title}><strong>{title}</strong>{copy}</li>)}
        </ol>
      </section>
      <section>
        <h2>{p.closing}</h2>
        <div className="prose">
          {p.thoughts.map(text => <p key={text}>{text}</p>)}
          <Link href={"/products/" + p.slug + "/full"}>{p.link} ↗</Link>
        </div>
      </section>
      <div className="studyLinks">
        <Link href="/#work">← All products</Link>
        <Link href={"/products/" + next.slug + "/full"}><span>Next case study</span>{next.name} →</Link>
      </div>
    </article>
  </Portfolio>
}
