import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "../site-chrome";
import { ProjectGallery } from "../project-gallery";

export const metadata: Metadata = { title: "Selected Work — Nguyen Van Dung" };

export default function WorkPage() {
  return (
    <>
      <SiteHeader current="/work" />
      <main className="page-shell site-container">
        <header className="page-intro">
          <h1 id="work-title">Work</h1>
        </header>
        <ProjectGallery />
      </main>
      <SiteFooter />
    </>
  );
}
