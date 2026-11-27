// Welcome screen: a short "booting up" terminal when the game first opens.
// Plays once per visit (coming back from a game skips it). Tap, click or press any key to skip.
// Calm mode (access.js) shows all the lines at once instead of typing them.

(function () {
  const boot = document.getElementById('boot');
  const log = document.getElementById('boot-log');
  const go = document.getElementById('boot-go');
  const SEEN_KEY = 'red-boot-seen';

  let seen = false;
  try { seen = sessionStorage.getItem(SEEN_KEY) === '1'; } catch { /* storage blocked */ }
  if (seen || location.hash) return;

  const LINES = [
    '> booting RED v1.0 ...',
    '> loading firewall ........... OK',
    '> scanning for threats ....... 3 FOUND',
    '  phishers · password crackers · catfish',
    '> defender needed ............ YOU',
  ];

  let timer = null;
  let done = false;

  function finish() {
    if (done) return;
    done = true;
    clearTimeout(timer);
    try { sessionStorage.setItem(SEEN_KEY, '1'); } catch { /* storage blocked */ }
    boot.classList.add('leaving');
    setTimeout(() => {
      boot.hidden = true;
      document.getElementById('btn-play')?.focus();
    }, calmMotion() ? 0 : 350);
    document.removeEventListener('keydown', onKey, true);
  }

  function onKey(e) {
    if (e.key === 'Tab') return; // let keyboard players reach the Enter button
    e.preventDefault();
    finish();
  }

  function showButton() {
    go.classList.add('ready');
    go.focus();
  }

  // Type the lines one character at a time
  function type(lineIndex, charIndex) {
    if (done) return;
    if (lineIndex >= LINES.length) { showButton(); return; }
    const line = LINES[lineIndex];
    log.textContent += line[charIndex] ?? '';
    if (charIndex + 1 < line.length) {
      timer = setTimeout(() => type(lineIndex, charIndex + 1), 18);
    } else {
      log.textContent += '\n';
      timer = setTimeout(() => type(lineIndex + 1, 0), 260);
    }
  }

  boot.hidden = false;
  go.addEventListener('click', finish);
  boot.addEventListener('click', e => { if (e.target !== go) finish(); });
  document.addEventListener('keydown', onKey, true);

  if (calmMotion()) {
    log.textContent = LINES.join('\n') + '\n';
    showButton();
  } else {
    timer = setTimeout(() => type(0, 0), 500);
  }
})();
