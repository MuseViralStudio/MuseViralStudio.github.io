/* MuseViralStudio i18n — auto-detect browser language, manual switch persists.
   Priority: ?lang= > localStorage(mvs-lang, manual) > navigator.languages > en.
   In-place swap (no redirect): bots/social crawlers keep seeing EN canonical.
   Usage: <script src="/assets/i18n.js" defer></script>
          <span data-i18n="nav.guides">Guides</span>
          <section data-lang="ja">…</section>  (shown only when lang matches)
   Page-specific strings: window.MVS_I18N_PAGE = {ja:{...},ko:{...}} before load. */
(function () {
  'use strict';
  var SUPPORTED = ['en', 'zh-Hant', 'zh-Hans', 'ja', 'ko'];
  var LABELS = { en: 'EN', 'zh-Hant': '繁體', 'zh-Hans': '简体', ja: '日本語', ko: '한국어' };
  var DICT = {
    en: { 'nav.guides': 'Guides', 'nav.trend': 'Trend', 'nav.meme': 'Meme', 'nav.store': 'Store ↗',
      'nav.games': 'Games', 'nav.links': 'Links', 'nav.free': 'Free Tools',
      'ui.lang': 'Language', 'ui.readMore': 'Read more', 'ui.updated': 'Updated',
      'ui.freeSample': 'Free sample', 'ui.getStarted': 'Get started' },
    'zh-Hant': { 'nav.guides': '指南', 'nav.trend': '趨勢', 'nav.meme': '迷因', 'nav.store': '商店 ↗',
      'nav.games': '遊戲', 'nav.links': '入口', 'nav.free': '免費工具',
      'ui.lang': '語言', 'ui.readMore': '閱讀更多', 'ui.updated': '更新於',
      'ui.freeSample': '免費樣本', 'ui.getStarted': '開始使用' },
    'zh-Hans': { 'nav.guides': '指南', 'nav.trend': '趋势', 'nav.meme': '梗文化', 'nav.store': '商店 ↗',
      'nav.games': '游戏', 'nav.links': '入口', 'nav.free': '免费工具',
      'ui.lang': '语言', 'ui.readMore': '阅读更多', 'ui.updated': '更新于',
      'ui.freeSample': '免费样本', 'ui.getStarted': '开始使用' },
    ja: { 'nav.guides': 'ガイド', 'nav.trend': 'トレンド', 'nav.meme': 'ミーム', 'nav.store': 'ストア ↗',
      'nav.games': 'ゲーム', 'nav.links': 'リンク', 'nav.free': '無料ツール',
      'ui.lang': '言語', 'ui.readMore': '続きを読む', 'ui.updated': '更新日',
      'ui.freeSample': '無料サンプル', 'ui.getStarted': 'はじめる' },
    ko: { 'nav.guides': '가이드', 'nav.trend': '트렌드', 'nav.meme': '밈', 'nav.store': '스토어 ↗',
      'nav.games': '게임', 'nav.links': '링크', 'nav.free': '무료 도구',
      'ui.lang': '언어', 'ui.readMore': '더 보기', 'ui.updated': '업데이트',
      'ui.freeSample': '무료 샘플', 'ui.getStarted': '시작하기' }
  };

  function normalize(tag) {
    if (!tag) return null;
    tag = String(tag).toLowerCase();
    if (tag.indexOf('zh') === 0) {
      if (/(hant|tw|hk|mo)/.test(tag)) return 'zh-Hant';
      return 'zh-Hans';
    }
    var base = tag.split('-')[0];
    return SUPPORTED.indexOf(base) >= 0 ? base : null;
  }
  function detect(search, stored, navLangs) {
    var m = /[?&]lang=([^&]+)/.exec(search || '');
    if (m) { var q = normalize(decodeURIComponent(m[1])); if (q) return { lang: q, source: 'url' }; }
    var s = normalize(stored);
    if (s) return { lang: s, source: 'manual' };
    var list = navLangs || [];
    for (var i = 0; i < list.length; i++) {
      var n = normalize(list[i]);
      if (n) return { lang: n, source: 'browser' };
    }
    return { lang: 'en', source: 'default' };
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { normalize: normalize, detect: detect, SUPPORTED: SUPPORTED };
    return;
  }

  var page = window.MVS_I18N_PAGE || {};
  function t(lang, key) {
    return (page[lang] && page[lang][key]) || (DICT[lang] && DICT[lang][key]) ||
           (page.en && page.en[key]) || DICT.en[key] || null;
  }
  function apply(lang) {
    document.documentElement.lang = lang;
    document.documentElement.dir = 'ltr'; /* ar/he added later -> rtl */
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var v = t(lang, el.getAttribute('data-i18n'));
      if (v) el.textContent = v;
    });
    document.querySelectorAll('[data-lang]').forEach(function (el) {
      el.style.display = el.getAttribute('data-lang') === lang ? '' : 'none';
    });
    var title = t(lang, 'meta.title'); if (title) document.title = title;
    var desc = t(lang, 'meta.description');
    var meta = document.querySelector('meta[name="description"]');
    if (desc && meta) meta.setAttribute('content', desc);
    document.querySelectorAll('[data-mvs-lang-btn]').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-mvs-lang-btn') === lang ? 'true' : 'false');
      b.style.opacity = b.getAttribute('data-mvs-lang-btn') === lang ? '1' : '.55';
    });
    try {
      document.querySelectorAll('[data-i18n-date]').forEach(function (el) {
        var d = new Date(el.getAttribute('data-i18n-date'));
        if (!isNaN(d)) el.textContent = new Intl.DateTimeFormat(lang).format(d);
      });
    } catch (e) { /* keep original text */ }
  }
  function switcher() {
    var bar = document.createElement('div');
    bar.setAttribute('role', 'group');
    bar.setAttribute('aria-label', 'Language');
    bar.style.cssText = 'position:fixed;right:12px;bottom:12px;z-index:99;display:flex;gap:4px;' +
      'background:rgba(17,17,16,.88);padding:6px 8px;border-radius:999px;backdrop-filter:blur(8px)';
    SUPPORTED.forEach(function (lang) {
      var b = document.createElement('button');
      b.textContent = LABELS[lang];
      b.setAttribute('data-mvs-lang-btn', lang);
      b.style.cssText = 'background:none;border:0;color:#f4f1ea;font:700 12px system-ui;' +
        'cursor:pointer;padding:2px 6px;border-radius:999px';
      b.addEventListener('click', function () {
        try { localStorage.setItem('mvs-lang', lang); } catch (e) {}
        apply(lang);
      });
      bar.appendChild(b);
    });
    document.body.appendChild(bar);
  }
  function init() {
    var stored = null;
    try { stored = localStorage.getItem('mvs-lang'); } catch (e) {}
    var r = detect(location.search, stored, navigator.languages || [navigator.language]);
    apply(r.lang);
    switcher();
    apply(r.lang); /* paint switcher active state */
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
