// يزيل شاشة التحميل ويعرض الأخطاء أثناء التطوير
window.addEventListener('error', function (e) {
  var r = document.getElementById('err');
  if (r) { r.style.display = 'block'; r.textContent = 'Error: ' + e.message + ' @' + e.lineno; }
});
(function () {
  var w = document.getElementById('ldwrap');
  if (!window.THREE) {
    var m = document.getElementById('ldmsg'), b = document.getElementById('ldbtn');
    if (m) m.textContent = 'مكتبة three.js غير موجودة. شغّل: npm run libs';
    if (b) b.style.display = 'block';
    return;
  }
  if (w) w.remove();
})();
