import React from 'react';
// components
import HeadingAnimate from '../components/animate/HeadingAnimate';
import LoadAnimate from '../components/animate/LoadAnimate';

// ----------------------------------------------------------------------

const EXPERIENCES = [
  {
    role: 'Backend Engineer, Young Talent Accelerator Program',
    company: 'Peerless SGS',
    period: 'October 2026 – Present',
    location: 'Lagos, Nigeria',
    highlights: [
      'Contributed to backend engineering initiatives within a core banking environment, gaining hands-on exposure to microservices, API integrations, and enterprise software systems.',
      'Executed Node.js 24 runtime migration across 13 backend repositories, updating runtime configurations, dependencies, Dockerfiles, and CI/CD pipelines while validating builds and available automated tests.',
      'Tested and validated Customer Management Service APIs, examining endpoint behaviour, request/response handling, and integration workflows to identify and document potential issues.',
      'Reviewed and documented Notification Service architecture, tracing HTTP and messaging-based delivery workflows across customer-specific email and SMS notification channels.'
    ],
  },

  {
    role: 'Backend Software Engineer',
    company: 'SEIL',
    period: 'June 2026 – September 2026',
    location: 'Remote',
    highlights: [
      'Designed and shipped 10+ backend features spanning Google OAuth authentication, funnel generation and retrieval APIs, notifications, profile management, and funnel-stage progression workflows.',
      'Improved backend maintainability through database migrations, Swagger documentation, automated testing, and consistent API design patterns.',
      'Collaborated with engineers across product development to evolve SEIL from an internship MVP into a production-focused platform.',
    ],
  },

  {
    role: 'Backend Engineering Intern',
    company: 'HNG Tech',
    period: 'April 2026 – June 2026',
    location: 'Remote',
    highlights: [
      'Selected for the HNG Internship 14 Backend track and advanced to the Top 140 finalists from 22,487 participants.',
      'Built and shipped backend functionality in collaborative engineering teams using Git workflows, pull requests, peer reviews, and iterative development.',
      'Transitioned into continued product development on SEIL following completion of the internship.',
    ],
  },

  {
    role: 'Backend Software Engineer',
    company: 'Distill AI',
    period: 'May 2026 – June 2026',
    location: 'Remote',
    highlights: [
      'Engineered orchestration services for multi-stage AI document processing with resumable workflows.',
      'Built live execution trace streaming, request classification, explainable routing, and confidence-scoring services for AI workflows.',
      'Implemented configurable policy and pricing rules alongside authenticated configuration and tool-registry infrastructure.',
    ],
  },

  {
    role: 'Customer Service Manager',
    company: 'KIJ Villa',
    period: 'May 2024 – September 2026',
    location: 'Lagos, Nigeria',
    highlights: [
      'Led customer service operations while improving internal workflows, service delivery, and stakeholder collaboration.',
      'Used analytical problem-solving to identify operational bottlenecks, improve processes, and strengthen the customer experience.',
      'Coordinated across teams and communicated operational insights to management to support service and process improvements.',
    ],
  },
];

// ----------------------------------------------------------------------

export default function Experience() {
  return (
    <section
      id="experience"
      className="portfolio-section relative w-full max-w-none px-4 py-20 sm:px-6 sm:py-28 md:py-32"
    >
      {/* Space: ambient nebula */}
      <div className="space-nebula pointer-events-none absolute inset-0 -z-10 opacity-60" />
      <div className="star-field-far pointer-events-none absolute inset-0 -z-10 opacity-10" />
      {/* Navy neon ambient glow from bottom */}
      <div className="neon-section-ambient pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_100%,rgba(15,40,130,0.18),transparent_60%)]" />

      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <HeadingAnimate>
          <h2 className="mb-12 text-center font-lato text-2xl font-bold text-[var(--accent)] sm:text-3xl sm:mb-16 md:text-4xl">
            Experience
          </h2>
        </HeadingAnimate>

        <LoadAnimate amount={0}>
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
            {EXPERIENCES.map(({ role, company, period, location, highlights }, i) => (
              <article
                key={`experience-${i}`}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]/80 p-5 shadow-sm backdrop-blur-sm transition hover:-translate-y-1 hover:border-[var(--accent)]/50 hover:shadow-xl sm:p-6"
              >
                <div className="mb-3 flex flex-wrap items-start gap-x-3 gap-y-1">
                  <h3 className="font-lato text-lg font-bold text-[var(--foreground)]">
                    {role}
                  </h3>
                  <span className="mt-0.5 shrink-0 rounded-full bg-[var(--accent)]/10 px-2.5 py-0.5 text-xs font-semibold text-[var(--accent)]">
                    {period}
                  </span>
                </div>

                {(company || location) && (
                  <div className="mb-4 flex flex-wrap items-center gap-x-2 text-sm">
                    {company && <span className="font-semibold text-[var(--accent)]">{company}</span>}
                    {company && location && <span className="text-[var(--subtle)]">·</span>}
                    {location && <span className="font-medium text-[var(--muted)]">{location}</span>}
                  </div>
                )}

                {highlights?.length > 0 && (
                  <div>
                    <p className="mb-3 text-xs font-bold tracking-widest text-[var(--accent)]">
                      IMPACT HIGHLIGHTS
                    </p>
                    <ul className="flex flex-col space-y-2">
                      {highlights.map((point, j) => (
                        <li
                          key={`highlight-${i}-${j}`}
                          className="flex items-start gap-2 text-sm font-medium text-[var(--muted)]"
                        >
                          <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </article>
            ))}
          </div>
        </LoadAnimate>
      </div>
    </section>
  );
}

// ----------------------------------------------------------------------
