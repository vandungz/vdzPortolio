import Image from "next/image";
import Link from "next/link";
import { projects } from "./portfolio-data";

export function ProjectGallery({ minimal = false }: { minimal?: boolean }) {
  return (
    <div className={`project-gallery${minimal ? " project-gallery-minimal" : ""}`}>
      {projects.map((project, index) => (
        <article className={`project-card${!minimal && index === 0 ? " project-card-lead" : ""}`} key={project.slug}>
          <Link className="project-card-image" href={`/work/${project.slug}`} aria-label={`View the ${minimal ? project.homeTitle : project.name} case study`}>
            <Image
              src={project.image}
              width={project.width}
              height={project.height}
              alt={project.alt}
              sizes={minimal ? "(max-width: 600px) 100vw, 46vw" : index === 0 ? "(max-width: 760px) 100vw, 92vw" : "(max-width: 760px) 100vw, 46vw"}
            />
          </Link>
          <div className="project-card-info">
            <div>
              <h3><Link href={`/work/${project.slug}`}>{minimal ? project.homeTitle : project.name}</Link></h3>
              {minimal ? <p>{project.homeSubtitle}</p> : <p>{project.role}</p>}
            </div>
            {!minimal && <div className="project-card-meta">
              <span>{project.period}</span>
              <a href={project.href}>Visit site</a>
            </div>}
          </div>
        </article>
      ))}
    </div>
  );
}
