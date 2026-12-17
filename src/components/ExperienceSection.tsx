import React from 'react';
import { Briefcase, GraduationCap, MapPin, Plus } from 'lucide-react';
import { HandDrawnUnderline, SectionArtAccent } from './ArtAndLogos';
import type { PortfolioData, SectionId } from '../types/portfolio';

interface ExperienceSectionProps {
  data: PortfolioData;
  isAuthenticated: boolean;
  onNavigate: (section: SectionId) => void;
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({
  data,
  isAuthenticated,
  onNavigate,
}) => {
  return (
    <section className="animate-view-enter space-y-7">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b pb-5" style={{ borderColor: 'var(--border-subtle)' }}>
        <div className="space-y-2">
          <div className="flex items-center gap-2 font-mono-code text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--accent-primary)' }}>
            <Briefcase className="h-4 w-4" />
            <span>Internships &amp; Academic Background</span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl" style={{ color: 'var(--ink-primary)' }}>
            Experience &amp;{' '}
            <span className="relative inline-block">
              <span className="font-serif-editorial text-4xl font-normal italic sm:text-5xl">
                Education
              </span>
              <HandDrawnUnderline className="-mt-1" />
            </span>
          </h2>
          <p className="max-w-xl text-sm" style={{ color: 'var(--ink-secondary)' }}>
            Industry internships in AI/ML engineering and data analytics alongside strong academic foundations in Computer Science.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <SectionArtAccent section="experience" className="hidden h-20 w-20 sm:block" />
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
            <span>{isAuthenticated ? 'Manage Timeline' : 'Owner: Add Entry'}</span>
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Internships Column */}
        <div className="space-y-4 lg:col-span-7">
          <div className="flex items-center gap-2">
            <Briefcase className="h-4 w-4" style={{ color: 'var(--accent-primary)' }} />
            <h3 className="text-sm font-extrabold uppercase tracking-wider" style={{ color: 'var(--ink-primary)' }}>
              Internships
            </h3>
          </div>

          <div className="space-y-4">
            {data.experience.map((exp) => (
              <div
                key={exp.id}
                className="themed-surface rounded-3xl border p-5"
                style={{ backgroundColor: 'var(--bg-surface)' }}
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h4 className="text-lg font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                      {exp.organization}
                    </h4>
                    <div className="mt-0.5 text-sm font-semibold" style={{ color: 'var(--accent-primary)' }}>
                      {exp.role}
                    </div>
                  </div>
                  <span
                    className="rounded-full border px-3 py-1 font-mono-code text-[11px] font-semibold"
                    style={{
                      backgroundColor: 'var(--bg-tint)',
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--ink-primary)',
                    }}
                  >
                    {exp.period}
                  </span>
                </div>

                {(exp.mode || exp.association) && (
                  <div className="mt-2 flex flex-wrap gap-2 text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                    {exp.mode && <span>{exp.mode}</span>}
                    {exp.mode && exp.association && <span>·</span>}
                    {exp.association && <span>{exp.association}</span>}
                  </div>
                )}

                <ul className="mt-3.5 space-y-2">
                  {exp.highlights.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-[13px] leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: 'var(--accent-secondary)' }}
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {exp.certificateId && (
                  <div
                    className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border px-3.5 py-2 font-mono-code text-[11px]"
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--ink-secondary)',
                    }}
                  >
                    <span>Cert ID: {exp.certificateId}</span>
                    {exp.issuedDate && <span>Issued: {exp.issuedDate}</span>}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Education Column */}
        <div className="space-y-4 lg:col-span-5">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-4 w-4" style={{ color: 'var(--accent-secondary)' }} />
            <h3 className="text-sm font-extrabold uppercase tracking-wider" style={{ color: 'var(--ink-primary)' }}>
              Education
            </h3>
          </div>

          <div className="space-y-4">
            {data.education.map((edu) => (
              <div
                key={edu.id}
                className="themed-surface rounded-3xl border p-5"
                style={{ backgroundColor: 'var(--bg-surface)' }}
              >
                <div className="flex items-start justify-between gap-2">
                  <span
                    className="rounded-lg px-2.5 py-1 font-mono-code text-[11px] font-bold"
                    style={{
                      backgroundColor: 'var(--accent-soft-2)',
                      color: 'var(--accent-secondary)',
                    }}
                  >
                    {edu.period}
                  </span>
                  <span
                    className="rounded-lg px-2.5 py-1 font-mono-code text-[11px] font-bold"
                    style={{
                      backgroundColor: 'var(--accent-soft)',
                      color: 'var(--accent-primary)',
                    }}
                  >
                    {edu.score}
                  </span>
                </div>

                <h4 className="mt-3 text-base font-extrabold leading-snug" style={{ color: 'var(--ink-primary)' }}>
                  {edu.institution}
                </h4>
                <p className="mt-1 text-sm font-semibold" style={{ color: 'var(--ink-secondary)' }}>
                  {edu.degree}
                </p>

                <div className="mt-3 flex items-center gap-1.5 text-xs" style={{ color: 'var(--ink-muted)' }}>
                  <MapPin className="h-3.5 w-3.5" />
                  <span>{edu.location}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
