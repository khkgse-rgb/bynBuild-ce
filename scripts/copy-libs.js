// ينسخ three.js و socket.io إلى www/lib ليعمل التطبيق بدون إنترنت
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const files = [
  ['node_modules/three/build/three.min.js', 'www/lib/three.min.js'],
  ['node_modules/socket.io-client/dist/socket.io.min.js', 'www/lib/socket.io.min.js']
];
fs.mkdirSync(path.join(root, 'www/lib'), { recursive: true });
for (const [from, to] of files) {
  const f = path.join(root, from);
  if (!fs.existsSync(f)) { console.error('مفقود: ' + from + ' (شغّل npm install أولاً)'); process.exit(1); }
  fs.copyFileSync(f, path.join(root, to));
  console.log('تم نسخ', to);
}
