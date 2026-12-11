"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const sections = [
  { href: "/#projects", label: "Projects" },
  { href: "/process", label: "Process" },
  { href: "/about", label: "Experience" },
  { href: "/playground", label: "Playground" },
  { href: "/contact", label: "Contact" },
];

export function HomeHeader() {
  const [pastHero, setPastHero] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const hero = document.getElementById("index");
    const header = document.getElementById("home-site-header");
    if (!hero || !header) return;

    let previousY = window.scrollY;
    const update = () => {
      const currentY = window.scrollY;
      const past = hero.getBoundingClientRect().bottom <= header.offsetHeight;
      setPastHero(past);
      if (!past || currentY < previousY - 2) setVisible(true);
      else if (currentY > previousY + 2) setVisible(false);
      previousY = currentY;
    };

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <header
      className={`site-header site-container home-site-header${pastHero ? " is-scrolled" : ""}${visible ? "" : " is-hidden"}`}
      id="home-site-header"
      aria-hidden={!visible}
      inert={!visible}
    >
      <Link className="wordmark" href="/#index" aria-label="Justin Nguyen, home">jn</Link>
      <nav className="main-nav" aria-label="Main navigation">
        {sections.map(({ href, label }, index) => (
          <Link href={href} key={href}>
            <span>{String(index + 1).padStart(2, "0")}</span>{label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
