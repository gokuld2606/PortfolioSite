import React from 'react';
import type { SectionId } from '../types/portfolio';

export const GmailLogo: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      fill="#4285F4"
      d="M2.25 6.38v11.37c0 .83.67 1.5 1.5 1.5h2.44V10.7L12 15.05l5.81-4.35v8.55h2.44c.83 0 1.5-.67 1.5-1.5V6.38c0-1.38-1.56-2.18-2.66-1.36L12 10.35 4.91 5.02C3.81 4.2 2.25 5 2.25 6.38Z"
    />
    <path fill="#EA4335" d="M6.19 10.7 12 15.05l5.81-4.35V5.95L12 10.3 6.19 5.95Z" opacity="0.92" />
    <path fill="#34A853" d="M17.81 10.7v8.55h2.44c.83 0 1.5-.67 1.5-1.5V6.38c0-.66-.34-1.15-.84-1.42l-3.1 2.32Z" />
    <path fill="#FBBC05" d="M2.25 6.38c0-.66.34-1.15.84-1.42l3.1 2.32v3.42l-3.94-2.95Z" />
  </svg>
);

export const LinkedInLogo: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <rect width="20" height="20" x="2" y="2" rx="4.5" fill="#0A66C2" />
    <circle cx="7.4" cy="7.6" r="1.3" fill="#FFFFFF" />
    <path
      fill="#FFFFFF"
      d="M6.3 10.3h2.2v7.3H6.3v-7.3Zm3.7 0h2.1v1h.03c.3-.56 1.04-1.15 2.14-1.15 2.29 0 2.71 1.5 2.71 3.46v3.99h-2.2v-3.54c0-.84-.02-1.93-1.18-1.93-1.18 0-1.36.92-1.36 1.87v3.6H10v-7.3Z"
    />
  </svg>
);

export const GitHubLogo: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
    />
  </svg>
);

export const PhoneLogo: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <rect width="20" height="20" x="2" y="2" rx="5" fill="var(--accent-secondary)" />
    <path
      fill="#FFFFFF"
      d="M8.6 6.8c.26 0 .5.15.61.39l.88 1.94a.68.68 0 0 1-.14.76l-.9.88a7.4 7.4 0 0 0 4.18 4.18l.88-.9a.68.68 0 0 1 .76-.14l1.94.88c.24.11.39.35.39.61v1.42c0 .4-.34.72-.74.69-5.3-.43-9.54-4.67-9.97-9.97-.03-.4.29-.74.69-.74H8.6Z"
    />
  </svg>
);

export const HandDrawnUnderline: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 260 18"
    fill="none"
    className={`w-full h-3.5 ${className}`}
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <path
      d="M3 12.5C58 5.2 142 3.1 257 9.8"
      stroke="var(--accent-primary)"
      strokeWidth="3.2"
      strokeLinecap="round"
    />
    <path
      d="M18 15.2C84 10.6 176 9.8 242 13.4"
      stroke="var(--accent-secondary)"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeDasharray="4 6"
      opacity="0.7"
    />
  </svg>
);

export const SparkleDoodle: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
    <path
      d="M16 3C16.8 11.4 20.6 15.2 29 16C20.6 16.8 16.8 20.6 16 29C15.2 20.6 11.4 16.8 3 16C11.4 15.2 15.2 11.4 16 3Z"
      stroke="var(--accent-primary)"
      strokeWidth="1.8"
      strokeLinejoin="round"
      fill="var(--accent-soft)"
    />
  </svg>
);

export const PortraitSketchPlaceholder: React.FC<{ initials?: string }> = ({ initials = 'GD' }) => (
  <svg viewBox="0 0 320 380" fill="none" className="w-full h-full" aria-hidden="true">
    {/* Soft studio backdrop washes */}
    <circle cx="245" cy="84" r="56" fill="var(--accent-soft)" />
    <circle cx="72" cy="292" r="64" fill="var(--accent-soft-2)" />

    {/* Minimal drafting grid lines */}
    <path
      d="M28 54H292M28 326H292M54 28V352M266 28V352"
      stroke="var(--border-subtle)"
      strokeWidth="1"
      strokeDasharray="4 6"
    />

    {/* Minimalist continuous-line botanical leaf stem */}
    <path
      d="M52 290C52 238 82 204 106 184M70 250C54 238 48 220 56 206C70 212 78 232 70 250ZM84 220C98 204 114 198 124 206C116 220 100 226 84 220Z"
      stroke="var(--accent-secondary)"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      opacity="0.75"
    />

    {/* Minimalist architectural arch + abstract developer portrait silhouette */}
    <path
      d="M84 326V176C84 134 118 100 160 100C202 100 236 134 236 176V326"
      stroke="var(--art-stroke)"
      strokeWidth="1.6"
      opacity="0.22"
    />
    <circle
      cx="160"
      cy="160"
      r="42"
      fill="var(--bg-surface)"
      stroke="var(--art-stroke)"
      strokeWidth="2"
    />
    <path
      d="M96 312C98 258 126 232 160 232C194 232 222 258 224 312"
      fill="var(--bg-surface)"
      stroke="var(--art-stroke)"
      strokeWidth="2"
      strokeLinecap="round"
    />
    {/* Subtle collar & glasses line art */}
    <path
      d="M140 158C144 154 150 154 154 158M166 158C170 154 176 154 180 158M154 157H166"
      stroke="var(--art-stroke)"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <path
      d="M148 176C155 182 165 182 172 176"
      stroke="var(--accent-primary)"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M126 140C132 122 152 114 174 118C188 121 196 131 198 142"
      stroke="var(--art-stroke)"
      strokeWidth="2"
      strokeLinecap="round"
    />

    {/* Floating geometric code brackets */}
    <path
      d="M238 148L252 160L238 172M82 148L68 160L82 172"
      stroke="var(--accent-primary)"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      opacity="0.7"
    />

    {/* Monogram seal */}
    <circle
      cx="248"
      cy="288"
      r="24"
      fill="var(--bg-elevated)"
      stroke="var(--art-stroke)"
      strokeWidth="1.5"
    />
    <text
      x="248"
      y="293"
      textAnchor="middle"
      fill="var(--ink-primary)"
      fontSize="14"
      fontWeight="700"
      fontFamily="JetBrains Mono, monospace"
    >
      {initials}
    </text>
  </svg>
);

export const SectionArtAccent: React.FC<{ section: SectionId; className?: string }> = ({
  section,
  className = 'w-28 h-28',
}) => {
  if (section === 'home') {
    return (
      <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
        <circle cx="60" cy="60" r="44" stroke="var(--border-strong)" strokeDasharray="3 5" />
        <circle cx="60" cy="60" r="26" stroke="var(--accent-primary)" strokeWidth="1.4" opacity="0.65" />
        <circle cx="91" cy="29" r="5" fill="var(--accent-secondary)" opacity="0.85" />
        <circle cx="29" cy="88" r="4" fill="var(--accent-primary)" opacity="0.85" />
        <path d="M22 60H98M60 22V98" stroke="var(--border-subtle)" strokeWidth="1" />
      </svg>
    );
  }
  if (section === 'projects') {
    return (
      <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
        <rect
          x="18"
          y="26"
          width="58"
          height="44"
          rx="6"
          stroke="var(--art-stroke)"
          strokeWidth="1.5"
          opacity="0.45"
        />
        <rect
          x="42"
          y="46"
          width="60"
          height="46"
          rx="6"
          fill="var(--accent-soft)"
          stroke="var(--accent-primary)"
          strokeWidth="1.5"
        />
        <path
          d="M54 64L62 71L54 78M68 78H82"
          stroke="var(--ink-primary)"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (section === 'skills') {
    return (
      <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
        <circle cx="34" cy="36" r="10" fill="var(--accent-soft)" stroke="var(--accent-primary)" strokeWidth="1.5" />
        <circle cx="86" cy="34" r="8" fill="var(--accent-soft-2)" stroke="var(--accent-secondary)" strokeWidth="1.5" />
        <circle cx="62" cy="84" r="12" fill="var(--bg-surface)" stroke="var(--art-stroke)" strokeWidth="1.5" />
        <path
          d="M42 42L55 74M79 40L68 73M44 36L78 34"
          stroke="var(--art-stroke)"
          strokeWidth="1.3"
          strokeDasharray="3 4"
          opacity="0.5"
        />
      </svg>
    );
  }
  if (section === 'experience') {
    return (
      <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
        <path
          d="M28 92V54C28 36 42 22 60 22C78 22 92 36 92 54V92"
          stroke="var(--art-stroke)"
          strokeWidth="1.5"
          opacity="0.45"
        />
        <path
          d="M44 92V58C44 48 51 40 60 40C69 40 76 48 76 58V92"
          fill="var(--accent-soft-2)"
          stroke="var(--accent-secondary)"
          strokeWidth="1.5"
        />
        <path d="M18 92H102" stroke="var(--ink-primary)" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }
  if (section === 'credentials') {
    return (
      <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
        <circle cx="60" cy="48" r="24" fill="var(--accent-soft)" stroke="var(--accent-primary)" strokeWidth="1.6" />
        <path
          d="M49 69L44 98L60 89L76 98L71 69"
          stroke="var(--art-stroke)"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M52 48L58 54L70 42"
          stroke="var(--ink-primary)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      <path
        d="M28 84L78 34L90 46L40 96L24 100L28 84Z"
        fill="var(--accent-soft)"
        stroke="var(--accent-primary)"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M68 44L80 56" stroke="var(--ink-primary)" strokeWidth="1.6" />
      <circle cx="32" cy="34" r="7" stroke="var(--accent-secondary)" strokeWidth="1.5" />
    </svg>
  );
};
