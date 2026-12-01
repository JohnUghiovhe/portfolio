import React from 'react';
import HeadingAnimate from '../components/animate/HeadingAnimate';
import LoadAnimate from '../components/animate/LoadAnimate';
import { CERTIFICATIONS, EDUCATION } from '../mock/education-certifications';

// ----------------------------------------------------------------------

export default function EducationCertifications() {
  return (
    <section
      id="education"
      className="portfolio-section relative mx-auto mt-12 w-full max-w-6xl px-4 py-12 sm:px-6"
    >
      <div className="neon-section-ambient pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,rgba(26,95,255,0.08),transparent_55%)]" />

      <HeadingAnimate>
        <h2 className="mb-12 text-center font-lato text-2xl font-bold text-[var(--accent)] sm:text-3xl md:text-4xl">
          Education &amp; Certifications
        </h2>
      </HeadingAnimate>

      <LoadAnimate amount={0}>
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-2">
          <div className="rounded-xl border border-[var(--border)] bg-[#0b1220]/70 p-5 backdrop-blur-sm sm:p-6">
            <h3 className="mb-4 text-lg font-bold text-[var(--foreground)]">Education</h3>
            <div className="space-y-4">
              {EDUCATION.map((item, index) => (
                <article
                  key={`education-${index}`}
                  className="rounded-lg border border-[var(--border)] bg-[#101a30]/70 p-4"
                >
                  <h4 className="text-base font-bold text-[var(--accent)]">{item.program}</h4>
                  <p className="mt-1 text-sm font-semibold text-[var(--foreground)]">{item.institution}</p>
                  <p className="mt-1 text-xs font-semibold tracking-wide text-[var(--muted)]">
                    {item.period} {item.location ? `• ${item.location}` : ''}
                  </p>
                  <p className="mt-3 text-sm font-medium leading-relaxed text-[var(--foreground)]">{item.details}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-[var(--border)] bg-[#0b1220]/70 p-5 backdrop-blur-sm sm:p-6">
            <h3 className="mb-4 text-lg font-bold text-[var(--foreground)]">Certifications</h3>
            <div className="space-y-4">
              {CERTIFICATIONS.map((item, index) => (
                <article
                  key={`certificate-${index}`}
                  className="rounded-lg border border-[var(--border)] bg-[#101a30]/70 p-4"
                >
                  <h4 className="text-base font-bold text-[var(--accent)]">{item.title}</h4>
                  <p className="mt-1 text-sm font-semibold text-[var(--foreground)]">{item.issuer}</p>
                  <p className="mt-1 text-xs font-semibold tracking-wide text-[var(--muted)]">
                    Issued {item.issued} • {item.credentialType}
                  </p>
                  <p className="mt-3 text-sm font-medium leading-relaxed text-[var(--foreground)]">{item.note}</p>
                  {item.skills && item.skills.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {item.skills.map((skill, skillIndex) => (
                        <span
                          key={`skill-${skillIndex}`}
                          className="inline-block rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent)]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        </div>
      </LoadAnimate>
    </section>
  );
}

// ----------------------------------------------------------------------
