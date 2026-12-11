import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "../site-chrome";

export const metadata: Metadata = { title: "Contact — Nguyen Van Dung" };

export default function ContactPage() {
  return (
    <>
      <SiteHeader current="/contact" />
      <main className="page-shell site-container contact-page">
        <h1 id="contact-title">Have a project or role in mind?</h1>
        <p>I’m open to early-career opportunities, freelance projects, and thoughtful conversations.</p>
        <a className="contact-email" href="mailto:dungz.work@gmail.com">dungz.work@gmail.com</a>
        <div className="contact-socials">
          <a href="https://github.com/vandungz">GitHub</a>
          <a href="https://linkedin.com/in/vandungz">LinkedIn</a>
          <span>Da Nang, Vietnam</span>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
