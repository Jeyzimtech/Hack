// Copies the RED web game (the folder above mobile/) into mobile/public/www.
// Expo web serves public/ as-is, and the Android build packs the same folder
// into the APK (see plugins/withWebGame.js), so both run the game offline.
const fs = require('fs');
const path = require('path');

const gameRoot = path.resolve(__dirname, '..', '..');
const dest = path.resolve(__dirname, '..', 'public', 'www');
const include = ['index.html', 'tower-defense.html', 'clicker.html', 'adventure.html', 'quiz.html', 'favicon.svg', 'css', 'js', 'fonts', 'voice'];

fs.rmSync(dest, { recursive: true, force: true });
fs.mkdirSync(dest, { recursive: true });
for (const item of include) {
  const from = path.join(gameRoot, item);
  if (!fs.existsSync(from)) throw new Error(`Missing game file: ${from}`);
  fs.cpSync(from, path.join(dest, item), { recursive: true });
}
console.log(`Copied the game into ${path.relative(process.cwd(), dest) || dest}`);
