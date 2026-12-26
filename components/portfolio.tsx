import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";

export const resume = "/resume/ashish-pundir.pdf";
export const email = "pundirashish154@gmail.com";

export function Portfolio({ children, home = false }: {children: ReactNode; home?: boolean}) {
  return <div className="portfolio" id="top">
    <nav aria-label="Main navigation">
      <Link className="brand" href="/">Ashish<span>.</span></Link>
      {home ? <>
        <a href="#about">About</a>
        <a href="#work">Products</a>
        <a href="#contact">Contact</a>
        <a className="press" href={resume} target="_blank">Résumé</a>
      </> : <Link href="/"><b>←　Back to portfolio</b></Link>}
    </nav>
    <main id="main">{children}</main>
    <footer>© 2026 Ashish Pundir<a href="#top"><b>Back to top</b></a></footer>
  </div>
}

export function Preview({slug}: {slug: string}) {
  return <div className="preview">
    {slug === "kirkit" ? <div className="devices">
      <Image src="/images/kirkit-3.webp" width={340} height={609} alt="Kirkit match dashboard"/>
      <Image src="/images/kirkit-6.webp" width={340} height={609} alt="Ball-by-ball scoring controls"/>
    </div> : <div className="browser">
      <div>setmeow</div>
      <Image src="/images/setmeow-board.png" width={1915} height={867} sizes="350px" alt="SetMeow product launch board"/>
    </div>}
  </div>
}
