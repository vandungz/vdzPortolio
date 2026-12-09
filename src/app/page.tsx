import Image from "next/image";

const portfolioPages = [
  { id: "work", number: "01", label: "Work" },
  { id: "experience", number: "02", label: "Experience" },
  { id: "contact", number: "03", label: "Contact" },
] as const;

function PageNav({ current }: { current: (typeof portfolioPages)[number]["id"] }) {
  return (
    <header className="page-nav">
      <a href="#index">00 Index</a>
      <nav aria-label="Portfolio pages">
        {portfolioPages.map(({ id, number, label }) =>
          id === current ? (
            <span aria-current="page" key={id}>
              {number} {label}
            </span>
          ) : (
            <a href={`#${id}`} key={id}>
              {number} {label}
            </a>
          ),
        )}
      </nav>
    </header>
  );
}

export default function Home() {
  return (
    <>
      <main>
        <section className="view index" id="index" aria-labelledby="name" tabIndex={-1}>
          <nav className="social" aria-label="Social links">
            <a href="https://github.com/vandungz">GitHub</a>
            <a href="https://linkedin.com/in/vandungz">LinkedIn</a>
            <span>00 Index</span>
          </nav>
          <div className="introduction">
            <h1 id="name">Nguyen Van Dung</h1>
            <p className="intro">
              I build interfaces for the web.
              <br />
              Lately, <a href="https://rtgfootball.vercel.app">Football Life</a>.
            </p>
            <p className="identity">
              Frontend Engineer
              <br />
              Da Nang, Vietnam
            </p>
            <nav className="index-menu" aria-label="Portfolio">
              {portfolioPages.map(({ id, number, label }) => (
                <a href={`#${id}`} key={id}>
                  <span>{number}</span>
                  {label}
                </a>
              ))}
            </nav>
          </div>
          <Image
            className="artwork"
            src="/images/creation-of-adam.webp"
            width={1600}
            height={726}
            alt="The Creation of Adam, Michelangelo. Engraving treatment from the reference."
            preload
          />
        </section>

        <section className="view content-view" id="work" aria-labelledby="work-title" tabIndex={-1}>
          <PageNav current="work" />
          <h1 id="work-title">Selected work</h1>
          <div className="project-layout">
            <article className="project-main">
              <a href="https://rtgfootball.vercel.app">
                <Image
                  src="/images/football.png"
                  width={2648}
                  height={1340}
                  alt="Football Life career simulation and wheel-based gameplay"
                  sizes="(max-width: 700px) 100vw, 60vw"
                />
              </a>
              <div className="project-title">
                <h2>Football Life</h2>
                <span>In progress</span>
              </div>
              <p>
                AI-assisted football career simulation.
                <br />
                Next.js, TypeScript, Supabase.
              </p>
            </article>
            <div className="project-side">
              <article>
                <a href="https://www.nutein.vn/">
                  <Image
                    src="/images/nutein.png"
                    width={2880}
                    height={1800}
                    alt="Nutein e-commerce homepage"
                    sizes="(max-width: 700px) 100vw, 32vw"
                  />
                </a>
                <h2>Nutein</h2>
                <p>
                  Freelance frontend &amp; design
                  <br />
                  Jul to Aug 2026
                </p>
              </article>
              <article>
                <a href="https://one-artist.vercel.app/">
                  <Image
                    src="/images/oneartist.png"
                    width={2880}
                    height={1800}
                    alt="OneArtist artist portfolio platform"
                    sizes="(max-width: 700px) 100vw, 32vw"
                  />
                </a>
                <h2>OneArtist</h2>
                <p>
                  Responsive portfolio interfaces
                  <br />
                  Jan to Feb 2026
                </p>
              </article>
            </div>
          </div>
        </section>

        <section
          className="view content-view experience"
          id="experience"
          aria-labelledby="experience-title"
          tabIndex={-1}
        >
          <PageNav current="experience" />
          <h1 id="experience-title">Experience</h1>
          <div className="experience-group">
            <div className="group-name">
              <h2>Freelance</h2>
              <p>Project-based collaborations</p>
            </div>
            <div className="jobs">
              <article className="job">
                <div className="job-title">
                  <h3>Thanh Cong Energy</h3>
                  <time>Sep 2026</time>
                </div>
                <div className="job-body">
                  <div>
                    <p className="job-role">Frontend Developer</p>
                    <p>3-person team</p>
                    <p className="stack">React, TypeScript, Vite, MSW</p>
                  </div>
                  <p>
                    Bilingual company website and CMS. Services CRUD, Admin/Editor route guards,
                    live SSE updates and careers application forms.
                  </p>
                </div>
              </article>
              <article className="job">
                <div className="job-title">
                  <h3>Nutein</h3>
                  <time>Jul to Aug 2026</time>
                </div>
                <div className="job-body">
                  <div>
                    <p className="job-role">Frontend Developer / Designer</p>
                    <p>2-person team</p>
                    <p className="stack">React, TypeScript, Tailwind CSS</p>
                  </div>
                  <p>
                    Responsive product, checkout, contact and account pages. Integrated existing
                    product, cart, checkout and contact services.
                  </p>
                </div>
              </article>
            </div>
          </div>
          <div className="experience-group company-group">
            <div className="group-name">
              <h2>Company</h2>
              <p>In-house engineering experience</p>
            </div>
            <div className="jobs">
              <article className="job">
                <div className="job-title">
                  <h3>Kyanon Digital</h3>
                  <time>Apr to Jul 2026</time>
                </div>
                <div className="job-body">
                  <div>
                    <p className="job-role">Frontend Engineer Intern</p>
                    <p>Cross-functional Agile team</p>
                    <p className="stack">React, TypeScript, Tailwind CSS, MSW</p>
                  </div>
                  <p>
                    Enterprise dashboards and project setup workflows. Reusable components,
                    authentication flows, application state and offline development fallbacks.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section
          className="view content-view contact"
          id="contact"
          aria-labelledby="contact-title"
          tabIndex={-1}
        >
          <PageNav current="contact" />
          <h1 id="contact-title">Get in touch</h1>
          <p>For a role, a project, or a conversation.</p>
          <a className="email" href="mailto:dungz.work@gmail.com">
            dungz.work@gmail.com
          </a>
          <div className="contact-links">
            <a href="https://github.com/vandungz">GitHub</a>
            <a href="https://linkedin.com/in/vandungz">LinkedIn</a>
            <span>Da Nang, Vietnam</span>
          </div>
        </section>
      </main>
      <footer className="credits">
        Artwork: Michelangelo, The Creation of Adam. Reference treatment:{" "}
        <a href="https://juandinella.com/">Juan Di Nella</a>. Georgia is the preview substitute for
        the reference’s Arno typefaces.
      </footer>
    </>
  );
}
