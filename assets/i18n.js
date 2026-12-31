/* MuseViralStudio i18n v2 — 26 popular languages, auto-detect, manual persists.
   Priority: ?lang= > localStorage(mvs-lang) > navigator.languages > en.
   In-place swap (no redirect): bots keep EN canonical. RTL: ar/he/fa/ur.
   Usage: <script src="/assets/i18n.js" defer></script> <span data-i18n="nav.guides">Guides</span>
          <section data-lang="ja">…</section>  window.MVS_I18N_PAGE={ja:{...}} before load. */
(function () {
  'use strict';
  var SUPPORTED = ["en", "zh-Hant", "zh-Hans", "ja", "ko", "es", "pt", "fr", "de", "it", "nl", "ru", "uk", "pl", "tr", "ar", "he", "fa", "hi", "bn", "ur", "id", "ms", "vi", "th", "fil"];
  var LABELS = {"en": "English", "zh-Hant": "繁體中文", "zh-Hans": "简体中文", "ja": "日本語", "ko": "한국어", "es": "Español", "pt": "Português", "fr": "Français", "de": "Deutsch", "it": "Italiano", "nl": "Nederlands", "ru": "Русский", "uk": "Українська", "pl": "Polski", "tr": "Türkçe", "ar": "العربية", "he": "עברית", "fa": "فارسی", "hi": "हिन्दी", "bn": "বাংলা", "ur": "اردو", "id": "Bahasa Indonesia", "ms": "Bahasa Melayu", "vi": "Tiếng Việt", "th": "ไทย", "fil": "Filipino"};
  var RTL = ["ar", "he", "fa", "ur"];
  var DICT = {
  "en": {
    "nav.guides": "Guides",
    "nav.trend": "Trend",
    "nav.meme": "Meme",
    "nav.store": "Store ↗",
    "nav.games": "Games",
    "nav.links": "Links",
    "nav.free": "Free Tools",
    "ui.lang": "Language",
    "ui.readMore": "Read more",
    "ui.updated": "Updated",
    "ui.freeSample": "Free sample",
    "ui.getStarted": "Get started"
  },
  "zh-Hant": {
    "nav.guides": "指南",
    "nav.trend": "趨勢",
    "nav.meme": "迷因",
    "nav.store": "商店 ↗",
    "nav.games": "遊戲",
    "nav.links": "入口",
    "nav.free": "免費工具",
    "ui.lang": "語言",
    "ui.readMore": "閱讀更多",
    "ui.updated": "更新於",
    "ui.freeSample": "免費樣本",
    "ui.getStarted": "開始使用"
  },
  "zh-Hans": {
    "nav.guides": "指南",
    "nav.trend": "趋势",
    "nav.meme": "梗文化",
    "nav.store": "商店 ↗",
    "nav.games": "游戏",
    "nav.links": "入口",
    "nav.free": "免费工具",
    "ui.lang": "语言",
    "ui.readMore": "阅读更多",
    "ui.updated": "更新于",
    "ui.freeSample": "免费样本",
    "ui.getStarted": "开始使用"
  },
  "ja": {
    "nav.guides": "ガイド",
    "nav.trend": "トレンド",
    "nav.meme": "ミーム",
    "nav.store": "ストア ↗",
    "nav.games": "ゲーム",
    "nav.links": "リンク",
    "nav.free": "無料ツール",
    "ui.lang": "言語",
    "ui.readMore": "続きを読む",
    "ui.updated": "更新日",
    "ui.freeSample": "無料サンプル",
    "ui.getStarted": "はじめる"
  },
  "ko": {
    "nav.guides": "가이드",
    "nav.trend": "트렌드",
    "nav.meme": "밈",
    "nav.store": "스토어 ↗",
    "nav.games": "게임",
    "nav.links": "링크",
    "nav.free": "무료 도구",
    "ui.lang": "언어",
    "ui.readMore": "더 보기",
    "ui.updated": "업데이트",
    "ui.freeSample": "무료 샘플",
    "ui.getStarted": "시작하기"
  },
  "es": {
    "nav.guides": "Guías",
    "nav.trend": "Tendencias",
    "nav.meme": "Memes",
    "nav.store": "Tienda ↗",
    "nav.games": "Juegos",
    "nav.links": "Enlaces",
    "nav.free": "Herramientas gratis",
    "ui.lang": "Idioma",
    "ui.readMore": "Leer más",
    "ui.updated": "Actualizado",
    "ui.freeSample": "Muestra gratis",
    "ui.getStarted": "Empezar"
  },
  "pt": {
    "nav.guides": "Guias",
    "nav.trend": "Tendências",
    "nav.meme": "Memes",
    "nav.store": "Loja ↗",
    "nav.games": "Jogos",
    "nav.links": "Links",
    "nav.free": "Ferramentas grátis",
    "ui.lang": "Idioma",
    "ui.readMore": "Ler mais",
    "ui.updated": "Atualizado",
    "ui.freeSample": "Amostra grátis",
    "ui.getStarted": "Começar"
  },
  "fr": {
    "nav.guides": "Guides",
    "nav.trend": "Tendances",
    "nav.meme": "Mèmes",
    "nav.store": "Boutique ↗",
    "nav.games": "Jeux",
    "nav.links": "Liens",
    "nav.free": "Outils gratuits",
    "ui.lang": "Langue",
    "ui.readMore": "Lire la suite",
    "ui.updated": "Mis à jour",
    "ui.freeSample": "Échantillon gratuit",
    "ui.getStarted": "Commencer"
  },
  "de": {
    "nav.guides": "Ratgeber",
    "nav.trend": "Trends",
    "nav.meme": "Memes",
    "nav.store": "Shop ↗",
    "nav.games": "Spiele",
    "nav.links": "Links",
    "nav.free": "Kostenlose Tools",
    "ui.lang": "Sprache",
    "ui.readMore": "Mehr lesen",
    "ui.updated": "Aktualisiert",
    "ui.freeSample": "Gratisprobe",
    "ui.getStarted": "Loslegen"
  },
  "it": {
    "nav.guides": "Guide",
    "nav.trend": "Tendenze",
    "nav.meme": "Meme",
    "nav.store": "Negozio ↗",
    "nav.games": "Giochi",
    "nav.links": "Link",
    "nav.free": "Strumenti gratuiti",
    "ui.lang": "Lingua",
    "ui.readMore": "Leggi altro",
    "ui.updated": "Aggiornato",
    "ui.freeSample": "Campione gratuito",
    "ui.getStarted": "Inizia"
  },
  "nl": {
    "nav.guides": "Gidsen",
    "nav.trend": "Trends",
    "nav.meme": "Memes",
    "nav.store": "Winkel ↗",
    "nav.games": "Games",
    "nav.links": "Links",
    "nav.free": "Gratis tools",
    "ui.lang": "Taal",
    "ui.readMore": "Lees meer",
    "ui.updated": "Bijgewerkt",
    "ui.freeSample": "Gratis voorbeeld",
    "ui.getStarted": "Aan de slag"
  },
  "ru": {
    "nav.guides": "Гайды",
    "nav.trend": "Тренды",
    "nav.meme": "Мемы",
    "nav.store": "Магазин ↗",
    "nav.games": "Игры",
    "nav.links": "Ссылки",
    "nav.free": "Бесплатные инструменты",
    "ui.lang": "Язык",
    "ui.readMore": "Читать далее",
    "ui.updated": "Обновлено",
    "ui.freeSample": "Бесплатный образец",
    "ui.getStarted": "Начать"
  },
  "uk": {
    "nav.guides": "Гайди",
    "nav.trend": "Тренди",
    "nav.meme": "Меми",
    "nav.store": "Магазин ↗",
    "nav.games": "Ігри",
    "nav.links": "Посилання",
    "nav.free": "Безкоштовні інструменти",
    "ui.lang": "Мова",
    "ui.readMore": "Читати далі",
    "ui.updated": "Оновлено",
    "ui.freeSample": "Безкоштовний зразок",
    "ui.getStarted": "Почати"
  },
  "pl": {
    "nav.guides": "Poradniki",
    "nav.trend": "Trendy",
    "nav.meme": "Memy",
    "nav.store": "Sklep ↗",
    "nav.games": "Gry",
    "nav.links": "Linki",
    "nav.free": "Darmowe narzędzia",
    "ui.lang": "Język",
    "ui.readMore": "Czytaj więcej",
    "ui.updated": "Zaktualizowano",
    "ui.freeSample": "Darmowa próbka",
    "ui.getStarted": "Zacznij"
  },
  "tr": {
    "nav.guides": "Rehberler",
    "nav.trend": "Trendler",
    "nav.meme": "Mizah",
    "nav.store": "Mağaza ↗",
    "nav.games": "Oyunlar",
    "nav.links": "Bağlantılar",
    "nav.free": "Ücretsiz Araçlar",
    "ui.lang": "Dil",
    "ui.readMore": "Devamını oku",
    "ui.updated": "Güncellendi",
    "ui.freeSample": "Ücretsiz örnek",
    "ui.getStarted": "Başla"
  },
  "ar": {
    "nav.guides": "الأدلة",
    "nav.trend": "الرائج",
    "nav.meme": "الميمز",
    "nav.store": "المتجر ↗",
    "nav.games": "الألعاب",
    "nav.links": "الروابط",
    "nav.free": "أدوات مجانية",
    "ui.lang": "اللغة",
    "ui.readMore": "اقرأ المزيد",
    "ui.updated": "آخر تحديث",
    "ui.freeSample": "عينة مجانية",
    "ui.getStarted": "ابدأ"
  },
  "he": {
    "nav.guides": "מדריכים",
    "nav.trend": "מגמות",
    "nav.meme": "ממים",
    "nav.store": "חנות ↗",
    "nav.games": "משחקים",
    "nav.links": "קישורים",
    "nav.free": "כלים חינמיים",
    "ui.lang": "שפה",
    "ui.readMore": "קרא עוד",
    "ui.updated": "עודכן",
    "ui.freeSample": "דוגמה חינמית",
    "ui.getStarted": "התחל"
  },
  "fa": {
    "nav.guides": "راهنماها",
    "nav.trend": "ترندها",
    "nav.meme": "میم‌ها",
    "nav.store": "فروشگاه ↗",
    "nav.games": "بازی‌ها",
    "nav.links": "پیوندها",
    "nav.free": "ابزارهای رایگان",
    "ui.lang": "زبان",
    "ui.readMore": "بیشتر بخوانید",
    "ui.updated": "به‌روزرسانی",
    "ui.freeSample": "نمونه رایگان",
    "ui.getStarted": "شروع کنید"
  },
  "hi": {
    "nav.guides": "गाइड",
    "nav.trend": "ट्रेंड",
    "nav.meme": "मीम",
    "nav.store": "स्टोर ↗",
    "nav.games": "गेम",
    "nav.links": "लिंक",
    "nav.free": "मुफ़्त टूल",
    "ui.lang": "भाषा",
    "ui.readMore": "और पढ़ें",
    "ui.updated": "अपडेट",
    "ui.freeSample": "मुफ़्त सैंपल",
    "ui.getStarted": "शुरू करें"
  },
  "bn": {
    "nav.guides": "গাইড",
    "nav.trend": "ট্রেন্ড",
    "nav.meme": "মিম",
    "nav.store": "স্টোর ↗",
    "nav.games": "গেম",
    "nav.links": "লিংক",
    "nav.free": "ফ্রি টুল",
    "ui.lang": "ভাষা",
    "ui.readMore": "আরও পড়ুন",
    "ui.updated": "আপডেট",
    "ui.freeSample": "ফ্রি নমুনা",
    "ui.getStarted": "শুরু করুন"
  },
  "ur": {
    "nav.guides": "رہنما",
    "nav.trend": "ٹرینڈز",
    "nav.meme": "میمز",
    "nav.store": "اسٹور ↗",
    "nav.games": "گیمز",
    "nav.links": "لنکس",
    "nav.free": "مفت ٹولز",
    "ui.lang": "زبان",
    "ui.readMore": "مزید پڑھیں",
    "ui.updated": "اپڈیٹ",
    "ui.freeSample": "مفت نمونہ",
    "ui.getStarted": "شروع کریں"
  },
  "id": {
    "nav.guides": "Panduan",
    "nav.trend": "Tren",
    "nav.meme": "Meme",
    "nav.store": "Toko ↗",
    "nav.games": "Game",
    "nav.links": "Tautan",
    "nav.free": "Alat Gratis",
    "ui.lang": "Bahasa",
    "ui.readMore": "Baca selengkapnya",
    "ui.updated": "Diperbarui",
    "ui.freeSample": "Sampel gratis",
    "ui.getStarted": "Mulai"
  },
  "ms": {
    "nav.guides": "Panduan",
    "nav.trend": "Trend",
    "nav.meme": "Meme",
    "nav.store": "Kedai ↗",
    "nav.games": "Permainan",
    "nav.links": "Pautan",
    "nav.free": "Alat Percuma",
    "ui.lang": "Bahasa",
    "ui.readMore": "Baca lagi",
    "ui.updated": "Dikemas kini",
    "ui.freeSample": "Sampel percuma",
    "ui.getStarted": "Mula"
  },
  "vi": {
    "nav.guides": "Hướng dẫn",
    "nav.trend": "Xu hướng",
    "nav.meme": "Meme",
    "nav.store": "Cửa hàng ↗",
    "nav.games": "Trò chơi",
    "nav.links": "Liên kết",
    "nav.free": "Công cụ miễn phí",
    "ui.lang": "Ngôn ngữ",
    "ui.readMore": "Đọc thêm",
    "ui.updated": "Cập nhật",
    "ui.freeSample": "Mẫu miễn phí",
    "ui.getStarted": "Bắt đầu"
  },
  "th": {
    "nav.guides": "คู่มือ",
    "nav.trend": "เทรนด์",
    "nav.meme": "มีม",
    "nav.store": "ร้านค้า ↗",
    "nav.games": "เกม",
    "nav.links": "ลิงก์",
    "nav.free": "เครื่องมือฟรี",
    "ui.lang": "ภาษา",
    "ui.readMore": "อ่านเพิ่มเติม",
    "ui.updated": "อัปเดต",
    "ui.freeSample": "ตัวอย่างฟรี",
    "ui.getStarted": "เริ่มต้น"
  },
  "fil": {
    "nav.guides": "Mga Gabay",
    "nav.trend": "Trending",
    "nav.meme": "Meme",
    "nav.store": "Tindahan ↗",
    "nav.games": "Mga Laro",
    "nav.links": "Mga Link",
    "nav.free": "Libreng Tools",
    "ui.lang": "Wika",
    "ui.readMore": "Magbasa pa",
    "ui.updated": "Na-update",
    "ui.freeSample": "Libreng sample",
    "ui.getStarted": "Magsimula"
  }
};
  var ALIAS = {iw:'he',in:'id',tl:'fil',nb:'en',nn:'en',no:'en',zh:'zh-Hans',cmn:'zh-Hans',yue:'zh-Hant'};
  function normalize(tag) {
    if (!tag) return null;
    tag = String(tag).toLowerCase().replace('_','-');
    if (tag.indexOf('zh')===0) return /(hant|tw|hk|mo)/.test(tag) ? 'zh-Hant' : 'zh-Hans';
    var base = tag.split('-')[0];
    if (ALIAS[base]) base = ALIAS[base];
    return SUPPORTED.indexOf(base)>=0 ? base : null;
  }
  function detect(search, stored, navLangs) {
    var m=/[?&]lang=([^&]+)/.exec(search||'');
    if (m) { var q=normalize(decodeURIComponent(m[1])); if(q) return {lang:q,source:'url'}; }
    var s=normalize(stored); if(s) return {lang:s,source:'manual'};
    var list=navLangs||[];
    for(var i=0;i<list.length;i++){var n=normalize(list[i]); if(n) return {lang:n,source:'browser'};}
    return {lang:'en',source:'default'};
  }
  if (typeof module!=='undefined' && module.exports) { module.exports={normalize:normalize,detect:detect,SUPPORTED:SUPPORTED,LABELS:LABELS,RTL:RTL,DICT:DICT}; return; }
  var page=window.MVS_I18N_PAGE||{};
  function t(lang,key){return (page[lang]&&page[lang][key])||(DICT[lang]&&DICT[lang][key])||(page.en&&page.en[key])||DICT.en[key]||null;}
  function apply(lang){
    document.documentElement.lang=lang;
    document.documentElement.dir=RTL.indexOf(lang)>=0?'rtl':'ltr';
    document.querySelectorAll('[data-i18n]').forEach(function(el){var v=t(lang,el.getAttribute('data-i18n')); if(v) el.textContent=v;});
    document.querySelectorAll('[data-lang]').forEach(function(el){el.style.display=el.getAttribute('data-lang')===lang?'':'none';});
    var title=t(lang,'meta.title'); if(title) document.title=title;
    var desc=t(lang,'meta.description'); var meta=document.querySelector('meta[name="description"]');
    if(desc&&meta) meta.setAttribute('content',desc);
    var sel=document.querySelector('[data-mvs-lang-select]'); if(sel) sel.value=lang;
    try{document.querySelectorAll('[data-i18n-date]').forEach(function(el){var d=new Date(el.getAttribute('data-i18n-date')); if(!isNaN(d)) el.textContent=new Intl.DateTimeFormat(lang).format(d);});}catch(e){}
  }
  function switcher(){
    var bar=document.createElement('div');
    bar.style.cssText='position:fixed;right:12px;bottom:12px;z-index:99;background:rgba(17,17,16,.88);padding:6px 8px;border-radius:999px;backdrop-filter:blur(8px)';
    var sel=document.createElement('select');
    sel.setAttribute('data-mvs-lang-select',''); sel.setAttribute('aria-label','Language');
    sel.style.cssText='background:none;border:0;color:#f4f1ea;font:700 12px system-ui;cursor:pointer;max-width:150px';
    SUPPORTED.forEach(function(lang){var o=document.createElement('option');o.value=lang;o.textContent=LABELS[lang];o.style.color='#111';sel.appendChild(o);});
    sel.addEventListener('change',function(){try{localStorage.setItem('mvs-lang',sel.value);}catch(e){} apply(sel.value);});
    bar.appendChild(sel); document.body.appendChild(bar);
  }
  function init(){
    var stored=null; try{stored=localStorage.getItem('mvs-lang');}catch(e){}
    var r=detect(location.search,stored,navigator.languages||[navigator.language]);
    switcher(); apply(r.lang);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
})();
