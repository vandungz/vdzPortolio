import Link from "next/link";
import type { Metadata } from "next";
import FootballPlayground from "../football-playground";
import { SiteFooter, SiteHeader } from "../site-chrome";

export const metadata: Metadata = { title: "Playground — Nguyen Van Dung" };

export default function PlaygroundPage() {
  return (
    <>
      <SiteHeader current="/playground" />
      <main className="page-shell site-container playground-page">
        <header className="page-intro">
          <h1>Pass the ball around.</h1>
          <p>A small passing drill from the football world behind my personal project.</p>
        </header>
        <FootballPlayground />
        <div className="playground-caption">
          <p>Choose a player on the pitch to move the ball. The layout is a small nod to Football Life, a career simulation I’m building with Next.js, TypeScript, and Supabase.</p>
          <Link className="text-link" href="/work/football-life">See how the project is built</Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
