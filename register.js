/* ARC edu: opens the on-site registration form in a sheet over the page instead of leaving the site. */
(function () {
  var css = '.arc-reg{position:fixed;inset:0;z-index:9999;display:flex;align-items:flex-end;justify-content:center;background:rgba(20,18,28,.5);opacity:0;transition:opacity .25s ease}' +
    '.arc-reg.on{opacity:1}' +
    '.arc-reg-box{position:relative;width:100%;max-width:600px;height:min(92vh,880px);height:min(92dvh,880px);background:#F2EDE4;border-radius:22px 22px 0 0;overflow:hidden;transform:translateY(40px);transition:transform .35s cubic-bezier(.22,.61,.36,1);box-shadow:0 -10px 40px rgba(0,0,0,.25)}' +
    '.arc-reg.on .arc-reg-box{transform:none}' +
    '.arc-reg-box::before{content:"";position:absolute;top:8px;left:50%;width:40px;height:4px;margin-left:-20px;border-radius:4px;background:rgba(0,0,0,.18);z-index:1}' +
    '.arc-reg iframe{width:100%;height:100%;border:0;display:block;background:transparent}' +
    '@media (min-width:700px){.arc-reg{align-items:center}.arc-reg-box{border-radius:22px;height:min(86vh,860px)}.arc-reg-box::before{display:none}}' +
    '@media (prefers-color-scheme:dark){.arc-reg-box{background:#1B1920}}' +
    '@media (prefers-reduced-motion:reduce){.arc-reg,.arc-reg-box{transition:none}}';
  var open = null, last = null;
  function show(href) {
    if (open) return;
    if (!document.getElementById('arc-reg-css')) { var st = document.createElement('style'); st.id = 'arc-reg-css'; st.textContent = css; document.head.appendChild(st); }
    last = document.activeElement;
    var wrap = document.createElement('div'); wrap.className = 'arc-reg'; wrap.setAttribute('role', 'dialog'); wrap.setAttribute('aria-modal', 'true'); wrap.setAttribute('aria-label', 'Бүртгүүлэх');
    var box = document.createElement('div'); box.className = 'arc-reg-box';
    var fr = document.createElement('iframe'); fr.title = 'Бүртгүүлэх'; fr.src = href + (href.indexOf('?') < 0 ? '?' : '&') + 'embed=1';
    box.appendChild(fr); wrap.appendChild(box); document.body.appendChild(wrap);
    wrap.addEventListener('click', function (e) { if (e.target === wrap) hide(); });
    open = wrap; document.documentElement.style.overflow = 'hidden';
    requestAnimationFrame(function () { requestAnimationFrame(function () { wrap.classList.add('on'); }); });
    fr.addEventListener('load', function () { try { fr.contentWindow.focus(); } catch (e) { } });
  }
  function hide() {
    if (!open) return; var w = open; open = null; w.classList.remove('on'); document.documentElement.style.overflow = '';
    setTimeout(function () { w.remove(); }, 300); if (last && last.focus) try { last.focus(); } catch (e) { }
  }
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a || a.origin !== location.origin || !/\/register\.html$/.test(a.pathname)) return;
    e.preventDefault(); e.stopPropagation(); show(a.pathname + a.search);
  }, true);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') hide(); });
  window.addEventListener('message', function (e) { if (e.origin === location.origin && e.data && e.data.type === 'arc-reg-close') hide(); });
})();
