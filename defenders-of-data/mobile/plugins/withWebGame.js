// Config plugin, applied during `expo prebuild`:
// 1. Copies public/www into the Android app's assets so the WebView can load
//    file:///android_asset/www/index.html with no network connection.
// 2. On Windows, points Gradle at the newest CMake in the Android SDK. The old
//    default (3.22) ships a ninja that fails on paths over 260 characters,
//    which deep project folders hit; newer ninja handles long paths.
const fs = require('fs');
const path = require('path');
const { withDangerousMod } = require('expo/config-plugins');

function newestCmakeDir() {
  const sdk = process.env.ANDROID_HOME || process.env.ANDROID_SDK_ROOT ||
    (process.env.LOCALAPPDATA && path.join(process.env.LOCALAPPDATA, 'Android', 'Sdk'));
  if (!sdk) return null;
  const root = path.join(sdk, 'cmake');
  if (!fs.existsSync(root)) return null;
  const versions = fs.readdirSync(root)
    .filter((v) => /^\d+\.\d+\.\d+$/.test(v))
    .sort((a, b) => b.localeCompare(a, undefined, { numeric: true }));
  const best = versions[0];
  if (!best || best.localeCompare('3.30.0', undefined, { numeric: true }) < 0) return null;
  return { sdk, cmake: path.join(root, best) };
}

module.exports = function withWebGame(config) {
  return withDangerousMod(config, [
    'android',
    async (cfg) => {
      const src = path.join(cfg.modRequest.projectRoot, 'public', 'www');
      if (!fs.existsSync(src)) {
        throw new Error('public/www is missing. Run `npm run sync-web` first.');
      }
      const androidRoot = cfg.modRequest.platformProjectRoot;
      const dest = path.join(androidRoot, 'app', 'src', 'main', 'assets', 'www');
      fs.rmSync(dest, { recursive: true, force: true });
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      fs.cpSync(src, dest, { recursive: true });

      const found = process.platform === 'win32' ? newestCmakeDir() : null;
      if (found) {
        const esc = (p) => p.replace(/\\/g, '\\\\').replace(/:/g, '\\:');
        fs.writeFileSync(
          path.join(androidRoot, 'local.properties'),
          `sdk.dir=${esc(found.sdk)}\ncmake.dir=${esc(found.cmake)}\n`,
        );
      }
      return cfg;
    },
  ]);
};
