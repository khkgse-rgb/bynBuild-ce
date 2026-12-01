# ساحة النجاة 3D — مشروع جاهز للتعديل وتحويله إلى APK

## الهيكل
```
www/
  index.html      ← الواجهة (HTML فقط)
  css/style.css   ← كل التصميم
  js/config.js    ← إعدادات (رابط السيرفر الأونلاين)
  js/game.js      ← كود اللعبة كله  ← عدّل هنا
  js/boot.js      ← شاشة التحميل ومعالجة الأخطاء
  lib/            ← three.js و socket.io (تُنسخ تلقائياً)
```

## 1) التجربة والتعديل على الكمبيوتر
```
npm run setup      # مرة واحدة فقط (يحتاج Node.js)
npm run serve      # ثم افتح http://localhost:8080
```
عدّل الملفات في `www/` وحدّث المتصفح.

## 2) تحويل إلى APK
المتطلبات: Node.js + Android Studio (فيه JDK و SDK).
```
npm run android:add   # مرة واحدة: ينشئ مجلد android ويضبط الوضع الأفقي
npm run apk           # يبني APK تجريبي
```
الملف الناتج: `android/app/build/outputs/apk/debug/app-debug.apk`

أو افتح المشروع في Android Studio: `npm run android:open` ثم Build ▸ Build APK.
بعد أي تعديل على اللعبة: `npm run sync` ثم أعد البناء.

## ملاحظات
- **الأونلاين:** يحتاج سيرفر Socket.IO. ضع رابطه في `www/js/config.js`
  (`SERVER_URL`). إن تركته فارغاً تعمل اللعبة أوفلاين.
- **اسم الحزمة/التطبيق:** من `capacitor.config.json` (`appId`, `appName`).
- **خط Cairo:** يُحمَّل من الإنترنت؛ بدون إنترنت يُستخدم خط النظام.
  لتضمينه محلياً نزّل الخط وضعه في `www/fonts` وأضف `@font-face`.
- **النشر على المتجر:** اعمل Release مع توقيع (Build ▸ Generate Signed Bundle).
