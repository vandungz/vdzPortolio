import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "../site-chrome";
import { experience } from "../portfolio-data";

export const metadata: Metadata = { title: "About — Nguyen Van Dung" };

export default function AboutPage() {
  return (
    <>
      <SiteHeader current="/about" />
      <main className="page-shell site-container">
        <header className="page-intro">
          <h1>Frontend engineer for cross-screen product flows.</h1>
          <p>I build responsive interfaces for products, commerce, and enterprise tools.</p>
        </header>
        <section className="resume-section" id="experience" aria-labelledby="experience-title">
          <h2 id="experience-title">Experience</h2>
          <div className="resume-list">
            {experience.map((job) => (
              <article className="resume-entry" key={job.company}>
                <div>
                  <h3>{job.company}</h3>
                  <p>{job.role}</p>
                </div>
                <div>
                  <p>{job.date}, {job.team}</p>
                  <p>{job.details}</p>
                  <p className="resume-stack">{job.stack}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="resume-bottom">
          <div>
            <h2>Education</h2>
            <p>Duy Tan University, International School (CMU Program)</p>
            <p>Bachelor in Software Engineering, graduated 2026</p>
            <p>GPA 3.59/4.0</p>
          </div>
          <div>
            <h2>Tools and language</h2>
            <p>HTML, CSS, JavaScript, TypeScript, React, Next.js, Tailwind CSS, Git, Figma, Agile, MSW</p>
            <p>English, TOEIC 810</p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
