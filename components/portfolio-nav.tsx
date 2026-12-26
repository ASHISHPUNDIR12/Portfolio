"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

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
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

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

    function onResize() {
      if (window.innerWidth > 600) setMenuOpen(false);
      onScroll();
    }

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [home]);

  useEffect(() => {
    if (!menuOpen) return;

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <>
      {home && (
        <div
          className="nav-backdrop"
          data-open={menuOpen ? "true" : "false"}
          aria-hidden="true"
          onClick={() => setMenuOpen(false)}
        />
      )}
      <div
        className="nav-shell"
        data-scrolled={scrolled ? "true" : "false"}
        data-open={menuOpen ? "true" : "false"}
      >
        <nav aria-label="Main navigation" className="nav-bar">
          <Link
            className="brand"
            href="/"
            onClick={() => setMenuOpen(false)}
          >
            Ashish<span>.</span>
          </Link>
          {home ? (
            <>
              <div className="nav-links">
                {sections.map((s) => (
                  <a
                    key={s.id}
                    href={"#" + s.id}
                    aria-current={active === s.id ? "location" : undefined}
                  >
                    {s.label}
                  </a>
                ))}
              </div>
              <div className="nav-actions">
                <a
                  className="press"
                  href={resume}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Résumé
                </a>
                <button
                  ref={toggleRef}
                  type="button"
                  className="nav-toggle"
                  aria-expanded={menuOpen}
                  aria-controls="mobile-nav-menu"
                  aria-label={menuOpen ? "Close menu" : "Open menu"}
                  onClick={() => setMenuOpen((prev) => !prev)}
                >
                  <span className="nav-toggle-icon" aria-hidden="true">
                    <span />
                    <span />
                  </span>
                </button>
              </div>
            </>
          ) : (
            <Link className="back-link" href="/">
              <b>← Back to portfolio</b>
            </Link>
          )}
        </nav>

        {home && (
          <div
            id="mobile-nav-menu"
            className="nav-drawer"
            aria-hidden={!menuOpen}
            aria-label="Mobile navigation"
          >
            {sections.map((s, idx) => (
              <a
                key={s.id}
                href={"#" + s.id}
                aria-current={active === s.id ? "location" : undefined}
                tabIndex={menuOpen ? 0 : -1}
                style={{ transitionDelay: menuOpen ? `${idx * 35}ms` : "0ms" }}
                onClick={() => setMenuOpen(false)}
              >
                <span>{s.label}</span>
                <span className="nav-drawer-arrow" aria-hidden="true">
                  →
                </span>
              </a>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
