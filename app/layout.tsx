import localFont from "next/font/local";
import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Nav } from "../components/controls";
import "./style.css";

const body = localFont({
  src: [
    { path: "./fonts/body.woff", weight: "400" },
    { path: "./fonts/bold.woff", weight: "700" },
  ],
  variable: "--body",
});
const serif = localFont({ src: "./fonts/serif.woff", variable: "--serif" });
const hand = localFont({ src: "./fonts/hand.woff", variable: "--hand" });

export const metadata: Metadata = {
  title: "Ashish Pundir - Product Builder",
  description:
    "Explore Kirkit and SetMeow, two products built by Ashish Pundir.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={[body.variable, serif.variable, hand.variable].join(" ")}
    >
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Nav />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
