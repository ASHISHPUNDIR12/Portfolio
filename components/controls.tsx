"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import type { ProductArtifact, Iteration } from "../content/types";
export function Nav() {
  const [open, set] = useState(false);
  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") set(false);
    }
    function onResize() {
      if (window.innerWidth > 640) set(false);
    }
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);
  return (
    <header className={open ? "menu-open" : undefined}>
      <nav>
        <Link className="word" href="/" onClick={() => set(false)}>
          Ashish<span>.</span>
        </Link>
        <button
          type="button"
          className="menu"
          onClick={() => set(!open)}
          aria-expanded={open}
          aria-controls="study-nav-links"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          <span>Menu</span>
          <span className="menu-icon" aria-hidden="true">
            <span />
            <span />
          </span>
        </button>
        <div
          id="study-nav-links"
          className={"navLinks " + (open ? "opened" : "")}
          onClick={() => set(false)}
        >
          <Link href="/#work">Work</Link>
          <Link href="/#about">About</Link>
          <a target="_blank" rel="noopener noreferrer" href="/resume/ashish-pundir.pdf">Resume →</a>
          <Link href="/#contact" className="btn small">
            Let’s Talk ↓
          </Link>
        </div>
      </nav>
    </header>
  );
}
export function Copy({ email, className }: { email: string; className?: string }) {
  const [label, set] = useState("Copy email");
  return (
    <button
      type="button"
      className={className}
      aria-live="polite"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
          set("Copied ✓");
        } catch {
          set(email);
        }
      }}
    >
      {label}
    </button>
  );
}
export function DocumentPreview({
  artifact,
  children,
}: {
  artifact: ProductArtifact;
  children?: React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  if (artifact.status !== "published") return null;
  return (
    <>
      <button className="docButton" onClick={() => ref.current?.showModal()}>
        {artifact.title} ↗
      </button>
      <dialog
        ref={ref}
        aria-label={artifact.title}
        data-lenis-prevent
        onClick={(e) => {
          if (e.target === e.currentTarget) ref.current?.close();
        }}
      >
        <button autoFocus onClick={() => ref.current?.close()}>
          Close ×
        </button>
        <h3>{artifact.title}</h3>
        {children}
        <p style={{ whiteSpace: "pre-line" }}>{artifact.body}</p>
        {artifact.kind === "pdf" && (
          <iframe title={artifact.title} src={artifact.url} />
        )}
        {artifact.url && <a href={artifact.url} target="_blank" rel="noopener noreferrer">Open document ↗</a>}
      </dialog>
    </>
  );
}
export function BeforeAfterSlider({ item }: { item: Iteration }) {
  const [v, set] = useState(50),
    [side, toggle] = useState(false);
  return (
    <figure>
      <button onClick={() => toggle(!side)}>
        {side ? "Compare with slider" : "View side by side"}
      </button>
      <div style={{ display: "flex", position: "relative" }}>
        {[item.before, item.after].map((src, i) => (
          <Image
            width={1000}
            height={700}
            key={src}
            src={src}
            alt={i ? "After" : "Before"}
            style={{
              width: side ? "50%" : "100%",
              ...(i && !side
                ? {
                    position: "absolute",
                    inset: 0,
                    clipPath: "inset(0 " + (100 - v) + "% 0 0)",
                  }
                : {}),
            }}
          />
        ))}
      </div>
      {!side && (
        <input
          aria-label="Reveal updated design"
          type="range"
          value={v}
          onChange={(e) => set(+e.target.value)}
        />
      )}
      <figcaption>{item.caption}</figcaption>
    </figure>
  );
}
export function Contents({
  items,
}: {
  items: { id: string; title: string }[];
}) {
  const [active, set] = useState("overview"),
    [progress, pct] = useState(0);
  useEffect(() => {
    function read() {
      const y = window.scrollY;
      pct(
        (y / Math.max(1, document.documentElement.scrollHeight - innerHeight)) *
          100,
      );
      set(
        items
          .filter(
            (x) =>
              (document.getElementById(x.id)?.getBoundingClientRect().top ??
                Infinity) < 180,
          )
          .at(-1)?.id ?? "overview",
      );
    }
    read();
    window.addEventListener("scroll", read, { passive: true });
    return () => window.removeEventListener("scroll", read);
  }, [items]);
  const links = items.map((x) => (
    <a
      key={x.id}
      aria-current={active === x.id ? "location" : undefined}
      href={"#" + x.id}>
      {x.title}
    </a>
  ));
  return (
    <aside>
      <i className="progress" style={{ width: progress + "%" }} />
      <div className="desktopToc">
        <small>IN THIS STUDY</small>
        {links}
      </div>
      <details className="mobileToc">
        <summary>In this study</summary>
        {links}
      </details>
    </aside>
  );
}
