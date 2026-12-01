import React from 'react';
import Link from 'next/link';
import Iconify from '../../components/Iconify';
import MainLayout from '../../layouts/MainLayout';
import Footer from '../../components/Footer';
import { PROJECTS } from '../../mock/projects';
import { CASE_STUDY_DETAILS } from '../../mock/case-studies';

function ProjectCaseStudy({ project, details }) {
  const meta = (
    <>
      <title>{`${project.title} | John Ughiovhe`}</title>
      <meta name="description" content={details.summary} />
      <meta property="og:title" content={`${project.title} | John Ughiovhe`} />
      <meta property="og:description" content={details.summary} />
      <meta property="og:type" content="article" />
    </>
  );

  return (
    <MainLayout meta={meta}>
      <div className="case-study-page">
        <div className="case-study-container">
          <Link href="/#projects" className="case-study-back">← Back to selected work</Link>
          <div className="case-study-heading">
            <p className="section-kicker">{details.category}</p>
            <h1>{project.title}</h1>
            <p>{details.summary}</p>
            <div className="case-study-actions">
              {project.repoLink && <a href={project.repoLink} target="_blank" rel="noreferrer" className="button-primary">View repository ↗</a>}
              {project.sourceLink && <a href={project.sourceLink} target="_blank" rel="noreferrer" className="button-secondary">Live project ↗</a>}
            </div>
          </div>

          {project.imgSrc && (
            <div className="case-study-cover">
              <img src={project.imgSrc} alt={`${project.title} project preview`} />
            </div>
          )}

          <div className="case-study-layout">
            <div className="case-study-content">
              {details.sections.map((section) => (
                <section key={section.heading} className="case-study-block">
                  <h2>{section.heading}</h2>
                  {section.body && <p>{section.body}</p>}
                  {section.points && (
                    <ul>
                      {section.points.map((point) => <li key={point}>{point}</li>)}
                    </ul>
                  )}
                </section>
              ))}
            </div>
            <aside className="case-study-sidebar">
              <h2>Technology stack</h2>
              <div className="case-study-tech">
                {(project.techIcons || []).filter(Boolean).map((tech) => (
                  <span key={tech.label}><Iconify icon={tech.icon} /> {tech.label}</span>
                ))}
              </div>
              <h2>Project links</h2>
              <div className="case-study-link-list">
                {project.repoLink && <a href={project.repoLink} target="_blank" rel="noreferrer">Source code ↗</a>}
                {project.sourceLink && <a href={project.sourceLink} target="_blank" rel="noreferrer">Live demo ↗</a>}
              </div>
            </aside>
          </div>

          <div className="case-study-bottom">
            <p>Interested in the engineering behind this project?</p>
            <Link href="/#contact" className="button-primary">Get in touch ↗</Link>
          </div>
        </div>
      </div>
      <Footer />
    </MainLayout>
  );
}

export async function getStaticPaths() {
  return {
    paths: PROJECTS.filter((project) => project.slug).map((project) => ({
      params: { slug: project.slug },
    })),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const project = PROJECTS.find((item) => item.slug === params.slug);
  const details = CASE_STUDY_DETAILS[params.slug];

  if (!project || !details) return { notFound: true };

  const serializableProject = {
    title: project.title,
    imgSrc: project.imgSrc || '',
    repoLink: project.repoLink || '',
    sourceLink: project.sourceLink || '',
    techIcons: (project.techIcons || [])
      .filter(Boolean)
      .map(({ label, icon }) => ({ label, icon })),
  };

  return { props: { project: serializableProject, details } };
}

export default ProjectCaseStudy;
