const CHECKS = [
  'Workout 1 complete',
  'Workout 2 complete',
  'Outdoor workout complete',
  '1 gallon water',
  'Diet on point',
  '10 pages read',
  'Progress picture taken'
];

const stateKey = 'jibari-75hard-tracker-v1';
const weeklyKey = 'jibari-75hard-weekly-v1';
let currentDay = 1;

const todayLabel = document.getElementById('todayLabel');
const dateLabel = document.getElementById('dateLabel');
const checklistEl = document.getElementById('checklist');
const completedCount = document.getElementById('completedCount');
const streakCount = document.getElementById('streakCount');
const progressFill = document.getElementById('progressFill');
const progressText = document.getElementById('progressText');
const saveStatus = document.getElementById('saveStatus');

const fields = ['weight','pain','sleep','workout1','workout2','meal1','meal2','notes'];

function loadState() {
  try {
    return JSON.parse(localStorage.getItem(stateKey)) || {};
  } catch {
    return {};
  }
}

function saveState(data) {
  localStorage.setItem(stateKey, JSON.stringify(data));
}

function loadWeekly() {
  try {
    return JSON.parse(localStorage.getItem(weeklyKey)) || {};
  } catch {
    return {};
  }
}

function saveWeekly(data) {
  localStorage.setItem(weeklyKey, JSON.stringify(data));
}

function renderChecklist(dayData = {}) {
  checklistEl.innerHTML = '';
  const checks = dayData.checks || {};
  CHECKS.forEach((label, index) => {
    const wrap = document.createElement('label');
    wrap.className = 'check-item';
    const input = document.createElement('input');
    input.type = 'checkbox';
    input.checked = !!checks[index];
    input.addEventListener('change', () => {
      const all = loadState();
      all[currentDay] = all[currentDay] || {};
      all[currentDay].checks = all[currentDay].checks || {};
      all[currentDay].checks[index] = input.checked;
      saveState(all);
      updateCounts();
    });
    const text = document.createElement('span');
    text.textContent = label;
    wrap.append(input, text);
    checklistEl.appendChild(wrap);
  });
}

function renderDay(day) {
  currentDay = Math.max(1, Math.min(75, day));
  const all = loadState();
  const dayData = all[currentDay] || {};
  todayLabel.textContent = `Day ${currentDay}`;
  dateLabel.textContent = new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' });
  renderChecklist(dayData);
  fields.forEach(id => {
    document.getElementById(id).value = dayData[id] || '';
  });
  const weekly = loadWeekly();
  document.getElementById('weeklyWin').value = weekly.win || '';
  document.getElementById('weeklyFix').value = weekly.fix || '';
  updateCounts();
}

function updateCounts() {
  const all = loadState();
  const dayData = all[currentDay] || {};
  const checks = Object.values(dayData.checks || {}).filter(Boolean).length;
  completedCount.textContent = `${checks}/7`;

  let streak = 0;
  for (let i = 1; i <= 75; i++) {
    const completed = Object.values((all[i] && all[i].checks) || {}).filter(Boolean).length;
    if (completed === 7) streak++;
  }
  streakCount.textContent = String(streak);

  const filledDays = Object.keys(all).length;
  const pct = Math.min(100, Math.round((filledDays / 75) * 100));
  progressFill.style.width = `${pct}%`;
  progressText.textContent = `${filledDays} of 75 days have saved data.`;
}

document.getElementById('saveDayBtn').addEventListener('click', () => {
  const all = loadState();
  all[currentDay] = all[currentDay] || {};
  fields.forEach(id => {
    all[currentDay][id] = document.getElementById(id).value.trim();
  });
  saveState(all);
  saveStatus.textContent = `Saved Day ${currentDay}.`;
  updateCounts();
});

document.getElementById('saveWeeklyBtn').addEventListener('click', () => {
  saveWeekly({
    win: document.getElementById('weeklyWin').value.trim(),
    fix: document.getElementById('weeklyFix').value.trim()
  });
  saveStatus.textContent = 'Weekly review saved.';
});

document.getElementById('prevDayBtn').addEventListener('click', () => renderDay(currentDay - 1));
document.getElementById('nextDayBtn').addEventListener('click', () => renderDay(currentDay + 1));

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

renderDay(1);
