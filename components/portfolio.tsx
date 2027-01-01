import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import { PortfolioNav } from "./portfolio-nav";

export const resume = "/resume/ashish-pundir.pdf";
export const email = "pundirashish154@gmail.com";

export function Portfolio({
  children,
  home = false,
}: {
  children: ReactNode;
  home?: boolean;
}) {
  return (
    <div className="portfolio" id="top">
      <PortfolioNav home={home} resume={resume} />
      <main id="main">{children}</main>
      <footer className="portfolio-credit">
        <span>
          Built by <Link href="/">Ashish Pundir</Link>
        </span>
        <span>
          © 2027 <span aria-hidden="true">·</span>{" "}
          <a href="#top">Back to top ↑</a>
        </span>
      </footer>
    </div>
  );
}

export function Preview({ slug }: { slug: string }) {
  return (
    <div className="preview">
      {slug === "kirkit" ? (
        <div className="devices">
          <Image
            src="/images/kirkit-3.webp"
            width={340}
            height={609}
            sizes="(max-width: 520px) 32vw, (max-width: 700px) 132px, 115px"
            alt="Kirkit match dashboard"
          />
          <Image
            src="/images/kirkit-6.webp"
            width={340}
            height={609}
            sizes="(max-width: 520px) 32vw, (max-width: 700px) 132px, 115px"
            alt="Ball-by-ball scoring controls"
          />
        </div>
      ) : (
        <div className="browser">
          <div>setmeow</div>
          <Image
            src="/images/setmeow-board.png"
            width={1915}
            height={867}
            sizes="350px"
            alt="setMeow product launch board"
          />
        </div>
      )}
    </div>
  );
}
