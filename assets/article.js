/* ============================================================
   Добрый Волк — рендер страницы статьи блога
   ============================================================ */
(function () {
  "use strict";

  var HOME = "index.html";
  var esc = function (s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); };
  var icons = function () { if (window.lucide) lucide.createIcons({ attrs: { "stroke-width": 1.6 } }); };

  var params = new URLSearchParams(location.search);
  var id = params.get("id");
  var byId = window.DV_ARTICLE_BY_ID || {};
  var all = window.DV_ARTICLES || [];
  var a = byId[id] || all[0];

  var root = document.getElementById("article");

  if (!a) {
    root.innerHTML = '<div class="wrap" style="padding:160px 0;text-align:center;">' +
      '<h1 style="font-size:40px;margin-bottom:16px;">Статья не найдена</h1>' +
      '<p style="color:#5c594f;margin-bottom:28px;">Возможно, ссылка устарела.</p>' +
      '<a class="btn btn--primary btn--lg" href="' + HOME + '#arkhyz">Вернуться к путеводителю</a></div>';
    icons();
    return;
  }

  document.title = a.title + " · Архыз · Добрый Волк";

  /* ---------- block renderers ---------- */
  function renderBlock(b) {
    switch (b.type) {
      case "p":
        return '<p>' + esc(b.text) + '</p>';
      case "h":
        return '<h2>' + esc(b.text) + '</h2>';
      case "quote":
        return '<blockquote class="a-quote"><p>«' + esc(b.text) + '»</p>' +
          (b.cite ? '<cite>— ' + esc(b.cite) + '</cite>' : '') + '</blockquote>';
      case "tips":
        return '<div class="a-tips"><div class="a-tips__title"><i data-lucide="backpack"></i>' + esc(b.title) + '</div><ul>' +
          b.items.map(function (it) { return '<li><i data-lucide="check"></i><span>' + esc(it) + '</span></li>'; }).join("") +
          '</ul></div>';
      case "info":
        return '<aside class="a-info"><div class="a-info__title">' + esc(b.title) + '</div>' +
          b.rows.map(function (r) { return '<div class="a-info__row"><span>' + esc(r[0]) + '</span><span>' + esc(r[1]) + '</span></div>'; }).join("") +
          '</aside>';
      case "gallery":
        return '<div class="a-gallery"><div class="a-gallery__grid">' +
          b.items.map(function (cap) {
            return '<figure class="a-gallery__item"><div class="ph"><i data-lucide="image"></i><span class="ph__tag">' + esc(cap) + '</span></div></figure>';
          }).join("") +
          '</div><div class="a-gallery__cap">Фото локации — заменяются вашими снимками</div></div>';
      default:
        return "";
    }
  }

  var bodyHtml = a.blocks.map(renderBlock).join("");

  /* ---------- related (other articles) ---------- */
  var related = all.filter(function (x) { return x.id !== a.id; }).slice(0, 3);
  var relHtml = related.map(function (r) {
    var href = "article.html?id=" + r.id;
    return '<a class="rel-card" href="' + href + '">' +
      '<div class="rel-card__media"><span class="rel-card__kicker">' + esc(r.kicker) + '</span>' +
        '<div class="ph ph--dark"><i data-lucide="mountain"></i><span class="ph__tag">Фото · ' + esc(r.title) + '</span></div></div>' +
      '<div class="rel-card__body">' +
        '<div class="rel-card__name">' + esc(r.title) + '</div>' +
        '<p class="rel-card__excerpt">' + esc(r.excerpt) + '</p>' +
        '<span class="rel-card__more">Читать <i data-lucide="arrow-right"></i></span>' +
      '</div></a>';
  }).join("");

  /* ---------- assemble ---------- */
  root.innerHTML =
    '<section class="a-hero" data-screen-label="' + esc(a.title) + '">' +
      '<div class="a-hero__bg"><div class="ph ph--dark"><span class="ph__corner">Заглавное фото · ' + esc(a.title) + '</span><i data-lucide="image"></i><span class="ph__tag">' + esc(a.heroTag) + '</span></div></div>' +
      '<div class="a-hero__overlay"></div>' +
      '<div class="wrap a-hero__inner">' +
        '<nav class="a-crumbs"><a href="' + HOME + '">Главная</a><i data-lucide="chevron-right"></i>' +
          '<a href="' + HOME + '#arkhyz">Путеводитель по Архызу</a><i data-lucide="chevron-right"></i><span>' + esc(a.title) + '</span></nav>' +
        '<div class="a-kicker">' + esc(a.kicker) + '</div>' +
        '<h1>' + esc(a.title) + '</h1>' +
        '<div class="a-meta">' +
          '<span class="a-meta__chip"><i data-lucide="map-pin"></i>' + esc(a.distance) + '</span>' +
          '<span class="a-meta__chip"><i data-lucide="calendar"></i>' + esc(a.season) + '</span>' +
          '<span class="a-meta__chip"><i data-lucide="clock"></i>' + esc(a.read) + ' чтения</span>' +
        '</div>' +
      '</div>' +
    '</section>' +

    '<article class="a-body"><div class="wrap"><div class="a-col">' +
      '<p class="a-lead">' + esc(a.lead) + '</p>' +
      bodyHtml +
    '</div></div></article>' +

    '<section class="a-cta"><div class="wrap"><div class="a-cta__inner">' +
      '<div><h3>Хотите проснуться у этих гор?</h3><p>Домик в лесу, чан под звёздами и до Архыза — пять минут. Выберите даты — а маршруты подскажем на месте.</p></div>' +
      '<div class="a-cta__act">' +
        '<a class="btn btn--primary btn--lg" href="' + HOME + '#rooms">Выбрать дом</a>' +
        '<a class="btn btn--ghost-light btn--lg" href="' + HOME + '#contact">Задать вопрос</a>' +
      '</div>' +
    '</div></div></section>' +

    '<section class="a-related"><div class="wrap">' +
      '<div class="a-related__head"><h2>Ещё места рядом</h2><a class="txtlink" href="' + HOME + '#arkhyz">Весь путеводитель <i data-lucide="arrow-right"></i></a></div>' +
      '<div class="a-related__grid">' + relHtml + '</div>' +
    '</div></section>';

  /* ---------- footer article links ---------- */
  var fa = document.getElementById("footer-articles");
  if (fa) {
    fa.innerHTML = all.slice(0, 5).map(function (x) {
      return '<a href="article.html?id=' + x.id + '">' + esc(x.title) + '</a>';
    }).join("");
  }

  icons();
  window.scrollTo(0, 0);
})();
