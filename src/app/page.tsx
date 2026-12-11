import Image from "next/image";
import type { Metadata } from "next";
import { ProjectGallery } from "./project-gallery";
import { HomeHeader } from "./home-header";
import { SiteFooter } from "./site-chrome";

export const metadata: Metadata = {
  title: "Justin Nguyen — Frontend Engineer",
  description: "Frontend engineer in Da Nang, Vietnam. Currently building Football Life.",
};

export default function Home() {
  return (
    <>
      <HomeHeader />
      <main>
        <section className="home-hero" id="index" aria-labelledby="home-title">
          <div className="home-hero-copy">
            <h1 id="home-title">I care how the whole flow works.</h1>
            <p className="home-intro">I’m building Football Life in Da Nang, Vietnam.</p>
            <div className="home-profile">
              <p id="name">Justin Nguyen</p>
              <p className="home-role">Frontend Engineer</p>
            </div>
          </div>
          <div className="home-art" aria-hidden="true">
            <Image
              src="/images/cloud.png"
              alt=""
              width={1152}
              height={864}
              preload
              sizes="100vw"
            />
          </div>
        </section>

        <section className="home-work" id="projects" aria-labelledby="projects-title">
          <div className="section-heading">
            <h2 id="projects-title">Projects</h2>
          </div>
          <ProjectGallery minimal />
        </section>
      </main>
      <SiteFooter name="Justin Nguyen" compact />
    </>
  );
}
