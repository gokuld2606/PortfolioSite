import type { PortfolioData } from '../types/portfolio';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function triggerResumeDownload(data: PortfolioData): void {
  if (data.profile.resumeUrl) {
    const link = document.createElement('a');
    link.href = data.profile.resumeUrl;
    link.download = `${data.profile.name.replace(/\s+/g, '_')}_Resume.pdf`;
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    link.remove();
    return;
  }

  // Generate a crisp, print-ready formatted HTML resume document for immediate download / Save as PDF
  const { profile, skills, projects, experience, education, certifications, achievements } = data;
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>${escapeHtml(profile.name)} - Resume</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'Segoe UI', Arial, sans-serif; color: #111827; line-height: 1.45; padding: 36px 44px; max-width: 860px; margin: 0 auto; background: #fff; }
  header { text-align: center; margin-bottom: 18px; }
  h1 { font-size: 28px; letter-spacing: 1px; margin-bottom: 6px; }
  .meta { font-size: 13px; color: #374151; }
  .meta a { color: #1d4ed8; text-decoration: none; }
  section { margin-top: 16px; }
  h2 { font-size: 13px; text-transform: uppercase; letter-spacing: 0.9px; color: #1d4ed8; border-bottom: 1.5px solid #cbd5e1; padding-bottom: 3px; margin-bottom: 8px; }
  p, li { font-size: 12.5px; color: #1f2937; }
  .row { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; }
  .bold { font-weight: 700; color: #111827; }
  .italic { font-style: italic; color: #1e40af; font-size: 12px; }
  .muted { color: #4b5563; font-size: 12px; }
  ul { padding-left: 18px; margin-top: 4px; margin-bottom: 8px; }
  li { margin-bottom: 2px; }
  .skill-line { margin-bottom: 3px; font-size: 12.5px; }
  @media print { body { padding: 18px 24px; } }
</style>
</head>
<body>
  <header>
    <h1>${escapeHtml(profile.name.toUpperCase())}</h1>
    <div class="meta">
      ${escapeHtml(profile.phone)} &bull;
      <a href="mailto:${escapeHtml(profile.email)}">${escapeHtml(profile.email)}</a> &bull;
      <a href="${escapeHtml(profile.linkedin)}">LinkedIn</a> &bull;
      <a href="${escapeHtml(profile.github)}">GitHub</a> &bull;
      ${escapeHtml(profile.location)}
    </div>
  </header>

  <section>
    <h2>Objective</h2>
    <p>${escapeHtml(profile.bio)}</p>
  </section>

  <section>
    <h2>Technical Skills</h2>
    ${skills
      .map(
        (s) =>
          `<div class="skill-line"><span class="bold">${escapeHtml(s.category)}:</span> ${escapeHtml(
            s.items.join(', ')
          )}</div>`
      )
      .join('')}
  </section>

  <section>
    <h2>Projects</h2>
    ${projects
      .map(
        (p) => `
      <div style="margin-bottom: 10px;">
        <div class="row"><span class="bold">${escapeHtml(p.title)}</span><span class="muted">${escapeHtml(
          p.period
        )}</span></div>
        <div class="italic">Tech Stack: ${escapeHtml(p.techStack.join(', '))}</div>
        <ul>${p.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}</ul>
      </div>`
      )
      .join('')}
  </section>

  <section>
    <h2>Internships</h2>
    ${experience
      .map(
        (e) => `
      <div style="margin-bottom: 10px;">
        <div class="row"><span class="bold">${escapeHtml(e.organization)}</span><span class="muted">${escapeHtml(
          e.period
        )}</span></div>
        <div class="italic">${escapeHtml(e.role)}${e.association ? ` | ${escapeHtml(e.association)}` : ''}</div>
        <ul>
          ${e.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}
          ${
            e.certificateId
              ? `<li>Certificate ID: ${escapeHtml(e.certificateId)}${
                  e.issuedDate ? ` | Issued: ${escapeHtml(e.issuedDate)}` : ''
                }</li>`
              : ''
          }
        </ul>
      </div>`
      )
      .join('')}
  </section>

  <section>
    <h2>Education</h2>
    ${education
      .map(
        (ed) => `
      <div style="margin-bottom: 6px;">
        <div class="row"><span class="bold">${escapeHtml(ed.institution)}</span><span class="muted">${escapeHtml(
          ed.period
        )}</span></div>
        <div class="italic">${escapeHtml(ed.degree)} | ${escapeHtml(ed.score)} | ${escapeHtml(
          ed.location
        )}</div>
      </div>`
      )
      .join('')}
  </section>

  ${
    certifications.length || achievements.length
      ? `<section>
      <h2>Certifications &amp; Achievements</h2>
      <ul>
        ${certifications
          .map(
            (c) =>
              `<li><span class="bold">${escapeHtml(c.title)}</span> — ${escapeHtml(
                c.issuer
              )} (ID: ${escapeHtml(c.credentialId)}, ${escapeHtml(c.issuedDate)})</li>`
          )
          .join('')}
        ${achievements
          .map(
            (a) =>
              `<li><span class="bold">${escapeHtml(a.title)}</span> — ${escapeHtml(
                a.issuer
              )} (${escapeHtml(a.date)})</li>`
          )
          .join('')}
      </ul>
    </section>`
      : ''
  }
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${profile.name.replace(/\s+/g, '_')}_Resume.html`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
