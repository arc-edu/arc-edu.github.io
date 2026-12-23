/* ARC edu: step-by-step registration window (1 Сонголт, 2 Мэдээлэл, 3 Төлбөр). Shared by events, programs and register.html. */
if (!window.ARCReg) (function () {
  var API_FALLBACK = 'https://script.google.com/macros/s/AKfycbwHk41cARPXZDFtdJj6QWpoQrBF6l3JceDF4qVcS4_VpI1e93w9uV9VufF8gfloS6EW/exec';
  var BANK0 = { name: 'Голомт банк', acc: 'MN850015002705141445', holder: 'Сүндарь Энхтөгс' };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function api() { try { var C = window.ARC_CMS; if (C && C.api && String(C.api).indexOf('__') !== 0) return C.api; } catch (e) { } return API_FALLBACK; }
  function bank0() { try { var B = window.ARC_CMS && window.ARC_CMS.data && window.ARC_CMS.data.bank; if (B && B.acc) return B; } catch (e) { } return BANK0; }
  var IC = {
    cal: 'M3 5h18v16H3zM3 10h18M8 3v4M16 3v4', clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2', pin: 'M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
    user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21v-1a7 7 0 0 1 16 0v1', money: 'M3 6h18v12H3zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 9v.01M18 15v.01',
    check: 'M5 12.5l4.5 4.5L19 7.5', back: 'M15 6l-6 6 6 6', x: 'M6 6l12 12M18 6L6 18', arrow: 'M5 12h14M13 6l6 6-6 6', bell: 'M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 20a2 2 0 0 0 4 0'
  };
  function svg(d, s, w) { return '<svg width="' + (s || 18) + '" height="' + (s || 18) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg>'; }
  var CSS = '' +
    '.arcx-bg{position:fixed;inset:0;z-index:10000;display:flex;align-items:center;justify-content:center;padding:24px;background:rgba(20,18,28,.55);opacity:0;transition:opacity .2s ease;font-family:"Google Sans",system-ui,-apple-system,"Segoe UI",sans-serif;-webkit-font-smoothing:antialiased}' +
    '.arcx-bg.on{opacity:1}' +
    'html.arc-tall .arcx-bg{align-items:flex-start;padding-top:var(--evm-top,16px);padding-bottom:0}' +
    '.arcx{position:relative;width:100%;max-width:640px;height:min(88vh,820px);display:flex;flex-direction:column;background:var(--bg,#F2EDE4);color:var(--ink,#2F2C38);border-radius:20px;overflow:hidden;box-shadow:0 24px 70px rgba(0,0,0,.3);transform:translateY(18px) scale(.985);transition:transform .32s cubic-bezier(.22,.61,.36,1)}' +
    'html.arc-tall .arcx{height:var(--evm-h,760px)}' +
    '.arcx-bg.on .arcx{transform:none}' +
    '.arcx-page{position:static;max-width:640px;height:auto;min-height:100vh;min-height:100dvh;margin:0 auto;border-radius:0;box-shadow:none;transform:none}' +
    '.arcx-top{display:flex;align-items:center;gap:12px;padding:14px 18px;background:var(--surface,#fff);border-bottom:1px solid var(--line,#E2D8C8);flex:none}' +
    '.arcx-top b{flex:1;min-width:0;font-size:15.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '.arcx-close{appearance:none;border:1.5px solid var(--line-2,#CFC3AF);background:transparent;color:var(--ink,#2F2C38);border-radius:10px;padding:8px 14px;min-height:40px;font:inherit;font-size:14px;font-weight:700;cursor:pointer;flex:none}' +
    '.arcx-close:hover{border-color:var(--ink,#2F2C38)}' +
    '.arcx-scroll{flex:1;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding:24px 18px 28px}' +
    '.arcx-card{max-width:520px;margin:0 auto;display:flex;flex-direction:column;gap:18px}' +
    '.arcx-steps{display:flex;align-items:flex-start;justify-content:center;gap:0;margin:0 0 4px;padding:0;list-style:none}' +
    '.arcx-steps li{display:flex;flex-direction:column;align-items:center;gap:6px;width:84px;position:relative;font-size:12px;font-weight:700;color:var(--muted,#625D6B)}' +
    '.arcx-steps li+li::before{content:"";position:absolute;top:15px;right:50%;width:84px;height:2px;margin-right:17px;background:var(--line,#E2D8C8);border-radius:2px}' +
    '.arcx-steps li.done+li::before,.arcx-steps li.cur::before{background:var(--brand,#4A3A9C)}' +
    '.arcx-steps i{width:32px;height:32px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:13.5px;font-weight:800;background:var(--surface,#fff);border:2px solid var(--line,#E2D8C8);color:var(--muted,#625D6B);position:relative;z-index:1;transition:background .2s,border-color .2s,color .2s}' +
    '.arcx-steps li.cur{color:var(--ink,#2F2C38)}.arcx-steps li.cur i{background:var(--brand,#4A3A9C);border-color:var(--brand,#4A3A9C);color:var(--on-brand,#fff);box-shadow:0 0 0 5px var(--brand-soft,#ECE7F8)}' +
    '.arcx-steps li.done i{background:var(--brand-soft,#ECE7F8);border-color:var(--brand,#4A3A9C);color:var(--brand,#4A3A9C)}' +
    '.arcx-box{background:var(--surface,#fff);border:1px solid var(--line,#E2D8C8);border-radius:16px;padding:18px}' +
    '.arcx-kick{display:flex;align-items:center;gap:6px;font-size:12.5px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;color:var(--brand,#4A3A9C);margin:0 0 6px}' +
    '.arcx-kick::before{content:"";width:7px;height:7px;border-radius:50%;background:var(--accent,#F9D35A)}' +
    '.arcx-h{margin:0;font-size:24px;line-height:1.2;letter-spacing:-.01em}' +
    '.arcx-lead{margin:8px 0 0;color:var(--muted,#625D6B);font-size:14.5px;line-height:1.5}' +
    '.arcx-facts{display:flex;flex-direction:column;gap:10px;margin:16px 0 0;padding:14px 0 0;border-top:1px dashed var(--line,#E2D8C8)}' +
    '.arcx-fact{display:flex;gap:10px;align-items:flex-start;font-size:14.5px;line-height:1.4}.arcx-fact svg{flex:none;margin-top:1px;color:var(--brand,#4A3A9C)}.arcx-fact span{color:var(--muted,#625D6B);margin-right:4px}' +
    '.arcx-note{margin:0;padding:12px 14px;border-radius:12px;background:var(--soft,#EFE8DC);font-size:14px;line-height:1.5;display:flex;gap:10px}.arcx-note svg{flex:none;margin-top:2px;color:var(--brand,#4A3A9C)}' +
    '.arcx-sel{display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:14px;background:var(--brand-soft,#ECE7F8);border:1px solid var(--brand,#4A3A9C)}' +
    '.arcx-sel div{flex:1;min-width:0}.arcx-sel small{display:block;font-size:12px;font-weight:700;color:var(--brand,#4A3A9C)}.arcx-sel b{display:block;font-size:15px;line-height:1.3}' +
    '.arcx-link{appearance:none;border:0;background:none;padding:6px 2px;color:var(--brand,#4A3A9C);font:inherit;font-size:13.5px;font-weight:700;text-decoration:underline;text-underline-offset:3px;cursor:pointer;flex:none}' +
    '.arcx-f{display:flex;flex-direction:column;gap:7px}' +
    '.arcx-f>label,.arcx-f>.lb{font-size:14.5px;font-weight:700;line-height:1.35}' +
    '.arcx-req{color:#C62828;margin-left:3px}.arcx-o{font-weight:500;color:var(--muted,#625D6B)}' +
    '.arcx-help{font-size:12.5px;color:var(--muted,#625D6B);margin-top:-3px}' +
    '.arcx input[type=text],.arcx input[type=tel],.arcx input[type=email],.arcx textarea{width:100%;box-sizing:border-box;padding:13px 14px;border:1.5px solid var(--line,#E2D8C8);border-radius:12px;background:var(--surface,#fff);color:var(--ink,#2F2C38);font:inherit;font-size:16px;outline:none;transition:border-color .15s,box-shadow .15s}' +
    '.arcx textarea{min-height:88px;resize:vertical}' +
    '.arcx input:focus,.arcx textarea:focus{border-color:var(--brand,#4A3A9C);box-shadow:0 0 0 3px var(--brand-soft,#ECE7F8)}' +
    '.arcx-opts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.arcx-opts.one{grid-template-columns:1fr}' +
    '.arcx-opt{display:flex;align-items:center;gap:10px;padding:12px 14px;min-height:48px;box-sizing:border-box;border:1.5px solid var(--line,#E2D8C8);border-radius:12px;background:var(--surface,#fff);cursor:pointer;transition:border-color .15s,background .15s;font-size:14.5px;font-weight:600;line-height:1.3}' +
    '.arcx-opt input{accent-color:var(--brand,#4A3A9C);width:18px;height:18px;margin:0;flex:none}.arcx-opt span{flex:1}.arcx-opt em{font-style:normal;font-weight:800;white-space:nowrap}' +
    '.arcx-opt:hover{border-color:var(--line-2,#CFC3AF)}.arcx-opt.on{border-color:var(--brand,#4A3A9C);background:var(--brand-soft,#ECE7F8)}' +
    '.arcx-oth{grid-column:1/-1}' +
    '.arcx-f.bad input[type=text],.arcx-f.bad input[type=tel],.arcx-f.bad input[type=email],.arcx-f.bad textarea,.arcx-f.bad .arcx-opt{border-color:#C62828}' +
    '.arcx-fe{font-size:13px;font-weight:700;color:#C62828}' +
    '.arcx-err{margin:0;padding:11px 14px;border-radius:12px;background:#FBE7E5;color:#B3261E;font-size:14px;font-weight:600}' +
    '.arcx-foot{display:flex;gap:10px;align-items:stretch;padding:14px 18px calc(14px + env(safe-area-inset-bottom));background:var(--surface,#fff);border-top:1px solid var(--line,#E2D8C8);flex:none}' +
    '.arcx-foot>div{max-width:520px;width:100%;margin:0 auto;display:flex;gap:10px}' +
    '.arcx-btn{appearance:none;border:0;flex:1;min-height:52px;border-radius:14px;background:var(--brand,#4A3A9C);color:var(--on-brand,#fff);font:inherit;font-weight:800;font-size:16px;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;padding:0 18px;transition:transform .12s,opacity .15s}' +
    '.arcx-btn:active{transform:scale(.985)}.arcx-btn:disabled{opacity:.6;cursor:default}' +
    '.arcx-btn.ghost{flex:none;background:transparent;color:var(--ink,#2F2C38);border:1.5px solid var(--line-2,#CFC3AF)}' +
    '.arcx-ok{display:flex;flex-direction:column;align-items:center;text-align:center;gap:8px;padding:6px 0 2px}.arcx-ok.sm{display:grid;grid-template-columns:auto 1fr;align-items:center;text-align:left;gap:2px 12px}.arcx-ok.sm i{width:44px;height:44px;grid-row:span 2}.arcx-ok.sm i svg{width:22px;height:22px}.arcx-ok.sm b{font-size:17px}' +
    '.arcx-ok i{width:60px;height:60px;border-radius:50%;background:#E3F4EA;color:#1F7A4D;display:grid;place-items:center;animation:arcxPop .45s cubic-bezier(.34,1.56,.64,1) both}' +
    '.arcx-ok b{font-size:21px;line-height:1.25}.arcx-ok small{color:var(--muted,#625D6B);font-size:13px;font-weight:800;letter-spacing:.04em}' +
    '.arcx-sec{margin:4px 0 -6px;font-size:13px;font-weight:800;letter-spacing:.05em;text-transform:uppercase;color:var(--muted,#625D6B)}' +
    '.arcx-pm{display:grid;grid-template-columns:1fr 1fr;gap:8px}.arcx-pm button{font:inherit;color:inherit;text-align:left;cursor:pointer;border:1.5px solid var(--line,#E2D8C8);background:var(--surface,#fff);border-radius:12px;padding:11px 13px;display:flex;flex-direction:column;gap:2px;min-height:56px}.arcx-pm button.on{border-color:var(--brand,#4A3A9C);box-shadow:0 0 0 3px var(--brand-soft,#ECE7F8)}' +
    '.arcx [hidden]{display:none!important}' +
    '.arcx-img{display:block;width:100%;height:auto;border-radius:16px;border:1px solid var(--line,#E2D8C8)}.arcx-notes{margin:0;padding:14px 16px 14px 34px;border-radius:12px;background:var(--soft,#EFE8DC);font-size:14px;line-height:1.5;display:grid;gap:6px}' +
    '.arcx-rest{margin:0;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;border-radius:12px;background:var(--brand-soft,#ECE7F8);font-size:13.5px;font-weight:600}.arcx-rest button{font:inherit;font-weight:800;color:var(--brand,#4A3A9C);background:none;border:0;padding:4px 2px;cursor:pointer;text-decoration:underline}' +
    '.arcx-qp{display:flex;flex-direction:column;gap:12px}.arcx-qwait,.arcx-qst{display:flex;align-items:center;gap:10px;font-size:14px;color:var(--muted,#625D6B);font-weight:600}.arcx-qwait{padding:18px;justify-content:center}' +
    '.arcx-spin.dark{border-color:var(--line,#E2D8C8);border-top-color:var(--brand,#4A3A9C)}' +
    '.arcx-qamt{display:flex;justify-content:space-between;align-items:baseline;padding:12px 14px;border-radius:12px;background:var(--brand-soft,#ECE7F8)}.arcx-qamt span{font-size:14px;font-weight:700;color:var(--muted,#625D6B)}.arcx-qamt b{font-size:22px;font-weight:800;color:var(--brand,#4A3A9C)}' +
    '.arcx-qr{margin:0;display:flex;flex-direction:column;align-items:center;gap:8px}.arcx-qr img{width:220px;height:220px;max-width:100%;border-radius:12px;background:#fff;padding:8px;border:1px solid var(--line,#E2D8C8)}.arcx-qr figcaption{font-size:13.5px;color:var(--muted,#625D6B);font-weight:600}' +
    '.arcx-qh{margin:0;font-size:14px;font-weight:800}.arcx-apps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.arcx-app{display:flex;flex-direction:column;align-items:center;gap:6px;padding:10px 6px;border:1.5px solid var(--line,#E2D8C8);border-radius:12px;background:var(--surface,#fff);text-decoration:none;color:var(--ink,#2F2C38);font-size:12px;font-weight:700;text-align:center;line-height:1.25;min-height:84px}.arcx-app:active{border-color:var(--brand,#4A3A9C)}.arcx-app img,.arcx-app i{width:40px;height:40px;border-radius:10px;object-fit:contain;background:var(--soft,#EFE8DC)}' +
    '.arcx-more summary{cursor:pointer;font-size:14px;font-weight:700;color:var(--brand,#4A3A9C);padding:6px 0}.arcx-more[open] summary{margin-bottom:10px}.arcx-paid small{text-transform:none;letter-spacing:0}' +
    '.arcx-pm div.on{border-color:var(--brand,#4A3A9C);box-shadow:0 0 0 3px var(--brand-soft,#ECE7F8)}.arcx-pm div.off{opacity:.55}.arcx-pm b{font-size:15px}.arcx-pm small{font-size:12px;color:var(--muted,#625D6B);font-weight:700}' +
    '.arcx-bank{border:1px solid var(--line,#E2D8C8);background:var(--surface,#fff);border-radius:14px;overflow:hidden}' +
    '.arcx-row{display:flex;align-items:center;gap:10px;padding:12px 14px;border-top:1px solid var(--line,#E2D8C8)}.arcx-row:first-child{border-top:0}' +
    '.arcx-row span{font-size:13px;color:var(--muted,#625D6B);width:110px;flex:none}.arcx-row b{flex:1;min-width:0;overflow-wrap:anywhere;font-variant-numeric:tabular-nums}.arcx-row.amt b{font-size:21px}' +
    '.arcx-cp{appearance:none;border:1px solid var(--line,#E2D8C8);background:var(--bg,#F2EDE4);color:var(--ink,#2F2C38);border-radius:9px;padding:6px 11px;font:inherit;font-size:12.5px;font-weight:800;cursor:pointer;flex:none}.arcx-cp.ok{color:#1F7A4D;border-color:#1F7A4D}' +
    '.arcx-spin{width:18px;height:18px;border:2.5px solid currentColor;border-right-color:transparent;border-radius:50%;animation:arcxSp .8s linear infinite}' +
    '.arcx-hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}' +
    'html:has(.arcx-bg),html:has(.arcx-bg) body{overflow:hidden}' +
    '.arcx-anim{animation:arcxIn .32s cubic-bezier(.2,.75,.2,1) both}' +
    '@keyframes arcxSp{to{transform:rotate(360deg)}}@keyframes arcxPop{from{transform:scale(.4);opacity:0}}@keyframes arcxIn{from{opacity:0;transform:translateY(10px)}}' +
    '@media (max-width:640px){.arcx-bg{padding:0;align-items:flex-end}.arcx{max-width:none;height:100%;height:100dvh;border-radius:0}.arcx-scroll{padding:18px 16px 24px}.arcx-steps li{width:76px}.arcx-steps li+li::before{width:76px}.arcx-h{font-size:22px}.arcx-foot{padding:12px 16px calc(12px + env(safe-area-inset-bottom))}}' +
    'html.arc-tall .arcx-bg{padding:0 16px}html.arc-tall .arcx{height:var(--evm-h,760px);border-radius:20px}' +
    '@media (max-width:420px){.arcx-opts{grid-template-columns:1fr}.arcx-row{flex-wrap:wrap;row-gap:2px}.arcx-row span{width:100%}}' +
    '@media (prefers-reduced-motion:reduce){.arcx-bg,.arcx{transition:none}.arcx-anim,.arcx-ok i{animation:none}}' +
    '/* arcx look 2026-12 */.arcx-top{padding:18px 20px;border-bottom:0;color:#FFFFFF;background:radial-gradient(ellipse 46% 220% at 100% 0%,rgba(64,190,214,.78) 0%,rgba(64,190,214,0) 62%),radial-gradient(ellipse 42% 200% at 62% 130%,rgba(74,118,230,.80) 0%,rgba(74,118,230,0) 64%),linear-gradient(115deg,#271E72 0%,#3F33A0 45%,#3E58BE 100%)}.arcx-top b{font-size:18px;letter-spacing:-.01em;color:#FFFFFF}.arcx-close{border-color:rgba(255,255,255,.55);color:#FFFFFF;border-radius:999px;padding:8px 18px;transition:background .15s,color .15s}.arcx-close:hover{background:#FFFFFF;color:#17151F;border-color:#FFFFFF}.arcx-scroll{padding:30px 20px 32px}.arcx-card{gap:22px}.arcx-steps li{width:104px;font-size:13.5px;gap:8px}.arcx-steps li+li::before{width:104px;top:19px;margin-right:21px;height:3px}.arcx-steps i{width:40px;height:40px;font-size:15.5px}.arcx-steps li.cur i{background:#17151F;border-color:#17151F;color:#FFFFFF;box-shadow:0 0 0 6px rgba(249,211,90,.55)}.arcx-steps li.done i{background:var(--brand,#4A3A9C);border-color:var(--brand,#4A3A9C);color:#FFFFFF}.arcx-box{border:0;border-radius:22px;padding:26px;box-shadow:0 14px 40px rgba(18,16,25,.08)}.arcx-kick{font-size:13px}.arcx-h{font-size:30px;letter-spacing:-.03em}.arcx-lead{font-size:16px}.arcx-facts{gap:14px;margin-top:20px;padding-top:18px}.arcx-fact{font-size:16.5px}.arcx-fact svg{width:22px;height:22px}.arcx-f{gap:9px}.arcx-f>label,.arcx-f>.lb{font-size:16px}.arcx-help{font-size:13.5px}.arcx input[type=text],.arcx input[type=tel],.arcx input[type=email],.arcx textarea{padding:16px 16px;border-radius:14px;font-size:17px}.arcx input:focus,.arcx textarea:focus{border-color:#17151F;box-shadow:0 0 0 4px rgba(249,211,90,.55)}.arcx-opts{gap:10px}.arcx-opt{min-height:58px;padding:14px 16px;border-radius:14px;font-size:16px;transition:border-color .15s,background .15s,transform .15s}.arcx-opt:hover{transform:translateY(-1px)}.arcx-opt.on{border-color:#17151F;background:var(--brand-soft,#ECE7F8)}.arcx-opt input{accent-color:#17151F;width:20px;height:20px}.arcx-foot{padding:16px 20px calc(16px + env(safe-area-inset-bottom))}.arcx-btn{min-height:60px;border-radius:16px;font-size:17.5px;background:#17151F;color:#FFFFFF;box-shadow:0 10px 24px rgba(18,16,25,.22);transition:transform .15s,opacity .15s,background .15s,box-shadow .2s}.arcx-btn:hover:not(:disabled){background:var(--brand,#4A3A9C);transform:translateY(-2px);box-shadow:0 14px 30px rgba(74,58,156,.34)}.arcx-btn svg{transition:transform .2s}.arcx-btn:hover:not(:disabled) svg{transform:translateX(4px)}.arcx-btn.ghost{box-shadow:none;background:transparent;color:var(--ink,#2F2C38)}.arcx-btn.ghost:hover:not(:disabled){background:var(--soft,#F6F3FC);color:var(--ink,#2F2C38);box-shadow:none}.arcx-note,.arcx-notes{font-size:15px}.arcx-qamt{padding:16px 18px;border-radius:16px}.arcx-qamt b{font-size:30px;letter-spacing:-.02em;color:var(--ink,#2F2C38)}.arcx-qr img{width:240px;height:240px;border-radius:16px}.arcx-app{border-radius:14px;transition:transform .15s,border-color .15s}.arcx-app:hover{transform:translateY(-2px);border-color:#17151F}.arcx-row.amt b{font-size:26px}.arcx-ok i{width:72px;height:72px}.arcx-ok b{font-size:24px}@media (max-width:640px){.arcx-scroll{padding:22px 16px 26px}.arcx-steps li{width:92px}.arcx-steps li+li::before{width:92px}.arcx-h{font-size:25px}.arcx-box{padding:20px}.arcx-btn{min-height:56px;font-size:16px;padding:0 14px;white-space:nowrap}.arcx-btn.ghost{padding:0 14px}}@media (prefers-reduced-motion:reduce){.arcx-btn,.arcx-opt,.arcx-app,.arcx-btn svg{transition:none}.arcx-btn:hover:not(:disabled),.arcx-opt:hover,.arcx-app:hover{transform:none}}';
  var VARS = ['--bg', '--surface', '--ink', '--muted', '--faint', '--line', '--line-2', '--soft', '--brand', '--brand-soft', '--on-brand', '--accent'];
  function parseQ(l) {
    if (l && typeof l === 'object') return l;
    l = String(l || '').trim(); var req = /^\*/.test(l); l = l.replace(/^\*\s*/, '');
    var m = l.match(/^(.*?)\s*\[(нэг|олон)(?:\s*сонголт)?\]\s*:?\s*(.*)$/i);
    if (!m) return { q: l, type: /\[урт\]\s*$/i.test(l) ? 'long' : 'text', req: req, opts: [], other: '' , qq: l.replace(/\s*\[урт\]\s*$/i, '') };
    var other = '', opts = m[3].split(/\s+\/\s+/).filter(Boolean).filter(function (o) { if (/(\.\.\.|…)$/.test(o)) { other = o.replace(/(\.\.\.|…)$/, '').trim() || 'Бусад'; return false; } return true; });
    return { q: m[1], type: /^нэг/i.test(m[2]) ? 'one' : 'many', req: req, opts: opts, other: other };
  }
  function open(cfg) {
    cfg = cfg || {};
    if (!document.getElementById('arcx-css')) { var st = document.createElement('style'); st.id = 'arcx-css'; st.textContent = CSS; document.head.appendChild(st); }
    var old = document.querySelector('.arcx-bg'); if (old) old.remove();
    var pageMode = !!cfg.mount;
    try {
      var de = document.documentElement, scr = (window.screen && window.screen.availHeight) || 900;
      if (!pageMode && window.innerHeight > scr * 1.15) {
        de.classList.add('arc-tall');
        if (typeof cfg.y === 'number') { var H = Math.min(760, Math.round(scr * 0.8)); de.style.setProperty('--evm-h', H + 'px'); de.style.setProperty('--evm-top', Math.round(Math.max(16, Math.min(window.innerHeight - H - 16, cfg.y - H / 2))) + 'px'); }
      }
    } catch (e) { }
    var bg = null, box = document.createElement('div');
    box.className = 'arcx' + (pageMode ? ' arcx-page' : ''); box.setAttribute('role', pageMode ? 'region' : 'dialog'); if (!pageMode) box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', 'Бүртгүүлэх: ' + (cfg.title || ''));
    var srcEl = document.querySelector('.site') || document.documentElement, cs = getComputedStyle(srcEl);
    VARS.forEach(function (v) { var x = cs.getPropertyValue(v); if (x && x.trim()) box.style.setProperty(v, x.trim()); });
    if (pageMode) { cfg.mount.innerHTML = ''; cfg.mount.appendChild(box); }
    else {
      bg = document.createElement('div'); bg.className = 'arcx-bg'; bg.appendChild(box); document.body.appendChild(bg);
      bg.addEventListener('click', function (e) { if (e.target === bg) close(); });
      requestAnimationFrame(function () { requestAnimationFrame(function () { bg.classList.add('on'); }); });
    }
    var last = document.activeElement;
    if (!pageMode && !window.__arcxGuard) {
      window.__arcxGuard = true;
      var can = function (el, dy) { return el && el.scrollHeight > el.clientHeight + 1 && (dy < 0 ? el.scrollTop > 0 : el.scrollTop + el.clientHeight < el.scrollHeight - 1); };
      var guard = function (e, dy) { var b = document.querySelector('.arcx-bg'); if (!b) return; var sc = e.target && e.target.closest ? e.target.closest('.arcx-scroll') : null; if (!sc || !b.contains(sc) || !can(sc, dy)) { if (e.cancelable) e.preventDefault(); } };
      document.addEventListener('wheel', function (e) { guard(e, e.deltaY); }, { passive: false });
      var ty = 0;
      document.addEventListener('touchstart', function (e) { ty = e.touches && e.touches[0] ? e.touches[0].clientY : 0; }, { passive: true });
      document.addEventListener('touchmove', function (e) { var y = e.touches && e.touches[0] ? e.touches[0].clientY : 0; guard(e, ty - y); }, { passive: false });
    }
    function key(e) { if (e.key === 'Escape' && !pageMode) { e.stopPropagation(); e.preventDefault(); close(); } }
    document.addEventListener('keydown', key, true);
    function close(done) {
      qpStop();
      document.removeEventListener('keydown', key, true);
      if (pageMode) { if (cfg.onClose) cfg.onClose(done); return; }
      bg.classList.remove('on'); setTimeout(function () { bg.remove(); }, 220);
      try { if (last && last.focus) last.focus({ preventScroll: true }); } catch (e) { }
      if (cfg.onClose) cfg.onClose(done);
    }
    var prices = (cfg.prices || []).filter(function (p) { return p && p.v; }), sel = prices.length ? prices[0].k : '';
    var QS = (cfg.questions || []).map(parseQ), wait = !!cfg.wait, payLater = !!cfg.payLater;
    var online = /онлайн|zoom/i.test([cfg.when, cfg.place, cfg.time, cfg.title].join(' '));
    var vals = { n: '', p: '', m: '' }, ansV = {};
    /* Дундаас нь хаясан бүртгэлийг энэ төхөөрөмж дээр 30 хоног санана */
    var DK = 'arcx-d-' + (cfg.id || 'x'), ME = 'arcx-me', restored = false;
    function rd(k) { try { var o = JSON.parse(localStorage.getItem(k) || 'null'); if (o && o.t && Date.now() - o.t < 30 * 864e5) return o; } catch (e) { } return null; }
    function wr(k, o) { try { o.t = Date.now(); localStorage.setItem(k, JSON.stringify(o)); } catch (e) { } }
    function rm(k) { try { localStorage.removeItem(k); } catch (e) { } }
    (function () {
      var me = rd(ME), d = rd(DK);
      if (me) { vals.n = me.n || ''; vals.p = me.p || ''; vals.m = me.m || ''; }
      if (d) { if (d.a) ansV = d.a; if (d.s && prices.some(function (p) { return p.k === d.s; })) sel = d.s; }
      restored = !!(vals.n || vals.p || vals.m || Object.keys(ansV).some(function (k) { var v = ansV[k]; return v && v.length; }));
    })();
    function persist() { if (vals.n || vals.p || vals.m) wr(ME, { n: vals.n, p: vals.p, m: vals.m }); wr(DK, { a: ansV, s: sel }); }
    function amountOf(k) { return ((prices.filter(function (p) { return p.k === k; })[0] || prices[0] || {}).v) || ''; }
    function steps(n) {
      var L = ['Сонголт', 'Мэдээлэл', payLater ? 'Илгээх' : 'Төлбөр'];
      if (cfg.request) { L = ['Мэдээлэл', 'Илгээсэн']; n = n - 1; }
      return '<ol class="arcx-steps" aria-label="Алхам ' + n + '/' + L.length + '">' + L.map(function (t, i) { var k = i + 1, c = k < n ? 'done' : (k === n ? 'cur' : ''); return '<li class="' + c + '"' + (k === n ? ' aria-current="step"' : '') + '><i>' + (k < n ? svg(IC.check, 15, 3) : k) + '</i>' + t + '</li>'; }).join('') + '</ol>';
    }
    function shell(n, body, foot) {
      box.innerHTML = '<div class="arcx-top"><b>' + esc(cfg.title || 'Бүртгэл') + '</b><button type="button" class="arcx-close" data-x>' + (pageMode ? 'Буцах' : 'Хаах') + '</button></div>' +
        '<div class="arcx-scroll"><div class="arcx-card arcx-anim">' + steps(n) + body + '</div></div>' + (foot ? '<div class="arcx-foot"><div>' + foot + '</div></div>' : '');
      box.querySelector('[data-x]').addEventListener('click', function () { close(false); });
      var sc = box.querySelector('.arcx-scroll'); if (sc) sc.scrollTop = 0;
    }
    function fact(ic, k, v) { return v ? '<div class="arcx-fact">' + svg(ic, 18) + '<div><span>' + k + ':</span>' + esc(v) + '</div></div>' : ''; }
    /* ---------- 1. Сонголт ---------- */
    function step1() {
      var b = '<div class="arcx-box"><p class="arcx-kick">' + esc(cfg.kicker || (wait ? 'Хүлээлгийн жагсаалт' : 'Элсэлт сонгох')) + '</p><h2 class="arcx-h">' + esc(cfg.title || '') + '</h2>' + (cfg.lead ? '<p class="arcx-lead">' + esc(cfg.lead) + '</p>' : '');
      var F = fact(IC.cal, 'Хугацаа', cfg.when) + fact(IC.clock, 'Цаг', cfg.time) + fact(IC.pin, 'Байршил', cfg.place) + fact(IC.user, 'Хэнд', cfg.who) + (prices.length === 1 ? fact(IC.money, prices[0].k || 'Төлбөр', prices[0].v) : '');
      if (F) b += '<div class="arcx-facts">' + F + '</div>';
      b += '</div>';
      if (cfg.image) b += '<img class="arcx-img" src="' + esc(cfg.image) + '" alt="' + esc(cfg.imageAlt || '') + '" loading="lazy">';
      if (cfg.notes && cfg.notes.length) b += '<ul class="arcx-notes">' + cfg.notes.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') + '</ul>';
      if (prices.length > 1) b += '<div class="arcx-f" data-f="o"><div class="lb">Төлбөрийн сонголт<span class="arcx-req" aria-hidden="true">*</span></div><div class="arcx-opts one" role="radiogroup">' + prices.map(function (p) { return '<label class="arcx-opt' + (p.k === sel ? ' on' : '') + '"><input type="radio" name="arcx-o" value="' + esc(p.k) + '"' + (p.k === sel ? ' checked' : '') + '><span>' + esc(p.k) + '</span><em>' + esc(p.v) + '</em></label>'; }).join('') + '</div></div>';
      if (cfg.priceNote && !wait && !payLater) b += '<p class="arcx-note">' + svg(IC.clock, 18) + '<span>' + esc(cfg.priceNote) + '</span></p>';
      if (wait && cfg.announce) b += '<p class="arcx-note">' + svg(IC.bell, 18) + '<span>' + (/зарлагд/i.test(cfg.announce) ? 'Сургалт <b>' + esc(cfg.announce) + '</b>. Бүртгүүлбэл зарлагдахад таны утас, и-мэйлээр хамгийн түрүүнд мэдэгдэнэ.' : '<b>' + esc(cfg.announce) + '.</b> Хүлээлгийн жагсаалтад бүртгүүлбэл суудал гарахад хамгийн түрүүнд мэдэгдэнэ.') + '</span></p>';
      else if (wait) b += '<p class="arcx-note">' + svg(IC.bell, 18) + '<span>Одоогоор нээлттэй анги алга. Хүлээлгийн жагсаалтад бүртгүүлбэл дараагийн элсэлт зарлагдахад <b>хамгийн түрүүнд</b> мэдэгдэнэ.</span></p>';
      else if (payLater && cfg.notes && cfg.notes.length) b += '<p class="arcx-note">' + svg(IC.bell, 18) + '<span><b>Одоо төлбөр төлөхгүй.</b> Эхлээд бүртгүүлнэ. Бид эргэн холбогдож цагийг баталгаажуулсны дараа төлбөрөө төлнө.</span></p>';
      else if (payLater) b += '<p class="arcx-note">' + svg(IC.bell, 18) + '<span>Мэдээллээ үлдээгээрэй. Бид <b>2-3 хоногт</b> холбогдож танилцах уулзалт товлоно. Гэрээ байгуулсны дараа төлбөрөө төлнө.</span></p>';
      shell(1, b, '<button type="button" class="arcx-btn" data-next>' + (wait ? 'Хүлээлгийн жагсаалтад бүртгүүлэх' : 'Үргэлжлүүлэх') + svg(IC.arrow, 18, 2.4) + '</button>');
      [].forEach.call(box.querySelectorAll('input[name="arcx-o"]'), function (r) { r.addEventListener('change', function () { sel = r.value; persist(); [].forEach.call(box.querySelectorAll('.arcx-opt'), function (o) { o.classList.toggle('on', o.querySelector('input').checked); }); }); });
      box.querySelector('[data-next]').addEventListener('click', step2);
      setTimeout(function () { var x = box.querySelector('[data-next]'); if (x && window.innerWidth > 760) x.focus({ preventScroll: true }); }, 60);
    }
    /* ---------- 2. Мэдээлэл ---------- */
    function step2() {
      var star = '<span class="arcx-req" aria-hidden="true">*</span>';
      function grp(name, q) {
        var t = q.type === 'many' ? 'checkbox' : 'radio', long = q.opts.some(function (o) { return o.length > 22; }) || q.opts.length < 2;
        var cur = ansV[name] || [];
        return '<div class="arcx-opts' + (long ? ' one' : '') + '" role="' + (t === 'radio' ? 'radiogroup' : 'group') + '">' + q.opts.map(function (o) { var on = cur.indexOf(o) >= 0; return '<label class="arcx-opt' + (on ? ' on' : '') + '"><input type="' + t + '" name="' + name + '" value="' + esc(o) + '"' + (on ? ' checked' : '') + '><span>' + esc(o) + '</span></label>'; }).join('') +
          (q.other ? '<label class="arcx-opt"><input type="' + t + '" name="' + name + '" value="__other"><span>' + esc(q.other) + '</span></label><input type="text" class="arcx-oth" data-for="' + name + '" placeholder="Бичнэ үү" hidden>' : '') + '</div>';
      }
      var b = cfg.request ? '' : '<div class="arcx-sel"><div><small>' + (wait ? 'Хүлээлгийн жагсаалт' : 'Сонгосон') + '</small><b>' + esc(cfg.title || '') + (sel && prices.length > 1 ? ' · ' + esc(sel) : '') + '</b></div><button type="button" class="arcx-link" data-back>Солих</button></div>';
      if (restored) b += '<p class="arcx-rest"><span>Өмнө бөглөсөн мэдээллийг сэргээлээ.</span><button type="button" data-clr>Арилгах</button></p>';
      b += '<form class="arcx-card" style="gap:18px" novalidate id="arcx-f">';
      var C = '';
      C += '<div class="arcx-f" data-f="n"><label for="arcx-n">' + esc(cfg.nameLabel || 'Овог, нэр') + star + '</label><input type="text" id="arcx-n" autocomplete="name" placeholder="Жишээ нь: Б.Солонго" value="' + esc(vals.n) + '"></div>';
      C += '<div class="arcx-f" data-f="p"><label for="arcx-p">Утасны дугаар' + star + '</label><div class="arcx-help">' + (cfg.request ? 'Бид энэ дугаараар холбогдоно' : 'Бүртгэлийн мэдээлэл энэ дугаарт очно') + '</div><input type="tel" id="arcx-p" inputmode="tel" autocomplete="tel" placeholder="Жишээ нь: 9911 2233" value="' + esc(vals.p) + '"></div>';
      C += '<div class="arcx-f" data-f="m"><label for="arcx-m">И-мэйл хаяг' + star + '</label>' + (online ? '<div class="arcx-help">Zoom холбоос энэ хаягаар очно</div>' : '') + '<input type="email" id="arcx-m" autocomplete="email" inputmode="email" placeholder="Жишээ нь: name@gmail.com" value="' + esc(vals.m) + '"></div>';
      function qh(q, i) {
        var nm = 'arcx-q' + i, lab = esc(q.qq || q.q) + (q.req ? star : ' <span class="arcx-o">(заавал биш)</span>') + (q.type === 'many' ? ' <span class="arcx-o">· олныг сонгож болно</span>' : '');
        b += '<div class="arcx-f" data-f="q' + i + '">' + (q.type === 'text' || q.type === 'long' ? '<label for="' + nm + '">' + lab + '</label>' : '<div class="lb">' + lab + '</div>');
        if (q.type === 'text') b += '<input type="text" id="' + nm + '" value="' + esc(ansV[nm] || '') + '">';
        else if (q.type === 'long') b += '<textarea id="' + nm + '">' + esc(ansV[nm] || '') + '</textarea>';
        else b += grp(nm, q);
        b += '</div>';
      }
      if (cfg.request) { b += '<p class="arcx-sec">Байгууллага</p>'; QS.forEach(function (q, i) { if (!q.after) qh(q, i); }); b += '<p class="arcx-sec">Холбогдох хүн</p>' + C; QS.forEach(function (q, i) { if (q.after) qh(q, i); }); }
      else { b += C; QS.forEach(qh); }
      b += '<div class="arcx-hp" aria-hidden="true"><input type="text" id="arcx-w" tabindex="-1" autocomplete="off"></div><p class="arcx-err" id="arcx-e" hidden></p></form>';
      var a = amountOf(sel);
      shell(2, b, (cfg.request ? '' : '<button type="button" class="arcx-btn ghost" data-back>' + svg(IC.back, 18, 2.4) + 'Буцах</button>') + '<button type="submit" form="arcx-f" class="arcx-btn" id="arcx-go"></button>');
      var go = box.querySelector('#arcx-go');
      function lbl() { go.textContent = cfg.request ? 'Хүсэлт илгээх' : wait ? 'Жагсаалтад нэмэх' : (payLater ? 'Илгээх' : (a && !payLater ? 'Бүртгүүлэх · ' + a : 'Бүртгүүлэх')); }
      lbl();
      [].forEach.call(box.querySelectorAll('[data-back]'), function (x) { x.addEventListener('click', function () { keep(); step1(); }); });
      var $ = function (id) { return box.querySelector('#' + id); };
      function clr(f) { if (!f) return; f.classList.remove('bad'); var m = f.querySelector('.arcx-fe'); if (m) m.remove(); }
      function flag(f, msg) { f.classList.add('bad'); if (!f.querySelector('.arcx-fe')) { var m = document.createElement('small'); m.className = 'arcx-fe'; m.textContent = msg; f.appendChild(m); } }
      [].forEach.call(box.querySelectorAll('.arcx-opts input'), function (r) { r.addEventListener('change', function () {
        var g = r.closest('.arcx-opts');
        [].forEach.call(g.querySelectorAll('.arcx-opt'), function (o) { o.classList.toggle('on', o.querySelector('input').checked); });
        var oth = g.querySelector('.arcx-oth'); if (oth) { var on = !!g.querySelector('input[value="__other"]:checked'); oth.hidden = !on; if (on && r.value === '__other') oth.focus(); }
        clr(r.closest('.arcx-f'));
      }); });
      [].forEach.call(box.querySelectorAll('.arcx-f input[type=text],.arcx-f input[type=tel],.arcx-f input[type=email],.arcx-f textarea'), function (x) { x.addEventListener('input', function () { clr(x.closest('.arcx-f')); }); });
      function ans(i, q) {
        var nm = 'arcx-q' + i;
        if (q.type === 'text' || q.type === 'long') return ($(nm).value || '').trim();
        return [].map.call(box.querySelectorAll('input[name="' + nm + '"]:checked'), function (x) { if (x.value !== '__other') return x.value; var t = (box.querySelector('.arcx-oth[data-for="' + nm + '"]').value || '').trim(); return t ? q.other + ': ' + t : ''; }).filter(Boolean).join(', ');
      }
      function keep() {
        if (!$('arcx-n') || !document.body.contains($('arcx-n'))) return;
        vals.n = $('arcx-n').value; vals.p = $('arcx-p').value; vals.m = $('arcx-m').value;
        QS.forEach(function (q, i) { var nm = 'arcx-q' + i; if (q.type === 'text' || q.type === 'long') ansV[nm] = $(nm).value; else { ansV[nm] = [].map.call(box.querySelectorAll('input[name="' + nm + '"]:checked'), function (x) { return x.value; }); var o = box.querySelector('.arcx-oth[data-for="' + nm + '"]'); if (o) ansV[nm + '_o'] = o.value; } });
        persist();
      }
      QS.forEach(function (q, i) {
        var nm = 'arcx-q' + i, cur = ansV[nm] || [], oi = box.querySelector('input[name="' + nm + '"][value="__other"]'), o = box.querySelector('.arcx-oth[data-for="' + nm + '"]');
        if (oi && cur.indexOf && cur.indexOf('__other') >= 0) { oi.checked = true; oi.closest('.arcx-opt').classList.add('on'); if (o) { o.hidden = false; o.value = ansV[nm + '_o'] || ''; } }
      });
      var kt = null; $('arcx-f').addEventListener('input', function () { clearTimeout(kt); kt = setTimeout(keep, 300); }); $('arcx-f').addEventListener('change', function () { keep(); });
      var clb = box.querySelector('[data-clr]'); if (clb) clb.addEventListener('click', function () { rm(DK); rm(ME); vals = { n: '', p: '', m: '' }; ansV = {}; restored = false; step2(); });
      setTimeout(function () { var n = $('arcx-n'); if (n && window.innerWidth > 760 && !n.value) n.focus({ preventScroll: true }); }, 120);
      $('arcx-f').addEventListener('submit', function (e) {
        e.preventDefault();
        var er = $('arcx-e'); er.hidden = true;
        var name = $('arcx-n').value.trim(), phone = $('arcx-p').value.trim(), em = $('arcx-m').value.trim(), first = null;
        function chk(k, ok, msg) { var f = box.querySelector('[data-f="' + k + '"]'); clr(f); if (!ok) { flag(f, msg); if (!first) first = f; } }
        chk('n', name.length >= 2, 'Овог, нэрээ бичнэ үү');
        /* phone: 8 digits, or +976 and 8 digits, or another country written with its + code */
        var pd = phone.replace(/\D/g, ''), plus = /^\s*\+/.test(phone), mn976 = pd.indexOf('976') === 0, pOk = !/[^\d\s()+.\-]/.test(phone) && (plus ? (mn976 ? pd.length === 11 : pd.length >= 9 && pd.length <= 15) : (pd.length === 8 || (pd.length === 11 && mn976)));
        chk('p', pOk, mn976 && (plus || pd.length !== 8) ? '976-ийн дараа 8 оронтой дугаар бичнэ үү' : 'Утасны дугаар 8 оронтой байна. Гадаад дугаар бол улсын кодтой нь (+...) бичнэ үү');
        /* e-mail: well formed, and the usual slips (.con, gmial.com ...) are caught with a suggestion */
        var eml = em.toLowerCase(), eMsg = '';
        if (!/^[a-z0-9._%+\-]+@[a-z0-9\-]+(\.[a-z0-9\-]+)+$/.test(eml) || /\.\./.test(eml) || /^\.|\.@/.test(eml)) eMsg = 'И-мэйл хаягаа зөв бичнэ үү';
        else {
          var edom = eml.split('@')[1], etld = edom.split('.').pop(), ehost = edom.slice(0, edom.length - etld.length - 1);
          var TLDFIX = { con: 'com', cim: 'com', vom: 'com', xom: 'com', cpm: 'com', comm: 'com', coom: 'com', cmo: 'com', ocm: 'com', om: 'com', cm: 'com', 'co m': 'com', nte: 'net', ne: 'net', met: 'net', ogr: 'org', orgg: 'org', mnn: 'mn', nm: 'mn' };
          var DOMFIX = { 'gmial.com': 'gmail.com', 'gmai.com': 'gmail.com', 'gamil.com': 'gmail.com', 'gmal.com': 'gmail.com', 'gmil.com': 'gmail.com', 'gnail.com': 'gmail.com', 'gmaill.com': 'gmail.com', 'gmail.co': 'gmail.com', 'gmail.mn': 'gmail.com', 'gmaul.com': 'gmail.com', 'gmali.com': 'gmail.com', 'gmeil.com': 'gmail.com', 'yaho.com': 'yahoo.com', 'yahooo.com': 'yahoo.com', 'yhoo.com': 'yahoo.com', 'yahho.com': 'yahoo.com', 'hotmial.com': 'hotmail.com', 'hotmai.com': 'hotmail.com', 'hotmal.com': 'hotmail.com', 'outlok.com': 'outlook.com', 'outloo.com': 'outlook.com', 'iclod.com': 'icloud.com', 'icoud.com': 'icloud.com', 'icloud.co': 'icloud.com' };
          var efix = DOMFIX[edom] || (TLDFIX[etld] ? ehost + '.' + TLDFIX[etld] : '');
          if (efix && DOMFIX[efix]) efix = DOMFIX[efix];
          if (efix) eMsg = 'И-мэйл хаяг буруу бичигдсэн байна. "' + edom + '" биш "' + efix + '" байх ёстой юу?';
          else if (etld.length < 2 || /\d/.test(etld)) eMsg = 'И-мэйл хаягаа зөв бичнэ үү';
        }
        chk('m', !eMsg, eMsg || 'И-мэйл хаягаа зөв бичнэ үү');
        var A = QS.map(function (q, i) { var v = ans(i, q); if (q.req) chk('q' + i, !!v, q.type === 'text' || q.type === 'long' ? 'Энэ асуултад хариулна уу' : 'Сонголтоо хийнэ үү'); return { q: q.qq || q.q, a: v }; });
        if (first) { var fi = first.querySelector('input:not([hidden]),textarea'); try { first.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (x) { } if (fi) setTimeout(function () { fi.focus({ preventScroll: true }); }, 250); return; }
        keep();
        go.disabled = true; go.innerHTML = '<span class="arcx-spin"></span> Илгээж байна';
        var body = { action: 'register', event: cfg.id, name: name, phone: phone, email: em, option: sel, note: wait ? 'Хүлээлгийн жагсаалт' : '', website: $('arcx-w').value, extra: A };
        function fail(m) { er.textContent = m; er.hidden = false; go.disabled = false; lbl(); try { er.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (x) { } }
        if (cfg.dry) { setTimeout(function () { step3(body, { ok: true, no: 1001, amount: a }); }, 400); return; }
        fetch(cfg.api || api(), { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body) }).then(function (r) { return r.json(); }).then(function (j) {
          if (j && j.ok) { step3(body, j); return; }
          fail({ full: 'Уучлаарай, суудал дүүрчихлээ.', closed: 'Энэ сургалтын бүртгэл хаагдсан байна.', event: 'Энэ сургалт олдсонгүй.', invalid: 'Нэр, утсаа шалгана уу.', busy: 'Түр завгүй байна, дахин оролдоно уу.' }[j && j.error] || 'Илгээж чадсангүй. Дахин оролдоно уу.');
        }).catch(function () { fail('Холболт амжилтгүй боллоо. Интернэтээ шалгаад дахин оролдоно уу.'); });
      });
    }
    /* ---------- 3. Төлбөр ---------- */
    function row(k, v, copy, cls) { return '<div class="arcx-row' + (cls ? ' ' + cls : '') + '"><span>' + k + '</span><b>' + esc(v) + '</b>' + (copy ? '<button type="button" class="arcx-cp" data-v="' + esc(copy === true ? v : copy) + '">Хуулах</button>' : '') + '</div>'; }
    var qpT = null, qpOn = false;
    function qpStop() { qpOn = false; if (qpT) { clearTimeout(qpT); qpT = null; } document.removeEventListener('visibilitychange', qpVis); }
    function qpVis() { if (!document.hidden && qpOn && qpPoll) { if (qpT) clearTimeout(qpT); qpPoll(); } }
    var qpPoll = null;
    function qpay(b, j, amount) {
      var tabs = box.querySelectorAll('[data-pm]'), panes = box.querySelectorAll('[data-pp]'), qp = box.querySelector('.arcx-qp');
      function pick(k) {
        [].forEach.call(tabs, function (t) { var on = t.getAttribute('data-pm') === k; t.classList.toggle('on', on); t.setAttribute('aria-selected', on ? 'true' : 'false'); });
        [].forEach.call(panes, function (p) { p.hidden = p.getAttribute('data-pp') !== k; });
      }
      [].forEach.call(tabs, function (t) { t.addEventListener('click', function () { pick(t.getAttribute('data-pm')); }); });
      function post(o) {
        if (cfg.dry) return new Promise(function (res) { setTimeout(function () { res(o.action === 'qpay_invoice' ? { ok: true, qr: '', urls: [{ name: 'Khan bank', logo: '', link: '#' }, { name: 'Golomt bank', logo: '', link: '#' }] } : { ok: true, paid: false }); }, 300); });
        return fetch(cfg.api || api(), { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(o) }).then(function (r) { return r.json(); });
      }
      function fallback(msg) { qp.innerHTML = '<p class="arcx-note">' + svg(IC.bell, 18) + '<span>' + msg + '</span></p><button type="button" class="arcx-btn ghost" data-tob>Дансаар төлөх</button>'; qp.querySelector('[data-tob]').addEventListener('click', function () { pick('b'); }); }
      function paidView() {
        qpStop();
        qp.innerHTML = '<div class="arcx-box arcx-ok arcx-paid"><i>' + svg(IC.check, 28, 2.8) + '</i><b>Төлбөр амжилттай төлөгдлөө</b><small>Бүртгэл баталгаажлаа. Баярлалаа!</small></div>';
        var pm = box.querySelector('.arcx-pm'); if (pm) pm.hidden = true;
        [].forEach.call(box.querySelectorAll('.arcx-sec'), function (x) { x.hidden = true; });
        var bp = box.querySelector('[data-pp="b"]'); if (bp) bp.remove();
      }
      var key = { no: j.no, phone: b.phone };
      post({ action: 'qpay_invoice', no: key.no, phone: key.phone }).then(function (r) {
        if (!r || !r.ok) { fallback(r && /^(disabled|password|unknown-action)$/.test(r.error || '') ? 'QPay тун удахгүй нээгдэнэ. Одоохондоо дансаар шилжүүлнэ үү.' : 'QPay нэхэмжлэх үүсгэж чадсангүй. Дансаар шилжүүлэх боломжтой.'); return; }
        if (r.paid) { paidView(); return; }
        var mob = window.matchMedia('(max-width: 760px), (pointer: coarse)').matches;
        var apps = (r.urls || []).filter(function (u) { return u.link; });
        var A = apps.length ? '<div class="arcx-apps">' + apps.map(function (u) { return '<a class="arcx-app" href="' + esc(u.link) + '" rel="noopener">' + (u.logo ? '<img src="' + esc(u.logo) + '" alt="" loading="lazy">' : '<i></i>') + '<span>' + esc(u.name) + '</span></a>'; }).join('') + '</div>' : '';
        var Q = r.qr ? '<figure class="arcx-qr"><img src="data:image/png;base64,' + r.qr + '" alt="QPay QR код"><figcaption>Банкны аппаараа QR уншуулна уу</figcaption></figure>' : '';
        var h2 = '<div class="arcx-qamt"><span>Төлөх дүн</span><b>' + esc(amount) + '</b></div>';
        if (mob) h2 += (A ? '<p class="arcx-qh">Банкаа сонгоод төлнө үү</p>' + A : '') + (Q ? '<details class="arcx-more"><summary>QR код харах</summary>' + Q + '</details>' : '');
        else h2 += Q + (A ? '<details class="arcx-more"><summary>Банкны апп-аар нээх</summary>' + A + '</details>' : '');
        h2 += '<div class="arcx-qst" role="status"><span class="arcx-spin dark"></span><span>Төлбөр хүлээж байна. Төлсний дараа энд автоматаар баталгаажна.</span></div><button type="button" class="arcx-btn ghost" data-chk>Төлбөрөө шалгах</button>';
        qp.innerHTML = h2;
        qpOn = true; document.addEventListener('visibilitychange', qpVis);
        var started = Date.now(), busy = false;
        qpPoll = function () {
          if (!qpOn || !document.body.contains(qp)) { qpStop(); return; }
          if (busy) return; busy = true;
          post({ action: 'qpay_check', no: key.no, phone: key.phone }).then(function (c) { busy = false; if (c && c.paid) { paidView(); return; } next(); }).catch(function () { busy = false; next(); });
        };
        function next() { if (!qpOn) return; var age = Date.now() - started; if (age > 20 * 60000) { qpStop(); return; } qpT = setTimeout(qpPoll, age < 5 * 60000 ? 4000 : 10000); }
        qp.querySelector('[data-chk]').addEventListener('click', function () { if (qpT) clearTimeout(qpT); var st = qp.querySelector('.arcx-qst span:last-child'); if (st) st.textContent = 'Шалгаж байна...'; qpOn = true; qpPoll(); setTimeout(function () { var s2 = qp.querySelector('.arcx-qst span:last-child'); if (s2) s2.textContent = 'Төлбөр хараахан ороогүй байна. Төлсний дараа автоматаар баталгаажна.'; }, 2500); });
        next();
      }).catch(function () { fallback('QPay-тэй холбогдож чадсангүй. Дансаар шилжүүлэх боломжтой.'); });
    }
    function step3(b, j) {
      rm(DK); restored = false;
      var bankOnly = !!cfg.bankOnly, amount = j.amount || amountOf(b.option), ref = bankOnly ? (String(b.name || '').trim() + ' ' + b.phone.replace(/\s+/g, '')) : (j.no ? j.no + ' ' : '') + b.phone.replace(/\s+/g, ''), bank = cfg.bank && cfg.bank.acc ? cfg.bank : bank0();
      var pay = !wait && !payLater && amount && /\d/.test(amount);
      var okT = j.dup ? 'Та аль хэдийн бүртгүүлсэн байна' : (wait ? 'Хүлээлгийн жагсаалтад нэмэгдлээ' : 'Бүртгэл хүлээн авлаа'), noT = 'БҮРТГЭЛИЙН ДУГААР #';
      if (cfg.request) { okT = j.dup ? 'Таны хүсэлт өмнө нь ирсэн байна' : 'Хүсэлт хүлээн авлаа'; noT = 'ХҮСЭЛТИЙН ДУГААР #'; }
      var h = '<div class="arcx-box arcx-ok' + (pay ? ' sm' : '') + '"><i>' + svg(IC.check, 28, 2.8) + '</i><b>' + okT + '</b>' + (j.no ? '<small>' + noT + esc(j.no) + '</small>' : '') + '</div>';
      if (pay) {
        h += '<p class="arcx-sec">Төлбөрөө төлөх</p>';
        if (!bankOnly) h += '<div class="arcx-pm" role="tablist"><button type="button" role="tab" class="on" data-pm="q" aria-selected="true"><b>QPay</b><small>Банкны аппаар шууд</small></button><button type="button" role="tab" data-pm="b" aria-selected="false"><b>Дансаар</b><small>Шилжүүлгээр</small></button></div>';
        if (!bankOnly) h += '<div class="arcx-qp" data-pp="q"><div class="arcx-qwait"><span class="arcx-spin dark"></span>QPay нэхэмжлэх үүсгэж байна</div></div>';
        h += '<div data-pp="b"' + (bankOnly ? '' : ' hidden') + '><div class="arcx-bank">' + row('Төлөх дүн', amount, String(amount).replace(/[^\d]/g, ''), 'amt') + row('Банк', bank.name) + row('Данс', bank.acc, true) + row('Хүлээн авагч', bank.holder) + row('Гүйлгээний утга', ref, true) + '</div>';
        h += '<p class="arcx-note">' + svg(IC.bell, 18) + '<span>Гүйлгээний утгыг яг ингэж бичээрэй. Төлбөр орсны дараа <b>24-48 цагт</b> бүртгэл баталгаажсан мессеж илгээнэ.</span></p></div>';
      } else if (wait) {
        h += '<p class="arcx-note">' + svg(IC.bell, 18) + '<span>Дараагийн элсэлт зарлагдахад таны утас, и-мэйлээр хамгийн түрүүнд мэдэгдэнэ. Одоо төлбөр төлөх шаардлагагүй.</span></p>';
      } else {
        if (cfg.request) h += '<p class="arcx-note">' + svg(IC.bell, 18) + '<span>Бид <b>2-3 хоногт</b> холбогдож, танай хэрэгцээг тодорхойлох уулзалт товлоно. Дараа нь сургалтын төлөвлөгөө, үнийн санал хүргүүлнэ.</span></p>';
        else if (cfg.notes && cfg.notes.length) h += '<p class="arcx-note">' + svg(IC.bell, 18) + '<span>Бид таны утас, и-мэйлээр холбогдож баталгаажуулна.</span></p><ul class="arcx-notes">' + cfg.notes.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') + '</ul>';
        else h += '<p class="arcx-note">' + svg(IC.bell, 18) + '<span>Бид <b>2-3 хоногт</b> таны утсаар холбогдож дэлгэрэнгүй мэдээлэл өгнө. Төлбөрийн нөхцөлийг уулзалтын дараа тохирно.</span></p>';
      }
      shell(3, h, '<button type="button" class="arcx-btn" data-fin>Болсон</button>');
      box.querySelector('[data-fin]').addEventListener('click', function () { close(true); });
      if (pay && !bankOnly) qpay(b, j, amount);
      [].forEach.call(box.querySelectorAll('.arcx-cp'), function (c) { c.addEventListener('click', function () {
        var v = c.getAttribute('data-v'), ok = function () { c.textContent = 'Хуулсан'; c.classList.add('ok'); setTimeout(function () { c.textContent = 'Хуулах'; c.classList.remove('ok'); }, 1600); };
        try { navigator.clipboard.writeText(v).then(ok, function () { }); } catch (e) { var t = document.createElement('textarea'); t.value = v; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); ok(); } catch (e2) { } t.remove(); }
      }); });
      if (cfg.onDone) try { cfg.onDone(j); } catch (e) { }
    }
    if (cfg.start === 2) step2(); else step1();
    return { close: close };
  }
  window.ARCReg = { open: open, parseQ: parseQ };
})();
