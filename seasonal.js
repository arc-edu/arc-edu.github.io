/* ARC Education: seasonal touches + "open trainings" welcome window.
   New Year look switches itself off after 2 January 2027 (Ulaanbaatar time). */
(function () {
  if (window.self !== window.top) return;
  var d = document, de = d.documentElement;
  var UB = new Date(Date.now() + 8 * 3600e3).toISOString().slice(0, 10);
  var NY = UB >= '2026-12-01' && UB <= '2027-01-02';
  var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var CSS = '' +
    '.ny .hdr::before,.ny .hdr::after{content:"";position:absolute;left:0;right:0;top:100%;height:30px;pointer-events:none;background-repeat:repeat-x;background-size:240px 30px;background-position:center top}' +
    '.ny .hdr::after{animation:nyTw 1.8s ease-in-out infinite alternate}' +
    '.ny-snow{position:fixed;inset:0;z-index:35;pointer-events:none;overflow:hidden}' +
    '.ny-snow b{position:absolute;top:-12px;border-radius:50%;background:#FFFFFF;box-shadow:0 0 0 1px rgba(122,140,214,.55),0 0 6px rgba(122,140,214,.45);animation:nyFall linear infinite;will-change:transform}' +
    '.ny .hero-in::before{content:"\\2726  Шинэ оны мэнд хүргэе  \\2726";display:inline-block;margin-bottom:14px;padding:7px 16px;border-radius:999px;background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.4);color:#FFFFFF;font-size:14px;font-weight:700;letter-spacing:.02em;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}' +
    '@keyframes nyTw{from{opacity:.25}to{opacity:1}}' +
    '@keyframes nyFall{from{transform:translate3d(0,-20px,0)}to{transform:translate3d(var(--dx,20px),105vh,0)}}' +
    '.aw-bg{position:fixed;inset:0;z-index:9000;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(18,16,25,.55);opacity:0;transition:opacity .25s ease;font-family:"Google Sans",system-ui,-apple-system,"Segoe UI",sans-serif;-webkit-font-smoothing:antialiased}' +
    '.aw-bg.on{opacity:1}' +
    '.aw{position:relative;width:100%;max-width:560px;max-height:min(88vh,760px);display:flex;flex-direction:column;background:#FFFFFF;color:#2F2C38;border-radius:24px;overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.35);transform:translateY(22px) scale(.97);transition:transform .4s cubic-bezier(.22,.61,.36,1)}' +
    '.aw-bg.on .aw{transform:none}' +
    '.aw-top{position:relative;padding:26px 64px 22px 26px;color:#FFFFFF;background:radial-gradient(ellipse 50% 180% at 100% 0%,rgba(64,190,214,.78) 0%,rgba(64,190,214,0) 62%),radial-gradient(ellipse 42% 160% at 55% 130%,rgba(74,118,230,.80) 0%,rgba(74,118,230,0) 64%),linear-gradient(115deg,#271E72 0%,#3F33A0 45%,#3E58BE 100%)}' +
    '.aw-top small{display:block;font-size:13px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#F9D35A;margin-bottom:6px}' +
    '.aw-top h2{margin:0;font-size:26px;line-height:1.15;letter-spacing:-.03em;color:#FFFFFF}' +
    '.aw-top p{margin:8px 0 0;font-size:15px;line-height:1.45;color:#E6E2F6}' +
    '.aw-x{position:absolute;top:16px;right:16px;width:40px;height:40px;border-radius:50%;border:1.5px solid rgba(255,255,255,.55);background:transparent;color:#FFFFFF;font-size:20px;line-height:1;cursor:pointer;transition:background .15s,color .15s}' +
    '.aw-x:hover{background:#FFFFFF;color:#17151F}' +
    '.aw-list{flex:1;overflow-y:auto;overscroll-behavior:contain;padding:10px 14px;margin:0;list-style:none}' +
    '.aw-list li{animation:awIn .5s cubic-bezier(.22,.61,.36,1) both}' +
    '.aw-it{display:flex;align-items:center;gap:14px;padding:12px;border-radius:16px;text-decoration:none;color:inherit;transition:background .15s,transform .15s}' +
    '.aw-it:hover{background:#F6F3FC;transform:translateX(3px)}' +
    '.aw-it img{flex:none;width:64px;height:64px;border-radius:12px;object-fit:cover;background:#EFEAFB}' +
    '.aw-it div{flex:1;min-width:0}' +
    '.aw-it b{display:block;font-size:17px;line-height:1.25;letter-spacing:-.01em}' +
    '.aw-it span{display:block;font-size:14px;color:#625D6B;margin-top:2px}' +
    '.aw-it em{display:block;font-style:normal;font-size:13px;font-weight:700;color:#C9481D;margin-top:2px}' +
    '.aw-it .aw-go{flex:none;margin:0;display:inline-flex;align-items:center;justify-content:center;min-height:42px;padding:0 16px;border-radius:999px;background:#17151F;color:#FFFFFF;font-size:14px;font-weight:700;white-space:nowrap;transition:background .15s}' +
    '.aw-it:hover .aw-go{background:#4A3A9C}' +
    '.aw-foot{display:flex;gap:10px;padding:14px 18px calc(14px + env(safe-area-inset-bottom));border-top:1px solid #E7E3EF}' +
    '.aw-foot a,.aw-foot button{flex:1;min-height:50px;border-radius:14px;font:inherit;font-size:15.5px;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;text-decoration:none}' +
    '.aw-foot a{background:#F9D35A;color:#231F33;border:0}' +
    '.aw-foot button{background:transparent;color:#2F2C38;border:1.5px solid #D9D3E6}' +
    '@keyframes awIn{from{opacity:0;transform:translateY(12px)}}' +
    '@media (max-width:640px){.aw-bg{padding:0;align-items:flex-end}.aw{max-width:none;border-radius:24px 24px 0 0;max-height:88vh;transform:translateY(40px)}.aw-top{padding:22px 60px 18px 20px}.aw-top h2{font-size:22px}.aw-it .aw-go{padding:0 12px;font-size:13px}.aw-it img{width:54px;height:54px}.aw-it b{font-size:16px}}' +
    '@media (prefers-reduced-motion:reduce){.aw-bg,.aw,.aw-it{transition:none}.aw-list li{animation:none}.ny .hdr::after{animation:none}}';
  var st = d.createElement('style'); st.id = 'arc-seasonal'; st.textContent = CSS; d.head.appendChild(st);

  function gar(cols, shift) {
    var s = '<svg xmlns="http://www.w3.org/2000/svg" width="240" height="30" viewBox="0 0 240 30">' + (shift ? '' : '<path d="M0 3 Q60 26 120 3 T240 3" fill="none" stroke="#8C86A8" stroke-width="1.5"/>');
    [[30, 14], [60, 16.5], [90, 14], [150, 14], [180, 16.5], [210, 14]].forEach(function (p, i) { if ((i % 2 === 1) !== !!shift) return; s += '<circle cx="' + p[0] + '" cy="' + (p[1] + 4) + '" r="5" fill="' + cols[i % cols.length] + '"/>'; });
    return 'url("data:image/svg+xml,' + encodeURIComponent(s + '</svg>') + '")';
  }
  function festive() {
    de.classList.add('ny');
    var cols = ['#F9D35A', '#C9481D', '#40BED6', '#4A3A9C', '#2E7D6E', '#F9D35A'];
    var gs = d.createElement('style'); gs.textContent = '.ny .hdr::before{background-image:' + gar(cols, false) + '}.ny .hdr::after{background-image:' + gar(cols, true) + '}'; d.head.appendChild(gs);
    if (!calm && !d.querySelector('.ny-snow')) {
      var s = d.createElement('div'); s.className = 'ny-snow'; s.setAttribute('aria-hidden', 'true');
      var n = window.innerWidth < 700 ? 14 : 26, i, f, z;
      for (i = 0; i < n; i++) {
        f = d.createElement('b'); z = 4 + Math.round(Math.random() * 5);
        f.style.cssText = 'left:' + (Math.random() * 100).toFixed(1) + '%;width:' + z + 'px;height:' + z + 'px;opacity:' + (0.55 + Math.random() * 0.4).toFixed(2) + ';animation-duration:' + (9 + Math.random() * 10).toFixed(1) + 's;animation-delay:-' + (Math.random() * 18).toFixed(1) + 's;--dx:' + Math.round(-40 + Math.random() * 80) + 'px';
        s.appendChild(f);
      }
      d.body.appendChild(s);
    }
  }

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function when(e) { var m = +e.start.slice(5, 7), day = +e.start.slice(8, 10); return m + '-р сарын ' + day + (e.end && e.end !== e.start ? '-' + (+e.end.slice(5, 7) === m ? '' : (+e.end.slice(5, 7)) + '-р сарын ') + (+e.end.slice(8, 10)) : ''); }
  function tx(C, k) { var en = false; try { en = localStorage.getItem('arc-lang') === 'en'; } catch (err) { } var T = C && C.text ? C.text : {}; return (en && T.en && T.en[k]) || (T.mn && T.mn[k]) || k; }
  var W = { hi: 'Шинэ оны мэнд хүргэе', title: 'Одоо бүртгэл явагдаж буй сургалтууд', rise: 'Зарим сургалтын үнэ удахгүй өснө. Өмнө нь бүртгүүлбэл одоогийн үнээр хамрагдана.', plain: 'Сургалтаа сонгоод шууд бүртгүүлээрэй.' };
  function greet(C) { var g = tx(C, W.hi); if (!NY || g === W.hi) return; var gs = d.createElement('style'); gs.textContent = '.ny .hero-in::before{content:"\\2726  ' + g.replace(/[\\"<>]/g, '') + '  \\2726"}'; d.head.appendChild(gs); }
  function welcome(C) {
    if (C && C.data && C.data.welcomeOff) return;
    var seen; try { seen = sessionStorage.getItem('arc-welcome'); } catch (err) { }
    if (seen || d.querySelector('.arcx-bg,.aw-bg,.modal-bg.on')) return;
    if (/[?&]e=/.test(location.search) || location.hash.length > 1) return;
    var evs = ((C && C.data && C.data.events) || []).filter(function (e) { return e && e.reg === 'open' && e.link && (e.end || e.start) >= UB; })
      .sort(function (a, b) { return a.start < b.start ? -1 : 1; }).slice(0, 6);
    if (!evs.length) return;
    try { sessionStorage.setItem('arc-welcome', '1'); } catch (err) { }
    var rise = evs.some(function (e) { return e.priceNext; });
    var bg = d.createElement('div'); bg.className = 'aw-bg';
    bg.innerHTML = '<div class="aw" role="dialog" aria-modal="true" aria-labelledby="aw-h"><div class="aw-top"><small>' + (NY ? esc(tx(C, W.hi)) : 'ARC Education') + '</small><h2 id="aw-h">' + esc(tx(C, W.title)) + '</h2><p>' + esc(tx(C, rise ? W.rise : W.plain)) + '</p>' +
      '<button type="button" class="aw-x" aria-label="Хаах">&times;</button></div><ul class="aw-list">' +
      evs.map(function (e, i) {
        var p = e.prices && e.prices[0] ? e.prices[0].v : '';
        return '<li style="animation-delay:' + (0.12 + i * 0.07) + 's"><a class="aw-it" href="' + esc(e.link) + '">' + (e.poster ? '<img src="' + esc(e.poster) + '" alt="" loading="lazy">' : '') +
          '<div><b>' + esc(e.short || e.title) + '</b><span>' + esc(when(e)) + (p ? ' · ' + esc(p) : '') + '</span>' + (e.priceShort ? '<em>' + esc(e.priceShort) + '</em>' : '') + '</div><span class="aw-go">Бүртгүүлэх</span></a></li>';
      }).join('') + '</ul><div class="aw-foot"><a href="events.html">Бүх эвентийг харах</a><button type="button">Хаах</button></div></div>';
    d.body.appendChild(bg);
    var last = d.activeElement;
    function close() { bg.classList.remove('on'); d.removeEventListener('keydown', key); setTimeout(function () { bg.remove(); if (last && last.focus) try { last.focus(); } catch (err) { } }, 260); }
    function key(ev) {
      if (ev.key === 'Escape') return close();
      if (ev.key !== 'Tab') return;
      var f = bg.querySelectorAll('a[href],button'), a = f[0], z = f[f.length - 1];
      if (ev.shiftKey && d.activeElement === a) { ev.preventDefault(); z.focus(); } else if (!ev.shiftKey && d.activeElement === z) { ev.preventDefault(); a.focus(); }
    }
    bg.addEventListener('click', function (ev) { if (ev.target === bg || ev.target.closest('.aw-x') || ev.target.closest('.aw-foot button')) close(); });
    d.addEventListener('keydown', key);
    requestAnimationFrame(function () { bg.classList.add('on'); var x = bg.querySelector('.aw-x'); if (x) x.focus(); });
  }
  function start() {
    if (NY) festive();
    var C = window.ARC_CMS;
    if (C && C.ready && C.ready.then) C.ready.then(function () { greet(window.ARC_CMS); setTimeout(function () { welcome(window.ARC_CMS); }, 1200); });
  }
  if (d.readyState === 'complete') start(); else window.addEventListener('load', start);
})();
