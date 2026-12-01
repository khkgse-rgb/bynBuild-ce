// يجعل التطبيق أفقياً وبملء الشاشة بعد إنشاء مشروع أندرويد
const fs = require('fs'), path = require('path');
const p = path.join(__dirname, '..', 'android/app/src/main/AndroidManifest.xml');
let x = fs.readFileSync(p, 'utf8');
if (!x.includes('screenOrientation')) {
  x = x.replace('<activity', '<activity\n            android:screenOrientation="sensorLandscape"');
  fs.writeFileSync(p, x);
  console.log('تم ضبط الوضع الأفقي');
}
const s = path.join(__dirname, '..', 'android/app/src/main/res/values/styles.xml');
if (fs.existsSync(s)) {
  let y = fs.readFileSync(s, 'utf8');
  if (!y.includes('windowFullscreen')) {
    y = y.replace(/(<style name="AppTheme.NoActionBar"[^>]*>)/, '$1\n        <item name="android:windowFullscreen">true</item>');
    fs.writeFileSync(s, y);
    console.log('تم تفعيل ملء الشاشة');
  }
}
