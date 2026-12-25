import type { Product } from "../types";
export const kirkit: Product = {
  slug: "kirkit",
  name: "Kirkit",
  category: "Sports technology / Mobile app",
  headline: "Cricket scoring that works without a signal.",
  summary:
    "An offline-first scorebook for gully and grassroots cricket. Record each ball, undo a mistake and take a finished scorecard home.",
  live: "https://kirkit-site.vercel.app/",
  repo: "https://github.com/ASHISHPUNDIR12/kirkit",
  tags: [
    "User research",
    "MVP scoping",
    "Product execution",
    "Offline-first experience",
  ],
  chapters: [
    {
      id: "discovery",
      title: "The problem at the ground",
      intro:
        "Keeping score is a job someone has to do while the match carries on. In conversations at local cricket grounds, players described manual scoring as time-consuming. Some found existing apps complicated or paid.",
    },
    {
      id: "research",
      title: "Listening at local grounds",
      intro:
        "I interviewed 20 people at local cricket grounds. Two concerns shaped the product brief.",
      insights: [
        {
          observation: "Manual scoring took time.",
          decision:
            "Let the scorer record the ball and let Kirkit calculate the score.",
        },
        {
          observation: "Some alternatives felt complicated.",
          decision:
            "Keep scoring and correcting the latest delivery close together.",
        },
      ],
      artifacts: [
        {
          title: "Read the research summary",
          status: "published",
          kind: "text",
          body: "Setting: local cricket grounds. Participants: 20 people. Findings: manual scoring was described as time-consuming, and some existing options were considered complicated or paid. These are aggregate observations from the builder’s account.",
        },
      ],
    },
    {
      id: "strategy",
      title: "A scorebook for the scorer",
      intro:
        "The core job is to keep an accurate record while play continues. Kirkit serves the person scoring at the ground first. Other people can receive the finished PDF or follow an optionally shared public scorecard.",
    },
    {
      id: "requirements",
      title: "Product requirements",
      artifacts: [
        {
          title: "Read the shipped requirements",
          kind: "text",
          status: "published",
          body: "Retrospective requirements summary\n\nAfter initial online sign-in, a scorer can record deliveries offline. Scores update automatically. An incorrect entry can be undone. Completed matches remain in match history. The scorer can generate a PDF scorecard, back up data to the cloud and optionally share a public scorecard. Player career statistics extend the record across matches.",
        },
      ],
    },
    {
      id: "experience",
      title: "From first ball to scorecard",
      flow: [
        "Sign in online",
        "Score offline",
        "Review the match",
        "Export or share",
      ],
      gallery: [
        {
          src: "/images/kirkit-3.webp",
          caption: "Match home",
          width: 340,
          height: 609,
        },
        {
          src: "/images/kirkit-6.webp",
          caption: "Scoring controls",
          width: 340,
          height: 609,
        },
        {
          src: "/images/kirkit-12.webp",
          caption: "Match analysis",
          width: 340,
          height: 609,
        },
      ],
    },
    {
      id: "decisions",
      title: "Decisions on the field",
      decisions: [
        {
          title: "Keep the match local",
          reasoning:
            "SQLite supports the offline scoring workflow. The initial sign-in still needs connectivity. Cloud backup gives the local match record a second home.",
        },
        {
          title: "Put the scorer first",
          reasoning:
            "Ball-by-ball entry and undo address the immediate job at the ground. Automatic calculations reduce the bookkeeping attached to each delivery.",
        },
        {
          title: "Give sharing two forms",
          reasoning:
            "A PDF creates a portable scorecard. Optional public sharing gives spectators another way to view the record. A scorer can keep the match private.",
        },
      ],
    },
    {
      id: "action",
      title: "Kirkit in action",
      intro:
        "The mobile app uses React Native, Expo, TypeScript and SQLite, with Express and PostgreSQL on the server.",
      localVideo: "/video/kirkit.mp4",
      demo: "https://drive.google.com/file/d/1VU1ojjmMjn-h6QQcY18xUyPUvdWmiGi9/preview",
    },
    {
      id: "impact",
      title: "Use beyond the interviews",
      metrics: [
        {
          value: "10+",
          label: "Local cricket teams using Kirkit",
          source: "Builder-reported adoption. Reporting period unspecified.",
        },
        {
          value: "20",
          label: "People interviewed at local grounds",
          source: "Discovery interviews. Count refers to people, not teams.",
        },
      ],
    },
    {
      id: "reflection",
      title: "What I would validate next",
      intro:
        "A team using Kirkit tells me the app has reached a ground. It leaves a more specific question open: can a new scorer finish a full match unaided? Watching that first match would help distinguish confusing controls from interruptions that come with the game.",
    },
  ],
};
