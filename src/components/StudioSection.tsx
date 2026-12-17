import React, { useState } from 'react';
import {
  Award,
  Briefcase,
  CheckCircle2,
  Code2,
  Download,
  Eye,
  EyeOff,
  FileUp,
  FolderGit2,
  ImagePlus,
  KeyRound,
  Lock,
  LogOut,
  Pencil,
  Plus,
  ShieldCheck,
  Trash2,
  Trophy,
  UserCog,
} from 'lucide-react';
import { HandDrawnUnderline, SectionArtAccent } from './ArtAndLogos';
import {
  addCollectionItem,
  changeOwnerPassword,
  deleteCollectionItem,
  loginOwner,
  logoutOwner,
  updateCollectionItem,
  updateProfile,
  uploadAsset,
} from '../services/portfolioApi';
import type {
  AchievementItem,
  CertificationItem,
  EducationItem,
  ExperienceItem,
  PortfolioData,
  ProjectItem,
  SkillGroup,
} from '../types/portfolio';

interface StudioSectionProps {
  data: PortfolioData;
  isAuthenticated: boolean;
  serverOnline: boolean;
  onAuthChange: (authenticated: boolean) => void;
  onDataChange: (next: PortfolioData) => void;
}

type StudioTab = 'profile' | 'projects' | 'skills' | 'credentials' | 'timeline' | 'security';

export const StudioSection: React.FC<StudioSectionProps> = ({
  data,
  isAuthenticated,
  serverOnline,
  onAuthChange,
  onDataChange,
}) => {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<StudioTab>('profile');
  const [toast, setToast] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  // Profile form
  const [profileForm, setProfileForm] = useState(data.profile);

  // Project form
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [projectForm, setProjectForm] = useState({
    title: '',
    period: '',
    role: '',
    category: 'Full Stack',
    summary: '',
    highlightsText: '',
    techText: '',
    githubUrl: '',
    liveUrl: '',
  });

  // Skill group form
  const [editingSkillId, setEditingSkillId] = useState<string | null>(null);
  const [skillForm, setSkillForm] = useState({
    category: '',
    description: '',
    itemsText: '',
  });

  // Certification form
  const [certForm, setCertForm] = useState({
    title: '',
    issuer: '',
    credentialId: '',
    issuedDate: '',
    category: 'Technical Certification',
    verifyUrl: '',
  });

  // Achievement form
  const [achForm, setAchForm] = useState({
    title: '',
    date: '',
    issuer: '',
    badge: 'Achievement',
    description: '',
  });

  // Experience & Education forms
  const [expForm, setExpForm] = useState({
    organization: '',
    role: '',
    period: '',
    mode: '',
    association: '',
    highlightsText: '',
    certificateId: '',
    issuedDate: '',
  });

  const [eduForm, setEduForm] = useState({
    institution: '',
    degree: '',
    period: '',
    score: '',
    location: '',
  });

  // Security form
  const [pwForm, setPwForm] = useState({ current: '', nextPw: '', confirm: '' });

  const notify = (type: 'ok' | 'err', text: string) => {
    setToast({ type, text });
    setTimeout(() => setToast(null), 3200);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    try {
      const res = await loginOwner(password, serverOnline);
      if (res.ok) {
        onAuthChange(true);
        setPassword('');
        setProfileForm(data.profile);
        notify('ok', 'Owner Studio unlocked.');
      } else {
        setAuthError(res.error || 'Invalid passcode');
      }
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await logoutOwner(serverOnline);
    onAuthChange(false);
    notify('ok', 'Signed out of Owner Studio.');
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const next = await updateProfile(profileForm, data, serverOnline);
      onDataChange(next);
      notify('ok', 'Profile details saved.');
    } catch (err) {
      notify('err', (err as Error).message);
    }
  };

  const handleFileUpload = async (kind: 'photo' | 'resume', file?: File) => {
    if (!file) return;
    try {
      const next = await uploadAsset(kind, file, data, serverOnline);
      onDataChange(next);
      setProfileForm(next.profile);
      notify('ok', kind === 'photo' ? 'Portrait photo updated!' : 'Resume PDF uploaded!');
    } catch (err) {
      notify('err', (err as Error).message);
    }
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload: Omit<ProjectItem, 'id'> = {
      title: projectForm.title.trim(),
      period: projectForm.period.trim() || '2026',
      role: projectForm.role.trim() || 'Full Stack Developer',
      category: projectForm.category.trim() || 'Full Stack',
      summary: projectForm.summary.trim(),
      highlights: projectForm.highlightsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      techStack: projectForm.techText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      githubUrl: projectForm.githubUrl.trim() || undefined,
      liveUrl: projectForm.liveUrl.trim() || undefined,
      featured: true,
    };

    try {
      const next = editingProjectId
        ? await updateCollectionItem<ProjectItem>(
            'projects',
            editingProjectId,
            payload,
            data,
            serverOnline
          )
        : await addCollectionItem('projects', payload, data, serverOnline);
      onDataChange(next);
      setEditingProjectId(null);
      setProjectForm({
        title: '',
        period: '',
        role: '',
        category: 'Full Stack',
        summary: '',
        highlightsText: '',
        techText: '',
        githubUrl: '',
        liveUrl: '',
      });
      notify('ok', editingProjectId ? 'Project updated.' : 'New project added!');
    } catch (err) {
      notify('err', (err as Error).message);
    }
  };

  const handleEditProject = (p: ProjectItem) => {
    setEditingProjectId(p.id);
    setProjectForm({
      title: p.title,
      period: p.period,
      role: p.role,
      category: p.category,
      summary: p.summary,
      highlightsText: p.highlights.join('\n'),
      techText: p.techStack.join(', '),
      githubUrl: p.githubUrl || '',
      liveUrl: p.liveUrl || '',
    });
  };

  const handleSaveSkill = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload: Omit<SkillGroup, 'id'> = {
      category: skillForm.category.trim(),
      description: skillForm.description.trim(),
      items: skillForm.itemsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
    };
    try {
      const next = editingSkillId
        ? await updateCollectionItem<SkillGroup>(
            'skills',
            editingSkillId,
            payload,
            data,
            serverOnline
          )
        : await addCollectionItem('skills', payload, data, serverOnline);
      onDataChange(next);
      setEditingSkillId(null);
      setSkillForm({ category: '', description: '', itemsText: '' });
      notify('ok', editingSkillId ? 'Skill group updated.' : 'Skill group added!');
    } catch (err) {
      notify('err', (err as Error).message);
    }
  };

  const handleAddCertification = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload: Omit<CertificationItem, 'id'> = {
      title: certForm.title.trim(),
      issuer: certForm.issuer.trim(),
      credentialId: certForm.credentialId.trim() || 'Verified',
      issuedDate: certForm.issuedDate.trim(),
      category: certForm.category.trim() || 'Certification',
      verifyUrl: certForm.verifyUrl.trim() || undefined,
    };
    try {
      const next = await addCollectionItem('certifications', payload, data, serverOnline);
      onDataChange(next);
      setCertForm({
        title: '',
        issuer: '',
        credentialId: '',
        issuedDate: '',
        category: 'Technical Certification',
        verifyUrl: '',
      });
      notify('ok', 'Certification added!');
    } catch (err) {
      notify('err', (err as Error).message);
    }
  };

  const handleAddAchievement = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload: Omit<AchievementItem, 'id'> = {
      title: achForm.title.trim(),
      date: achForm.date.trim(),
      issuer: achForm.issuer.trim(),
      badge: achForm.badge.trim() || 'Achievement',
      description: achForm.description.trim(),
    };
    try {
      const next = await addCollectionItem('achievements', payload, data, serverOnline);
      onDataChange(next);
      setAchForm({ title: '', date: '', issuer: '', badge: 'Achievement', description: '' });
      notify('ok', 'Achievement added!');
    } catch (err) {
      notify('err', (err as Error).message);
    }
  };

  const handleAddExperience = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload: Omit<ExperienceItem, 'id'> = {
      organization: expForm.organization.trim(),
      role: expForm.role.trim(),
      period: expForm.period.trim(),
      mode: expForm.mode.trim(),
      association: expForm.association.trim() || undefined,
      highlights: expForm.highlightsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      certificateId: expForm.certificateId.trim() || undefined,
      issuedDate: expForm.issuedDate.trim() || undefined,
    };
    try {
      const next = await addCollectionItem('experience', payload, data, serverOnline);
      onDataChange(next);
      setExpForm({
        organization: '',
        role: '',
        period: '',
        mode: '',
        association: '',
        highlightsText: '',
        certificateId: '',
        issuedDate: '',
      });
      notify('ok', 'Experience entry added!');
    } catch (err) {
      notify('err', (err as Error).message);
    }
  };

  const handleAddEducation = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload: Omit<EducationItem, 'id'> = {
      institution: eduForm.institution.trim(),
      degree: eduForm.degree.trim(),
      period: eduForm.period.trim(),
      score: eduForm.score.trim(),
      location: eduForm.location.trim(),
    };
    try {
      const next = await addCollectionItem('education', payload, data, serverOnline);
      onDataChange(next);
      setEduForm({ institution: '', degree: '', period: '', score: '', location: '' });
      notify('ok', 'Education entry added!');
    } catch (err) {
      notify('err', (err as Error).message);
    }
  };

  const handleDelete = async (
    collection: 'projects' | 'skills' | 'certifications' | 'achievements' | 'experience' | 'education',
    id: string
  ) => {
    try {
      const next = await deleteCollectionItem(collection, id, data, serverOnline);
      onDataChange(next);
      notify('ok', 'Item removed.');
    } catch (err) {
      notify('err', (err as Error).message);
    }
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    if (pwForm.nextPw !== pwForm.confirm) {
      notify('err', 'New passwords do not match.');
      return;
    }
    const res = await changeOwnerPassword(pwForm.current, pwForm.nextPw, serverOnline);
    if (res.ok) {
      setPwForm({ current: '', nextPw: '', confirm: '' });
      notify('ok', 'Passcode updated successfully.');
    } else {
      notify('err', res.error || 'Could not update passcode.');
    }
  };

  if (!isAuthenticated) {
    return (
      <section className="animate-view-enter mx-auto max-w-lg py-6">
        <div
          className="themed-surface rounded-3xl border p-7 shadow-sm"
          style={{ backgroundColor: 'var(--bg-surface)' }}
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <div
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono-code text-[11px] font-bold"
                style={{
                  backgroundColor: 'var(--accent-soft)',
                  color: 'var(--accent-primary)',
                }}
              >
                <Lock className="h-3.5 w-3.5" />
                <span>OWNER AUTHENTICATION</span>
              </div>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight" style={{ color: 'var(--ink-primary)' }}>
                Unlock Owner{' '}
                <span className="font-serif-editorial text-3xl font-normal italic">Studio</span>
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                Sign in to add or update your photo, resume PDF, projects, skills, certifications, achievements, and profile links.
              </p>
            </div>
            <SectionArtAccent section="studio" className="hidden h-16 w-16 sm:block" />
          </div>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="owner-passcode"
                className="mb-1.5 block text-xs font-bold uppercase tracking-wider"
                style={{ color: 'var(--ink-secondary)' }}
              >
                Owner Passcode
              </label>
              <div className="relative">
                <input
                  id="owner-passcode"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter owner passcode"
                  required
                  className="w-full rounded-2xl border px-4 py-3 pr-11 text-sm font-medium focus:outline-none"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    borderColor: 'var(--border-strong)',
                    color: 'var(--ink-primary)',
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1"
                  style={{ color: 'var(--ink-muted)' }}
                  aria-label={showPassword ? 'Hide passcode' : 'Show passcode'}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {authError && (
              <div
                className="rounded-xl border px-3.5 py-2 text-xs font-semibold"
                style={{
                  backgroundColor: 'rgba(225, 29, 72, 0.08)',
                  borderColor: 'rgba(225, 29, 72, 0.3)',
                  color: '#be123c',
                }}
              >
                {authError}
              </div>
            )}

            <button
              type="submit"
              disabled={authLoading}
              className="flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-bold transition-transform hover:-translate-y-0.5 cursor-pointer disabled:opacity-60"
              style={{
                backgroundColor: 'var(--ink-primary)',
                color: 'var(--bg-surface)',
                boxShadow: '3px 3px 0 var(--accent-primary)',
              }}
            >
              <ShieldCheck className="h-4 w-4" />
              <span>{authLoading ? 'Verifying...' : 'Sign In to Studio'}</span>
            </button>
          </form>

          <div
            className="mt-5 flex items-center justify-between rounded-2xl border px-3.5 py-2.5 text-xs"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--ink-muted)',
            }}
          >
            <span>Storage mode: {serverOnline ? 'Express API + Disk JSON' : 'Browser LocalStorage'}</span>
            <span className="font-mono-code text-[11px]">Default: gokul@2026</span>
          </div>
        </div>
      </section>
    );
  }

  const tabs: Array<{ id: StudioTab; label: string; icon: React.ComponentType<{ className?: string }> }> = [
    { id: 'profile', label: 'Profile & Media', icon: UserCog },
    { id: 'projects', label: 'Projects', icon: FolderGit2 },
    { id: 'skills', label: 'Skills', icon: Code2 },
    { id: 'credentials', label: 'Certs & Achievements', icon: Award },
    { id: 'timeline', label: 'Exp & Education', icon: Briefcase },
    { id: 'security', label: 'Security', icon: KeyRound },
  ];

  const inputStyle: React.CSSProperties = {
    backgroundColor: 'var(--bg-elevated)',
    borderColor: 'var(--border-strong)',
    color: 'var(--ink-primary)',
  };

  return (
    <section className="animate-view-enter space-y-6">
      {/* Studio Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-4" style={{ borderColor: 'var(--border-subtle)' }}>
        <div>
          <div className="flex items-center gap-2 font-mono-code text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--accent-secondary)' }}>
            <ShieldCheck className="h-4 w-4" />
            <span>Authenticated · {serverOnline ? 'Server Synced' : 'Browser Mode'}</span>
          </div>
          <h2 className="mt-1 text-3xl font-extrabold tracking-tight" style={{ color: 'var(--ink-primary)' }}>
            Owner{' '}
            <span className="relative inline-block">
              <span className="font-serif-editorial text-4xl font-normal italic">Studio</span>
              <HandDrawnUnderline className="-mt-1" />
            </span>
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              const blob = new Blob([JSON.stringify(data, null, 2)], {
                type: 'application/json',
              });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = 'initialPortfolio.json';
              document.body.appendChild(a);
              a.click();
              a.remove();
              setTimeout(() => URL.revokeObjectURL(url), 1000);
              notify('ok', 'Exported initialPortfolio.json for GitHub/static backup.');
            }}
            className="inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold transition-colors hover:opacity-80 cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-strong)',
              color: 'var(--ink-primary)',
            }}
          >
            <Download className="h-3.5 w-3.5" style={{ color: 'var(--accent-secondary)' }} />
            <span>Export JSON</span>
          </button>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-bold transition-colors hover:opacity-80 cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-strong)',
              color: 'var(--ink-primary)',
            }}
          >
            <LogOut className="h-3.5 w-3.5" style={{ color: 'var(--accent-primary)' }} />
            <span>Lock Studio</span>
          </button>
        </div>
      </div>

      {toast && (
        <div
          className="flex items-center gap-2 rounded-2xl border px-4 py-3 text-xs font-bold"
          style={{
            backgroundColor: toast.type === 'ok' ? 'var(--accent-soft-2)' : 'rgba(225,29,72,0.1)',
            borderColor: toast.type === 'ok' ? 'var(--accent-secondary)' : '#e11d48',
            color: 'var(--ink-primary)',
          }}
        >
          <CheckCircle2 className="h-4 w-4" />
          <span>{toast.text}</span>
        </div>
      )}

      {/* Studio Sub-tabs */}
      <div className="flex flex-wrap gap-2">
        {tabs.map(({ id, label, icon: Icon }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab(id)}
              className="inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition-all cursor-pointer"
              style={{
                backgroundColor: active ? 'var(--ink-primary)' : 'var(--bg-surface)',
                borderColor: active ? 'var(--ink-primary)' : 'var(--border-subtle)',
                color: active ? 'var(--bg-surface)' : 'var(--ink-secondary)',
              }}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB: Profile & Media */}
      {activeTab === 'profile' && (
        <div className="grid gap-6 lg:grid-cols-12">
          <form
            onSubmit={handleSaveProfile}
            className="themed-surface space-y-4 rounded-3xl border p-6 lg:col-span-8"
          >
            <h3 className="text-lg font-extrabold" style={{ color: 'var(--ink-primary)' }}>
              Personal Details &amp; Contact Links
            </h3>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block space-y-1 text-xs font-bold">
                <span>Full Name</span>
                <input
                  className="w-full rounded-xl border px-3 py-2.5 text-sm font-medium"
                  style={inputStyle}
                  value={profileForm.name}
                  onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                  required
                />
              </label>
              <label className="block space-y-1 text-xs font-bold">
                <span>Headline</span>
                <input
                  className="w-full rounded-xl border px-3 py-2.5 text-sm font-medium"
                  style={inputStyle}
                  value={profileForm.headline}
                  onChange={(e) => setProfileForm({ ...profileForm, headline: e.target.value })}
                  required
                />
              </label>
              <label className="block space-y-1 text-xs font-bold">
                <span>Email (Gmail)</span>
                <input
                  type="email"
                  className="w-full rounded-xl border px-3 py-2.5 text-sm font-medium"
                  style={inputStyle}
                  value={profileForm.email}
                  onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                  required
                />
              </label>
              <label className="block space-y-1 text-xs font-bold">
                <span>Phone Number</span>
                <input
                  className="w-full rounded-xl border px-3 py-2.5 text-sm font-medium"
                  style={inputStyle}
                  value={profileForm.phone}
                  onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                  required
                />
              </label>
              <label className="block space-y-1 text-xs font-bold">
                <span>LinkedIn URL</span>
                <input
                  type="url"
                  className="w-full rounded-xl border px-3 py-2.5 text-sm font-medium"
                  style={inputStyle}
                  value={profileForm.linkedin}
                  onChange={(e) => setProfileForm({ ...profileForm, linkedin: e.target.value })}
                />
              </label>
              <label className="block space-y-1 text-xs font-bold">
                <span>GitHub URL</span>
                <input
                  type="url"
                  className="w-full rounded-xl border px-3 py-2.5 text-sm font-medium"
                  style={inputStyle}
                  value={profileForm.github}
                  onChange={(e) => setProfileForm({ ...profileForm, github: e.target.value })}
                />
              </label>
              <label className="block space-y-1 text-xs font-bold">
                <span>Location</span>
                <input
                  className="w-full rounded-xl border px-3 py-2.5 text-sm font-medium"
                  style={inputStyle}
                  value={profileForm.location}
                  onChange={(e) => setProfileForm({ ...profileForm, location: e.target.value })}
                />
              </label>
              <label className="block space-y-1 text-xs font-bold">
                <span>Availability Badge</span>
                <input
                  className="w-full rounded-xl border px-3 py-2.5 text-sm font-medium"
                  style={inputStyle}
                  value={profileForm.availability}
                  onChange={(e) => setProfileForm({ ...profileForm, availability: e.target.value })}
                />
              </label>
            </div>

            <label className="block space-y-1 text-xs font-bold">
              <span>About / Objective</span>
              <textarea
                rows={4}
                className="w-full rounded-xl border px-3 py-2.5 text-sm font-medium"
                style={inputStyle}
                value={profileForm.bio}
                onChange={(e) => setProfileForm({ ...profileForm, bio: e.target.value })}
              />
            </label>

            <button
              type="submit"
              className="rounded-xl px-5 py-2.5 text-xs font-bold cursor-pointer"
              style={{
                backgroundColor: 'var(--ink-primary)',
                color: 'var(--bg-surface)',
              }}
            >
              Save Profile Changes
            </button>
          </form>

          <div className="space-y-5 lg:col-span-4">
            {/* Upload Portrait */}
            <div className="themed-surface rounded-3xl border p-5 space-y-3">
              <div className="flex items-center gap-2 text-sm font-extrabold">
                <ImagePlus className="h-4 w-4" style={{ color: 'var(--accent-primary)' }} />
                <span>Portrait Photo</span>
              </div>
              <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                Upload a clean headshot (PNG, JPG, WebP up to 5MB) to replace the minimal line-art placeholder on Home.
              </p>
              <label
                className="flex cursor-pointer items-center justify-center gap-2 rounded-2xl border border-dashed px-4 py-3 text-xs font-bold transition-colors hover:opacity-85"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  borderColor: 'var(--border-strong)',
                }}
              >
                <ImagePlus className="h-4 w-4" style={{ color: 'var(--accent-primary)' }} />
                <span>Choose Portrait Image</span>
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/gif"
                  className="hidden"
                  onChange={(e) => handleFileUpload('photo', e.target.files?.[0])}
                />
              </label>
            </div>

            {/* Upload Resume PDF */}
            <div className="themed-surface rounded-3xl border p-5 space-y-3">
              <div className="flex items-center gap-2 text-sm font-extrabold">
                <FileUp className="h-4 w-4" style={{ color: 'var(--accent-secondary)' }} />
                <span>Custom Resume PDF</span>
              </div>
              <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                Upload your PDF resume so visitors download it directly. If empty, the site generates an up-to-date resume automatically.
              </p>
              <label
                className="flex cursor-pointer items-center justify-center gap-2 rounded-2xl border border-dashed px-4 py-3 text-xs font-bold transition-colors hover:opacity-85"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  borderColor: 'var(--border-strong)',
                }}
              >
                <FileUp className="h-4 w-4" style={{ color: 'var(--accent-secondary)' }} />
                <span>Upload Resume PDF</span>
                <input
                  type="file"
                  accept="application/pdf"
                  className="hidden"
                  onChange={(e) => handleFileUpload('resume', e.target.files?.[0])}
                />
              </label>
              {data.profile.resumeUrl && (
                <div className="font-mono-code text-[11px]" style={{ color: 'var(--accent-secondary)' }}>
                  Active PDF: {data.profile.resumeUrl}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB: Projects */}
      {activeTab === 'projects' && (
        <div className="grid gap-6 lg:grid-cols-12">
          <form onSubmit={handleSaveProject} className="themed-surface space-y-3.5 rounded-3xl border p-6 lg:col-span-5">
            <h3 className="text-lg font-extrabold">
              {editingProjectId ? 'Edit Project' : 'Add New Project'}
            </h3>
            <input
              placeholder="Project title"
              required
              className="w-full rounded-xl border px-3 py-2.5 text-sm"
              style={inputStyle}
              value={projectForm.title}
              onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                placeholder="Period (e.g. 2026)"
                className="w-full rounded-xl border px-3 py-2 text-sm"
                style={inputStyle}
                value={projectForm.period}
                onChange={(e) => setProjectForm({ ...projectForm, period: e.target.value })}
              />
              <input
                placeholder="Category (e.g. Full Stack)"
                className="w-full rounded-xl border px-3 py-2 text-sm"
                style={inputStyle}
                value={projectForm.category}
                onChange={(e) => setProjectForm({ ...projectForm, category: e.target.value })}
              />
            </div>
            <input
              placeholder="Your role"
              className="w-full rounded-xl border px-3 py-2 text-sm"
              style={inputStyle}
              value={projectForm.role}
              onChange={(e) => setProjectForm({ ...projectForm, role: e.target.value })}
            />
            <textarea
              rows={2}
              placeholder="Short summary"
              className="w-full rounded-xl border px-3 py-2 text-sm"
              style={inputStyle}
              value={projectForm.summary}
              onChange={(e) => setProjectForm({ ...projectForm, summary: e.target.value })}
            />
            <textarea
              rows={3}
              placeholder="Key highlights (one bullet per line)"
              className="w-full rounded-xl border px-3 py-2 text-sm"
              style={inputStyle}
              value={projectForm.highlightsText}
              onChange={(e) => setProjectForm({ ...projectForm, highlightsText: e.target.value })}
            />
            <input
              placeholder="Tech stack (comma separated: FastAPI, React, PostgreSQL)"
              required
              className="w-full rounded-xl border px-3 py-2 text-sm"
              style={inputStyle}
              value={projectForm.techText}
              onChange={(e) => setProjectForm({ ...projectForm, techText: e.target.value })}
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                placeholder="GitHub URL (optional)"
                className="w-full rounded-xl border px-3 py-2 text-sm"
                style={inputStyle}
                value={projectForm.githubUrl}
                onChange={(e) => setProjectForm({ ...projectForm, githubUrl: e.target.value })}
              />
              <input
                placeholder="Live Demo URL (optional)"
                className="w-full rounded-xl border px-3 py-2 text-sm"
                style={inputStyle}
                value={projectForm.liveUrl}
                onChange={(e) => setProjectForm({ ...projectForm, liveUrl: e.target.value })}
              />
            </div>

            <div className="flex gap-2">
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold cursor-pointer"
                style={{ backgroundColor: 'var(--ink-primary)', color: 'var(--bg-surface)' }}
              >
                <Plus className="h-3.5 w-3.5" />
                <span>{editingProjectId ? 'Update Project' : 'Add Project'}</span>
              </button>
              {editingProjectId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingProjectId(null);
                    setProjectForm({
                      title: '',
                      period: '',
                      role: '',
                      category: 'Full Stack',
                      summary: '',
                      highlightsText: '',
                      techText: '',
                      githubUrl: '',
                      liveUrl: '',
                    });
                  }}
                  className="rounded-xl border px-4 py-2.5 text-xs font-bold cursor-pointer"
                  style={{ borderColor: 'var(--border-strong)' }}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>

          <div className="space-y-3 lg:col-span-7">
            {data.projects.map((p) => (
              <div
                key={p.id}
                className="themed-surface flex items-start justify-between gap-4 rounded-2xl border p-4"
              >
                <div>
                  <div className="text-sm font-extrabold">{p.title}</div>
                  <div className="mt-0.5 text-xs" style={{ color: 'var(--ink-muted)' }}>
                    {p.period} · {p.techStack.slice(0, 5).join(', ')}
                  </div>
                </div>
                <div className="flex shrink-0 gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleEditProject(p)}
                    className="rounded-lg border p-2 hover:opacity-80 cursor-pointer"
                    style={{ borderColor: 'var(--border-subtle)' }}
                    title="Edit project"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete('projects', p.id)}
                    className="rounded-lg border p-2 text-rose-600 hover:bg-rose-50 cursor-pointer"
                    style={{ borderColor: 'var(--border-subtle)' }}
                    title="Delete project"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB: Skills */}
      {activeTab === 'skills' && (
        <div className="grid gap-6 lg:grid-cols-12">
          <form onSubmit={handleSaveSkill} className="themed-surface space-y-3.5 rounded-3xl border p-6 lg:col-span-5">
            <h3 className="text-lg font-extrabold">
              {editingSkillId ? 'Edit Skill Group' : 'Add Skill Category'}
            </h3>
            <input
              placeholder="Category (e.g. Cloud & DevOps)"
              required
              className="w-full rounded-xl border px-3 py-2.5 text-sm"
              style={inputStyle}
              value={skillForm.category}
              onChange={(e) => setSkillForm({ ...skillForm, category: e.target.value })}
            />
            <input
              placeholder="Short description"
              className="w-full rounded-xl border px-3 py-2.5 text-sm"
              style={inputStyle}
              value={skillForm.description}
              onChange={(e) => setSkillForm({ ...skillForm, description: e.target.value })}
            />
            <textarea
              rows={3}
              placeholder="Skills (comma separated: AWS, Kubernetes, Redis, GraphQL)"
              required
              className="w-full rounded-xl border px-3 py-2.5 text-sm"
              style={inputStyle}
              value={skillForm.itemsText}
              onChange={(e) => setSkillForm({ ...skillForm, itemsText: e.target.value })}
            />
            <div className="flex gap-2">
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold cursor-pointer"
                style={{ backgroundColor: 'var(--ink-primary)', color: 'var(--bg-surface)' }}
              >
                <Plus className="h-3.5 w-3.5" />
                <span>{editingSkillId ? 'Update Skills' : 'Add Skill Group'}</span>
              </button>
              {editingSkillId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingSkillId(null);
                    setSkillForm({ category: '', description: '', itemsText: '' });
                  }}
                  className="rounded-xl border px-4 py-2.5 text-xs font-bold cursor-pointer"
                  style={{ borderColor: 'var(--border-strong)' }}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>

          <div className="space-y-3 lg:col-span-7">
            {data.skills.map((s) => (
              <div
                key={s.id}
                className="themed-surface flex items-start justify-between gap-4 rounded-2xl border p-4"
              >
                <div>
                  <div className="text-sm font-extrabold">{s.category}</div>
                  <div className="mt-1 text-xs" style={{ color: 'var(--ink-muted)' }}>
                    {s.items.join(' · ')}
                  </div>
                </div>
                <div className="flex shrink-0 gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingSkillId(s.id);
                      setSkillForm({
                        category: s.category,
                        description: s.description,
                        itemsText: s.items.join(', '),
                      });
                    }}
                    className="rounded-lg border p-2 hover:opacity-80 cursor-pointer"
                    style={{ borderColor: 'var(--border-subtle)' }}
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete('skills', s.id)}
                    className="rounded-lg border p-2 text-rose-600 hover:bg-rose-50 cursor-pointer"
                    style={{ borderColor: 'var(--border-subtle)' }}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB: Certs & Achievements */}
      {activeTab === 'credentials' && (
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Certifications */}
          <div className="space-y-4">
            <form onSubmit={handleAddCertification} className="themed-surface space-y-3 rounded-3xl border p-5">
              <div className="flex items-center gap-2 text-base font-extrabold">
                <Award className="h-4 w-4" style={{ color: 'var(--accent-primary)' }} />
                <span>Add Certification</span>
              </div>
              <input
                placeholder="Certification title"
                required
                className="w-full rounded-xl border px-3 py-2 text-sm"
                style={inputStyle}
                value={certForm.title}
                onChange={(e) => setCertForm({ ...certForm, title: e.target.value })}
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  placeholder="Issuing organization"
                  required
                  className="w-full rounded-xl border px-3 py-2 text-sm"
                  style={inputStyle}
                  value={certForm.issuer}
                  onChange={(e) => setCertForm({ ...certForm, issuer: e.target.value })}
                />
                <input
                  placeholder="Issued date (e.g. Oct 2026)"
                  required
                  className="w-full rounded-xl border px-3 py-2 text-sm"
                  style={inputStyle}
                  value={certForm.issuedDate}
                  onChange={(e) => setCertForm({ ...certForm, issuedDate: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <input
                  placeholder="Credential ID"
                  className="w-full rounded-xl border px-3 py-2 text-sm"
                  style={inputStyle}
                  value={certForm.credentialId}
                  onChange={(e) => setCertForm({ ...certForm, credentialId: e.target.value })}
                />
                <input
                  placeholder="Category (e.g. Cloud, AI)"
                  className="w-full rounded-xl border px-3 py-2 text-sm"
                  style={inputStyle}
                  value={certForm.category}
                  onChange={(e) => setCertForm({ ...certForm, category: e.target.value })}
                />
              </div>
              <input
                placeholder="Verification URL (optional)"
                className="w-full rounded-xl border px-3 py-2 text-sm"
                style={inputStyle}
                value={certForm.verifyUrl}
                onChange={(e) => setCertForm({ ...certForm, verifyUrl: e.target.value })}
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold cursor-pointer"
                style={{ backgroundColor: 'var(--ink-primary)', color: 'var(--bg-surface)' }}
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add Certification</span>
              </button>
            </form>

            <div className="space-y-2.5">
              {data.certifications.map((c) => (
                <div
                  key={c.id}
                  className="themed-surface flex items-center justify-between gap-3 rounded-2xl border p-3.5"
                >
                  <div>
                    <div className="text-xs font-extrabold">{c.title}</div>
                    <div className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                      {c.issuer} · {c.credentialId}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDelete('certifications', c.id)}
                    className="rounded-lg border p-2 text-rose-600 hover:bg-rose-50 cursor-pointer"
                    style={{ borderColor: 'var(--border-subtle)' }}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div className="space-y-4">
            <form onSubmit={handleAddAchievement} className="themed-surface space-y-3 rounded-3xl border p-5">
              <div className="flex items-center gap-2 text-base font-extrabold">
                <Trophy className="h-4 w-4" style={{ color: 'var(--accent-secondary)' }} />
                <span>Add Achievement</span>
              </div>
              <input
                placeholder="Achievement title (e.g. Hackathon Winner)"
                required
                className="w-full rounded-xl border px-3 py-2 text-sm"
                style={inputStyle}
                value={achForm.title}
                onChange={(e) => setAchForm({ ...achForm, title: e.target.value })}
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  placeholder="Issuer / Event"
                  required
                  className="w-full rounded-xl border px-3 py-2 text-sm"
                  style={inputStyle}
                  value={achForm.issuer}
                  onChange={(e) => setAchForm({ ...achForm, issuer: e.target.value })}
                />
                <input
                  placeholder="Date / Year"
                  required
                  className="w-full rounded-xl border px-3 py-2 text-sm"
                  style={inputStyle}
                  value={achForm.date}
                  onChange={(e) => setAchForm({ ...achForm, date: e.target.value })}
                />
              </div>
              <input
                placeholder="Badge label (e.g. 1st Place, Academic Honor)"
                className="w-full rounded-xl border px-3 py-2 text-sm"
                style={inputStyle}
                value={achForm.badge}
                onChange={(e) => setAchForm({ ...achForm, badge: e.target.value })}
              />
              <textarea
                rows={2}
                placeholder="Brief description"
                required
                className="w-full rounded-xl border px-3 py-2 text-sm"
                style={inputStyle}
                value={achForm.description}
                onChange={(e) => setAchForm({ ...achForm, description: e.target.value })}
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold cursor-pointer"
                style={{ backgroundColor: 'var(--ink-primary)', color: 'var(--bg-surface)' }}
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add Achievement</span>
              </button>
            </form>

            <div className="space-y-2.5">
              {data.achievements.map((a) => (
                <div
                  key={a.id}
                  className="themed-surface flex items-center justify-between gap-3 rounded-2xl border p-3.5"
                >
                  <div>
                    <div className="text-xs font-extrabold">{a.title}</div>
                    <div className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                      {a.issuer} · {a.date}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDelete('achievements', a.id)}
                    className="rounded-lg border p-2 text-rose-600 hover:bg-rose-50 cursor-pointer"
                    style={{ borderColor: 'var(--border-subtle)' }}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB: Experience & Education */}
      {activeTab === 'timeline' && (
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-4">
            <form onSubmit={handleAddExperience} className="themed-surface space-y-3 rounded-3xl border p-5">
              <h3 className="text-base font-extrabold">Add Internship / Experience</h3>
              <input
                placeholder="Organization"
                required
                className="w-full rounded-xl border px-3 py-2 text-sm"
                style={inputStyle}
                value={expForm.organization}
                onChange={(e) => setExpForm({ ...expForm, organization: e.target.value })}
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  placeholder="Role"
                  required
                  className="w-full rounded-xl border px-3 py-2 text-sm"
                  style={inputStyle}
                  value={expForm.role}
                  onChange={(e) => setExpForm({ ...expForm, role: e.target.value })}
                />
                <input
                  placeholder="Period"
                  required
                  className="w-full rounded-xl border px-3 py-2 text-sm"
                  style={inputStyle}
                  value={expForm.period}
                  onChange={(e) => setExpForm({ ...expForm, period: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <input
                  placeholder="Mode (e.g. Hybrid, Virtual)"
                  className="w-full rounded-xl border px-3 py-2 text-sm"
                  style={inputStyle}
                  value={expForm.mode}
                  onChange={(e) => setExpForm({ ...expForm, mode: e.target.value })}
                />
                <input
                  placeholder="Certificate ID (optional)"
                  className="w-full rounded-xl border px-3 py-2 text-sm"
                  style={inputStyle}
                  value={expForm.certificateId}
                  onChange={(e) => setExpForm({ ...expForm, certificateId: e.target.value })}
                />
              </div>
              <textarea
                rows={3}
                placeholder="Key highlights (one per line)"
                className="w-full rounded-xl border px-3 py-2 text-sm"
                style={inputStyle}
                value={expForm.highlightsText}
                onChange={(e) => setExpForm({ ...expForm, highlightsText: e.target.value })}
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold cursor-pointer"
                style={{ backgroundColor: 'var(--ink-primary)', color: 'var(--bg-surface)' }}
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add Experience</span>
              </button>
            </form>

            {data.experience.map((e) => (
              <div key={e.id} className="themed-surface flex items-center justify-between gap-3 rounded-2xl border p-3.5">
                <div>
                  <div className="text-xs font-extrabold">{e.organization}</div>
                  <div className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>{e.role} · {e.period}</div>
                </div>
                <button
                  type="button"
                  onClick={() => handleDelete('experience', e.id)}
                  className="rounded-lg border p-2 text-rose-600 hover:bg-rose-50 cursor-pointer"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <form onSubmit={handleAddEducation} className="themed-surface space-y-3 rounded-3xl border p-5">
              <h3 className="text-base font-extrabold">Add Education</h3>
              <input
                placeholder="Institution name"
                required
                className="w-full rounded-xl border px-3 py-2 text-sm"
                style={inputStyle}
                value={eduForm.institution}
                onChange={(e) => setEduForm({ ...eduForm, institution: e.target.value })}
              />
              <input
                placeholder="Degree / Program"
                required
                className="w-full rounded-xl border px-3 py-2 text-sm"
                style={inputStyle}
                value={eduForm.degree}
                onChange={(e) => setEduForm({ ...eduForm, degree: e.target.value })}
              />
              <div className="grid grid-cols-3 gap-2">
                <input
                  placeholder="Period"
                  required
                  className="w-full rounded-xl border px-3 py-2 text-sm"
                  style={inputStyle}
                  value={eduForm.period}
                  onChange={(e) => setEduForm({ ...eduForm, period: e.target.value })}
                />
                <input
                  placeholder="CGPA / Score"
                  required
                  className="w-full rounded-xl border px-3 py-2 text-sm"
                  style={inputStyle}
                  value={eduForm.score}
                  onChange={(e) => setEduForm({ ...eduForm, score: e.target.value })}
                />
                <input
                  placeholder="Location"
                  required
                  className="w-full rounded-xl border px-3 py-2 text-sm"
                  style={inputStyle}
                  value={eduForm.location}
                  onChange={(e) => setEduForm({ ...eduForm, location: e.target.value })}
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold cursor-pointer"
                style={{ backgroundColor: 'var(--ink-primary)', color: 'var(--bg-surface)' }}
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add Education</span>
              </button>
            </form>

            {data.education.map((ed) => (
              <div key={ed.id} className="themed-surface flex items-center justify-between gap-3 rounded-2xl border p-3.5">
                <div>
                  <div className="text-xs font-extrabold">{ed.institution}</div>
                  <div className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>{ed.degree} · {ed.score}</div>
                </div>
                <button
                  type="button"
                  onClick={() => handleDelete('education', ed.id)}
                  className="rounded-lg border p-2 text-rose-600 hover:bg-rose-50 cursor-pointer"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB: Security */}
      {activeTab === 'security' && (
        <form onSubmit={handlePasswordChange} className="themed-surface max-w-md space-y-4 rounded-3xl border p-6">
          <h3 className="text-lg font-extrabold">Update Owner Passcode</h3>
          <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
            Change the passcode used to unlock Owner Studio. Stored securely with scrypt hashing in <code className="font-mono-code">data/auth.json</code>.
          </p>
          <input
            type="password"
            placeholder="Current passcode"
            required
            className="w-full rounded-xl border px-3 py-2.5 text-sm"
            style={inputStyle}
            value={pwForm.current}
            onChange={(e) => setPwForm({ ...pwForm, current: e.target.value })}
          />
          <input
            type="password"
            placeholder="New passcode (min 6 chars)"
            minLength={6}
            required
            className="w-full rounded-xl border px-3 py-2.5 text-sm"
            style={inputStyle}
            value={pwForm.nextPw}
            onChange={(e) => setPwForm({ ...pwForm, nextPw: e.target.value })}
          />
          <input
            type="password"
            placeholder="Confirm new passcode"
            minLength={6}
            required
            className="w-full rounded-xl border px-3 py-2.5 text-sm"
            style={inputStyle}
            value={pwForm.confirm}
            onChange={(e) => setPwForm({ ...pwForm, confirm: e.target.value })}
          />
          <button
            type="submit"
            className="rounded-xl px-5 py-2.5 text-xs font-bold cursor-pointer"
            style={{ backgroundColor: 'var(--ink-primary)', color: 'var(--bg-surface)' }}
          >
            Update Passcode
          </button>
        </form>
      )}
    </section>
  );
};
