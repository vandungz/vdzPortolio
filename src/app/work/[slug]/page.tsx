import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "../../site-chrome";
import { projects } from "../../portfolio-data";

export const instant = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return { title: project ? `${project.name} — Nguyen Van Dung` : "Project not found" };
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  const nextProject = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <>
      <SiteHeader current="/work" />
      <main className="page-shell site-container case-page">
        <Link className="back-link" href="/work">Back to all work</Link>
        <header className="case-intro">
          <h1>{project.name}</h1>
          <p className="case-meta">{project.role}, {project.period}</p>
          <p>{project.summary}</p>
          <a className="text-link" href={project.href}>Visit project</a>
        </header>
        <figure className="case-image">
          <Image src={project.image} width={project.width} height={project.height} alt={project.alt} priority sizes="(max-width: 760px) 100vw, 92vw" />
          <figcaption>{project.alt}</figcaption>
        </figure>
        <div className="case-details">
          <section>
            <h2>Project scope</h2>
            <ul className="contribution-list">
              {project.work.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </section>
          <dl className="project-facts">
            <div><dt>Role</dt><dd>{project.role}</dd></div>
            <div><dt>Period</dt><dd>{project.period}</dd></div>
            <div><dt>Tools</dt><dd>{project.stack}</dd></div>
          </dl>
        </div>
        <Link className="next-project" href={`/work/${nextProject.slug}`}>
          <span>Next project</span><strong>{nextProject.name}</strong>
        </Link>
      </main>
      <SiteFooter />
    </>
  );
}
