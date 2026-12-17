import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HomeSection } from './components/HomeSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { CredentialsSection } from './components/CredentialsSection';
import { StudioSection } from './components/StudioSection';
import { initialPortfolio } from './data/initialPortfolio';
import { DEFAULT_THEME_ID, THEMES } from './data/themes';
import { checkAuthStatus, fetchPortfolio } from './services/portfolioApi';
import type { PortfolioData, SectionId, ThemeId } from './types/portfolio';

const THEME_STORAGE_KEY = 'gokul_portfolio_theme_v1';
const VALID_SECTIONS: SectionId[] = [
  'home',
  'projects',
  'skills',
  'experience',
  'credentials',
  'studio',
];

function getInitialSection(): SectionId {
  const hash = window.location.hash.replace('#', '') as SectionId;
  return VALID_SECTIONS.includes(hash) ? hash : 'home';
}

function getInitialTheme(): ThemeId {
  const saved = localStorage.getItem(THEME_STORAGE_KEY) as ThemeId | null;
  return THEMES.some((t) => t.id === saved) && saved ? saved : DEFAULT_THEME_ID;
}

export function App() {
  const [data, setData] = useState<PortfolioData>(initialPortfolio);
  const [activeSection, setActiveSection] = useState<SectionId>(getInitialSection);
  const [activeTheme, setActiveTheme] = useState<ThemeId>(getInitialTheme);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [serverOnline, setServerOnline] = useState(false);

  // Sync theme CSS custom properties onto :root
  useEffect(() => {
    const palette = THEMES.find((t) => t.id === activeTheme) || THEMES[0];
    const root = document.documentElement;
    Object.entries(palette.vars).forEach(([key, val]) => {
      root.style.setProperty(key, val);
    });
    localStorage.setItem(THEME_STORAGE_KEY, activeTheme);
  }, [activeTheme]);

  // Load portfolio + auth session on mount
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const result = await fetchPortfolio();
      if (cancelled) return;
      setData(result.data);
      setServerOnline(result.serverOnline);
      const authed = await checkAuthStatus(result.serverOnline);
      if (!cancelled) setIsAuthenticated(authed);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  // Sync hash navigation so back/forward works cleanly without scrolling
  useEffect(() => {
    const onHashChange = () => {
      setActiveSection(getInitialSection());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleSelectSection = (section: SectionId) => {
    setActiveSection(section);
    window.history.replaceState(null, '', `#${section}`);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  return (
    <div
      className="bg-drafting-grid relative flex min-h-screen flex-col"
      style={{ backgroundColor: 'var(--bg-canvas)', color: 'var(--ink-primary)' }}
    >
      {/* Soft ambient watercolor light washes */}
      <div
        className="pointer-events-none fixed -top-32 -left-24 h-96 w-96 rounded-full blur-3xl transition-colors duration-500"
        style={{ backgroundColor: 'var(--bg-wash-1)' }}
      />
      <div
        className="pointer-events-none fixed -bottom-32 -right-24 h-96 w-96 rounded-full blur-3xl transition-colors duration-500"
        style={{ backgroundColor: 'var(--bg-wash-2)' }}
      />

      <Navbar
        activeSection={activeSection}
        onSelectSection={handleSelectSection}
        activeTheme={activeTheme}
        onSelectTheme={setActiveTheme}
        isAuthenticated={isAuthenticated}
        ownerName={data.profile.name}
      />

      {/* Single-Section Viewport Display */}
      <main className="relative z-10 mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 lg:py-10">
        {activeSection === 'home' && (
          <HomeSection
            data={data}
            onNavigate={handleSelectSection}
            isAuthenticated={isAuthenticated}
          />
        )}
        {activeSection === 'projects' && (
          <ProjectsSection
            data={data}
            isAuthenticated={isAuthenticated}
            onNavigate={handleSelectSection}
          />
        )}
        {activeSection === 'skills' && (
          <SkillsSection
            data={data}
            isAuthenticated={isAuthenticated}
            onNavigate={handleSelectSection}
          />
        )}
        {activeSection === 'experience' && (
          <ExperienceSection
            data={data}
            isAuthenticated={isAuthenticated}
            onNavigate={handleSelectSection}
          />
        )}
        {activeSection === 'credentials' && (
          <CredentialsSection
            data={data}
            isAuthenticated={isAuthenticated}
            onNavigate={handleSelectSection}
          />
        )}
        {activeSection === 'studio' && (
          <StudioSection
            data={data}
            isAuthenticated={isAuthenticated}
            serverOnline={serverOnline}
            onAuthChange={setIsAuthenticated}
            onDataChange={setData}
          />
        )}
      </main>

      {/* Compact editorial footer with quick theme bar */}
      <footer
        className="relative z-10 border-t py-4"
        style={{
          borderColor: 'var(--border-subtle)',
          backgroundColor: 'color-mix(in srgb, var(--bg-canvas) 82%, transparent)',
        }}
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 text-xs sm:px-6">
          <div className="flex items-center gap-2" style={{ color: 'var(--ink-muted)' }}>
            <span className="font-bold" style={{ color: 'var(--ink-primary)' }}>
              {data.profile.name}
            </span>
            <span>·</span>
            <span>{data.profile.location}</span>
          </div>

          {/* Inline Theme Swatch Strip */}
          <div className="flex items-center gap-2">
            <span className="font-mono-code text-[11px]" style={{ color: 'var(--ink-muted)' }}>
              Theme:
            </span>
            <div className="flex items-center gap-1.5">
              {THEMES.map((theme) => {
                const selected = theme.id === activeTheme;
                return (
                  <button
                    key={theme.id}
                    type="button"
                    onClick={() => setActiveTheme(theme.id)}
                    title={`${theme.name} — ${theme.subtitle}`}
                    aria-label={`Switch to ${theme.name} theme`}
                    className="flex items-center gap-0.5 rounded-full border p-1 transition-transform hover:scale-110 cursor-pointer"
                    style={{
                      backgroundColor: theme.swatches[0],
                      borderColor: selected ? 'var(--ink-primary)' : 'var(--border-subtle)',
                      boxShadow: selected ? '0 0 0 1.5px var(--ink-primary)' : 'none',
                    }}
                  >
                    <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: theme.swatches[1] }} />
                    <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: theme.swatches[2] }} />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
