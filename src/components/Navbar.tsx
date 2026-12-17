import React, { useState } from 'react';
import {
  Award,
  Briefcase,
  Code2,
  FolderGit2,
  Home,
  Lock,
  Menu,
  Palette,
  SlidersHorizontal,
  Unlock,
  X,
} from 'lucide-react';
import { THEMES } from '../data/themes';
import type { SectionId, ThemeId } from '../types/portfolio';

interface NavbarProps {
  activeSection: SectionId;
  onSelectSection: (section: SectionId) => void;
  activeTheme: ThemeId;
  onSelectTheme: (theme: ThemeId) => void;
  isAuthenticated: boolean;
  ownerName: string;
}

const NAV_ITEMS: Array<{ id: SectionId; label: string; icon: React.ComponentType<{ className?: string }> }> = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'projects', label: 'Projects', icon: FolderGit2 },
  { id: 'skills', label: 'Skills', icon: Code2 },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'credentials', label: 'Certs & Honors', icon: Award },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onSelectSection,
  activeTheme,
  onSelectTheme,
  isAuthenticated,
  ownerName,
}) => {
  const [themeOpen, setThemeOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const currentTheme = THEMES.find((t) => t.id === activeTheme) || THEMES[0];

  const handleNav = (id: SectionId) => {
    onSelectSection(id);
    setMobileOpen(false);
  };

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-md transition-colors duration-300"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--bg-canvas) 86%, transparent)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        {/* Brand mark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="group flex items-center gap-2.5 text-left focus:outline-none"
        >
          <span
            className="flex h-9 w-9 items-center justify-center rounded-xl border text-sm font-bold tracking-tight transition-transform duration-200 group-hover:-rotate-3"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-strong)',
              color: 'var(--ink-primary)',
              boxShadow: '2px 2px 0 var(--accent-primary)',
            }}
          >
            GD
          </span>
          <div className="hidden sm:block">
            <div className="text-sm font-bold tracking-tight" style={{ color: 'var(--ink-primary)' }}>
              {ownerName}
            </div>
            <div className="font-mono-code text-[10px] uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
              Full Stack · AI/ML
            </div>
          </div>
        </button>

        {/* Desktop navigation tabs */}
        <nav
          aria-label="Primary sections"
          className="hidden items-center gap-1 rounded-2xl border p-1 md:flex"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const active = activeSection === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleNav(id)}
                aria-current={active ? 'page' : undefined}
                className="flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all duration-200 cursor-pointer"
                style={{
                  backgroundColor: active ? 'var(--ink-primary)' : 'transparent',
                  color: active ? 'var(--bg-surface)' : 'var(--ink-secondary)',
                }}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right controls: Theme Switcher + Owner Studio */}
        <div className="flex items-center gap-2">
          {/* Quick Theme Switcher */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setThemeOpen((prev) => !prev)}
              aria-expanded={themeOpen}
              aria-label="Switch color theme"
              className="flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold transition-all hover:shadow-sm cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--ink-primary)',
              }}
            >
              <Palette className="h-3.5 w-3.5" style={{ color: 'var(--accent-primary)' }} />
              <span className="hidden lg:inline">{currentTheme.name}</span>
              <span className="flex items-center gap-1">
                <span
                  className="h-2.5 w-2.5 rounded-full border border-black/15"
                  style={{ backgroundColor: currentTheme.swatches[1] }}
                />
                <span
                  className="h-2.5 w-2.5 rounded-full border border-black/15"
                  style={{ backgroundColor: currentTheme.swatches[2] }}
                />
              </span>
            </button>

            {themeOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setThemeOpen(false)} />
                <div
                  className="absolute right-0 z-50 mt-2 w-64 rounded-2xl border p-2.5 shadow-xl"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-strong)',
                  }}
                >
                  <div className="mb-2 flex items-center justify-between px-2 pt-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                      Light Ink Themes
                    </span>
                    <span className="font-mono-code text-[10px]" style={{ color: 'var(--accent-primary)' }}>
                      {THEMES.length} palettes
                    </span>
                  </div>
                  <div className="space-y-1">
                    {THEMES.map((theme) => {
                      const selected = theme.id === activeTheme;
                      return (
                        <button
                          key={theme.id}
                          type="button"
                          onClick={() => {
                            onSelectTheme(theme.id);
                            setThemeOpen(false);
                          }}
                          className="flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left transition-colors cursor-pointer"
                          style={{
                            backgroundColor: selected ? 'var(--bg-tint)' : 'transparent',
                            border: selected ? '1px solid var(--border-strong)' : '1px solid transparent',
                          }}
                        >
                          <div>
                            <div className="text-xs font-bold" style={{ color: 'var(--ink-primary)' }}>
                              {theme.name}
                            </div>
                            <div className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                              {theme.subtitle}
                            </div>
                          </div>
                          <div className="flex items-center gap-1">
                            {theme.swatches.map((hex, i) => (
                              <span
                                key={i}
                                className="h-3.5 w-3.5 rounded-full border border-black/15"
                                style={{ backgroundColor: hex }}
                              />
                            ))}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Owner Studio Auth Button */}
          <button
            type="button"
            onClick={() => handleNav('studio')}
            className="flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-all cursor-pointer"
            style={{
              backgroundColor:
                activeSection === 'studio'
                  ? 'var(--accent-primary)'
                  : isAuthenticated
                    ? 'var(--accent-soft-2)'
                    : 'var(--bg-surface)',
              borderColor:
                activeSection === 'studio'
                  ? 'var(--accent-primary)'
                  : isAuthenticated
                    ? 'var(--accent-secondary)'
                    : 'var(--border-subtle)',
              color:
                activeSection === 'studio'
                  ? '#FFFFFF'
                  : isAuthenticated
                    ? 'var(--accent-secondary)'
                    : 'var(--ink-primary)',
            }}
            title={isAuthenticated ? 'Owner Studio (Unlocked)' : 'Owner Login & Manage Portfolio'}
          >
            {isAuthenticated ? (
              <Unlock className="h-3.5 w-3.5" />
            ) : (
              <Lock className="h-3.5 w-3.5" />
            )}
            <span className="hidden sm:inline">
              {isAuthenticated ? 'Studio' : 'Manage'}
            </span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="flex items-center justify-center rounded-xl border p-2 md:hidden"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--ink-primary)',
            }}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {mobileOpen && (
        <div
          className="border-t px-4 py-3 md:hidden"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <div className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
              const active = activeSection === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleNav(id)}
                  className="flex items-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-semibold"
                  style={{
                    backgroundColor: active ? 'var(--ink-primary)' : 'var(--bg-elevated)',
                    borderColor: active ? 'var(--ink-primary)' : 'var(--border-subtle)',
                    color: active ? 'var(--bg-surface)' : 'var(--ink-primary)',
                  }}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{label}</span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleNav('studio')}
              className="flex items-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-semibold"
              style={{
                backgroundColor: activeSection === 'studio' ? 'var(--accent-primary)' : 'var(--bg-elevated)',
                borderColor: 'var(--border-subtle)',
                color: activeSection === 'studio' ? '#FFFFFF' : 'var(--ink-primary)',
              }}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>Owner Studio</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
