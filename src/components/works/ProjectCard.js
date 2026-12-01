import React from 'react';
import PropTypes from 'prop-types';
import Link from 'next/link';
import Iconify from '../Iconify';

// ----------------------------------------------------------------------

export default function ProjectCard({ imgSrc, title, description, repoLink, sourceLink, techIcons, engineeringConcepts, slug }) {
  const impactPoints = Array.isArray(description) ? description : [description];

  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-xl">
      <img
        className="aspect-video w-full shrink-0 rounded-t-lg object-cover"
        src={imgSrc}
        alt={title}
        loading="lazy"
      />

      <div className="flex flex-1 flex-col p-5">
        <h3 className="mb-2 text-base font-semibold text-[var(--foreground)] sm:text-lg">{title}</h3>
        <div className="mb-3">
          <p className="mb-2 text-[11px] font-bold tracking-widest text-[var(--accent)]">
            IMPACT
          </p>
          <ul className="space-y-2">
            {impactPoints.filter(Boolean).map((point, index) => (
              <li
                key={`impact-${index}`}
                className="flex items-start gap-2 text-sm font-normal text-[var(--muted)]"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {engineeringConcepts && engineeringConcepts.length > 0 && (
          <div className="mb-3">
            <p className="mb-2 text-[11px] font-bold tracking-widest text-[var(--accent)]">
              ENGINEERING
            </p>
            <div className="flex flex-wrap gap-1.5">
              {engineeringConcepts.map((concept, i) => (
                <span
                  key={`concept-${i}`}
                  className="inline-flex items-center rounded-md bg-primary-500/10 px-2 py-0.5 text-[11px] font-medium text-[var(--accent)] ring-1 ring-inset ring-primary-500/20"
                >
                  {concept}
                </span>
              ))}
            </div>
          </div>
        )}

        {techIcons && techIcons.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-5">
            {techIcons.filter(Boolean).map(({ icon }, i) => (
              <Iconify key={`icon-${i}`} classes="text-2xl opacity-80" icon={icon} />
            ))}
          </div>
        )}

        <div className="mt-auto pt-5">
          {slug && (
            <Link href={`/projects/${slug}`} className="mb-4 inline-flex items-center gap-2 text-sm font-semibold text-primary-700 transition hover:gap-3 text-[var(--accent)]">
              Read case study <span aria-hidden="true">↗</span>
            </Link>
          )}
        </div>

        {(Boolean(sourceLink) || Boolean(repoLink)) && (
          <div className="pt-1">
            <div className="flex items-center justify-end space-x-6 border-t border-gray-200 pt-4 border-[var(--border)]">
              {Boolean(repoLink) && (
                <a
                  href={repoLink}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex flex-col items-center space-y-1 transition-all duration-200"
                  title="Repository Link"
                >
                  <Iconify
                    classes="text-2xl transform transition-transform group-hover:scale-110 hover:text-[var(--accent)]"
                    icon="akar-icons:github-fill"
                  />
                  <span className="text-[10px] font-medium text-[var(--muted)]">View Repo</span>
                </a>
              )}
              {Boolean(sourceLink) && (
                <a
                  href={sourceLink}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex flex-col items-center space-y-1 transition-all duration-200"
                  title="Live Demo"
                >
                  <Iconify
                    classes="text-2xl transform transition-transform group-hover:scale-110 hover:text-[var(--accent)]"
                    icon="iconoir:open-new-window"
                  />
                  <span className="text-[10px] font-medium text-[var(--muted)]">Live Demo</span>
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------

ProjectCard.propTypes = {
  imgSrc: PropTypes.string,
  title: PropTypes.string,
  description: PropTypes.oneOfType([PropTypes.string, PropTypes.arrayOf(PropTypes.string)]),
  repoLink: PropTypes.string,
  sourceLink: PropTypes.string,
  techIcons: PropTypes.array,
  engineeringConcepts: PropTypes.array,
  slug: PropTypes.string,
};
