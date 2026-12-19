// Update this object to change the profile copy and destination links.
const profile = {
  name: 'Bennz Prem Kumar',
  role: 'Software Developer (Full-Stack)',
  company: 'Sixs Sports and Business Solutions Inc',
  location: 'Bengaluru, India',
  availability: 'Open to Full-Stack roles',
  photo: '', // Optional relative path, for example: 'images/profile.jpg'
  bio: 'I build scalable full-stack web apps and real-time analytics dashboards—turning complex data into fast, intuitive products. Former state-level footballer and coach bringing field-tested discipline to production engineering.',
  focusAreas: ['TypeScript', 'React', 'Next.js', 'Node.js', 'PostgreSQL'],
  fieldNote: 'Software informed by real field experience.',
  education: [
    { date: '2024 — 2026', degree: 'MCA', school: "St. Joseph's University" },
    { date: 'Undergraduate', degree: 'BCA', school: 'Annamalai University' }
  ],
  skills: [
    { category: 'FRONT END', name: 'React.js', paired: 'Next.js', detail: 'Clear UIs for sports data.', level: 'CORE SKILL', proficiency: 'core skill focus', filled: 3 },
    { category: 'BACK END', name: 'Node.js', paired: 'Express.js', detail: 'Fast APIs for team tools.', level: 'CORE SKILL', proficiency: 'core skill focus', filled: 3 },
    { category: 'DATA', name: 'PostgreSQL', paired: 'Supabase / MySQL', detail: 'Reliable data for insights.', level: 'CORE SKILL', proficiency: 'core skill focus', filled: 3 }
  ],
  tools: ['TypeScript', 'Python', 'Tailwind CSS', 'MongoDB', 'Git / GitHub'],
  portfolio: 'https://bennz-portfolio.vercel.app/',
  github: 'https://github.com/bennz21',
  linkedin: 'https://www.linkedin.com/in/bennz-prem-kumar-5a982324b',
  email: 'hello@example.com'
};

(() => {
  const root = document.documentElement;
  const themeToggle = document.querySelector('.theme-toggle');
  const themeLabel = document.querySelector('.theme-label');
  const themeColor = document.querySelector('meta[name="theme-color"]');
  const startButton = document.getElementById('start-button');
  const zone = document.getElementById('reaction-zone');
  const zoneMessage = document.getElementById('reaction-message');
  const zoneHint = document.getElementById('reaction-hint');
  const performanceLabel = document.getElementById('performance-label');
  const lastScoreOutput = document.getElementById('last-score');
  const bestScoreOutput = document.getElementById('best-score');
  const averageScoreOutput = document.getElementById('average-score');

  // Apply config values in one place while leaving the layout markup semantic.
  document.title = `${profile.name} — ${profile.role}`;
  document.getElementById('profile-name').textContent = profile.name;
  document.getElementById('role-eyebrow').textContent = profile.role.toUpperCase();
  document.getElementById('profile-role').textContent = profile.role;
  document.getElementById('company-name').textContent = profile.company;
  document.getElementById('profile-location').textContent = profile.location;
  document.getElementById('availability-status').textContent = profile.availability;
  document.getElementById('profile-bio').textContent = profile.bio;
  document.getElementById('focus-areas').textContent = profile.focusAreas.join(' / ');
  document.getElementById('field-note').textContent = profile.fieldNote;
  const avatar = document.getElementById('profile-avatar');
  const photo = document.getElementById('profile-photo');
  avatar.setAttribute('aria-label', `${profile.name} profile photo`);
  document.querySelector('.avatar-initial').textContent = profile.name.trim().charAt(0).toUpperCase();
  photo.alt = profile.name;
  if (profile.photo) {
    photo.addEventListener('load', () => avatar.classList.add('has-photo'), { once: true });
    photo.addEventListener('error', () => avatar.classList.remove('has-photo'), { once: true });
    photo.src = profile.photo;
  }

  const element = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const educationList = document.getElementById('education-list');
  profile.education.forEach(item => {
    const row = element('div', 'education-item');
    row.append(element('span', 'education-date', item.date));
    const details = element('div');
    const degree = element('h3', '', item.degree);
    if (item.status) degree.append(element('span', 'status-pill', item.status));
    details.append(degree, element('p', '', item.school));
    row.append(details);
    educationList.append(row);
  });

  const skillsGrid = document.getElementById('skills-grid');
  profile.skills.forEach((skill, index) => {
    const card = element('details', 'skill-card panel');
    const summary = element('summary', 'skill-summary');
    const header = element('div', 'skill-top');
    header.append(element('span', 'skill-index', String(index + 1).padStart(2, '0')));
    header.append(element('span', 'skill-category', skill.category));
    const title = element('h3');
    title.append(document.createTextNode(`${skill.name} `), element('span', '', '/'), document.createTextNode(` ${skill.paired}`));
    summary.append(header, title, element('span', 'skill-expand-icon', '+'));
    const details = element('div', 'skill-details');
    details.append(element('p', '', skill.detail));
    const meter = element('div', 'skill-meter');
    meter.setAttribute('aria-label', `Proficiency: ${skill.proficiency}`);
    meter.append(element('span', 'meter-label', skill.level));
    const track = element('span', 'meter-track');
    track.setAttribute('aria-hidden', 'true');
    for (let bar = 0; bar < 5; bar += 1) track.append(element('i', bar < skill.filled ? '' : 'empty'));
    meter.append(track);
    details.append(meter);
    card.append(summary, details);
    skillsGrid.append(card);
  });
  const toolRow = document.getElementById('tool-row');
  profile.tools.forEach(tool => toolRow.append(element('span', '', tool)));

  document.getElementById('portfolio-link').href = profile.portfolio || '#';
  document.getElementById('github-link').href = profile.github || '#';
  document.getElementById('linkedin-link').href = profile.linkedin || '#';
  document.getElementById('email-link').href = profile.email ? `mailto:${profile.email}` : '#';

  function applyTheme(theme, persist = true) {
    if (theme !== 'dark' && theme !== 'light') theme = 'light';
    root.dataset.theme = theme;
    const isDark = theme === 'dark';
    themeToggle.setAttribute('aria-pressed', String(isDark));
    themeToggle.setAttribute('aria-label', `Switch to ${isDark ? 'light' : 'dark'} theme`);
    themeLabel.textContent = isDark ? 'Light theme' : 'Dark theme';
    themeColor.content = isDark ? '#131916' : '#f3f5f0';
    if (persist) {
      try { localStorage.setItem('bennz-theme', theme); } catch (_) { /* Theme still works for this visit. */ }
    }
  }
  applyTheme(root.dataset.theme || 'light', false);
  themeToggle.addEventListener('click', () => applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));

  const storage = {
    read(key, fallback) {
      try { const value = localStorage.getItem(key); return value === null ? fallback : value; }
      catch (_) { return fallback; }
    },
    write(key, value) {
      try { localStorage.setItem(key, value); } catch (_) { /* Game remains usable without storage. */ }
    }
  };
  const bestStored = Number(storage.read('bennz-reaction-best', '0'));
  let bestScore = Number.isFinite(bestStored) && bestStored > 0 ? bestStored : null;
  let attempts;
  try {
    const storedAttempts = JSON.parse(storage.read('bennz-reaction-attempts', '[]'));
    attempts = Array.isArray(storedAttempts) ? storedAttempts.filter(n => Number.isFinite(n) && n > 0).slice(-5) : [];
  } catch (_) { attempts = []; }
  let phase = 'idle';
  let timer = null;
  let startedAt = 0;

  function updateScores(last = null) {
    lastScoreOutput.innerHTML = last === null ? '—<small> ms</small>' : `${last}<small> ms</small>`;
    bestScoreOutput.innerHTML = bestScore === null ? '—<small> ms</small>' : `${bestScore}<small> ms</small>`;
    const average = attempts.length ? Math.round(attempts.reduce((sum, score) => sum + score, 0) / attempts.length) : null;
    averageScoreOutput.innerHTML = average === null ? '—<small> ms</small>' : `${average}<small> ms</small>`;
  }
  updateScores();

  function setPhase(next) {
    phase = next;
    zone.classList.remove('is-waiting', 'is-ready', 'is-early');
    zone.disabled = next === 'idle' || next === 'early' || next === 'finished';
    if (next === 'waiting') {
      zone.classList.add('is-waiting');
      zoneMessage.textContent = 'Hold steady…';
      zoneHint.textContent = 'Wait for green';
      zone.setAttribute('aria-label', 'Wait for the green signal before reacting.');
    } else if (next === 'ready') {
      zone.classList.add('is-ready');
      zoneMessage.textContent = 'GO!';
      zoneHint.textContent = 'Tap, click, or press Space';
      zone.setAttribute('aria-label', 'Green signal. React now by clicking, tapping, or pressing Space.');
    } else if (next === 'early') {
      zone.classList.add('is-early');
      zoneMessage.textContent = 'Too early!';
      zoneHint.textContent = 'Wait for green next time';
      zone.setAttribute('aria-label', 'Too early. Press Start challenge to try again.');
    } else {
      zoneMessage.textContent = next === 'finished' ? 'Nice reaction!' : 'Ready to test your reflexes?';
      zoneHint.textContent = next === 'finished' ? 'Press start for another round' : 'Press start to begin';
      zone.setAttribute('aria-label', 'Reaction test area. Press start to begin.');
    }
    startButton.disabled = next === 'waiting' || next === 'ready';
    startButton.querySelector('span:first-child').textContent = next === 'early' || next === 'finished' ? 'Try again' : 'Start challenge';
    startButton.setAttribute('aria-label', next === 'early' || next === 'finished' ? 'Try the reaction challenge again' : 'Start the reaction challenge');
  }
  setPhase('idle');

  function beginRound() {
    if (phase === 'waiting' || phase === 'ready') return;
    clearTimeout(timer);
    performanceLabel.textContent = 'Stay focused…';
    setPhase('waiting');
    const delay = 1000 + Math.random() * 3000;
    timer = window.setTimeout(() => {
      startedAt = performance.now();
      setPhase('ready');
      performanceLabel.textContent = 'React now';
    }, delay);
    // Keep the reaction area focused so Space works without requiring a pointer.
    zone.focus({ preventScroll: true });
  }

  function tooEarly() {
    clearTimeout(timer);
    performanceLabel.textContent = 'False start — take a breath and try again.';
    setPhase('early');
    startButton.focus({ preventScroll: true });
  }

  function recordReaction() {
    const score = Math.round(performance.now() - startedAt);
    attempts = [...attempts, score].slice(-5);
    if (bestScore === null || score < bestScore) bestScore = score;
    storage.write('bennz-reaction-best', String(bestScore));
    storage.write('bennz-reaction-attempts', JSON.stringify(attempts));
    updateScores(score);
    performanceLabel.textContent = score < 200 ? 'Elite athlete — lightning quick.' : score < 300 ? 'Quick — sharp reaction.' : 'Keep training — every rep counts.';
    setPhase('finished');
  }

  startButton.addEventListener('click', beginRound);
  zone.addEventListener('click', () => {
    if (phase === 'waiting') tooEarly();
    else if (phase === 'ready') recordReaction();
  });
  document.addEventListener('keydown', event => {
    if (event.code !== 'Space' || event.repeat || (event.target !== zone && phase !== 'ready' && phase !== 'waiting')) return;
    if (phase === 'ready' || phase === 'waiting') {
      event.preventDefault();
      if (phase === 'waiting') tooEarly();
      else recordReaction();
    }
  });
})();
