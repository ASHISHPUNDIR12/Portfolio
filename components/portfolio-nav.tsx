"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const sections = [
  { id: "about", label: "About" },
  { id: "work", label: "Products" },
  { id: "contact", label: "Contact" },
];

export function PortfolioNav({
  home = false,
  resume,
}: {
  home?: boolean;
  resume: string;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    let raf = 0;

    function update() {
      raf = 0;
      const y = window.scrollY;
      setScrolled(y > 24);

      if (!home) return;
      if (y < 120) {
        setActive(null);
        return;
      }
      const atBottom =
        window.innerHeight + y >= document.documentElement.scrollHeight - 40;
      if (atBottom) {
        setActive("contact");
        return;
      }
      const current =
        sections
          .filter((s) => {
            const el = document.getElementById(s.id);
            return el ? el.getBoundingClientRect().top < 200 : false;
          })
          .at(-1)?.id ?? null;
      setActive(current);
    }

    function onScroll() {
      if (!raf) raf = window.requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [home]);

  return (
    <nav
      aria-label="Main navigation"
      data-scrolled={scrolled ? "true" : "false"}
    >
      <Link className="brand" href="/">
        Ashish<span>.</span>
      </Link>
      {home ? (
        <>
          {sections.map((s) => (
            <a
              key={s.id}
              href={"#" + s.id}
              aria-current={active === s.id ? "location" : undefined}
            >
              {s.label}
            </a>
          ))}
          <a
            className="press"
            href={resume}
            target="_blank"
            rel="noopener noreferrer"
          >
            Résumé
          </a>
        </>
      ) : (
        <Link href="/">
          <b>← Back to portfolio</b>
        </Link>
      )}
    </nav>
  );
}
