/*!
 * NatalTheme — enfeites natalinos sutis para hover em menus/botões + cursor natalino.
 * Uso:
 *   <script src="natal-theme.js" data-natal-auto></script>        (liga cursor + rastro)
 *   <a data-natal="hat">Início</a>   <button data-natal="snow">Comprar</button>
 *   NatalTheme.init({ cursor: true, trail: true, auto: { 'nav a': 'hat', '.btn': 'snow' } })
 * Enfeite de topo (::before): hat
 * Efeitos de base  (::after): lights | snow       — menu: hat, lights · botões: snow
 * Exibe fixo quando o item tem aria-current ou a classe .natal-on.
 */
(function () {
  if (window.NatalTheme) return;
  var C = { red: '#C8102E', redDark: '#7A1414', snow: '#FBF8F2', line: '#E4DACB', green: '#1F6B3A', green2: '#2C8550', gold: '#E0A82E', blue: '#2E6FB7' };
  var NS = "xmlns='http://www.w3.org/2000/svg'";
  var url = function (s) { return 'url("data:image/svg+xml,' + encodeURIComponent(s) + '")'; };

  var SVG = {
    hat: "<svg " + NS + " viewBox='0 0 40 32'><path d='M7 24C9 14 14 6 21 5C27 4 31 8 33 13L29.5 15C27.5 12 25.5 12 24.5 14C23.5 17 27 21 33 24Z' fill='" + C.red + "'/><path d='M21 5C16 8 13.5 15 12.5 24H7C9 14 14 6 21 5Z' fill='" + C.redDark + "' opacity='.28'/><rect x='4' y='21.5' width='32' height='8.5' rx='4.25' fill='" + C.snow + "' stroke='" + C.line + "'/><circle cx='33' cy='14' r='4' fill='" + C.snow + "' stroke='" + C.line + "'/></svg>",
    lights: "<svg " + NS + " viewBox='0 0 60 10'><path d='M0 2Q7.5 5.5 15 2T30 2T45 2T60 2' fill='none' stroke='#3a3a3a' stroke-width='.7'/><ellipse cx='7.5' cy='6.6' rx='1.9' ry='2.5' fill='" + C.red + "'/><ellipse cx='22.5' cy='6.6' rx='1.9' ry='2.5' fill='" + C.gold + "'/><ellipse cx='37.5' cy='6.6' rx='1.9' ry='2.5' fill='" + C.green2 + "'/><ellipse cx='52.5' cy='6.6' rx='1.9' ry='2.5' fill='" + C.blue + "'/></svg>",
    arrow: "<svg " + NS + " width='24' height='28' viewBox='0 0 24 28'><defs><pattern id='p' width='5' height='5' patternUnits='userSpaceOnUse' patternTransform='rotate(45)'><rect width='2' height='5' fill='" + C.red + "'/></pattern></defs><path d='M3 2V22L8.2 17.3L11.6 25.2L15.2 23.6L11.9 15.9H18.8Z' fill='#fff'/><path d='M3 2V22L8.2 17.3L11.6 25.2L15.2 23.6L11.9 15.9H18.8Z' fill='url(%23p)' stroke='" + C.redDark + "' stroke-width='1.4' stroke-linejoin='round'/></svg>",
    cane: "<svg " + NS + " width='28' height='28' viewBox='0 0 28 28'><g fill='none' stroke-linecap='round'><path d='M4 4L18.5 18.5A4.6 4.6 0 0 1 25 12' stroke='" + C.redDark + "' stroke-width='6'/><path d='M4 4L18.5 18.5A4.6 4.6 0 0 1 25 12' stroke='#fff' stroke-width='4'/><path d='M4 4L18.5 18.5A4.6 4.6 0 0 1 25 12' stroke='" + C.red + "' stroke-width='4' stroke-linecap='butt' stroke-dasharray='2.4 2.6'/></g></svg>",
    flake: "<svg " + NS + " viewBox='0 0 20 20' fill='none' stroke='currentColor' stroke-width='1.6' stroke-linecap='round'><path d='M10 1v18M2.2 5.5l15.6 9M2.2 14.5l15.6-9M7.5 2.5L10 5l2.5-2.5M7.5 17.5L10 15l2.5 2.5'/></svg>"
  };
  // %23 already encoded in arrow pattern ref; avoid double encoding
  var arrowUrl = 'url("data:image/svg+xml,' + encodeURIComponent(SVG.arrow).replace(/%2523/g, '%23') + '")';

  var ON = function (v, pe) {
    var s = '[data-natal~="' + v + '"]';
    return s + ':hover::' + pe + ',' + s + ':focus-visible::' + pe + ',' + s + '[aria-current]::' + pe + ',' + s + '.natal-on::' + pe;
  };
  var spring = 'cubic-bezier(.34,1.56,.64,1)';

  var CSS = [
    ':root{--natal-hat:' + url(SVG.hat) + ';--natal-lights:' + url(SVG.lights) + ';--natal-flake:#fff}',
    ':where([data-natal]){position:relative}',
    '[data-natal]::before,[data-natal]::after{pointer-events:none;position:absolute;z-index:2;opacity:0}',
    '[data-natal~="hat"]::before{content:"";background:center/contain no-repeat}',
    /* hat — encaixado no canto superior esquerdo */
    '[data-natal~="hat"]::before{background-image:var(--natal-hat);width:calc(1.45em*var(--natal-scale,1));height:calc(1.16em*var(--natal-scale,1));top:calc(-.74em*var(--natal-scale,1));left:-.5em;transform-origin:35% 100%;transform:translateY(.3em) rotate(-26deg) scale(.35);transition:transform .45s ' + spring + ',opacity .18s}',
    ON('hat', 'before') + '{opacity:1;transform:translateY(0) rotate(-16deg) scale(1)}',
    /* lights — cordão de luzes sob o item */
    '[data-natal~="lights"]::after{content:"";height:.5em;left:0;right:0;bottom:-.55em;background:var(--natal-lights) 0 0/3em 100% repeat-x;clip-path:inset(0 100% 0 0);transition:clip-path .5s ease,opacity .15s}',
    ON('lights', 'after') + '{opacity:1;clip-path:inset(0 0 0 0);animation:natal-twinkle 1.4s steps(2) infinite}',
    '@keyframes natal-twinkle{50%{filter:brightness(1.3) saturate(1.4)}}',
    /* snow — neve caindo dentro do botão */
    '[data-natal~="snow"]::after{content:"";inset:0;border-radius:inherit;background:radial-gradient(circle,var(--natal-flake) 1px,transparent 1.6px) 0 0/14px 14px,radial-gradient(circle,var(--natal-flake) .7px,transparent 1.2px) 7px 4px/10px 10px;transition:opacity .3s}',
    ON('snow', 'after') + '{opacity:.55;animation:natal-fall 5s linear infinite}',
    '@keyframes natal-fall{to{background-position:0 70px,7px 74px}}',
    /* cursor */
    'html.natal-cursor,html.natal-cursor *{cursor:' + arrowUrl + ' 3 2,auto}',
    'html.natal-cursor :is(a[href],button,[role=button],[role=tab],[role=menuitem],label,select,summary,[data-natal]),html.natal-cursor :is(a[href],button,[role=button],[data-natal]) *{cursor:' + url(SVG.cane) + ' 3 3,pointer}',
    'html.natal-cursor :is(input:not([type=button],[type=submit],[type=checkbox],[type=radio]),textarea,[contenteditable]){cursor:text}',
    '.natal-trail{position:fixed;inset:0;pointer-events:none;z-index:2147483647;overflow:hidden}',
    '.natal-trail span{position:absolute;left:0;top:0;display:block}',
    '@media (prefers-reduced-motion:reduce){[data-natal]::before,[data-natal]::after{transition:opacity .15s!important;animation:none!important}}'
  ].join('\n');

  var styleEl, trailEl, onMove, flakeTpl, opts = {};
  var reduced = function () { return window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches; };

  function ensureStyle(nonce) {
    if (styleEl) return;
    styleEl = document.createElement('style');
    styleEl.id = 'natal-theme';
    if (nonce) styleEl.nonce = nonce;
    styleEl.textContent = CSS;
    document.head.appendChild(styleEl);
  }

  function startTrail(color) {
    if (!document.body) return;
    if (!flakeTpl) flakeTpl = new DOMParser().parseFromString(SVG.flake, 'image/svg+xml').documentElement;
    trailEl = document.createElement('div');
    trailEl.className = 'natal-trail';
    trailEl.setAttribute('aria-hidden', 'true');
    document.body.appendChild(trailEl);
    var lx = 0, ly = 0, lt = 0;
    onMove = function (e) {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      var now = performance.now(), dx = e.clientX - lx, dy = e.clientY - ly;
      if (now - lt < 45 || dx * dx + dy * dy < 700 || trailEl.childNodes.length > 22) return;
      lx = e.clientX; ly = e.clientY; lt = now;
      var s = document.createElement('span'), size = 6 + Math.random() * 5;
      var f = flakeTpl.cloneNode(true);
      s.style.width = s.style.height = size + 'px';
      s.style.color = color;
      f.style.cssText = 'width:100%;height:100%;display:block';
      s.appendChild(f);
      trailEl.appendChild(s);
      var x = e.clientX + 10 + Math.random() * 8, y = e.clientY + 14, drift = (Math.random() - .5) * 18, rot = (Math.random() - .5) * 180;
      var a = s.animate([
        { transform: 'translate(' + x + 'px,' + y + 'px) rotate(0)', opacity: .85 },
        { transform: 'translate(' + (x + drift) + 'px,' + (y + 26 + Math.random() * 14) + 'px) rotate(' + rot + 'deg)', opacity: 0 }
      ], { duration: 900 + Math.random() * 400, easing: 'ease-out' });
      a.onfinish = function () { s.remove(); };
    };
    window.addEventListener('pointermove', onMove, { passive: true });
  }

  function applyAuto(map) {
    Object.keys(map || {}).forEach(function (sel) {
      var els; try { els = document.querySelectorAll(sel); } catch (e) { return; }
      els.forEach(function (el) { if (!el.hasAttribute('data-natal')) el.setAttribute('data-natal', map[sel]); });
    });
  }

  var API = {
    init: function (o) {
      API.destroy(true);
      opts = Object.assign({ cursor: true, trail: true, trailColor: '#9DB9CF', auto: null, nonce: null }, o || {});
      ensureStyle(opts.nonce);
      document.documentElement.classList.toggle('natal-cursor', !!opts.cursor);
      if (opts.trail && !reduced()) startTrail(opts.trailColor);
      if (opts.auto) applyAuto(opts.auto);
      return API;
    },
    destroy: function (keepStyle) {
      document.documentElement.classList.remove('natal-cursor');
      if (onMove) window.removeEventListener('pointermove', onMove);
      if (trailEl) trailEl.remove();
      onMove = trailEl = null;
      if (!keepStyle && styleEl) { styleEl.remove(); styleEl = null; }
    },
    decorate: applyAuto,
    svg: SVG
  };
  window.NatalTheme = API;

  var me = document.currentScript;
  if (me && me.hasAttribute('data-natal-auto')) {
    var go = function () { API.init({ nonce: me.nonce || null, trail: me.getAttribute('data-natal-trail') !== 'false', cursor: me.getAttribute('data-natal-cursor') !== 'false' }); };
    document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', go) : go();
  } else {
    ensureStyle(me && me.nonce);
  }
})();
