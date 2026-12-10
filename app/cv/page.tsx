import type { Metadata } from "next";
import { cv, cvDates } from "@/data/cv";
import styles from "./cv.module.css";

/**
 * Print source for the CV PDF (`npm run cv` → public/cv/Srun-Chankhemara-CV.pdf).
 * Not linked anywhere, not in the sitemap, noindex. The site's nav and
 * footer are hidden on this route (see "CV page" in globals.css).
 *
 * ATS-friendly on purpose: one column, real text, standard section names,
 * no icons, tables, photo or skill bars.
 */
export const metadata: Metadata = {
  title: { absolute: `${cv.name} – CV` },
  description: `CV of ${cv.name}, ${cv.title}.`,
  robots: { index: false, follow: false },
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className={styles.section} aria-label={title}>
      <h2 className={styles.heading}>{title}</h2>
      {children}
    </section>
  );
}

function Row({ left, right }: { left: React.ReactNode; right?: string | null }) {
  return (
    <div className={styles.row}>
      <p className={styles.rowLeft}>{left}</p>
      {right && <p className={styles.date}>{right}</p>}
    </div>
  );
}

const short = (href: string) => href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

export default function CvPage() {
  const contact = [
    { text: cv.location },
    { text: cv.phone.display, href: cv.phone.href },
    { text: cv.email, href: `mailto:${cv.email}` },
  ];
  const languages = cv.languages.map((l) => (l.level ? `${l.name} (${l.level})` : l.name)).join(", ");
  const edu = cv.education;
  const eduDates = cvDates(edu.start, edu.end, edu.end ? " (expected)" : "");

  return (
    <article className={`cv-sheet ${styles.sheet}`}>
      <header className={styles.header}>
        <h1 className={styles.nameLine}>
          <span className={styles.name}>{cv.name}</span>
          <span className={styles.sep} aria-hidden>
            {" · "}
          </span>
          <span className={styles.title}>{cv.title}</span>
        </h1>
        <p className={styles.contact}>
          {contact.map((c, i) => (
            <span key={c.text}>
              {i > 0 && <span className={styles.dot}> · </span>}
              {c.href ? <a href={c.href}>{c.text}</a> : c.text}
            </span>
          ))}
        </p>
        {cv.links.length > 0 && (
          <p className={styles.contact}>
            {cv.links.map((l, i) => (
              <span key={l.href}>
                {i > 0 && <span className={styles.dot}> · </span>}
                <a href={l.href}>{l.label || short(l.href)}</a>
              </span>
            ))}
          </p>
        )}
      </header>

      <Section title="Summary">
        <p className={styles.body}>
          {cv.summary}
          {cv.lookingFor && ` Looking for ${cv.lookingFor}.`}
        </p>
      </Section>

      <Section title="Education">
        <Row left={<strong>{edu.degree}</strong>} right={eduDates} />
        <p className={styles.sub}>
          {edu.school}
          {edu.gpa && ` · GPA: ${edu.gpa}`}
        </p>
      </Section>

      <Section title="Projects">
        <div className={styles.entries}>
          {cv.projects.map((p) => (
            <div key={p.name} className={styles.entry}>
              <Row
                left={
                  <>
                    <strong>{p.name}</strong>
                    <span className={styles.stack}> · {p.stack.join(" · ")}</span>
                  </>
                }
                right={cvDates(p.start, p.end)}
              />
              <p className={styles.sub}>{p.context}</p>
              <ul className={styles.bullets}>
                {p.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Skills">
        <dl className={styles.skills}>
          {cv.skills.map((s) => (
            <div key={s.label}>
              <dt>{s.label}:</dt> <dd>{s.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </Section>

      {cv.experience.length > 0 && (
        <Section title="Experience">
          <div className={styles.entries}>
            {cv.experience.map((e) => (
              <div key={e.title + e.org} className={styles.entry}>
                <Row
                  left={
                    <>
                      <strong>{e.title}</strong>, {e.org}
                    </>
                  }
                  right={cvDates(e.start, e.end)}
                />
                <ul className={styles.bullets}>
                  {e.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>
      )}

      {cv.awards.length > 0 && (
        <Section title="Awards & Certificates">
          {cv.awards.map((a) => (
            <Row
              key={a.title}
              left={
                <>
                  <strong>{a.title}</strong>, {a.issuer}
                </>
              }
              right={a.date}
            />
          ))}
        </Section>
      )}

      <Section title="Languages">
        <p className={styles.body}>{languages}</p>
      </Section>
    </article>
  );
}
