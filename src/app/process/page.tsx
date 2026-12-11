import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "../site-chrome";
import { processSteps } from "../portfolio-data";

export const metadata: Metadata = { title: "Process: Nguyen Van Dung" };

export default function ProcessPage() {
  return (
    <>
      <SiteHeader current="/process" />
      <main className="page-shell site-container">
        <header className="page-intro">
          <h1>The default screen is only a start.</h1>
          <p>I try to make the user path clear before polishing the pixels.</p>
        </header>
        <ol className="process-timeline">
          {processSteps.map((step) => (
            <li className="process-entry" key={step.number}>
              <span className="process-number">{step.number}</span>
              <h2>{step.title}</h2>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
        <aside className="process-note">
          <h2>What this looks like in practice</h2>
          <p>On the Thanh Cong Energy CMS, that meant working through role-based routes, service updates, live dashboard events, and the careers application flow, including its non-default states.</p>
        </aside>
      </main>
      <SiteFooter />
    </>
  );
}
