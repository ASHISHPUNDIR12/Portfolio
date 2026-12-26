import type { Product } from "../types";
export const setmeow: Product = {
  slug: "setmeow",
  name: "setMeow",
  category: "Team collaboration / Kanban",
  headline: "Making team handoffs clear.",
  summary:
    "I built a real-time Kanban board where teammates can see who owns a task, what changed and what needs to happen next.",
  live: "https://set-meow.vercel.app/",
  repo: "https://github.com/ASHISHPUNDIR12/setMeow",
  tags: ["Team collaboration", "Real-time updates", "Kanban"],
  skills: [
    "Problem framing",
    "User journey mapping",
    "Onboarding analysis",
    "Success metrics",
  ],
  chapters: [
    {
      id: "strategy",
      title: "The moment work changes hands",
      intro:
        "Imagine a designer moving a landing page into review. The board shows the new status, but the reviewer still needs to know what changed and what to check. Could a small team skip a follow-up message by keeping the assignment, discussion and status together?",
    },
    {
      id: "workflow",
      title: "A design review in setMeow",
      intro:
        "On a shared board, the team creates sections that match its workflow. Here’s how a handoff could work.",
      flow: [
        "The designer opens the landing page card and assigns the reviewer.",
        "They comment on the card asking for a check of the mobile layout.",
        "They move the card to Review. Teammates watching the board see the change immediately.",
        "The reviewer replies on the same card and moves it to Done.",
      ],
    },
    {
      id: "decisions",
      title: "Three product choices",
      decisions: [
        {
          title: "Keep the conversation on the card",
          reasoning:
            "The reviewer can read the request and respond where the work is tracked. The next person to open the card can see that discussion too.",
        },
        {
          title: "Give people two ways to move work",
          reasoning:
            "Dragging a card is convenient on a large board. A move menu lets someone choose a destination even when the target column is off screen.",
        },
        {
          title: "Make live activity trustworthy",
          reasoning:
            "The board shows who is present. I fixed a timing issue so people can appear on the board without waiting for a separate data request to finish.",
        },
      ],
    },
    {
      id: "reflection",
      title: "Can a new team complete its first handoff?",
      intro:
        "Today, admins can invite only people who already have a setMeow account. That creates an extra step before a new teammate can participate. I would test an invitation link that lets the recipient sign up and land in the right workspace.",
    },
    {
      id: "measurement",
      title: "How I would measure success",
      intro:
        "My primary metric would be weekly collaborative workspaces. I would count a workspace once per week when two or more members contribute to the same card by assigning, commenting or moving it.",
      decisions: [
        {
          title: "Activation within seven days",
          reasoning:
            "I would track the share of new workspaces where, within seven days of creation, one member assigns a card to another and that person comments on it or moves it. This distinguishes a shared workflow from a board one person set up alone.",
        },
        {
          title: "Did the reviewer know what to do?",
          reasoning:
            "I would ask the recipient to explain what they need to do next before contacting the sender. A comment can mean the handoff worked, or it can mean the instructions were unclear.",
        },
      ],
    },
  ],
};
