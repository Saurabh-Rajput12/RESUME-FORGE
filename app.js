/**
 * ============================================================
 *  RESUME BUILDER — Frontend App Logic (v2 — All Sections)
 *  Sections: Personal, Education, Experience, Projects,
 *  Skills, Certificates, Achievements, Languages,
 *  Extra-Curriculars, Hobbies, References, Declaration
 * ============================================================
 */

'use strict';

// ── App State ────────────────────────────────────────────────
const state = {
  currentStep: 1,
  template: 'classic',
  skills:   [],
  hobbies:  [],
};

// Counters for dynamic entry cards
let eduC = 0, expC = 0, projC = 0, certC = 0, achC = 0, langC = 0, extraC = 0, refC = 0;

// ── Init ─────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  addEducation();
  setZoom(0.6);
  updatePreview();
});

// ── Step Navigation ──────────────────────────────────────────
function goToStep(num) {
  if (num >= 2 && !validateStep1()) { return; }

  document.getElementById(`step${state.currentStep}`).classList.remove('active');
  document.querySelectorAll('.step-pill').forEach(p => p.classList.remove('active'));

  const prev = document.querySelector(`.step-pill[data-step="${state.currentStep}"]`);
  if (prev && num > state.currentStep) prev.classList.add('completed');

  state.currentStep = num;
  document.getElementById(`step${num}`).classList.add('active');

  const cur = document.querySelector(`.step-pill[data-step="${num}"]`);
  if (cur) cur.classList.add('active');

  document.querySelector('.form-panel').scrollTop = 0;
  updatePreview();
}

// ── Validation ────────────────────────────────────────────────
function validateStep1() {
  let ok = true;
  const name  = v('name'), email = v('email'), phone = v('phone');

  setErr('nameError', !name ? 'Full name is required' : '', 'name', !name);

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  setErr('emailError', !emailOk ? 'Enter a valid email address' : '', 'email', !emailOk);

  setErr('phoneError', !phone ? 'Phone number is required' : '', 'phone', !phone);

  if (!name || !emailOk || !phone) ok = false;
  return ok;
}

function setErr(errId, msg, inputId, isErr) {
  document.getElementById(errId).textContent = msg;
  document.getElementById(inputId).classList.toggle('error', isErr);
}

function v(id) { return (document.getElementById(id)?.value || '').trim(); }

// ── Template ──────────────────────────────────────────────────
function selectTemplate(card) {
  document.querySelectorAll('.template-card').forEach(c => c.classList.remove('active'));
  card.classList.add('active');
  state.template = card.dataset.template;
  updatePreview();
}

// ── Education ─────────────────────────────────────────────────
function addEducation() {
  const id = ++eduC;
  appendCard('educationList', `edu-${id}`, `Education #${id}`, `removeEducation(${id})`, `
    <div class="entry-field full">
      <label>Degree / Certificate</label>
      <input type="text" id="edu-degree-${id}" placeholder="e.g. B.Tech Computer Science" oninput="updatePreview()"/>
    </div>
    <div class="entry-field full">
      <label>Institution / University</label>
      <input type="text" id="edu-inst-${id}" placeholder="e.g. Dr. A.P.J. Abdul Kalam Technical University" oninput="updatePreview()"/>
    </div>
    <div class="entry-field">
      <label>Year / Duration</label>
      <input type="text" id="edu-year-${id}" placeholder="e.g. 2020 – 2024" oninput="updatePreview()"/>
    </div>
    <div class="entry-field">
      <label>Grade / CGPA / Percentage</label>
      <input type="text" id="edu-grade-${id}" placeholder="e.g. 8.5 CGPA / 85%" oninput="updatePreview()"/>
    </div>
    <div class="entry-field full">
      <label>Relevant Coursework <span style="font-weight:400;text-transform:none;font-size:.7rem;color:var(--text-3)">(optional)</span></label>
      <input type="text" id="edu-courses-${id}" placeholder="e.g. Data Structures, OS, DBMS, CN" oninput="updatePreview()"/>
    </div>`);
}

function removeEducation(id) { removeCard(`edu-${id}`); }

// ── Experience ────────────────────────────────────────────────
function addExperience() {
  const id = ++expC;
  appendCard('experienceList', `exp-${id}`, `Experience #${id}`, `removeExperience(${id})`, `
    <div class="entry-field">
      <label>Job Title / Role</label>
      <input type="text" id="exp-title-${id}" placeholder="e.g. Software Engineer Intern" oninput="updatePreview()"/>
    </div>
    <div class="entry-field">
      <label>Company / Organization</label>
      <input type="text" id="exp-company-${id}" placeholder="e.g. Infosys Ltd." oninput="updatePreview()"/>
    </div>
    <div class="entry-field">
      <label>Duration</label>
      <input type="text" id="exp-dur-${id}" placeholder="e.g. June 2023 – Aug 2023" oninput="updatePreview()"/>
    </div>
    <div class="entry-field">
      <label>Location</label>
      <input type="text" id="exp-loc-${id}" placeholder="e.g. Bengaluru / Remote" oninput="updatePreview()"/>
    </div>
    <div class="entry-field full">
      <label>Key Responsibilities &amp; Achievements</label>
      <textarea id="exp-desc-${id}" rows="3" placeholder="• Built REST APIs reducing latency by 30%&#10;• Collaborated with a cross-functional team of 8" oninput="updatePreview()"></textarea>
    </div>
    <div class="entry-field full">
      <label>Technologies Used</label>
      <input type="text" id="exp-tech-${id}" placeholder="e.g. React, Node.js, MongoDB, Docker" oninput="updatePreview()"/>
    </div>`);
}

function removeExperience(id) { removeCard(`exp-${id}`); }

// ── Projects ──────────────────────────────────────────────────
function addProject() {
  const id = ++projC;
  appendCard('projectList', `proj-${id}`, `Project #${id}`, `removeProject(${id})`, `
    <div class="entry-field full">
      <label>Project Title</label>
      <input type="text" id="proj-title-${id}" placeholder="e.g. Online Voting System using Blockchain" oninput="updatePreview()"/>
    </div>
    <div class="entry-field">
      <label>Role</label>
      <input type="text" id="proj-role-${id}" placeholder="e.g. Team Lead / Individual" oninput="updatePreview()"/>
    </div>
    <div class="entry-field">
      <label>Duration / Year</label>
      <input type="text" id="proj-year-${id}" placeholder="e.g. Jan 2024 – Apr 2024" oninput="updatePreview()"/>
    </div>
    <div class="entry-field full">
      <label>Description</label>
      <textarea id="proj-desc-${id}" rows="3" placeholder="Briefly describe what the project does, your contribution and outcomes..." oninput="updatePreview()"></textarea>
    </div>
    <div class="entry-field">
      <label>Tech Stack</label>
      <input type="text" id="proj-tech-${id}" placeholder="e.g. Python, Flask, MySQL, Bootstrap" oninput="updatePreview()"/>
    </div>
    <div class="entry-field">
      <label>GitHub / Live Link</label>
      <input type="text" id="proj-link-${id}" placeholder="github.com/user/project" oninput="updatePreview()"/>
    </div>`);
}

function removeProject(id) { removeCard(`proj-${id}`); }

// ── Certificates ──────────────────────────────────────────────
function addCertificate() {
  const id = ++certC;
  appendCard('certificateList', `cert-${id}`, `Certificate #${id}`, `removeCertificate(${id})`, `
    <div class="entry-field full">
      <label>Certificate / Course Name</label>
      <input type="text" id="cert-name-${id}" placeholder="e.g. AWS Certified Solutions Architect" oninput="updatePreview()"/>
    </div>
    <div class="entry-field">
      <label>Issuing Organization</label>
      <input type="text" id="cert-org-${id}" placeholder="e.g. Coursera / NPTEL / AWS" oninput="updatePreview()"/>
    </div>
    <div class="entry-field">
      <label>Date / Year</label>
      <input type="text" id="cert-date-${id}" placeholder="e.g. March 2024" oninput="updatePreview()"/>
    </div>
    <div class="entry-field full">
      <label>Certificate ID / URL <span style="font-weight:400;font-size:.7rem;color:var(--text-3)">(optional)</span></label>
      <input type="text" id="cert-id-${id}" placeholder="Credential ID or verification URL" oninput="updatePreview()"/>
    </div>`);
}

function removeCertificate(id) { removeCard(`cert-${id}`); }

// ── Achievements ──────────────────────────────────────────────
function addAchievement() {
  const id = ++achC;
  appendCard('achievementList', `ach-${id}`, `Achievement #${id}`, `removeAchievement(${id})`, `
    <div class="entry-field full">
      <label>Achievement / Award Title</label>
      <input type="text" id="ach-title-${id}" placeholder="e.g. 1st Place — Hackathon XYZ 2024" oninput="updatePreview()"/>
    </div>
    <div class="entry-field">
      <label>Issuing Body / Competition</label>
      <input type="text" id="ach-org-${id}" placeholder="e.g. IEEE Student Branch" oninput="updatePreview()"/>
    </div>
    <div class="entry-field">
      <label>Year / Date</label>
      <input type="text" id="ach-date-${id}" placeholder="e.g. 2023" oninput="updatePreview()"/>
    </div>
    <div class="entry-field full">
      <label>Brief Description <span style="font-weight:400;font-size:.7rem;color:var(--text-3)">(optional)</span></label>
      <input type="text" id="ach-desc-${id}" placeholder="e.g. Won among 500+ participants nationally" oninput="updatePreview()"/>
    </div>`);
}

function removeAchievement(id) { removeCard(`ach-${id}`); }

// ── Languages ─────────────────────────────────────────────────
function addLanguage() {
  const id = ++langC;
  appendCard('languageList', `lang-${id}`, `Language #${id}`, `removeLanguage(${id})`, `
    <div class="entry-field">
      <label>Language</label>
      <input type="text" id="lang-name-${id}" placeholder="e.g. Hindi" oninput="updatePreview()"/>
    </div>
    <div class="entry-field">
      <label>Proficiency</label>
      <select id="lang-level-${id}" onchange="updatePreview()">
        <option value="">Select level</option>
        <option value="Native">Native</option>
        <option value="Fluent">Fluent</option>
        <option value="Professional">Professional</option>
        <option value="Conversational">Conversational</option>
        <option value="Basic">Basic</option>
      </select>
    </div>`);
}

function removeLanguage(id) { removeCard(`lang-${id}`); }

// ── Extra-Curriculars ─────────────────────────────────────────
function addExtra() {
  const id = ++extraC;
  appendCard('extraList', `extra-${id}`, `Activity #${id}`, `removeExtra(${id})`, `
    <div class="entry-field full">
      <label>Activity / Role / Position</label>
      <input type="text" id="extra-title-${id}" placeholder="e.g. Technical Head — Coding Club" oninput="updatePreview()"/>
    </div>
    <div class="entry-field">
      <label>Organization / Club</label>
      <input type="text" id="extra-org-${id}" placeholder="e.g. ISTE Student Chapter" oninput="updatePreview()"/>
    </div>
    <div class="entry-field">
      <label>Year / Duration</label>
      <input type="text" id="extra-year-${id}" placeholder="e.g. 2022 – 2023" oninput="updatePreview()"/>
    </div>
    <div class="entry-field full">
      <label>Description <span style="font-weight:400;font-size:.7rem;color:var(--text-3)">(optional)</span></label>
      <input type="text" id="extra-desc-${id}" placeholder="e.g. Organized 10+ workshops for 200+ students" oninput="updatePreview()"/>
    </div>`);
}

function removeExtra(id) { removeCard(`extra-${id}`); }

// ── References ────────────────────────────────────────────────
function addReference() {
  const id = ++refC;
  appendCard('referenceList', `ref-${id}`, `Reference #${id}`, `removeReference(${id})`, `
    <div class="entry-field">
      <label>Name</label>
      <input type="text" id="ref-name-${id}" placeholder="e.g. Dr. Priya Sharma" oninput="updatePreview()"/>
    </div>
    <div class="entry-field">
      <label>Designation</label>
      <input type="text" id="ref-title-${id}" placeholder="e.g. Associate Professor" oninput="updatePreview()"/>
    </div>
    <div class="entry-field">
      <label>Organization</label>
      <input type="text" id="ref-org-${id}" placeholder="e.g. AKTU Lucknow" oninput="updatePreview()"/>
    </div>
    <div class="entry-field">
      <label>Contact / Email</label>
      <input type="text" id="ref-contact-${id}" placeholder="e.g. priya@aktu.ac.in" oninput="updatePreview()"/>
    </div>`);
}

function removeReference(id) { removeCard(`ref-${id}`); }

// ── Skills ────────────────────────────────────────────────────
function handleSkillInput(e) {
  if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); addSkillFromInput(); }
}
function addSkillFromInput() {
  const inp = document.getElementById('skillInput');
  const val = inp.value.replace(/,/g, '').trim();
  if (val) { addSkill(val); inp.value = ''; updatePreview(); }
}
function quickAddSkill(name) { if (!state.skills.includes(name)) addSkill(name); updatePreview(); }
function addSkill(name) {
  if (!name || state.skills.includes(name)) return;
  state.skills.push(name);
  renderChips('skillsChips', state.skills, removeSkill);
}
function removeSkill(name) {
  state.skills = state.skills.filter(s => s !== name);
  renderChips('skillsChips', state.skills, removeSkill);
  updatePreview();
}

// ── Hobbies ───────────────────────────────────────────────────
function handleHobbyInput(e) {
  if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); addHobbyFromInput(); }
}
function addHobbyFromInput() {
  const inp = document.getElementById('hobbyInput');
  const val = inp.value.replace(/,/g, '').trim();
  if (val) { addHobby(val); inp.value = ''; updatePreview(); }
}
function addHobby(name) {
  if (!name || state.hobbies.includes(name)) return;
  state.hobbies.push(name);
  renderChips('hobbiesChips', state.hobbies, removeHobby);
}
function removeHobby(name) {
  state.hobbies = state.hobbies.filter(h => h !== name);
  renderChips('hobbiesChips', state.hobbies, removeHobby);
  updatePreview();
}

function renderChips(containerId, arr, removeFn) {
  const c = document.getElementById(containerId);
  c.innerHTML = '';
  arr.forEach(item => {
    const chip = document.createElement('div');
    chip.className = 'skill-chip';
    const safe = item.replace(/'/g, "\\'");
    chip.innerHTML = `<span>${esc(item)}</span><button onclick="${removeFn.name}('${safe}')">×</button>`;
    c.appendChild(chip);
  });
}

// ── Generic card helpers ──────────────────────────────────────
function appendCard(listId, cardId, title, removeFn, fieldsHtml) {
  const list = document.getElementById(listId);
  const card = document.createElement('div');
  card.className = 'entry-card';
  card.id = cardId;
  card.innerHTML = `
    <div class="entry-card-header">
      <span class="entry-title">${title}</span>
      <button class="btn-remove" onclick="${removeFn}" title="Remove">×</button>
    </div>
    <div class="entry-grid">${fieldsHtml}</div>`;
  list.appendChild(card);
  updatePreview();
}

function removeCard(id) {
  const el = document.getElementById(id);
  if (el) el.remove();
  updatePreview();
}

// ── Collect all form data ─────────────────────────────────────
function collectFormData() {
  // Education
  const education = [];
  document.querySelectorAll('[id^="edu-degree-"]').forEach(el => {
    const id = el.id.split('-').pop();
    const degree = el.value.trim();
    const inst   = v(`edu-inst-${id}`);
    if (!degree && !inst) return;
    education.push({
      degree, institution: inst,
      year:    v(`edu-year-${id}`),
      grade:   v(`edu-grade-${id}`),
      courses: v(`edu-courses-${id}`),
    });
  });

  // Experience
  const experience = [];
  document.querySelectorAll('[id^="exp-title-"]').forEach(el => {
    const id = el.id.split('-').pop();
    const title = el.value.trim(), comp = v(`exp-company-${id}`);
    if (!title && !comp) return;
    experience.push({
      jobTitle: title, company: comp,
      duration: v(`exp-dur-${id}`),
      location: v(`exp-loc-${id}`),
      description: v(`exp-desc-${id}`),
      tech: v(`exp-tech-${id}`),
    });
  });

  // Projects
  const projects = [];
  document.querySelectorAll('[id^="proj-title-"]').forEach(el => {
    const id = el.id.split('-').pop();
    const title = el.value.trim();
    if (!title) return;
    projects.push({
      title,
      role:  v(`proj-role-${id}`),
      year:  v(`proj-year-${id}`),
      description: v(`proj-desc-${id}`),
      tech:  v(`proj-tech-${id}`),
      link:  v(`proj-link-${id}`),
    });
  });

  // Certificates
  const certificates = [];
  document.querySelectorAll('[id^="cert-name-"]').forEach(el => {
    const id = el.id.split('-').pop();
    const name = el.value.trim();
    if (!name) return;
    certificates.push({
      name,
      org:  v(`cert-org-${id}`),
      date: v(`cert-date-${id}`),
      cid:  v(`cert-id-${id}`),
    });
  });

  // Achievements
  const achievements = [];
  document.querySelectorAll('[id^="ach-title-"]').forEach(el => {
    const id = el.id.split('-').pop();
    const title = el.value.trim();
    if (!title) return;
    achievements.push({
      title,
      org:  v(`ach-org-${id}`),
      date: v(`ach-date-${id}`),
      desc: v(`ach-desc-${id}`),
    });
  });

  // Languages
  const languages = [];
  document.querySelectorAll('[id^="lang-name-"]').forEach(el => {
    const id = el.id.split('-').pop();
    const lang = el.value.trim();
    if (!lang) return;
    languages.push({ lang, level: v(`lang-level-${id}`) });
  });

  // Extra-curriculars
  const extras = [];
  document.querySelectorAll('[id^="extra-title-"]').forEach(el => {
    const id = el.id.split('-').pop();
    const title = el.value.trim();
    if (!title) return;
    extras.push({
      title,
      org:  v(`extra-org-${id}`),
      year: v(`extra-year-${id}`),
      desc: v(`extra-desc-${id}`),
    });
  });

  // References
  const references = [];
  document.querySelectorAll('[id^="ref-name-"]').forEach(el => {
    const id = el.id.split('-').pop();
    const name = el.value.trim();
    if (!name) return;
    references.push({
      name,
      title:   v(`ref-title-${id}`),
      org:     v(`ref-org-${id}`),
      contact: v(`ref-contact-${id}`),
    });
  });

  return {
    name:       v('name'),
    email:      v('email'),
    phone:      v('phone'),
    address:    v('address'),
    linkedin:   v('linkedin'),
    github:     v('github'),
    jobTitle:   v('jobTitle'),
    summary:    v('summary'),
    declaration:v('declaration'),
    template:   state.template,
    skills:     [...state.skills],
    hobbies:    [...state.hobbies],
    education, experience, projects,
    certificates, achievements, languages, extras, references,
  };
}

// ── Live Preview ──────────────────────────────────────────────
function updatePreview() {
  const data = collectFormData();
  const container = document.getElementById('resumePreview');
  if (!data.name) {
    container.innerHTML = `<div class="empty-preview"><div class="empty-icon">◈</div><p>Fill in your details to see<br/>your resume come to life</p></div>`;
    return;
  }
  container.innerHTML = renderTemplate(data);
}

// ── TEMPLATE ROUTER ───────────────────────────────────────────
function renderTemplate(d) {
  switch (d.template) {
    case 'modern':  return renderModern(d);
    case 'minimal': return renderMinimal(d);
    default:        return renderClassic(d);
  }
}

// ════════════════════════════════════════════════════════════
//  CLASSIC TEMPLATE
// ════════════════════════════════════════════════════════════
function renderClassic(d) {
  return `<div class="resume-classic">
  <div class="classic-header">
    <div class="classic-name">${esc(d.name)}</div>
    ${d.jobTitle ? `<div class="classic-role">${esc(d.jobTitle)}</div>` : ''}
    <div class="classic-contact">
      ${d.email    ? `<span>✉ ${esc(d.email)}</span>` : ''}
      ${d.phone    ? `<span>☎ ${esc(d.phone)}</span>` : ''}
      ${d.address  ? `<span>⌖ ${esc(d.address)}</span>` : ''}
      ${d.linkedin ? `<span>in ${esc(d.linkedin)}</span>` : ''}
      ${d.github   ? `<span>⌥ ${esc(d.github)}</span>` : ''}
    </div>
  </div>
  <div class="classic-body">
    ${d.summary ? `<div class="classic-summary">${esc(d.summary)}</div>` : ''}

    ${classicSection('Education', d.education.map(e => `
      <div class="education-item">
        <div class="item-header">
          <div class="item-title">${esc(e.degree)}</div>
          ${e.year ? `<div class="item-date">${esc(e.year)}</div>` : ''}
        </div>
        ${e.institution ? `<div class="item-sub">${esc(e.institution)}</div>` : ''}
        ${e.grade       ? `<div class="item-grade">${esc(e.grade)}</div>` : ''}
        ${e.courses     ? `<div class="item-desc"><strong>Coursework:</strong> ${esc(e.courses)}</div>` : ''}
      </div>`).join(''))}

    ${classicSection('Work Experience', d.experience.map(e => `
      <div class="experience-item">
        <div class="item-header">
          <div class="item-title">${esc(e.jobTitle)}</div>
          ${e.duration ? `<div class="item-date">${esc(e.duration)}</div>` : ''}
        </div>
        <div class="item-sub">${esc(e.company)}${e.location ? ' · ' + esc(e.location) : ''}</div>
        ${e.description ? `<div class="item-desc">${esc(e.description)}</div>` : ''}
        ${e.tech ? `<div class="item-tags">${e.tech.split(',').map(t=>`<span class="item-tag">${esc(t.trim())}</span>`).join('')}</div>` : ''}
      </div>`).join(''))}

    ${classicSection('Academic Projects', d.projects.map(p => `
      <div class="project-item">
        <div class="item-header">
          <div class="item-title">${esc(p.title)}</div>
          ${p.year ? `<div class="item-date">${esc(p.year)}</div>` : ''}
        </div>
        ${(p.role) ? `<div class="item-sub">${esc(p.role)}</div>` : ''}
        ${p.description ? `<div class="item-desc">${esc(p.description)}</div>` : ''}
        ${p.tech ? `<div class="item-tags">${p.tech.split(',').map(t=>`<span class="item-tag">${esc(t.trim())}</span>`).join('')}</div>` : ''}
        ${p.link ? `<div style="margin-top:3px"><a class="item-link" href="#">${esc(p.link)}</a></div>` : ''}
      </div>`).join(''))}

    ${d.skills.length ? `
    <div class="resume-section">
      <div class="section-title">Skills</div>
      <div class="skills-list">${d.skills.map(s=>`<span class="skill-badge">${esc(s)}</span>`).join('')}</div>
    </div>` : ''}

    ${classicSection('Certifications', d.certificates.map(c => `
      <div class="cert-item">
        <div class="item-header">
          <div class="item-title">${esc(c.name)}</div>
          ${c.date ? `<div class="item-date">${esc(c.date)}</div>` : ''}
        </div>
        ${c.org ? `<div class="item-sub">${esc(c.org)}</div>` : ''}
        ${c.cid ? `<div class="item-desc" style="font-size:.72rem;color:#999">ID: ${esc(c.cid)}</div>` : ''}
      </div>`).join(''))}

    ${classicSection('Achievements & Awards', d.achievements.map(a => `
      <div class="achievement-item">
        <div class="item-header">
          <div class="item-title">${esc(a.title)}</div>
          ${a.date ? `<div class="item-date">${esc(a.date)}</div>` : ''}
        </div>
        ${a.org  ? `<div class="item-sub">${esc(a.org)}</div>` : ''}
        ${a.desc ? `<div class="item-desc">${esc(a.desc)}</div>` : ''}
      </div>`).join(''))}

    ${classicSection('Extra-Curricular Activities', d.extras.map(x => `
      <div class="achievement-item">
        <div class="item-header">
          <div class="item-title">${esc(x.title)}</div>
          ${x.year ? `<div class="item-date">${esc(x.year)}</div>` : ''}
        </div>
        ${x.org  ? `<div class="item-sub">${esc(x.org)}</div>` : ''}
        ${x.desc ? `<div class="item-desc">${esc(x.desc)}</div>` : ''}
      </div>`).join(''))}

    ${d.languages.length ? `
    <div class="resume-section">
      <div class="section-title">Languages</div>
      <div class="two-col-section">
        ${d.languages.map(l=>`<div class="lang-item">${esc(l.lang)}<span class="lang-level">${esc(l.level)}</span></div>`).join('')}
      </div>
    </div>` : ''}

    ${d.hobbies.length ? `
    <div class="resume-section">
      <div class="section-title">Hobbies & Interests</div>
      <div class="skills-list">${d.hobbies.map(h=>`<span class="skill-badge">${esc(h)}</span>`).join('')}</div>
    </div>` : ''}

    ${d.references.length ? `
    <div class="resume-section">
      <div class="section-title">References</div>
      <div class="two-col-section">
        ${d.references.map(r=>`
          <div style="margin-bottom:8px">
            <div class="item-title">${esc(r.name)}</div>
            ${r.title ? `<div class="item-sub">${esc(r.title)}</div>` : ''}
            ${r.org   ? `<div class="item-sub">${esc(r.org)}</div>` : ''}
            ${r.contact ? `<div style="font-size:.74rem;color:#888">${esc(r.contact)}</div>` : ''}
          </div>`).join('')}
      </div>
    </div>` : ''}

    ${d.declaration ? `
    <div class="resume-section">
      <div class="section-title">Declaration</div>
      <div class="declaration-text">${esc(d.declaration)}</div>
    </div>` : ''}
  </div>
</div>`;
}

function classicSection(title, innerHtml) {
  if (!innerHtml.trim()) return '';
  return `<div class="resume-section"><div class="section-title">${title}</div>${innerHtml}</div>`;
}

// ════════════════════════════════════════════════════════════
//  MODERN TEMPLATE
// ════════════════════════════════════════════════════════════
function renderModern(d) {
  return `<div class="resume-modern">
  <div class="modern-sidebar">
    <div class="modern-name">${esc(d.name)}</div>
    ${d.jobTitle ? `<div class="modern-role">${esc(d.jobTitle)}</div>` : ''}
    ${d.email    ? `<div class="modern-contact-item">✉ ${esc(d.email)}</div>` : ''}
    ${d.phone    ? `<div class="modern-contact-item">☎ ${esc(d.phone)}</div>` : ''}
    ${d.address  ? `<div class="modern-contact-item">⌖ ${esc(d.address)}</div>` : ''}
    ${d.linkedin ? `<div class="modern-contact-item">in ${esc(d.linkedin)}</div>` : ''}
    ${d.github   ? `<div class="modern-contact-item">⌥ ${esc(d.github)}</div>` : ''}

    ${d.skills.length ? `
    <div class="section-title">Skills</div>
    ${d.skills.map(s=>`<div class="modern-skill-item">• ${esc(s)}</div>`).join('')}` : ''}

    ${d.languages.length ? `
    <div class="section-title">Languages</div>
    ${d.languages.map(l=>`<div class="modern-lang-item">${esc(l.lang)}<span class="modern-lang-level">${esc(l.level)}</span></div>`).join('')}` : ''}

    ${d.hobbies.length ? `
    <div class="section-title">Hobbies</div>
    ${d.hobbies.map(h=>`<div class="modern-skill-item">• ${esc(h)}</div>`).join('')}` : ''}
  </div>
  <div class="modern-main">
    ${d.summary ? `<div class="modern-header-text"><div class="modern-summary">${esc(d.summary)}</div></div>` : ''}

    ${modernSection('Education', d.education.map(e => `
      <div class="education-item">
        <div class="item-header"><div class="item-title">${esc(e.degree)}</div>${e.year?`<div class="item-date">${esc(e.year)}</div>`:''}</div>
        ${e.institution?`<div class="item-sub">${esc(e.institution)}</div>`:''}
        ${e.grade?`<div class="item-grade">${esc(e.grade)}</div>`:''}
        ${e.courses?`<div class="item-desc"><strong>Coursework:</strong> ${esc(e.courses)}</div>`:''}
      </div>`).join(''))}

    ${modernSection('Work Experience', d.experience.map(e => `
      <div class="experience-item">
        <div class="item-header"><div class="item-title">${esc(e.jobTitle)}</div>${e.duration?`<div class="item-date">${esc(e.duration)}</div>`:''}</div>
        <div class="item-sub">${esc(e.company)}${e.location?' · '+esc(e.location):''}</div>
        ${e.description?`<div class="item-desc">${esc(e.description)}</div>`:''}
        ${e.tech?`<div class="item-tags">${e.tech.split(',').map(t=>`<span class="item-tag">${esc(t.trim())}</span>`).join('')}</div>`:''}
      </div>`).join(''))}

    ${modernSection('Academic Projects', d.projects.map(p => `
      <div class="project-item">
        <div class="item-header"><div class="item-title">${esc(p.title)}</div>${p.year?`<div class="item-date">${esc(p.year)}</div>`:''}</div>
        ${p.role?`<div class="item-sub">${esc(p.role)}</div>`:''}
        ${p.description?`<div class="item-desc">${esc(p.description)}</div>`:''}
        ${p.tech?`<div class="item-tags">${p.tech.split(',').map(t=>`<span class="item-tag">${esc(t.trim())}</span>`).join('')}</div>`:''}
        ${p.link?`<div style="margin-top:3px"><a class="item-link" href="#">${esc(p.link)}</a></div>`:''}
      </div>`).join(''))}

    ${modernSection('Certifications', d.certificates.map(c => `
      <div class="cert-item">
        <div class="item-header"><div class="item-title">${esc(c.name)}</div>${c.date?`<div class="item-date">${esc(c.date)}</div>`:''}</div>
        ${c.org?`<div class="item-sub">${esc(c.org)}</div>`:''}
      </div>`).join(''))}

    ${modernSection('Achievements & Awards', d.achievements.map(a => `
      <div class="achievement-item">
        <div class="item-header"><div class="item-title">${esc(a.title)}</div>${a.date?`<div class="item-date">${esc(a.date)}</div>`:''}</div>
        ${a.org?`<div class="item-sub">${esc(a.org)}</div>`:''}
        ${a.desc?`<div class="item-desc">${esc(a.desc)}</div>`:''}
      </div>`).join(''))}

    ${modernSection('Extra-Curricular Activities', d.extras.map(x => `
      <div class="achievement-item">
        <div class="item-header"><div class="item-title">${esc(x.title)}</div>${x.year?`<div class="item-date">${esc(x.year)}</div>`:''}</div>
        ${x.org?`<div class="item-sub">${esc(x.org)}</div>`:''}
        ${x.desc?`<div class="item-desc">${esc(x.desc)}</div>`:''}
      </div>`).join(''))}

    ${d.references.length ? `
    <div class="resume-section">
      <div class="section-title">References</div>
      ${d.references.map(r=>`
        <div style="margin-bottom:8px">
          <div class="item-title">${esc(r.name)}</div>
          ${r.title?`<div class="item-sub">${esc(r.title)}, ${esc(r.org)}</div>`:''}
          ${r.contact?`<div style="font-size:.74rem;color:#888">${esc(r.contact)}</div>`:''}
        </div>`).join('')}
    </div>` : ''}

    ${d.declaration?`<div class="resume-section"><div class="section-title">Declaration</div><div class="declaration-text">${esc(d.declaration)}</div></div>`:''}
  </div>
</div>`;
}

function modernSection(title, innerHtml) {
  if (!innerHtml.trim()) return '';
  return `<div class="resume-section"><div class="section-title">${title}</div>${innerHtml}</div>`;
}

// ════════════════════════════════════════════════════════════
//  MINIMAL TEMPLATE
// ════════════════════════════════════════════════════════════
function renderMinimal(d) {
  return `<div class="resume-minimal">
  <div class="minimal-header">
    <div class="minimal-name">${esc(d.name)}</div>
    ${d.jobTitle ? `<div class="minimal-role-tag">${esc(d.jobTitle)}</div>` : ''}
    <div class="minimal-contact">
      ${d.email    ? `<span>${esc(d.email)}</span>` : ''}
      ${d.phone    ? `<span>${esc(d.phone)}</span>` : ''}
      ${d.address  ? `<span>${esc(d.address)}</span>` : ''}
      ${d.linkedin ? `<span>${esc(d.linkedin)}</span>` : ''}
      ${d.github   ? `<span>${esc(d.github)}</span>` : ''}
    </div>
  </div>
  <div class="minimal-divider"></div>

  ${d.summary ? `<div class="minimal-section"><p style="font-size:.85rem;color:#555;line-height:1.7">${esc(d.summary)}</p></div>` : ''}

  ${minSection('Education', d.education.map(e => `
    <div class="minimal-item">
      <div class="minimal-date">${esc(e.year)}</div>
      <div class="minimal-content">
        <div class="minimal-title">${esc(e.degree)}</div>
        <div class="minimal-sub">${esc(e.institution)}${e.grade?' · '+esc(e.grade):''}</div>
        ${e.courses?`<div class="minimal-desc"><em>Coursework:</em> ${esc(e.courses)}</div>`:''}
      </div>
    </div>`).join(''))}

  ${minSection('Work Experience', d.experience.map(e => `
    <div class="minimal-item">
      <div class="minimal-date">${esc(e.duration)}</div>
      <div class="minimal-content">
        <div class="minimal-title">${esc(e.jobTitle)}</div>
        <div class="minimal-sub">${esc(e.company)}${e.location?' · '+esc(e.location):''}</div>
        ${e.description?`<div class="minimal-desc">${esc(e.description)}</div>`:''}
        ${e.tech?`<div class="minimal-tags">${e.tech.split(',').map(t=>`<span class="minimal-tag">${esc(t.trim())}</span>`).join('')}</div>`:''}
      </div>
    </div>`).join(''))}

  ${minSection('Academic Projects', d.projects.map(p => `
    <div class="minimal-item">
      <div class="minimal-date">${esc(p.year)}</div>
      <div class="minimal-content">
        <div class="minimal-title">${esc(p.title)}${p.role?' <span style="font-weight:400;color:#888;font-size:.8rem">· '+esc(p.role)+'</span>':''}</div>
        ${p.description?`<div class="minimal-desc">${esc(p.description)}</div>`:''}
        ${p.tech?`<div class="minimal-tags">${p.tech.split(',').map(t=>`<span class="minimal-tag">${esc(t.trim())}</span>`).join('')}</div>`:''}
        ${p.link?`<div style="font-size:.72rem;color:#5bbfb5;margin-top:2px">${esc(p.link)}</div>`:''}
      </div>
    </div>`).join(''))}

  ${d.skills.length ? `
  <div class="minimal-section">
    <div class="minimal-section-title">Skills</div>
    <div class="minimal-skills">${d.skills.map(s=>`<span class="minimal-skill-tag">${esc(s)}</span>`).join('')}</div>
  </div>` : ''}

  ${minSection('Certifications', d.certificates.map(c => `
    <div class="minimal-item">
      <div class="minimal-date">${esc(c.date)}</div>
      <div class="minimal-content">
        <div class="minimal-title">${esc(c.name)}</div>
        ${c.org?`<div class="minimal-sub">${esc(c.org)}</div>`:''}
      </div>
    </div>`).join(''))}

  ${minSection('Achievements', d.achievements.map(a => `
    <div class="minimal-item">
      <div class="minimal-date">${esc(a.date)}</div>
      <div class="minimal-content">
        <div class="minimal-title">${esc(a.title)}</div>
        ${a.org?`<div class="minimal-sub">${esc(a.org)}</div>`:''}
        ${a.desc?`<div class="minimal-desc">${esc(a.desc)}</div>`:''}
      </div>
    </div>`).join(''))}

  ${minSection('Extra-Curricular Activities', d.extras.map(x => `
    <div class="minimal-item">
      <div class="minimal-date">${esc(x.year)}</div>
      <div class="minimal-content">
        <div class="minimal-title">${esc(x.title)}</div>
        ${x.org?`<div class="minimal-sub">${esc(x.org)}</div>`:''}
        ${x.desc?`<div class="minimal-desc">${esc(x.desc)}</div>`:''}
      </div>
    </div>`).join(''))}

  ${(d.languages.length || d.hobbies.length) ? `
  <div class="minimal-section">
    ${d.languages.length?`<div class="minimal-section-title">Languages</div>
      <div class="minimal-two-col">
        ${d.languages.map(l=>`<div class="minimal-lang-item">${esc(l.lang)} <span class="minimal-lang-level">· ${esc(l.level)}</span></div>`).join('')}
      </div>`:''}
    ${d.hobbies.length?`<div class="minimal-section-title" style="margin-top:${d.languages.length?'14px':'0'}">Hobbies & Interests</div>
      <div class="minimal-skills">${d.hobbies.map(h=>`<span class="minimal-skill-tag">${esc(h)}</span>`).join('')}</div>`:''}
  </div>` : ''}

  ${d.references.length ? `
  <div class="minimal-section">
    <div class="minimal-section-title">References</div>
    <div class="minimal-two-col">
      ${d.references.map(r=>`
        <div style="margin-bottom:8px">
          <div class="minimal-title">${esc(r.name)}</div>
          ${r.title?`<div class="minimal-sub">${esc(r.title)}${r.org?', '+esc(r.org):''}</div>`:''}
          ${r.contact?`<div style="font-size:.72rem;color:#999">${esc(r.contact)}</div>`:''}
        </div>`).join('')}
    </div>
  </div>` : ''}

  ${d.declaration?`<div class="minimal-section"><div class="minimal-section-title">Declaration</div><p style="font-size:.74rem;color:#777;font-style:italic;line-height:1.6">${esc(d.declaration)}</p></div>`:''}
</div>`;
}

function minSection(title, innerHtml) {
  if (!innerHtml.trim()) return '';
  return `<div class="minimal-section"><div class="minimal-section-title">${title}</div>${innerHtml}</div>`;
}

// ── HTML escape ───────────────────────────────────────────────
function esc(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
    .replace(/"/g,'&quot;').replace(/'/g,'&#39;').replace(/\n/g,'<br/>');
}

// ── Zoom ──────────────────────────────────────────────────────
function setZoom(val) {
  const p = document.getElementById('resumePreview');
  p.style.transform    = `scale(${val})`;
  p.style.marginBottom = `${(parseFloat(val) - 1) * 1123}px`;
}

// ── Toggle Preview (mobile) ───────────────────────────────────
function togglePreview() {
  const panel = document.getElementById('previewPanel');
  const btn   = document.getElementById('previewToggle');
  const open  = panel.classList.toggle('open');
  btn.textContent = open ? 'Back to Form' : 'Live Preview';
}

// ── Generate Resume ───────────────────────────────────────────
async function generateResume() {
  if (!validateStep1()) { goToStep(1); return; }

  const data = collectFormData();
  if (data.education.length === 0) {
    showToast('Please add at least one education entry', 'error');
    goToStep(2); return;
  }

  document.getElementById('loadingOverlay').classList.add('active');

  try {
    const res = await fetch('/generate-resume', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    const result = await res.json();
    if (!res.ok || !result.success)
      throw new Error(result.errors?.join(', ') || result.error || 'Server error');

    const container = document.getElementById('resumePreview');
    container.innerHTML = renderTemplate(buildDisplayData(result.resume));
    document.getElementById('downloadBtn').disabled = false;
    showToast('✓ Resume generated by C++ engine!', 'success');
    if (window.innerWidth <= 1100) togglePreview();

  } catch (err) {
    updatePreview();
    document.getElementById('downloadBtn').disabled = false;
    const isFetch = err.message.includes('fetch') || err.message.includes('Failed');
    showToast(isFetch ? '✓ Preview mode — start Node.js server for full integration' : `Error: ${err.message}`,
              isFetch ? 'success' : 'error');
  } finally {
    document.getElementById('loadingOverlay').classList.remove('active');
  }
}

function buildDisplayData(resume) {
  return {
    name:       resume.user?.name       || '',
    email:      resume.user?.email      || '',
    phone:      resume.user?.phone      || '',
    address:    resume.user?.address    || '',
    linkedin:   resume.user?.linkedin   || '',
    github:     resume.user?.github     || '',
    jobTitle:   resume.user?.jobTitle   || '',
    summary:    resume.user?.summary    || '',
    declaration:resume.user?.declaration|| '',
    template:   resume.template         || 'classic',
    skills:       resume.skills         || [],
    hobbies:      resume.hobbies        || [],
    education:    resume.education      || [],
    experience:   resume.experience     || [],
    projects:     resume.projects       || [],
    certificates: resume.certificates   || [],
    achievements: resume.achievements   || [],
    languages:    resume.languages      || [],
    extras:       resume.extras         || [],
    references:   resume.references     || [],
  };
}

// ── Download PDF ──────────────────────────────────────────────
function downloadPDF() {
  const p = document.getElementById('resumePreview');
  const savedT = p.style.transform, savedM = p.style.marginBottom;
  p.style.transform = 'scale(1)'; p.style.marginBottom = '0';
  setTimeout(() => {
    window.print();
    setTimeout(() => { p.style.transform = savedT; p.style.marginBottom = savedM; }, 500);
  }, 100);
}

// ── Toast ─────────────────────────────────────────────────────
function showToast(msg, type = 'success') {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className = `toast ${type} show`;
  setTimeout(() => t.classList.remove('show'), 3500);
}
