import React, { useState } from 'react';
import { Award, BadgeCheck, ExternalLink, Plus, Trophy } from 'lucide-react';
import { HandDrawnUnderline, SectionArtAccent } from './ArtAndLogos';
import type { PortfolioData, SectionId } from '../types/portfolio';

interface CredentialsSectionProps {
  data: PortfolioData;
  isAuthenticated: boolean;
  onNavigate: (section: SectionId) => void;
}

export const CredentialsSection: React.FC<CredentialsSectionProps> = ({
  data,
  isAuthenticated,
  onNavigate,
}) => {
  const [tab, setTab] = useState<'all' | 'certifications' | 'achievements'>('all');

  return (
    <section className="animate-view-enter space-y-7">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b pb-5" style={{ borderColor: 'var(--border-subtle)' }}>
        <div className="space-y-2">
          <div className="flex items-center gap-2 font-mono-code text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--accent-primary)' }}>
            <Award className="h-4 w-4" />
            <span>Verified Milestones</span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl" style={{ color: 'var(--ink-primary)' }}>
            Certifications &amp;{' '}
            <span className="relative inline-block">
              <span className="font-serif-editorial text-4xl font-normal italic sm:text-5xl">
                Achievements
              </span>
              <HandDrawnUnderline className="-mt-1" />
            </span>
          </h2>
          <p className="max-w-xl text-sm" style={{ color: 'var(--ink-secondary)' }}>
            Official internship credentials, technical certifications, and academic honors.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <SectionArtAccent section="credentials" className="hidden h-20 w-20 sm:block" />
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
            <span>{isAuthenticated ? 'Add Cert / Achievement' : 'Owner: Add Credential'}</span>
          </button>
        </div>
      </div>

      {/* Filter tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'all', label: `All (${data.certifications.length + data.achievements.length})` },
          { id: 'certifications', label: `Certifications (${data.certifications.length})` },
          { id: 'achievements', label: `Achievements (${data.achievements.length})` },
        ].map((item) => {
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id as typeof tab)}
              className="rounded-full border px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer"
              style={{
                backgroundColor: active ? 'var(--ink-primary)' : 'var(--bg-surface)',
                borderColor: active ? 'var(--ink-primary)' : 'var(--border-subtle)',
                color: active ? 'var(--bg-surface)' : 'var(--ink-secondary)',
              }}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {(tab === 'all' || tab === 'certifications') &&
          data.certifications.map((cert) => (
            <div
              key={cert.id}
              className="themed-surface flex flex-col justify-between rounded-3xl border p-5"
              style={{ backgroundColor: 'var(--bg-surface)' }}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold"
                    style={{
                      backgroundColor: 'var(--accent-soft)',
                      color: 'var(--accent-primary)',
                    }}
                  >
                    <BadgeCheck className="h-3.5 w-3.5" />
                    <span>{cert.category || 'Certification'}</span>
                  </span>
                  <span className="font-mono-code text-xs" style={{ color: 'var(--ink-muted)' }}>
                    {cert.issuedDate}
                  </span>
                </div>

                <h3 className="mt-3 text-lg font-extrabold leading-snug" style={{ color: 'var(--ink-primary)' }}>
                  {cert.title}
                </h3>
                <p className="mt-1 text-sm font-medium" style={{ color: 'var(--ink-secondary)' }}>
                  {cert.issuer}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t pt-3" style={{ borderColor: 'var(--border-subtle)' }}>
                <span className="font-mono-code text-[11px] font-semibold" style={{ color: 'var(--ink-muted)' }}>
                  ID: {cert.credentialId}
                </span>
                {cert.verifyUrl && (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold hover:underline"
                    style={{ color: 'var(--accent-primary)' }}
                  >
                    <span>Verify</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            </div>
          ))}

        {(tab === 'all' || tab === 'achievements') &&
          data.achievements.map((ach) => (
            <div
              key={ach.id}
              className="themed-surface flex flex-col justify-between rounded-3xl border p-5"
              style={{ backgroundColor: 'var(--bg-surface)' }}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold"
                    style={{
                      backgroundColor: 'var(--accent-soft-2)',
                      color: 'var(--accent-secondary)',
                    }}
                  >
                    <Trophy className="h-3.5 w-3.5" />
                    <span>{ach.badge || 'Achievement'}</span>
                  </span>
                  <span className="font-mono-code text-xs" style={{ color: 'var(--ink-muted)' }}>
                    {ach.date}
                  </span>
                </div>

                <h3 className="mt-3 text-lg font-extrabold leading-snug" style={{ color: 'var(--ink-primary)' }}>
                  {ach.title}
                </h3>
                <p className="mt-1 text-xs font-semibold" style={{ color: 'var(--accent-secondary)' }}>
                  {ach.issuer}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  {ach.description}
                </p>
              </div>
            </div>
          ))}
      </div>
    </section>
  );
};
