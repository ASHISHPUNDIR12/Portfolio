import Image from "next/image";
import Link from "next/link";
export function Bulb() {
  return (
    <svg
      viewBox="0 0 80 85"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.7"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path
        fill="#ffe58a"
        d="M27 55c0-9-12-12-12-27C15 4 54 3 57 25c2 17-14 21-15 31z"
      />
      <path d="m28 60 14 2m-13 4 11 1m-10 5 6 1m-3-19-6-25 8 8 9-9-8 27M8 8l-4-5M5 25l-5-2m60-12 7-6m-3 20 9-2m-10 16 8 3" />
    </svg>
  );
}
export function Notebook() {
  return (
    <div className="desk" aria-label="Illustrated product builder’s desk">
      <div className="wash" />
      <div className="book">
        <div className="rings">
          {Array.from({ length: 9 }, (_, i) => (
            <i key={i} />
          ))}
        </div>
        <small>FIELD NOTES &nbsp; / &nbsp; A.P.</small>
        <strong>
          Builder’s
          <br />
          <em>notebook</em>
        </strong>
        <div className="inkline" />
        <div className="scribble">
          <span>Observe</span> ⤳ <span>Sketch</span>
        </div>
        <div className="sketch">
          <Bulb />
          <div className="wire">
            <i />
            <b />
            <b />
            <b />
          </div>
        </div>
        <p>ideas start here.</p>
      </div>
      <Link
        href="/products/setmeow"
        className="stickyNote"
        aria-label="Explore SetMeow">
        <i />
        Kanban
        <br />
        <span>□ &nbsp; ▧ &nbsp; ☑</span>
      </Link>
      <Link
        href="/products/kirkit"
        className="ball"
        aria-label="Explore Kirkit">
        <i />
      </Link>
      <div className="pencil" />
      <span className="deskCaption">
        a glimpse of my desk <b>⤴</b>
      </span>
    </div>
  );
}
export function ProductArt({ slug }: { slug: string }) {
  return slug === "kirkit" ? (
    <div className="phones">
      <div className="pitch" />
      {[
        { file: "kirkit-3", alt: "Kirkit match home screen" },
        { file: "kirkit-6", alt: "Kirkit ball-by-ball scoring controls" },
      ].map(({ file, alt }) => (
        <div className="phone" key={file}>
          <div className="phone-screen">
            <Image
              src={`/images/${file}.webp`}
              width={340}
              height={609}
              sizes="(max-width: 640px) 40vw, (max-width: 1100px) 18vw, 186px"
              alt={alt}
            />
          </div>
        </div>
      ))}
    </div>
  ) : (
    <div className="boardArt">
      <a
        href="/images/setmeow-board.png"
        aria-label="View the full-size SetMeow board"
      >
        <span className="boardWindow">
          <span className="boardBar">setmeow</span>
          <span className="boardViewport">
            <Image
              src="/images/setmeow-board.png"
              width={1915}
              height={867}
              unoptimized
              alt="Product launch board with one issue in Backlog and two in progress"
            />
          </span>
        </span>
        <span className="boardPhone" aria-hidden="true">
          <span className="boardBrand" />
          <span className="boardTitle" />
          <span className="boardColumn" />
        </span>
        <span className="boardZoom">View full board →</span>
      </a>
    </div>
  );
}

export function ProductTags({ tags, skills = [] }: { tags: string[]; skills?: string[] }) {
  return (
    <ul className="tags">
      {[...tags, ...skills].map((tag) => (
        <li key={tag}>{tag}</li>
      ))}
    </ul>
  );
}
