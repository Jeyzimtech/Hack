// Background for the title screen: a still circuit grid with the Data Core's shield ring in the middle.
// It's drawn once, and again whenever the window changes size.

const canvas = document.getElementById('bg');
const ctx = canvas.getContext('2d');

const GRID = 48; // size of one grid square in pixels

function drawBackground() {
  const width = canvas.width = window.innerWidth;
  const height = canvas.height = window.innerHeight;

  ctx.clearRect(0, 0, width, height);

  // Grid lines
  ctx.strokeStyle = 'rgba(255, 46, 77, 0.07)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = 0; x <= width; x += GRID) { ctx.moveTo(x, 0); ctx.lineTo(x, height); }
  for (let y = 0; y <= height; y += GRID) { ctx.moveTo(0, y); ctx.lineTo(width, y); }
  ctx.stroke();

  // Shield ring around the center
  ctx.strokeStyle = 'rgba(255, 46, 77, 0.08)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(width / 2, height / 2, Math.min(width, height) * 0.32, 0, Math.PI * 2);
  ctx.stroke();
}

window.addEventListener('resize', drawBackground);
drawBackground();
