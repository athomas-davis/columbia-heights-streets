/* Rowhouses that double as bars. A house's full height, to the very tip of its roof,
 * is the number it stands for, so the drawing can be read as a chart. */
(function (root) {
  var n = function (v) { return Math.round(v * 100) / 100; };
  function rect(x, y, w, h, a) { return '<rect x="' + n(x) + '" y="' + n(y) + '" width="' + n(w) + '" height="' + n(h) + '"' + (a || '') + '/>'; }
  function path(d, a) { return '<path d="' + d + '"' + (a || '') + '/>'; }

  // kinds: turret, gable, mansard, cornice, flats, porch, cottage
  function house(kind, x, w, h, base, s) {
    var top = base - h, out = '', body = ' class="hb" fill="' + s.fill + '" stroke="' + s.stroke + '" stroke-width="' + s.sw + '" stroke-linejoin="round"';
    var win = ' fill="' + s.win + '"' + (s.winStroke ? ' stroke="' + s.stroke + '" stroke-width="' + n(s.sw * .7) + '"' : '');
    var line = ' fill="none" stroke="' + (s.detail || s.stroke) + '" stroke-width="' + n(s.sw * .8) + '" stroke-linecap="round" stroke-linejoin="round"';
    var door = ' fill="' + (s.door || s.win) + '"' + (s.winStroke ? ' stroke="' + s.stroke + '" stroke-width="' + n(s.sw * .7) + '"' : '');
    var u = w / 10, floor = s.floor || w * .62;
    function arched(cx, y, ww, hh) { return path('M' + n(cx - ww / 2) + ' ' + n(y + hh) + 'V' + n(y + ww / 2) + 'a' + n(ww / 2) + ' ' + n(ww / 2) + ' 0 0 1 ' + n(ww) + ' 0V' + n(y + hh) + 'Z', win); }
    function sq(cx, y, ww, hh) { return rect(cx - ww / 2, y, ww, hh, win); }
    function doorAt(cx, ww, hh) { return path('M' + n(cx - ww / 2) + ' ' + n(base) + 'V' + n(base - hh + ww / 2) + 'a' + n(ww / 2) + ' ' + n(ww / 2) + ' 0 0 1 ' + n(ww) + ' 0V' + n(base) + 'Z', door); }
    // rows of windows between the eave and the ground floor
    function rows(eave, cols, ww, hh, fn) {
      var room = base - eave - floor * .15, count = Math.max(1, Math.round(room / floor)), step = room / count, o = '';
      for (var r = 0; r < count; r++) {
        var y = eave + r * step + (step - hh) * .52;
        cols.forEach(function (c, i) { if (r === count - 1 && c.door) return; o += (fn || sq)(x + c.at * u, y, (c.w || ww), hh); });
      }
      return o;
    }
    var ww = u * 1.9, hh = Math.min(floor * .5, u * 3.1), eave;
    if (kind === 'turret') {
      var cone = Math.min(h * .27, w * .8), tw = u * 5; eave = top + cone * 1.15;
      out += path('M' + n(x + tw * .8) + ' ' + n(base) + 'V' + n(eave + u * .7) + 'H' + n(x + w) + 'V' + n(base) + 'Z', body);
      out += path('M' + n(x) + ' ' + n(base) + 'V' + n(top + cone) + 'H' + n(x + tw) + 'V' + n(base) + 'Z', body);
      out += path('M' + n(x - u * .35) + ' ' + n(top + cone) + 'L' + n(x + tw / 2) + ' ' + n(top) + 'L' + n(x + tw + u * .35) + ' ' + n(top + cone) + 'Z', body.replace(s.fill, s.roof || s.fill));
      out += rows(eave + u * .3, [{ at: 1.55, w: u * 1.35 }, { at: 3.45, w: u * 1.35 }, { at: 7.5, door: 1 }], ww, hh) + doorAt(x + u * 7.5, u * 2.3, u * 4.2);
    } else if (kind === 'gable') {
      var g = Math.min(h * .24, w * .55); eave = top + g;
      out += path('M' + n(x) + ' ' + n(base) + 'V' + n(eave) + 'L' + n(x + w / 2) + ' ' + n(top) + 'L' + n(x + w) + ' ' + n(eave) + 'V' + n(base) + 'Z', body);
      out += '<circle cx="' + n(x + w / 2) + '" cy="' + n(eave - g * .28) + '" r="' + n(u * .95) + '"' + win + '/>';
      out += rows(eave, [{ at: 2.6 }, { at: 7.4, door: 1 }], ww, hh, arched) + doorAt(x + u * 7.4, u * 2.3, u * 4.2);
    } else if (kind === 'mansard') {
      var m = Math.min(h * .22, w * .5); eave = top + m;
      out += rect(x, eave, w, base - eave, body);
      out += path('M' + n(x - u * .2) + ' ' + n(eave) + 'L' + n(x + u * .9) + ' ' + n(top) + 'H' + n(x + w - u * .9) + 'L' + n(x + w + u * .2) + ' ' + n(eave) + 'Z', body.replace(s.fill, s.roof || s.fill));
      out += [3, 7].map(function (a) { return arched(x + a * u, top + m * .26, u * 1.6, m * .56); }).join('');
      out += rows(eave, [{ at: 2 }, { at: 5 }, { at: 8, door: 1 }], u * 1.6, hh) + doorAt(x + u * 8, u * 2.1, u * 4.2);
    } else if (kind === 'cornice') {
      var c = u * 1.1; eave = top + c;
      out += rect(x, eave, w, base - eave, body) + rect(x - u * .35, top, w + u * .7, c, body);
      out += rows(eave, [{ at: 1.7, w: u * 1.3 }, { at: 3.5, w: u * 1.3 }, { at: 7.6, door: 1 }], ww, hh) + doorAt(x + u * 7.6, u * 2.3, u * 4.2);
      out += path('M' + n(x + u * 5.3) + ' ' + n(eave) + 'V' + n(base), line);
    } else if (kind === 'flats') {
      eave = top + u * 1.2;
      out += path('M' + n(x) + ' ' + n(base) + 'V' + n(eave) + 'H' + n(x + u * 3.2) + 'V' + n(top) + 'H' + n(x + u * 6.8) + 'V' + n(eave) + 'H' + n(x + w) + 'V' + n(base) + 'Z', body);
      out += rows(eave, [{ at: 1.7 }, { at: 5, door: 1 }, { at: 8.3 }], u * 1.55, hh * .86) + doorAt(x + w / 2, u * 2.5, u * 4);
    } else if (kind === 'porch') {
      var d = Math.min(h * .16, w * .36); eave = top + d;
      out += rect(x, eave, w, base - eave, body);
      out += path('M' + n(x + u * 2.6) + ' ' + n(eave) + 'V' + n(top + d * .55) + 'L' + n(x + w / 2) + ' ' + n(top) + 'L' + n(x + u * 7.4) + ' ' + n(top + d * .55) + 'V' + n(eave) + 'Z', body.replace(s.fill, s.roof || s.fill));
      out += rows(eave, [{ at: 2.7 }, { at: 7.3, door: 1 }], u * 2.1, hh) + doorAt(x + u * 7.3, u * 2.2, u * 3.9);
      out += path('M' + n(x) + ' ' + n(base - u * 4.9) + 'H' + n(x + w), line);
    } else {
      var k = Math.min(h * .42, w * .6); eave = top + k;
      out += rect(x + u * .6, eave, w - u * 1.2, base - eave, body);
      out += path('M' + n(x) + ' ' + n(eave) + 'L' + n(x + w / 2) + ' ' + n(top) + 'L' + n(x + w) + ' ' + n(eave) + 'Z', body.replace(s.fill, s.roof || s.fill));
      out += rows(eave, [{ at: 3 }, { at: 7, door: 1 }], ww, hh) + doorAt(x + u * 7, u * 2.2, u * 4);
    }
    return out;
  }
  var KINDS = ['turret', 'cornice', 'gable', 'mansard', 'porch', 'flats', 'turret', 'gable', 'cornice', 'porch', 'mansard', 'flats'];
  var api = { house: house, KINDS: KINDS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.CHHouses = api;
})(typeof window !== 'undefined' ? window : globalThis);
