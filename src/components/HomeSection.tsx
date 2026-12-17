import React, { useState } from 'react';
import {
  ArrowRight,
  Camera,
  Check,
  Copy,
  Download,
  MapPin,
  Sparkles,
} from 'lucide-react';
import {
  GitHubLogo,
  GmailLogo,
  HandDrawnUnderline,
  LinkedInLogo,
  PhoneLogo,
  PortraitSketchPlaceholder,
  SectionArtAccent,
  SparkleDoodle,
} from './ArtAndLogos';
import { triggerResumeDownload } from '../utils/resumeDownload';
import type { PortfolioData, SectionId } from '../types/portfolio';

interface HomeSectionProps {
  data: PortfolioData;
  onNavigate: (section: SectionId) => void;
  isAuthenticated: boolean;
}

export const HomeSection: React.FC<HomeSectionProps> = ({
  data,
  onNavigate,
  isAuthenticated,
}) => {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const { profile } = data;

  const copyText = async (text: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <section className="animate-view-enter relative">
      {/* Subtle floating minimal art corner */}
      <div className="pointer-events-none absolute -top-4 right-2 hidden opacity-70 lg:block animate-float-slow">
        <SectionArtAccent section="home" className="h-24 w-24" />
      </div>

      <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left column: Name, Bio, Resume CTA, Contact Logos */}
        <div className="space-y-6 lg:col-span-7">
          {/* Status + Location pill */}
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold"
              style={{
                backgroundColor: 'var(--accent-soft-2)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--ink-primary)',
              }}
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: 'var(--accent-secondary)' }}
              />
              {profile.availability}
            </span>
            <span
              className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--ink-secondary)',
              }}
            >
              <MapPin className="h-3.5 w-3.5" style={{ color: 'var(--accent-primary)' }} />
              {profile.location}
            </span>
          </div>

          {/* Name & Headline */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <SparkleDoodle className="h-6 w-6" />
              <span
                className="font-mono-code text-xs font-semibold uppercase tracking-widest"
                style={{ color: 'var(--accent-primary)' }}
              >
                Portfolio &amp; Engineering Dossier
              </span>
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl" style={{ color: 'var(--ink-primary)' }}>
              Hi, I&apos;m{' '}
              <span className="relative inline-block">
                <span className="font-serif-editorial text-5xl font-normal italic sm:text-6xl lg:text-[4.25rem]">
                  {profile.name}
                </span>
                <HandDrawnUnderline className="-mt-1" />
              </span>
            </h1>

            <p className="text-lg font-bold sm:text-xl" style={{ color: 'var(--ink-secondary)' }}>
              {profile.headline}
            </p>
            <p className="max-w-2xl text-sm leading-relaxed sm:text-[15.5px]" style={{ color: 'var(--ink-secondary)' }}>
              {profile.bio}
            </p>
          </div>

          {/* Quick Highlight Metrics */}
          <div className="grid grid-cols-3 gap-3 max-w-xl">
            <div
              className="themed-surface rounded-2xl border px-3.5 py-3"
              style={{ backgroundColor: 'var(--bg-surface)' }}
            >
              <div className="font-mono-code text-lg font-bold sm:text-xl" style={{ color: 'var(--accent-primary)' }}>
                9.00
              </div>
              <div className="text-[11px] font-semibold" style={{ color: 'var(--ink-muted)' }}>
                B.Tech CGPA
              </div>
            </div>
            <div
              className="themed-surface rounded-2xl border px-3.5 py-3"
              style={{ backgroundColor: 'var(--bg-surface)' }}
            >
              <div className="font-mono-code text-lg font-bold sm:text-xl" style={{ color: 'var(--accent-secondary)' }}>
                {data.projects.length}
              </div>
              <div className="text-[11px] font-semibold" style={{ color: 'var(--ink-muted)' }}>
                Featured Builds
              </div>
            </div>
            <div
              className="themed-surface rounded-2xl border px-3.5 py-3"
              style={{ backgroundColor: 'var(--bg-surface)' }}
            >
              <div className="font-mono-code text-lg font-bold sm:text-xl" style={{ color: 'var(--ink-primary)' }}>
                {data.experience.length}
              </div>
              <div className="text-[11px] font-semibold" style={{ color: 'var(--ink-muted)' }}>
                APSCHE Internships
              </div>
            </div>
          </div>

          {/* Primary CTAs */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => triggerResumeDownload(data)}
              className="inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-bold transition-transform hover:-translate-y-0.5 cursor-pointer"
              style={{
                backgroundColor: 'var(--ink-primary)',
                color: 'var(--bg-surface)',
                boxShadow: '3px 3px 0 var(--accent-primary)',
              }}
            >
              <Download className="h-4 w-4" />
              <span>Download Resume</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="inline-flex items-center gap-2 rounded-2xl border px-5 py-3 text-sm font-bold transition-all hover:-translate-y-0.5 cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-strong)',
                color: 'var(--ink-primary)',
              }}
            >
              <span>View Projects</span>
              <ArrowRight className="h-4 w-4" style={{ color: 'var(--accent-primary)' }} />
            </button>
          </div>

          {/* Contact Strip with Brand Logos */}
          <div className="pt-1">
            <div
              className="mb-2.5 flex items-center gap-1.5 font-mono-code text-[11px] font-semibold uppercase tracking-wider"
              style={{ color: 'var(--ink-muted)' }}
            >
              <Sparkles className="h-3.5 w-3.5" style={{ color: 'var(--accent-primary)' }} />
              <span>Direct Contact &amp; Profiles</span>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2">
              {/* Gmail */}
              <div
                className="themed-surface flex items-center justify-between gap-2 rounded-2xl border px-3.5 py-2.5"
                style={{ backgroundColor: 'var(--bg-surface)' }}
              >
                <a
                  href={`mailto:${profile.email}`}
                  className="flex min-w-0 items-center gap-2.5 hover:underline"
                >
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl"
                    style={{ backgroundColor: 'var(--bg-tint)' }}
                  >
                    <GmailLogo className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[10px] font-bold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                      Gmail
                    </div>
                    <div className="truncate text-xs font-semibold" style={{ color: 'var(--ink-primary)' }}>
                      {profile.email}
                    </div>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => copyText(profile.email, 'email')}
                  title="Copy email"
                  className="rounded-lg p-1.5 transition-colors hover:bg-black/5 cursor-pointer"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  {copiedField === 'email' ? (
                    <Check className="h-3.5 w-3.5" style={{ color: 'var(--accent-secondary)' }} />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              {/* Phone */}
              <div
                className="themed-surface flex items-center justify-between gap-2 rounded-2xl border px-3.5 py-2.5"
                style={{ backgroundColor: 'var(--bg-surface)' }}
              >
                <a
                  href={`tel:+91${profile.phone}`}
                  className="flex min-w-0 items-center gap-2.5 hover:underline"
                >
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl"
                    style={{ backgroundColor: 'var(--bg-tint)' }}
                  >
                    <PhoneLogo className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[10px] font-bold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                      Phone
                    </div>
                    <div className="font-mono-code truncate text-xs font-semibold" style={{ color: 'var(--ink-primary)' }}>
                      +91 {profile.phone}
                    </div>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => copyText(profile.phone, 'phone')}
                  title="Copy phone number"
                  className="rounded-lg p-1.5 transition-colors hover:bg-black/5 cursor-pointer"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  {copiedField === 'phone' ? (
                    <Check className="h-3.5 w-3.5" style={{ color: 'var(--accent-secondary)' }} />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              {/* LinkedIn & GitHub */}
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="themed-surface flex items-center justify-between rounded-2xl border px-3.5 py-2.5 hover:-translate-y-0.5"
                style={{ backgroundColor: 'var(--bg-surface)' }}
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl"
                    style={{ backgroundColor: 'var(--bg-tint)' }}
                  >
                    <LinkedInLogo className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                      LinkedIn
                    </div>
                    <div className="text-xs font-semibold" style={{ color: 'var(--ink-primary)' }}>
                      Professional Profile
                    </div>
                  </div>
                </div>
                <ArrowRight className="h-3.5 w-3.5" style={{ color: 'var(--ink-muted)' }} />
              </a>

              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="themed-surface flex items-center justify-between rounded-2xl border px-3.5 py-2.5 hover:-translate-y-0.5"
                style={{ backgroundColor: 'var(--bg-surface)' }}
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl"
                    style={{ backgroundColor: 'var(--bg-tint)', color: '#111827' }}
                  >
                    <GitHubLogo className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                      GitHub
                    </div>
                    <div className="text-xs font-semibold" style={{ color: 'var(--ink-primary)' }}>
                      Code &amp; Repositories
                    </div>
                  </div>
                </div>
                <ArrowRight className="h-3.5 w-3.5" style={{ color: 'var(--ink-muted)' }} />
              </a>
            </div>
          </div>
        </div>

        {/* Right column: Photo Frame with Minimal Sketch Art */}
        <div className="lg:col-span-5">
          <div className="relative mx-auto max-w-sm">
            {/* Offset artistic backdrop card */}
            <div
              className="absolute -inset-3 -rotate-2 rounded-[2rem] border border-dashed"
              style={{
                backgroundColor: 'var(--bg-tint)',
                borderColor: 'var(--border-strong)',
              }}
            />

            {/* Main Photo Frame */}
            <div
              className="relative overflow-hidden rounded-[1.75rem] border p-4 shadow-sm"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-strong)',
              }}
            >
              {/* Drafting corner marks */}
              <div className="mb-2 flex items-center justify-between font-mono-code text-[10px]" style={{ color: 'var(--ink-muted)' }}>
                <span>FIG. 01 — PORTRAIT</span>
                <span>2026 EDITION</span>
              </div>

              <div
                className="relative aspect-[4/4.6] w-full overflow-hidden rounded-2xl border"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                {profile.photoUrl ? (
                  <img
                    src={profile.photoUrl}
                    alt={`${profile.name} portrait`}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <PortraitSketchPlaceholder
                    initials={profile.name
                      .split(' ')
                      .map((part) => part[0])
                      .join('')
                      .slice(0, 2)
                      .toUpperCase()}
                  />
                )}

                {/* Quick owner photo button */}
                <button
                  type="button"
                  onClick={() => onNavigate('studio')}
                  className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-[11px] font-semibold backdrop-blur-sm transition-transform hover:scale-105 cursor-pointer"
                  style={{
                    backgroundColor: 'color-mix(in srgb, var(--bg-surface) 90%, transparent)',
                    borderColor: 'var(--border-strong)',
                    color: 'var(--ink-primary)',
                  }}
                >
                  <Camera className="h-3.5 w-3.5" style={{ color: 'var(--accent-primary)' }} />
                  <span>{isAuthenticated ? 'Update Photo' : profile.photoUrl ? 'Owner Edit' : 'Add Your Photo'}</span>
                </button>
              </div>

              {/* Frame Footer Note */}
              <div className="mt-3 flex items-center justify-between gap-2">
                <div>
                  <div className="text-sm font-bold" style={{ color: 'var(--ink-primary)' }}>
                    {profile.name}
                  </div>
                  <div className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                    B.Tech CSE (AI &amp; ML) · SISTK Puttur
                  </div>
                </div>
                <span
                  className="rounded-xl px-2.5 py-1 font-mono-code text-[11px] font-semibold"
                  style={{
                    backgroundColor: 'var(--accent-soft)',
                    color: 'var(--accent-primary)',
                  }}
                >
                  Backend + AI
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
