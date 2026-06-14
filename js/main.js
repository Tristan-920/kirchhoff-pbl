/* ═══════════════════════════════════════════
   PBL Course Site — Shared JavaScript
   ═══════════════════════════════════════════ */

// ── Card Toggle ──
function toggleCard(el) {
  el.classList.toggle('open');
}

// ── Reveal Answer ──
function showAnswer(btn) {
  const ans = btn.nextElementSibling;
  ans.classList.toggle('show');
  btn.textContent = ans.classList.contains('show') ? 'Hide Answer' : 'Show Answer';
}

// ── Quiz Selection ──
function selectOption(li, isCorrect) {
  const parent = li.closest('.quiz-box');
  const options = parent.querySelectorAll('.quiz-options li');
  options.forEach(o => {
    o.classList.add('disabled');
    if (o === li) {
      o.classList.add(isCorrect ? 'correct' : 'wrong');
    }
  });
  // Show correct answer if wrong
  if (!isCorrect) {
    options.forEach(o => {
      if (o.dataset.correct === 'true') o.classList.add('correct');
    });
  }
  const fb = parent.querySelector('.quiz-feedback');
  fb.classList.add('show', isCorrect ? 'correct' : 'wrong');
  fb.textContent = isCorrect ? '✅ Correct! Well done!' : '❌ Not quite — check the highlighted correct answer.';
}

// ── Tabs ──
function switchTab(btnId) {
  const container = document.getElementById(btnId).closest('.tabs-container');
  container.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  container.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
  document.getElementById(btnId).classList.add('active');
  const pane = document.getElementById(btnId.replace('tab-', 'pane-'));
  if (pane) pane.classList.add('active');
}

// ── Timer ──
function createTimer(id, minutes) {
  let remaining = minutes * 60;
  let running = false;
  let interval = null;
  const el = document.getElementById(id);
  if (!el) return;

  function update() {
    const m = Math.floor(remaining / 60).toString().padStart(2, '0');
    const s = (remaining % 60).toString().padStart(2, '0');
    el.querySelector('.time').textContent = `${m}:${s}`;
  }

  el.querySelector('.start').onclick = () => {
    if (running) {
      clearInterval(interval); running = false;
      el.querySelector('.start').textContent = '▶';
    } else {
      running = true;
      el.querySelector('.start').textContent = '⏸';
      interval = setInterval(() => {
        if (remaining <= 0) { clearInterval(interval); running = false; return; }
        remaining--;
        update();
      }, 1000);
    }
  };

  el.querySelector('.reset').onclick = () => {
    clearInterval(interval); running = false;
    remaining = minutes * 60;
    update();
    el.querySelector('.start').textContent = '▶';
  };

  update();
}

// ── Scroll Progress ──
window.addEventListener('scroll', () => {
  const h = document.documentElement;
  const pct = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
  document.documentElement.style.setProperty('--progress', pct + '%');
});

// ── Auto-open first card ──
document.addEventListener('DOMContentLoaded', () => {
  const first = document.querySelector('.card');
  if (first) first.classList.add('open');

  // Init timers
  document.querySelectorAll('[data-timer]').forEach(el => {
    const mins = parseInt(el.dataset.timer);
    const id = el.id;
    if (id && mins) createTimer(id, mins);
  });
});

// ── Save task notes to localStorage ──
document.addEventListener('input', (e) => {
  if (e.target.tagName === 'TEXTAREA' && e.target.dataset.saveId) {
    localStorage.setItem(e.target.dataset.saveId, e.target.value);
  }
});
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('textarea[data-save-id]').forEach(ta => {
    const saved = localStorage.getItem(ta.dataset.saveId);
    if (saved) ta.value = saved;
  });
});
