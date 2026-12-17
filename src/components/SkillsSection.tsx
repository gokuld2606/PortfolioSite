import React from 'react';
import { Code2, Cpu, Database, Layout, Plus, Server, Terminal } from 'lucide-react';
import { HandDrawnUnderline, SectionArtAccent } from './ArtAndLogos';
import type { PortfolioData, SectionId } from '../types/portfolio';

interface SkillsSectionProps {
  data: PortfolioData;
  isAuthenticated: boolean;
  onNavigate: (section: SectionId) => void;
}

function pickCategoryIcon(category: string) {
  const lower = category.toLowerCase();
  if (lower.includes('backend') || lower.includes('api')) return Server;
  if (lower.includes('database')) return Database;
  if (lower.includes('frontend') || lower.includes('ui')) return Layout;
  if (lower.includes('ai') || lower.includes('ml') || lower.includes('tool')) return Cpu;
  return Terminal;
}

export const SkillsSection: React.FC<SkillsSectionProps> = ({
  data,
  isAuthenticated,
  onNavigate,
}) => {
  const totalSkills = data.skills.reduce((sum, grp) => sum + grp.items.length, 0);

  return (
    <section className="animate-view-enter space-y-7">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b pb-5" style={{ borderColor: 'var(--border-subtle)' }}>
        <div className="space-y-2">
          <div className="flex items-center gap-2 font-mono-code text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--accent-secondary)' }}>
            <Code2 className="h-4 w-4" />
            <span>Technical Stack · {totalSkills} Core Tools</span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl" style={{ color: 'var(--ink-primary)' }}>
            Skills &amp;{' '}
            <span className="relative inline-block">
              <span className="font-serif-editorial text-4xl font-normal italic sm:text-5xl">
                Craft
              </span>
              <HandDrawnUnderline className="-mt-1" />
            </span>
          </h2>
          <p className="max-w-xl text-sm" style={{ color: 'var(--ink-secondary)' }}>
            Backend-first engineering toolkit paired with modern React/Next.js frontends and on-device machine learning pipelines.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <SectionArtAccent section="skills" className="hidden h-20 w-20 sm:block" />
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
            <span>{isAuthenticated ? 'Add / Edit Skills' : 'Owner: Add Skills'}</span>
          </button>
        </div>
      </div>

      {/* Skill Domain Grid */}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {data.skills.map((group, idx) => {
          const Icon = pickCategoryIcon(group.category);
          const isPrimaryTint = idx % 2 === 0;
          return (
            <div
              key={group.id}
              className="themed-surface flex flex-col justify-between rounded-3xl border p-5"
              style={{ backgroundColor: 'var(--bg-surface)' }}
            >
              <div>
                <div className="mb-3 flex items-center justify-between gap-3">
                  <span
                    className="flex h-10 w-10 items-center justify-center rounded-2xl border"
                    style={{
                      backgroundColor: isPrimaryTint ? 'var(--accent-soft)' : 'var(--accent-soft-2)',
                      borderColor: 'var(--border-subtle)',
                      color: isPrimaryTint ? 'var(--accent-primary)' : 'var(--accent-secondary)',
                    }}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-mono-code text-[11px] font-semibold" style={{ color: 'var(--ink-muted)' }}>
                    {group.items.length} skills
                  </span>
                </div>

                <h3 className="text-lg font-extrabold tracking-tight" style={{ color: 'var(--ink-primary)' }}>
                  {group.category}
                </h3>
                {group.description && (
                  <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                    {group.description}
                  </p>
                )}

                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold"
                      style={{
                        backgroundColor: 'var(--bg-elevated)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--ink-primary)',
                      }}
                    >
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{
                          backgroundColor: isPrimaryTint
                            ? 'var(--accent-primary)'
                            : 'var(--accent-secondary)',
                        }}
                      />
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
