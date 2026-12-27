"use client";

import Image from "next/image";
import { useRef, useState, type ReactNode } from "react";

export function PortraitSwitcher({ name, children }: { name: string; children: ReactNode }) {
  const [illustrated, setIllustrated] = useState(false);
  const frame = useRef<HTMLButtonElement>(null);
  const click = useRef<HTMLAudioElement>(null);

  function togglePortrait() {
    setIllustrated((current) => !current);
    const sound = click.current;
    if (sound) {
      sound.currentTime = 0;
      void sound.play().catch(() => {});
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    frame.current?.getAnimations().forEach((animation) => animation.cancel());
    frame.current?.animate(
      [
        { transform: "skewX(-2deg)", filter: "saturate(0.55) contrast(1.12)" },
        { transform: "skewX(1deg)", filter: "saturate(0.85)", offset: 0.45 },
        { transform: "skewX(0)", filter: "none" },
      ],
      { duration: 110, easing: "steps(1, end)" },
    );
  }

  return (
    <div className="profile">
      <button
        ref={frame}
        type="button"
        className="portrait-frame"
        role="switch"
        aria-label="Alternate portrait"
        aria-checked={illustrated}
        title="Switch portrait"
        onClick={togglePortrait}
      >
        <Image
          className="portrait"
          src="/images/ashish-pundir.jpg"
          width={112}
          height={112}
          alt={name}
          aria-hidden={illustrated}
          priority
        />
        <Image
          className="portrait portrait-alternate"
          src="/images/portrait-illustrated.jpg"
          width={112}
          height={112}
          alt="Illustrated portrait in a field at sunset"
          aria-hidden={!illustrated}
          loading="eager"
        />
      </button>
      <div>
        <h1>{name}</h1>
        {children}
        <audio ref={click} src="/audio/portrait-glitch.mp3" preload="auto" aria-hidden="true" />
      </div>
    </div>
  );
}
