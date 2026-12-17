import React, { useMemo, useState } from 'react';
import { ExternalLink, FolderGit2, Layers, Plus } from 'lucide-react';
import { GitHubLogo, HandDrawnUnderline, SectionArtAccent } from './ArtAndLogos';
import type { PortfolioData, SectionId } from '../types/portfolio';

interface ProjectsSectionProps {
  data: PortfolioData;
  isAuthenticated: boolean;
  onNavigate: (section: SectionId) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  data,
  isAuthenticated,
  onNavigate,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = useMemo(() => {
    const cats = Array.from(new Set(data.projects.map((p) => p.category || 'General')));
    return ['All', ...cats];
  }, [data.projects]);

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return data.projects;
    return data.projects.filter((p) => (p.category || 'General') === selectedCategory);
  }, [data.projects, selectedCategory]);

  return (
    <section className="animate-view-enter space-y-7">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b pb-5" style={{ borderColor: 'var(--border-subtle)' }}>
        <div className="space-y-2">
          <div className="flex items-center gap-2 font-mono-code text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--accent-primary)' }}>
            <FolderGit2 className="h-4 w-4" />
            <span>Selected Engineering Works</span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl" style={{ color: 'var(--ink-primary)' }}>
            Featured{' '}
            <span className="relative inline-block">
              <span className="font-serif-editorial text-4xl font-normal italic sm:text-5xl">
                Projects
              </span>
              <HandDrawnUnderline className="-mt-1" />
            </span>
          </h2>
          <p className="max-w-xl text-sm" style={{ color: 'var(--ink-secondary)' }}>
            Production-oriented systems spanning geospatial FastAPI/Node backends, Edge-AI TFLite pipelines, and full-stack Next.js platforms.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <SectionArtAccent section="projects" className="hidden h-20 w-20 sm:block" />
          <button
            type="button"
            onClick={() => onNavigate('studio')}
            className="inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition-transform hover:-translate-y-0.5 cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-strong)',
              color: 'var(--ink-primary)',
            }}
          >
            <Plus className="h-3.5 w-3.5" style={{ color: 'var(--accent-primary)' }} />
            <span>{isAuthenticated ? 'Add / Edit Projects' : 'Owner: Add Project'}</span>
          </button>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {categories.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className="rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer"
              style={{
                backgroundColor: active ? 'var(--ink-primary)' : 'var(--bg-surface)',
                borderColor: active ? 'var(--ink-primary)' : 'var(--border-subtle)',
                color: active ? 'var(--bg-surface)' : 'var(--ink-secondary)',
              }}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Project Cards */}
      <div className="grid gap-6 lg:grid-cols-2">
        {filtered.map((project, idx) => (
          <article
            key={project.id}
            className="themed-surface relative flex flex-col justify-between rounded-3xl border p-6 shadow-xs"
            style={{ backgroundColor: 'var(--bg-surface)' }}
          >
            {/* Subtle index number & corner art */}
            <div>
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className="flex h-7 w-7 items-center justify-center rounded-lg font-mono-code text-xs font-bold"
                    style={{
                      backgroundColor: 'var(--accent-soft)',
                      color: 'var(--accent-primary)',
                    }}
                  >
                    0{idx + 1}
                  </span>
                  <span
                    className="rounded-full px-2.5 py-1 text-[11px] font-bold"
                    style={{
                      backgroundColor: 'var(--accent-soft-2)',
                      color: 'var(--accent-secondary)',
                    }}
                  >
                    {project.category}
                  </span>
                </div>
                <span
                  className="font-mono-code text-xs font-medium"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  {project.period}
                </span>
              </div>

              <h3
                className="text-xl font-extrabold leading-snug tracking-tight"
                style={{ color: 'var(--ink-primary)' }}
              >
                {project.title}
              </h3>

              {project.role && (
                <div
                  className="mt-1 flex items-center gap-1.5 text-xs font-semibold"
                  style={{ color: 'var(--accent-primary)' }}
                >
                  <Layers className="h-3.5 w-3.5" />
                  <span>{project.role}</span>
                </div>
              )}

              {project.summary && (
                <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  {project.summary}
                </p>
              )}

              <ul className="mt-4 space-y-2">
                {project.highlights.map((bullet, bIdx) => (
                  <li
                    key={bIdx}
                    className="flex items-start gap-2.5 text-[13px] leading-relaxed"
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: 'var(--accent-primary)' }}
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t pt-4" style={{ borderColor: 'var(--border-subtle)' }}>
              <div className="mb-3 flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border px-2.5 py-1 font-mono-code text-[11px] font-medium"
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--ink-primary)',
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {(project.githubUrl || project.liveUrl) && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold hover:opacity-80"
                      style={{
                        borderColor: 'var(--border-strong)',
                        color: 'var(--ink-primary)',
                      }}
                    >
                      <GitHubLogo className="h-3.5 w-3.5" />
                      <span>Source</span>
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold"
                      style={{
                        backgroundColor: 'var(--ink-primary)',
                        color: 'var(--bg-surface)',
                      }}
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
