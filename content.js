/* ARC edu: reads site content from the staff Google Sheet. If the sheet can't be read, the site keeps its built-in content. */
(function () {
  var SHEET_ID = window.ARC_SHEET_ID || '10hpiBR2KcKB9ZFnhtqNGhf2bFK7iEY6U8dlHyKzVsdY';
  var TTL = 5 * 60 * 1000, WAIT = 3000, KEY = 'arc-cms-v1';
  var TABS = ['Цэс', 'Эвент', 'Нийтлэл', 'Амжилт', 'Баг', 'Зургийн цомог', 'Нүүр тууз', 'Хөтөлбөр', 'BP курс', 'BP хичээл', 'BP нийтлэл', 'Текст', 'Зураг солих', 'Тохиргоо', 'Ангилал'];
  var ICON = {
    research: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-4.3-4.3',
    cap: 'M3 9l9-5 9 5-9 5-9-5zM7 11v5c3 2 7 2 10 0v-5',
    talk: 'M4 5h16v11H8l-4 4V5z',
    family: 'M9 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 21v-2a6 6 0 0 1 12 0v2M17 11a2.5 2.5 0 1 0 0-5M21 21v-2a4 4 0 0 0-3-3.8',
    cal: 'M3 5h18v16H3zM3 10h18M8 3v4M16 3v4',
    grid: 'M3 3h7v9H3zM14 3h7v9h-7zM3 16h7M3 20h5M14 16h7M14 20h5',
    pen: 'M4 20h4L19 9l-4-4L4 16v4zM14 6l4 4',
    clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
    info: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v6M12 7.5v.5',
    team: 'M8 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2 21v-1a6 6 0 0 1 12 0v1M16 4a3.5 3.5 0 0 1 0 7M22 21v-1a6 6 0 0 0-4-5.7',
    photo: 'M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 6M15.5 9.5h.01',
    news: 'M4 4h13v16H6a2 2 0 0 1-2-2zM17 8h3v10a2 2 0 0 1-2 2M8 8h5M8 12h5M8 16h3',
    trophy: 'M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3',
    board: 'M3 4h18v12H3zM12 16v3M8 21l4-2 4 2M7 9h6M7 12h4',
    help: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17h.01'
  };
  var AUD = { 'сурагчдад': 'student', 'эцэг эхэд': 'parent', 'багш нарт': 'teacher', 'магистрт': 'grad' };
  var REG = { 'нээлттэй': 'open', 'хаагдсан': 'closed', 'гишүүдэд': 'members', 'утсаар': 'phone', 'байхгүй': 'none', 'удахгүй': 'soon', 'дүүрсэн': 'full', 'суудал дүүрсэн': 'full' };
  var WT = { 'их сургууль': 'uni', 'тэмцээн': 'comp', 'бодит төсөл': 'project' };
  var CAT = { 'teen researcher': 'tr', 'college prep': 'prep', 'ур чадвар': 'skills', 'эцэг эх': 'parents' };

  function low(s) { return String(s || '').trim().toLowerCase(); }
  function yes(s) { var v = low(s); return v === 'тийм' || v === 'true' || v === 'yes' || v === '1'; }
  function no(s) { var v = low(s); return v === 'үгүй' || v === 'false' || v === 'no' || v === '0'; }
  function lines(s) { return String(s || '').split(/\r?\n/).map(function (x) { return x.trim(); }).filter(Boolean); }
  function paras(s) { return String(s || '').split(/\r?\n\s*\r?\n/).map(function (x) { return x.replace(/\s*\r?\n\s*/g, ' ').trim(); }).filter(Boolean); }
  function slug(s, i) { var v = low(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); return v || 'item' + i; }
  function num(s, d) { var v = parseFloat(String(s || '').replace(/[^\d.]/g, '')); return isNaN(v) ? d : v; }
  function pad(n) { n = +n; return (n < 10 ? '0' : '') + n; }
  function plist(v) { return lines(v).map(function (l) { var k = l.lastIndexOf(':'); return k > 0 ? { k: l.slice(0, k).trim(), v: l.slice(k + 1).trim() } : { k: 'Төлбөр', v: l }; }); }
  var TODAY_UB = new Date(Date.now() + 8 * 3600e3).toISOString().slice(0, 10);
  function md(d) { return (+d.slice(5, 7)) + '-р сарын ' + (+d.slice(8, 10)); }
  function prevDay(d) { var t = new Date(d + 'T00:00:00Z'); t.setUTCDate(t.getUTCDate() - 1); return t.toISOString().slice(0, 10); }
  /* "Шинэ үнэ огноо" өдрөөс эхлэн "Шинэ үнэ" хүчинтэй. Түүнээс өмнө одоогийн үнэ + сануулга. */
  function priceSched(o, r) {
    var nd = date(r['Шинэ үнэ огноо']), np = plist(r['Шинэ үнэ']);
    if (!nd || !np.length) return;
    if (TODAY_UB >= nd) { o.prices = np; return; }
    o.priceNext = { from: nd, prices: np };
    var list = np.length === 1 ? np[0].v : np.map(function (p) { return p.k + ' ' + p.v; }).join(', ');
    o.priceNote = md(prevDay(nd)) + '-ний дотор бүртгүүлбэл одоогийн үнээр. ' + md(nd) + '-нээс ' + (np.length === 1 ? '' : 'үнэ: ') + list + ' болно.';
    o.priceShort = (+nd.slice(5, 7)) + '/' + (+nd.slice(8, 10)) + '-нээс ' + np[0].v + (np.length > 1 ? '-аас' : '');
  }
  function date(s) {
    s = String(s || '').trim(); var m;
    if ((m = s.match(/^(\d{4})[-./ ](\d{1,2})[-./ ](\d{1,2})/))) return m[1] + '-' + pad(m[2]) + '-' + pad(m[3]);
    if ((m = s.match(/^(\d{1,2})[-./](\d{1,2})[-./](\d{4})/))) return m[3] + '-' + pad(m[1]) + '-' + pad(m[2]);
    if ((m = s.match(/^Date\((\d{4}),(\d{1,2}),(\d{1,2})/))) return m[1] + '-' + pad(+m[2] + 1) + '-' + pad(m[3]);
    return '';
  }
  function img(s) {
    s = String(s || '').trim(); if (!s) return ''; var m;
    if ((m = s.match(/drive\.google\.com\/file\/d\/([\w-]+)/)) || (m = s.match(/drive\.google\.com\/(?:open|uc|thumbnail)\?(?:.*&)?id=([\w-]+)/)) || (m = s.match(/docs\.google\.com\/uc\?(?:.*&)?id=([\w-]+)/)))
      return 'https://lh3.googleusercontent.com/d/' + m[1] + '=w1600';
    if (/^\/?images\//.test(s) && s.indexOf('?') < 0) s += '?v=20261202a';
    return s;
  }
  function shown(r) { return !no(r['Харуулах']); }

  function csv(text) {
    var rows = [], row = [], f = '', q = false, i, c;
    for (i = 0; i < text.length; i++) {
      c = text[i];
      if (q) { if (c === '"') { if (text[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
      else if (c === '"') q = true;
      else if (c === ',') { row.push(f); f = ''; }
      else if (c === '\n') { row.push(f); rows.push(row); row = []; f = ''; }
      else if (c !== '\r') f += c;
    }
    if (f !== '' || row.length) { row.push(f); rows.push(row); }
    var h = (rows.shift() || []).map(function (x) { return x.trim(); });
    return rows.filter(function (r) { return r.some(function (x) { return String(x).trim() !== ''; }); }).map(function (r) {
      var o = {}; h.forEach(function (k, j) { if (k) o[k] = r[j] === undefined ? '' : r[j]; }); return o;
    });
  }

  var CSEC = { 'нийтлэл': 'news', 'эвент': 'events', 'амжилт': 'wins', 'зургийн цомог': 'gallery', 'bp нийтлэл': 'bp' };
  function build(T) {
    var D = {}, out = { data: D, text: { mn: {}, en: {} }, images: {} }, has = function (k) { return Array.isArray(T[k]); };
    var CATS = {}, byName = { events: {}, wins: {}, gallery: {} };
    Object.keys(AUD).forEach(function (k) { byName.events[k] = AUD[k]; });
    Object.keys(WT).forEach(function (k) { byName.wins[k] = WT[k]; });
    Object.keys(CAT).forEach(function (k) { byName.gallery[k] = CAT[k]; });
    if (has('Ангилал')) T['Ангилал'].forEach(function (r, i) {
      var sec = CSEC[low(r['Хэсэг'])], name = String(r['Нэр'] || '').trim(); if (!sec || !name) return;
      var id = String(r['ID'] || '').trim() || slug(name, i), en = String(r['Англи'] || '').trim();
      (CATS[sec] = CATS[sec] || []).push({ id: id, name: name, en: en, show: !no(r['Харуулах']) });
      if (byName[sec]) byName[sec][low(name)] = id;
      if (en) out.text.en[name] = en;
    });
    if (Object.keys(CATS).length) D.cats = CATS;
    if (has('Цэс')) {
      var rs = T['Цэс'].filter(shown).filter(function (r) { return String(r['Нэр'] || '').trim(); })
        .map(function (r, i) { return { r: r, i: i, o: num(r['Дараалал'], 1e6 + i) }; })
        .sort(function (a, b) { return a.o - b.o || a.i - b.i; }).map(function (x) { return x.r; });
      var tops = rs.filter(function (r) { var p = low(r['Байрлал']); return p === '' || p === 'дээд цэс'; });
      var nav = tops.map(function (g, gi) {
        var name = String(g['Нэр']).trim(), cols = [], byH = {};
        rs.forEach(function (r) {
          if (String(r['Байрлал'] || '').trim() !== name) return;
          var h = String(r['Дэд гарчиг'] || '').trim(), t = String(r['Нэр']).trim(), href = String(r['Холбоос'] || '').trim();
          if (!byH.hasOwnProperty(h)) { byH[h] = { h: h, items: [] }; cols.push(byH[h]); }
          var auto = /автомат|^next$/i.test(t);
          byH[h].items.push({ t: auto ? 'NEXT' : t, d: String(r['Тайлбар'] || '').trim(), href: href || (auto ? 'events.html' : '#'), icon: ICON[low(r['Дүрс'])] || ICON[auto ? 'clock' : 'info'], ext: /^https?:/i.test(href) });
        });
        var o = { id: String(g['ID'] || '').trim() || slug(name, gi), label: name };
        if (cols.length) o.cols = cols; else o.href = String(g['Холбоос'] || '').trim() || '#';
        return o;
      });
      if (nav.length) D.nav = nav;
    }
    if (has('Эвент')) D.events = T['Эвент'].filter(shown).map(function (r, i) {
      var st = date(r['Эхлэх']); if (!st || !String(r['Нэр'] || '').trim()) return null;
      var e = {
        id: String(r['ID'] || '').trim() || slug(r['Нэр'], i), title: r['Нэр'].trim(), short: String(r['Богино нэр'] || '').trim() || r['Нэр'].trim(),
        start: st, end: date(r['Дуусах']) || st, time: String(r['Цаг'] || '').trim(),
        aud: byName.events[low(r['Хэнд'])] || 'student', audLabel: String(r['Хэнд (дэлгэрэнгүй)'] || '').trim(),
        poster: img(r['Зураг']), photo: low(r['Зургийн төрөл']) === 'фото',
        prices: plist(r['Үнэ']),
        points: lines(r['Онцлох зүйлс']), note: String(r['Тэмдэглэл'] || '').trim(),
        reg: REG[low(r['Бүртгэл'])] || 'soon', link: String(r['Бүртгэлийн линк'] || '').trim(), contact: String(r['Утас'] || '').trim()
      };
      priceSched(e, r);
      if (e.reg === 'full' && String(r['Дүүрсэн зураг'] || '').trim()) { e.poster = img(r['Дүүрсэн зураг']); }
      e.method = low(r['Бүртгэлийн арга']) === 'линк' && e.link ? 'link' : 'site';
      if (e.reg === 'open' && e.method === 'site') e.link = '/register.html?e=' + encodeURIComponent(e.id);
      e.cap = parseInt(String(r['Суудлын тоо'] || '').replace(/\D/g, ''), 10) || 0;
      e.questions = lines(r['Нэмэлт асуулт']);
      if (e.end < e.start) e.end = e.start;
      if (String(r['Гарагууд'] || '').trim()) e.days = r['Гарагууд'].trim();
      if (String(r['Данс'] || '').trim()) e.bank = { name: String(r['Банк'] || '').trim(), acc: r['Данс'].trim(), holder: String(r['Хүлээн авагч'] || '').trim() };
      if (/^(тийм|yes|1|true)$/i.test(String(r['Зөвхөн дансаар'] || '').trim())) e.bankOnly = true;
      return e;
    }).filter(Boolean);
    if (has('Нийтлэл')) D.articles = T['Нийтлэл'].filter(shown).filter(function (r) { return String(r['Гарчиг'] || '').trim(); }).map(function (r, i) {
      return { id: String(r['ID'] || '').trim() || 'a' + i, cat: String(r['Ангилал'] || 'Мэдээ').trim(), date: date(r['Огноо']) || String(r['Огноо'] || '').trim(), read: num(r['Унших минут'], 3),
        img: img(r['Зураг']), pos: /\d+%/.test(String(r['Зургийн байрлал'] || '')) ? String(r['Зургийн байрлал']).trim() : (low(r['Зургийн байрлал']) === 'дээд' ? 'top' : 'center'), title: r['Гарчиг'].trim(), excerpt: String(r['Товч'] || '').trim(), body: paras(r['Агуулга']) };
    });
    if (has('Амжилт')) D.wins = T['Амжилт'].filter(shown).filter(function (r) { return String(r['Гарчиг'] || '').trim(); }).map(function (r, i) {
      return { id: String(r['ID'] || '').trim() || 'w' + i, type: byName.wins[low(r['Төрөл'])] || 'project', real: !yes(r['Жишээ']), img: img(r['Зураг']), head: r['Гарчиг'].trim(),
        where: String(r['Дэлгэрэнгүй'] || '').trim(), year: String(r['Он'] || '').trim(), name: String(r['Нэр'] || '').trim(), who: String(r['Хэн'] || '').trim(),
        prog: String(r['Хөтөлбөр'] || '').trim(), story: lines(r['Түүх']) };
    });
    if (has('Баг')) D.team = T['Баг'].filter(shown).filter(function (r) { return String(r['Нэр'] || '').trim(); }).map(function (r) {
      return { name: r['Нэр'].trim(), role: String(r['Албан тушаал'] || '').trim(), photo: img(r['Зураг']), edu: lines(r['Боловсрол']), work: lines(r['Ажлын туршлага']), does: lines(r['Хариуцдаг ажил']) };
    });
    if (has('Зургийн цомог')) D.photos = T['Зургийн цомог'].filter(shown).filter(function (r) { return String(r['Зураг'] || '').trim(); }).map(function (r) {
      return { src: img(r['Зураг']), tag: String(r['Шошго'] || '').trim(), caption: String(r['Тайлбар'] || '').trim(),
        cats: String(r['Ангилал'] || '').split(/[,;\n]/).map(function (c) { return byName.gallery[low(c)]; }).filter(Boolean) };
    });
    if (has('Нүүр тууз')) {
      var mq = T['Нүүр тууз'].filter(shown).map(function (r) {
        if (low(r['Төрөл']) === 'холбоос') return String(r['Холбоосын нэр'] || '').trim() ? { t: r['Холбоосын нэр'].trim(), href: String(r['Холбоос'] || '#').trim(), c: String(r['Өнгө'] || 'c1').trim() || 'c1' } : null;
        return String(r['Зураг'] || '').trim() ? { src: img(r['Зураг']), alt: String(r['Зургийн тайлбар'] || '').trim() } : null;
      }).filter(Boolean);
      if (mq.length) D.marquee = mq;
    }
    if (has('Хөтөлбөр')) D.programs = T['Хөтөлбөр'].filter(function (r) { return String(r['ID'] || '').trim(); }).map(function (r) {
      var o = { id: String(r['ID'] || '').trim(), t: String(r['Нэр'] || '').trim(), aud: String(r['Товч'] || '').trim(), img: img(r['Зураг']), show: !no(r['Харуулах']), desc: String(r['Тайлбар'] || '').trim() };
      var par = String(r['Эцэг'] || '').trim();
      if (par) {
        o.parent = par; o.who = String(r['Хэнд'] || '').trim(); o.dur = String(r['Хугацаа'] || '').trim(); o.sched = String(r['Хуваарь'] || '').trim(); o.place = String(r['Байршил'] || '').trim();
        o.prices = plist(r['Үнэ']); priceSched(o, r);
        o.points = lines(r['Агуулга']); o.req = lines(r['Шаардлага']); o.teacher = String(r['Багш'] || '').trim(); o.ev = String(r['Эвент ID'] || '').trim();
        o.reg = { 'нээлттэй': 'open', 'хүлээлгийн жагсаалт': 'wait', 'утсаар': 'phone', 'хаагдсан': 'closed' }[low(r['Бүртгэл'])] || 'open';
        o.payLater = low(r['Төлбөр']) === 'гэрээгээр'; o.announce = String(r['Зарлал'] || '').trim(); o.questions = lines(r['Нэмэлт асуулт']); o.ic = String(r['Дүрс'] || '').trim();
      }
      return o;
    });
    if (has('BP курс')) {
      var ls = has('BP хичээл') ? T['BP хичээл'] : [];
      D.courses = T['BP курс'].filter(shown).filter(function (r) { return String(r['Нэр'] || '').trim(); }).map(function (r, i) {
        var id = String(r['ID'] || '').trim() || 'c' + i;
        return { id: id, title: r['Нэр'].trim(), desc: String(r['Товч'] || '').trim(), img: img(r['Зураг']), locked: yes(r['Түгжээтэй']),
          lessons: ls.filter(function (l) { return String(l['Курс ID'] || '').trim() === id && String(l['Нэр'] || '').trim(); }).map(function (l) { return { t: l['Нэр'].trim(), m: String(l['Үргэлжлэх'] || '').trim(), d: String(l['Тайлбар'] || '').trim() }; }) };
      });
    }
    if (has('BP нийтлэл')) D.posts = T['BP нийтлэл'].filter(shown).filter(function (r) { return String(r['Гарчиг'] || '').trim(); }).map(function (r, i) {
      return { id: String(r['ID'] || '').trim() || 'p' + i, cat: String(r['Ангилал'] || 'Зарлал').trim(), pin: yes(r['Дээр тогтоох']), who: String(r['Хэн'] || '').trim(), role: String(r['Үүрэг'] || '').trim(),
        ava: img(r['Зураг']), when: String(r['Огноо'] || '').trim(), title: r['Гарчиг'].trim(), body: String(r['Агуулга'] || '').trim(), likes: num(r['Like'], 0), comments: num(r['Сэтгэгдэл'], 0) };
    });
    if (has('Тохиргоо')) {
      var S = {}; T['Тохиргоо'].forEach(function (r) { S[String(r['Түлхүүр'] || '').trim()] = String(r['Утга'] || '').trim(); });
      if (S['Данс']) D.bank = { name: S['Банк'] || '', acc: S['Данс'], holder: S['Хүлээн авагч'] || '' };
      D.contact = { phone: S['Утас'] || '', addr: S['Хаяг'] || '', ig: S['Instagram'] || '', fb: S['Facebook'] || '', email: S['И-мэйл'] || '' };
      D.welcomeOff = /^(үгүй|no|off|0)$/i.test(S['Угтах цонх'] || '');
    }
    if (has('Текст')) T['Текст'].forEach(function (r) {
      var k = String(r['Анхны текст'] || '').trim(); if (!k) return;
      var m = String(r['Шинэ текст'] || '').trim(), e = String(r['Шинэ англи'] || '').trim();
      if (m) out.text.mn[k] = m;
      if (e) { out.text.en[k] = e; if (m) out.text.en[m] = e; }
    });
    if (has('Зураг солих')) T['Зураг солих'].forEach(function (r) {
      var a = String(r['Одоогийн зураг'] || '').trim(), b = img(r['Шинэ зураг']); if (a && b) out.images[a] = b;
    });
    return out;
  }

  function url(tab) { return 'https://docs.google.com/spreadsheets/d/' + SHEET_ID + '/gviz/tq?tqx=out:csv&headers=1&sheet=' + encodeURIComponent(tab); }
  function fetchAll() {
    return Promise.all(TABS.map(function (t) {
      return fetch(url(t), { cache: 'no-store' }).then(function (r) { if (!r.ok) throw 0; return r.text(); })
        .then(function (x) { if (/^\s*</.test(x)) throw 0; return [t, csv(x)]; }).catch(function () { return [t, null]; });
    })).then(function (list) { var T = {}; list.forEach(function (p) { if (p[1]) T[p[0]] = p[1]; }); return T; });
  }

  var C = window.ARC_CMS = { data: {}, text: { mn: {}, en: {} }, images: {}, tabs: TABS, build: build, csv: csv, url: url, fetchAll: fetchAll, sheetId: SHEET_ID, api: 'https://script.google.com/macros/s/AKfycbwHk41cARPXZDFtdJj6QWpoQrBF6l3JceDF4qVcS4_VpI1e93w9uV9VufF8gfloS6EW/exec', img: img, date: date };
  function apply(o) { C.data = o.data; C.text = o.text; C.images = o.images; contactPatch(); }
  /* Contact details (phone, address, social links) live in the "Тохиргоо" tab; swap them into every page after it renders. */
  var CDEF = { phone: '9900-6033', addr: 'Эдү Парк төв, 2 давхар, 609 тоот', ig: 'instagram.com/arc_edu_official', fb: 'facebook.com/arceducationofficial', handle: '@arc_edu_official' };
  var cmo = null;
  function contactPatch() {
    var c = (C.data || {}).contact; if (!c) return;
    var run = function () {
      if (!document.body) return;
      var ph = String(c.phone || '').trim(), dg = ph.replace(/\D/g, '');
      if (dg.length >= 8) [].forEach.call(document.querySelectorAll('a[href^="tel:"]'), function (a) {
        var h = 'tel:' + (dg.length === 8 ? '+976' + dg : '+' + dg); if (a.getAttribute('href') !== h) a.setAttribute('href', h);
        [].forEach.call(a.querySelectorAll('span'), function (sp) { if (sp.textContent.trim() === CDEF.phone && sp.textContent !== ph) sp.textContent = ph; });
        if (a.children.length === 0 && a.textContent.trim() === CDEF.phone) a.textContent = ph;
      });
      var setLink = function (dom, url, handleFrom) {
        url = String(url || '').trim(); if (!url) return; if (!/^https?:/i.test(url)) url = 'https://' + url.replace(/^\/+/, '');
        [].forEach.call(document.querySelectorAll('a[href*="' + dom + '"]'), function (a) {
          if (a.getAttribute('href') !== url) a.setAttribute('href', url);
          if (handleFrom) [].forEach.call(a.querySelectorAll('span'), function (sp) { if (sp.textContent.trim() === CDEF.handle) { var hd = '@' + url.replace(/\/+$/, '').split('/').pop(); if (sp.textContent !== hd) sp.textContent = hd; } });
        });
      };
      setLink('instagram.com', c.ig, true); setLink('facebook.com', c.fb, false);
      var em = String(c.email || '').trim();
      if (/@/.test(em)) [].forEach.call(document.querySelectorAll('a[href^="mailto:"]'), function (x) { if (x.getAttribute('href') !== 'mailto:' + em) x.setAttribute('href', 'mailto:' + em); if (x.children.length === 0 && /@/.test(x.textContent) && x.textContent.trim() !== em) x.textContent = em; });
      var ad = String(c.addr || '').trim();
      if (ad && ad !== CDEF.addr) { var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), n; while ((n = w.nextNode())) if (n.nodeValue.trim() === CDEF.addr) n.nodeValue = n.nodeValue.replace(CDEF.addr, ad); }
    };
    run();
    if (!cmo && window.MutationObserver) { var t = 0; cmo = new MutationObserver(function () { clearTimeout(t); t = setTimeout(run, 60); }); var go = function () { if (document.body) cmo.observe(document.body, { childList: true, subtree: true, characterData: true }); else setTimeout(go, 50); }; go(); }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  }
  if (/[?&]preview\b/.test(location.search)) {
    try { var pv = window.parent && window.parent !== window ? window.parent.__ARC_DRAFT : null; if (pv) apply(pv); } catch (err) { }
    window.addEventListener('message', function (ev) {
      if (ev.origin !== location.origin || !ev.data || ev.data.type !== 'arc-draft') return;
      if (ev.data.v) apply(ev.data.v);
      window.dispatchEvent(new CustomEvent('arc-cms', { detail: { open: ev.data.open } }));
    });
    document.addEventListener('click', function (ev) {
      var a = ev.target && ev.target.closest ? ev.target.closest('a[href]') : null;
      if (!a || a.origin !== location.origin || /[?&]preview\b/.test(a.search)) return;
      ev.preventDefault(); ev.stopPropagation(); location.href = a.pathname + (a.search ? a.search + '&' : '?') + 'preview' + a.hash;
    }, true);
    C.ready = Promise.resolve(C); return;
  }
  if (!SHEET_ID || SHEET_ID.indexOf('__') === 0) { C.ready = Promise.resolve(C); return; }
  var fresh = /[?&]fresh\b/.test(location.search), cached = null;
  try { cached = JSON.parse(sessionStorage.getItem(KEY) || 'null'); } catch (err) { cached = null; }
  var root = document.documentElement, done = function () { root.classList.remove('cms-loading'); };
  if (cached && !fresh) {
    apply(cached.v);
    if (Date.now() - cached.at < TTL) { C.ready = Promise.resolve(C); return; }
  } else {
    root.classList.add('cms-loading');
    var st = document.createElement('style'); st.textContent = 'html.cms-loading .site{visibility:hidden}'; document.head.appendChild(st);
    setTimeout(done, WAIT);
  }
  C.ready = fetchAll().then(function (T) {
    if (Object.keys(T).length) { var v = build(T); apply(v); try { sessionStorage.setItem(KEY, JSON.stringify({ at: Date.now(), v: v })); } catch (err) { } }
    else if (cached) apply(cached.v);
    return C;
  }).catch(function () { return C; });
  C.ready.then(function () { setTimeout(done, 30); });
  /* seats left: registration counts come from the backend (numbers only, no personal data) */
  C.ready.then(function () {
    var CK = 'arc-counts-v1';
    function put(c) {
      var ev = (C.data && C.data.events) || [], hit = false;
      ev.forEach(function (e) { if (e.cap) { var n = c[e.id] || 0; e.taken = n; e.left = Math.max(0, e.cap - n); hit = true; } });
      C.data.counts = c;
      if (hit) try { window.dispatchEvent(new CustomEvent('arc-cms', { detail: {} })); } catch (err) { }
    }
    var ev = (C.data && C.data.events) || [];
    if (!ev.some(function (e) { return e.cap; })) return;
    var api = String(C.api || ''); if (!api || api.indexOf('__') === 0) return;
    var old = null; try { old = JSON.parse(sessionStorage.getItem(CK) || 'null'); } catch (err) { }
    if (old && old.c) put(old.c);
    if (old && Date.now() - old.at < 60000) return;
    fetch(api + '?counts=1').then(function (r) { return r.json(); }).then(function (j) {
      if (!j || !j.counts) return; put(j.counts);
      try { sessionStorage.setItem(CK, JSON.stringify({ at: Date.now(), c: j.counts })); } catch (err) { }
    }).catch(function () { });
  });
})();
