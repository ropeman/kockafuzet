/* Theme and the settings dialog (⚙ in the header). Loaded in <head> on every page, so the theme is applied before the
   page paints and the dialog also works on pages without the app. Settings are kept in this browser only.
   Keys: kf.theme ('light' | 'dark', absent = follow the device), tt.autonext (seconds, 0 = off), tt.mute, tt.autoread. */
(function () {
  var KEY = 'kf.theme', root = document.documentElement;
  var sysDark = function () { try { return matchMedia('(prefers-color-scheme: dark)').matches; } catch (e) { return false; } };
  var getJSON = function (k, d) { try { var v = localStorage.getItem(k); if (v != null) return JSON.parse(v); } catch (e) {} return d; };
  var setJSON = function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  var themePref = function () { var v = null; try { v = localStorage.getItem(KEY); } catch (e) {} return v === 'light' || v === 'dark' ? v : 'auto'; };
  var current = function () { return root.getAttribute('data-theme') || (sysDark() ? 'dark' : 'light'); };
  function applyTheme(p) {
    if (p === 'light' || p === 'dark') { root.setAttribute('data-theme', p); try { localStorage.setItem(KEY, p); } catch (e) {} }
    else { root.removeAttribute('data-theme'); try { localStorage.removeItem(KEY); } catch (e) {} }
    root.classList.toggle('is-dark', current() === 'dark');
  }
  var saved = themePref();
  if (saved !== 'auto') root.setAttribute('data-theme', saved);
  root.classList.toggle('is-dark', current() === 'dark');
  try { matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function () { root.classList.toggle('is-dark', current() === 'dark'); }); } catch (e) {}

  var AUTO = [0, 2, 3, 5, 8];
  var autoSecs = function () { var v = Number(getJSON('tt.autonext', 3)); return AUTO.indexOf(v) >= 0 ? v : 3; };
  function changed(key, value) { try { document.dispatchEvent(new CustomEvent('kf-settings', { detail: { key: key, value: value } })); } catch (e) {} }

  function el(tag, attrs, kids) {
    var n = document.createElement(tag), k;
    for (k in attrs || {}) { if (k === 'text') n.textContent = attrs[k]; else if (k.slice(0, 2) === 'on') n.addEventListener(k.slice(2), attrs[k]); else n.setAttribute(k, attrs[k]); }
    (kids || []).forEach(function (c) { if (c) n.appendChild(c); });
    return n;
  }
  // a row of pill buttons; exactly one is pressed
  function seg(label, options, cur, pickFn) {
    var id = 'set-' + Math.random().toString(36).slice(2, 8), wrap = el('div', { class: 'set-seg', role: 'group', 'aria-labelledby': id });
    options.forEach(function (o) {
      var b = el('button', { type: 'button', class: 'set-opt', 'aria-pressed': String(o[0] === cur), text: o[1],
        onclick: function () { [].forEach.call(wrap.children, function (x) { x.setAttribute('aria-pressed', String(x === b)); }); pickFn(o[0]); } });
      wrap.appendChild(b);
    });
    return el('div', { class: 'set-row' }, [el('div', { class: 'set-lab', id: id, text: label }), wrap]);
  }
  function note(t) { return el('p', { class: 'set-note', text: t }); }

  var ov = null, opener = null;
  function close() {
    if (!ov) return;
    document.removeEventListener('keydown', onKey, true);
    ov.parentNode && ov.parentNode.removeChild(ov); ov = null;
    if (opener && opener.focus) opener.focus();
  }
  function onKey(e) {
    if (e.key === 'Escape') { e.preventDefault(); close(); return; }
    if (e.key === 'Tab' && ov) {   // keep the keyboard inside the dialog
      var f = ov.querySelectorAll('button'), first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  }
  function open() {
    if (ov) return;
    opener = document.activeElement;
    var card = el('div', { class: 'set-card', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'set-title' }, [
      el('div', { class: 'set-head' }, [
        el('h2', { id: 'set-title', text: 'Beállítások' }),
        el('button', { type: 'button', class: 'set-x', 'aria-label': 'Bezárás', text: '✕', onclick: close })]),
      seg('Megjelenés', [['light', 'Világos'], ['dark', 'Sötét'], ['auto', 'Mint a készülék']], themePref(), function (v) { applyTheme(v); changed('theme', v); }),
      seg('Következő feladat magától', [[0, 'Ki'], [2, '2 mp'], [3, '3 mp'], [5, '5 mp'], [8, '8 mp']], autoSecs(), function (v) { setJSON('tt.autonext', v); changed('tt.autonext', v); }),
      note('Válasz után ennyi másodperc múlva jön a következő feladat, jó és hibás válasz után is. Ha a gyerek közben megérint valamit (például a magyarázatot), a számlálás megáll.'),
      seg('Hangjelzés válasznál', [[false, 'Be'], [true, 'Ki']], !!getJSON('tt.mute', false), function (v) { setJSON('tt.mute', v); changed('tt.mute', v); }),
      seg('Feladat felolvasása magától', [[true, 'Be'], [false, 'Ki']], !!getJSON('tt.autoread', false), function (v) { setJSON('tt.autoread', v); changed('tt.autoread', v); }),
      note('Felolvasni csak akkor tud, ha az eszközön van magyar hang.'),
      note('A beállítások csak ezen az eszközön, ebben a böngészőben érvényesek.'),
      el('div', { class: 'set-foot' }, [el('button', { type: 'button', class: 'btn primary', text: 'Kész', onclick: close })])
    ]);
    ov = el('div', { class: 'set-ov', onclick: function (e) { if (e.target === ov) close(); } }, [card]);
    document.body.appendChild(ov);
    document.addEventListener('keydown', onKey, true);
    var first = card.querySelector('.set-opt[aria-pressed="true"]') || card.querySelector('button');
    if (first) first.focus();
  }
  window.kfSettings = { open: open, close: close };
  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.getElementById('settings-btn');
    if (btn) btn.addEventListener('click', open);
  });
})();
