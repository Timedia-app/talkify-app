/* Talkify TV — interface pilotée à la télécommande (flèches, OK, retour). */
(function () {
  'use strict';
  var N = window.TalkifyNative || null;
  var app = document.getElementById('app');
  var hintEl = document.getElementById('hint');
  var toastEl = document.getElementById('toast');

  var LEVELS = [
    { id: 'A1', ar: 'المستوى الأول', sub: 'من الصفر', lessons: window.TALKIFY_A1 || [] },
    { id: 'A2', ar: 'المستوى الثاني', sub: '', lessons: window.TALKIFY_A2 || [] },
    { id: 'B1', ar: 'المستوى الثالث', sub: '', lessons: window.TALKIFY_B1 || [] }
  ];

  // ---------- outils ----------
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function isAr(s) { return /[\u0600-\u06FF]/.test(s); }
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function speakable(t) {
    return String(t).replace(/→/g, ', ').replace(/\s*\/\s*/g, ', ').replace(/[…_]+/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function speak(t, slow) {
    t = speakable(t);
    if (!t) return;
    if (N) { try { N.speak(t, slow ? 0.55 : 0.8); } catch (e) { } return; }
    if (window.speechSynthesis) {
      try {
        speechSynthesis.cancel();
        var u = new SpeechSynthesisUtterance(t); u.lang = 'de-DE'; u.rate = slow ? 0.55 : 0.85;
        speechSynthesis.speak(u);
      } catch (e) { }
    }
  }
  function hush() {
    if (N) { try { N.stop(); } catch (e) { } }
    else if (window.speechSynthesis) { try { speechSynthesis.cancel(); } catch (e) { } }
  }
  var toastT;
  function toast(msg, ms) {
    toastEl.textContent = msg; toastEl.className = 'show';
    clearTimeout(toastT); toastT = setTimeout(function () { toastEl.className = ''; }, ms || 2200);
  }
  function hint(items) {
    hintEl.innerHTML = items.map(function (h) {
      return '<span><kbd>' + h[0] + '</kbd>' + esc(h[1]) + '</span>';
    }).join('');
  }
  function top(title, sub, count) {
    return '<div class="top"><img src="logo-white.png" alt="">' +
      '<div class="where"><b class="de" style="text-align:right">' + esc(title) + '</b>' +
      (sub ? '<span>' + esc(sub) + '</span>' : '') + '</div>' +
      (count ? '<div class="count">' + esc(count) + '</div>' : '') + '</div>';
  }
  function article(w) {
    // met l'article (der/die/das) en couleur
    return esc(w).replace(/\b(der|die|das)\b /g, '<em>$1</em> ');
  }
  function dots(n, i) {
    var s = '<div class="dots">';
    for (var k = 0; k < n; k++) s += '<i' + (k === i ? ' class="c"' : '') + '></i>';
    return s + '</div>';
  }

  // ---------- navigation entre écrans ----------
  var stack = [];
  function cur() { return stack[stack.length - 1]; }
  function go(s) { stack.push(s); draw(); }
  function back() {
    if (stack.length > 1) { stack.pop(); draw(); return true; }
    return false;
  }
  function draw() {
    var s = cur();
    hush();
    app.innerHTML = s.html();
    hint(s.hint ? s.hint() : [['▲▼◀▶', 'تحرّك'], ['OK', 'دخل'], ['↩', 'رجوع']]);
    focusTo(s.focus || 0);
    if (s.after) s.after();
  }
  function els() { return Array.prototype.slice.call(app.querySelectorAll('.f')); }
  function focusTo(i) {
    var e = els(); if (!e.length) return;
    i = Math.max(0, Math.min(e.length - 1, i));
    cur().focus = i;
    e.forEach(function (x, k) { x.classList.toggle('on', k === i); });
  }
  function move(dir) {
    var e = els(), s = cur(); if (e.length < 2) return;
    var a = e[s.focus || 0].getBoundingClientRect();
    var ax = a.left + a.width / 2, ay = a.top + a.height / 2, best = -1, bestD = 1e9;
    e.forEach(function (x, k) {
      if (k === (s.focus || 0)) return;
      var r = x.getBoundingClientRect(), dx = r.left + r.width / 2 - ax, dy = r.top + r.height / 2 - ay, main, side;
      if (dir === 'left') { main = -dx; side = Math.abs(dy); }
      else if (dir === 'right') { main = dx; side = Math.abs(dy); }
      else if (dir === 'up') { main = -dy; side = Math.abs(dx); }
      else { main = dy; side = Math.abs(dx); }
      if (main < 4) return;
      var d = main + side * 3;
      if (d < bestD) { bestD = d; best = k; }
    });
    if (best >= 0) focusTo(best);
  }
  function key(k) {
    var s = cur();
    if (s.key && s.key(k)) return;
    if (k === 'back') { if (!back() && N) { try { N.exit(); } catch (e) { } } return; }
    if (k === 'ok') { var e = els()[s.focus || 0]; if (e) act(e); return; }
    move(k);
  }
  function act(el) {
    var a = el.getAttribute('data-a');
    if (a && cur().act) cur().act(a, el);
  }
  window.tvKey = key;
  app.addEventListener('click', function (ev) {
    var el = ev.target.closest ? ev.target.closest('.f') : null;
    if (!el) return;
    focusTo(els().indexOf(el)); act(el);
  });
  // clavier / télécommande hors application Android (test sur navigateur)
  if (!N) {
    document.addEventListener('keydown', function (ev) {
      var m = { ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down', Enter: 'ok', ' ': 'ok', Escape: 'back', Backspace: 'back' }[ev.key];
      if (m) { ev.preventDefault(); key(m); }
    });
  }

  // ---------- écrans ----------
  function home() {
    return {
      html: function () {
        return '<div class="body home"><img class="logo" src="logo-white.png" alt="Talkify">' +
          '<h1>تعلّم الألمانية مع Talkify — ختار المستوى</h1><div class="levels">' +
          LEVELS.map(function (L, i) {
            var ok = L.lessons.length > 0;
            return '<div class="card lvl f' + (ok ? '' : ' soon') + '" data-a="' + i + '">' +
              (ok ? '' : '<div class="tag">قريبا</div>') +
              '<b class="de">' + L.id + '</b><span>' + L.ar + '</span>' +
              '<small>' + (ok ? L.lessons.length + ' درس' : 'فالطريق') + '</small></div>';
          }).join('') + '</div></div>';
      },
      hint: function () { return [['◀▶', 'ختار المستوى'], ['OK', 'دخل'], ['↩', 'خروج']]; },
      act: function (a) {
        var L = LEVELS[+a];
        if (!L.lessons.length) { toast('المستوى ' + L.id + ' غادي يتزاد قريبا إن شاء الله'); return; }
        go(level(L));
      },
      after: function () {
        if (N && !home.warned) {
          setTimeout(function () {
            try {
              if (!N.hasGerman()) { home.warned = true; toast('الصوت الألماني ما مفعّلش فهاد التلفازة', 5000); }
            } catch (e) { }
          }, 3500);
        }
      }
    };
  }

  function level(L) {
    return {
      html: function () {
        return top('Niveau ' + L.id, L.ar + ' — ختار الدرس') + '<div class="body"><div class="grid">' +
          L.lessons.map(function (x, i) {
            return '<div class="card les f" data-a="' + i + '"><i class="de">LEKTION ' + x.n + '</i>' +
              '<b class="de">' + esc(x.de) + '</b><span>' + esc(x.ar) + '</span></div>';
          }).join('') + '</div></div>';
      },
      act: function (a) { go(lesson(L, L.lessons[+a])); }
    };
  }

  function lesson(L, x) {
    var parts = [
      ['W', 'Wortschatz', 'المفردات', x.w.length + ' كلمة', vocab],
      ['G', 'Grammatik', 'القواعد', x.g.length + ' قواعد', grammar],
      ['D', 'Dialog', 'الحوار', 'سمع وعاود', dialog],
      ['Ü', 'Übungen', 'التمارين', x.q.length + ' أسئلة', quiz]
    ];
    return {
      html: function () {
        return top('Lektion ' + x.n + ' · ' + x.de, x.ar, L.id) + '<div class="body"><div class="parts">' +
          parts.map(function (p, i) {
            return '<div class="card part f" data-a="' + i + '"><div class="ic de">' + p[0] + '</div>' +
              '<b class="de">' + p[1] + '</b><span>' + p[2] + '</span><small>' + p[3] + '</small></div>';
          }).join('') + '</div></div>';
      },
      act: function (a) { go(parts[+a][4](x)); }
    };
  }

  function vocab(x) {
    var i = 0, shown = false, n = x.w.length;
    var s = {
      html: function () {
        if (i >= n) {
          return top('Wortschatz · Lektion ' + x.n, 'مراجعة جميع الكلمات', n + ' ✓') + '<div class="body"><div class="recap">' +
            x.w.map(function (w) { return '<div><b class="de">' + article(w[0]) + '</b><span>' + esc(w[1]) + '</span></div>'; }).join('') +
            '</div></div>';
        }
        var w = x.w[i];
        return top('Wortschatz · Lektion ' + x.n, x.ar, (i + 1) + ' / ' + n) +
          '<div class="body"><div class="card word"><div class="w de' + (w[0].length > 16 ? ' long' : '') + '">' + article(w[0]) + '</div>' +
          '<div class="tr ar' + (shown ? '' : ' hide') + '">' + (shown ? esc(w[1]) : '&nbsp;') + '</div></div>' + dots(n, i) + '</div>';
      },
      hint: function () {
        if (i >= n) return [['◀', 'رجع للكلمات'], ['↩', 'رجوع للدرس']];
        return [['OK', shown ? 'عاود الصوت' : 'بيّن المعنى'], ['▶', 'الكلمة الجاية'], ['◀', 'اللي قبل'], ['▼', 'صوت بشوية'], ['↩', 'رجوع']];
      },
      after: function () { if (i < n) speak(x.w[i][0]); },
      key: function (k) {
        if (k === 'right') { if (i < n) { i++; shown = false; draw(); } return true; }
        if (k === 'left') { if (i > 0) { i--; shown = false; draw(); } return true; }
        if (i >= n) return k !== 'back';
        if (k === 'ok') { if (!shown) { shown = true; draw(); } else speak(x.w[i][0]); return true; }
        if (k === 'down') { speak(x.w[i][0], true); return true; }
        if (k === 'up') return true;
        return false;
      }
    };
    return s;
  }

  function grammar(x) {
    var i = 0, n = x.g.length;
    return {
      html: function () {
        var g = x.g[i];
        return top('Grammatik · Lektion ' + x.n, x.ar, (i + 1) + ' / ' + n) +
          '<div class="body"><div class="card slide"><h2><span class="de">' + esc(g.t) + '</span>' +
          (g.s ? '<span class="ar">' + esc(g.s) + '</span>' : '') + '</h2>' +
          g.p.map(function (p) { return '<p class="ar">' + rich(p) + '</p>'; }).join('') +
          '<div class="ex' + (g.ex.length <= 3 ? ' one' : '') + '">' +
          g.ex.map(function (e) { return '<div><b class="de">' + esc(e[0]) + '</b><span>' + esc(e[1]) + '</span></div>'; }).join('') +
          '</div></div>' + dots(n, i) + '</div>';
      },
      hint: function () { return [['▶', 'القاعدة الجاية'], ['◀', 'اللي قبل'], ['OK', 'سمع الأمثلة'], ['↩', 'رجوع']]; },
      key: function (k) {
        if (k === 'right') { if (i < n - 1) { i++; draw(); } else toast('سالينا القواعد ديال هاد الدرس ✓'); return true; }
        if (k === 'left') { if (i > 0) { i--; draw(); } return true; }
        if (k === 'ok') { speak(x.g[i].ex.map(function (e) { return e[0]; }).join('. ')); return true; }
        if (k === 'up' || k === 'down') return true;
        return false;
      }
    };
  }
  // dans un paragraphe en darija, les mots allemands entre [crochets] passent en gras de gauche à droite
  function rich(p) {
    return esc(p).replace(/\[([^\]]+)\]/g, '<span class="de">$1</span>');
  }

  function dialog(x) {
    var k = 1, n = x.d.length, first = x.d[0][0];
    return {
      html: function () {
        return top('Dialog · Lektion ' + x.n, x.ar, k + ' / ' + n) + '<div class="dlg">' +
          x.d.slice(0, k).map(function (l, idx) {
            return '<div class="line' + (l[0] === first ? '' : ' b') + (idx === k - 1 ? ' last' : '') + '">' +
              '<div class="who">' + esc(l[0]) + '</div><div class="bub"><b class="de">' + esc(l[1]) + '</b>' +
              '<span>' + esc(l[2]) + '</span></div></div>';
          }).join('') + '</div>';
      },
      hint: function () { return [['OK', k < n ? 'الجملة الجاية' : 'عاود الصوت'], ['◀', 'رجع جملة'], ['▼', 'صوت بشوية'], ['↩', 'رجوع']]; },
      after: function () { speak(x.d[k - 1][1]); },
      key: function (key) {
        if (key === 'ok' || key === 'right') {
          if (k < n) { k++; draw(); } else if (key === 'ok') speak(x.d[k - 1][1]); else toast('سالينا الحوار ✓');
          return true;
        }
        if (key === 'left') { if (k > 1) { k--; draw(); } return true; }
        if (key === 'down') { speak(x.d[k - 1][1], true); return true; }
        if (key === 'up') return true;
        return false;
      }
    };
  }

  function quiz(x) {
    var qs, i, score, picked, opts;
    function start() { qs = shuffle(x.q); i = 0; score = 0; load(); }
    function load() { picked = -1; opts = shuffle(qs[i][1].map(function (t, k) { return { t: t, ok: k === 0 }; })); }
    start();
    var s = {
      html: function () {
        if (i >= qs.length) {
          var pct = Math.round(score * 100 / qs.length);
          return top('Übungen · Lektion ' + x.n, x.ar) + '<div class="body score"><div class="big">' + score + ' / ' + qs.length + '</div>' +
            '<h2>' + (pct >= 80 ? 'ممتاز! تبارك الله عليكم' : pct >= 50 ? 'مزيان! باقي شوية د المراجعة' : 'خاص نعاودو الدرس مرة أخرى') + '</h2>' +
            '<div class="btns"><div class="card btn f" data-a="again">عاود التمارين</div><div class="card btn f" data-a="exit">رجع للدرس</div></div></div>';
        }
        var q = qs[i];
        return top('Übungen · Lektion ' + x.n, x.ar, (i + 1) + ' / ' + qs.length) + '<div class="body">' +
          '<div class="q ' + (isAr(q[0]) ? 'ar' : 'de') + '">' + esc(q[0]).replace(/_{2,}/g, '<u>&nbsp;</u>') + '</div><div class="opts">' +
          opts.map(function (o, k) {
            var c = '';
            if (picked >= 0) c = o.ok ? ' good' : (k === picked ? ' bad' : ' dim');
            return '<div class="card opt f ' + (isAr(o.t) ? 'ar' : 'de') + c + '" data-a="' + k + '">' + esc(o.t) + '</div>';
          }).join('') + '</div><div class="verdict">' +
          (picked < 0 ? '' : opts[picked].ok ? '✓ صحيح!' : '✗ غلط — الجواب الصحيح بالأخضر') + '</div></div>';
      },
      hint: function () {
        if (i >= qs.length) return [['◀▶', 'ختار'], ['OK', 'دخل'], ['↩', 'رجوع']];
        return picked < 0 ? [['▲▼◀▶', 'ختار الجواب'], ['OK', 'أكّد'], ['↩', 'رجوع']] : [['OK', 'السؤال الجاي'], ['↩', 'رجوع']];
      },
      act: function (a) {
        if (a === 'again') { start(); s.focus = 0; draw(); return; }
        if (a === 'exit') { back(); return; }
        if (picked >= 0) return;
        picked = +a; if (opts[picked].ok) score++;
        var f = s.focus; draw(); focusTo(f);
        var full = qs[i][0].indexOf('__') >= 0 && !isAr(qs[i][0]) ? qs[i][0].replace(/_{2,}/, qs[i][1][0]) : (isAr(qs[i][1][0]) ? '' : qs[i][1][0]);
        if (full && !/^[\d\s:=?,.]+$/.test(full)) speak(full);
      },
      key: function (k) {
        if (i < qs.length && picked >= 0 && (k === 'ok' || k === 'right')) {
          i++; if (i < qs.length) load(); s.focus = 0; draw(); return true;
        }
        return false;
      }
    };
    return s;
  }

  go(home());
})();
