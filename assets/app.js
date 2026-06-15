/* ============================================================
   Добрый Волк — интерактив
   ============================================================ */
(function () {
  "use strict";

  var fmt = function (n) { return n.toLocaleString("ru-RU").replace(/,/g, " ") + " ₽"; };
  var icons = function () {
    if (window.lucide) lucide.createIcons({ attrs: { "stroke-width": 1.6 } });
  };

  /* ---------- data ---------- */
  var ROOMS = [
    { name: "Стандарт", area: "20 м²", cap: "2 гостя", desc: "Компактный номер для двоих с тёплым полом и террасой.", feats: ["Тёплый пол", "Чайная станция", "Терраса", "Wi-Fi"], price: 7900 },
    { name: "Стандарт+", area: "30 м²", cap: "2–3 гостя", desc: "Больше простора и мини-кухня — для неспешного отдыха.", feats: ["Мини-кухня", "Терраса", "Тёплый пол", "Wi-Fi"], price: 9900 },
    { name: "Комфорт", area: "32 м²", cap: "2–4 гостя", desc: "Семейный дом с кухней и собственной зоной гриля.", feats: ["Кухня", "Зона гриля", "Для семьи", "Wi-Fi"], price: 11900 },
    { name: "Барн Хаус", area: "55 м²", cap: "до 4 гостей", desc: "Просторный дом с камином и собственным чаном на террасе.", feats: ["Свой чан", "Камин", "Терраса", "Кухня"], price: 14900, oldPrice: 17500, badge: "Хит компаний" },
    { name: "Люкс Дом", area: "45 м²", cap: "до 4 гостей", desc: "Панорамные окна, камин и видовой балкон на горы.", feats: ["Панорама", "Камин", "Видовой балкон", "Кухня"], price: 16900, oldPrice: 19900, badge: "Премиум" }
  ];

  var LOCATIONS = []; // локации блога теперь в assets/articles.js (window.DV_ARTICLES)

  var REVIEWS = [
    { name: "Анна", city: "Москва", date: "Заезд: февраль 2026", src: "Островок",
      text: "Приехали с дочкой и нашим лабрадором. Впервые не пришлось ничего согласовывать — собаке были рады с порога. Двор огорожен, дочка гуляла сама. Вернёмся весной." },
    { name: "Дмитрий", city: "Краснодар", date: "Заезд: январь 2026", src: "Яндекс",
      text: "Чан вечером, пар на морозе и тишина — то, ради чего стоит ехать сюда зимой. Дрова уже были, чай принесли. До подъёмников доезжали за двадцать минут." },
    { name: "Марина и Сергей", city: "Ростов-на-Дону", date: "Заезд: декабрь 2025", src: "Островок",
      text: "Всего несколько домиков, никто не мешает. Утром кофе на террасе с видом на горы. Хозяева на связи, подсказали короткий маршрут к водопаду. Спасибо за приём." }
  ];

  /* ---------- render: rooms ---------- */
  (function () {
    var grid = document.getElementById("rooms-grid");
    if (!grid) return;
    grid.innerHTML = ROOMS.map(function (r) {
      var pct = r.oldPrice ? Math.round((1 - r.price / r.oldPrice) * 100) : 0;
      return '<article class="room-card reveal">' +
        '<div class="room-card__media">' +
          (r.badge ? '<span class="room-card__badge">' + r.badge + '</span>' : '') +
          (r.oldPrice ? '<span class="room-card__sale">−' + pct + '%</span>' : '') +
          '<span class="room-card__vidhint"><i data-lucide="play"></i> 5-сек видео</span>' +
          '<div class="ph"><span class="ph__corner">Фото · ' + r.name + '</span><i data-lucide="image"></i><span class="ph__tag">Интерьер + вид</span></div>' +
        '</div>' +
        '<div class="room-card__body">' +
          '<h3 class="room-card__name">' + r.name + '</h3>' +
          '<div class="room-card__meta"><i data-lucide="maximize"></i> ' + r.area + ' <span class="room-card__dot"></span> <i data-lucide="users"></i> ' + r.cap + '</div>' +
          '<p class="room-card__desc">' + r.desc + '</p>' +
          '<ul class="room-card__amen">' + r.feats.map(function (f) { return '<li><i data-lucide="check"></i>' + f + '</li>'; }).join("") + '</ul>' +
          '<div class="room-card__foot">' +
            '<div class="price">' +
              '<span class="price__from">от</span>' +
              '<span class="price__nums">' +
                (r.oldPrice ? '<span class="price__old">' + fmt(r.oldPrice) + '</span>' : '') +
                '<span class="price__val">' + fmt(r.price) + '</span>' +
              '</span>' +
              '<span class="price__per">/ сутки</span>' +
            '</div>' +
          '</div>' +
          '<button class="btn btn--primary btn--block" data-book data-type="' + r.name + '">Забронировать</button>' +
        '</div>' +
      '</article>';
    }).join("");
  })();

  /* ---------- render: locations (blog cards) ---------- */
  (function () {
    var grid = document.getElementById("loc-grid");
    if (!grid) return;
    var list = window.DV_ARTICLES || [];
    grid.innerHTML = list.map(function (a) {
      var href = "article.html?id=" + a.id;
      return '<article class="loc-card reveal">' +
        '<a class="loc-card__media" href="' + href + '" aria-label="' + a.title + '">' +
          '<div class="ph ph--dark"><i data-lucide="mountain"></i><span class="ph__tag">Фото · ' + a.title + '</span></div>' +
          '<span class="loc-card__kicker">' + a.kicker + '</span>' +
        '</a>' +
        '<div class="loc-card__body">' +
          '<a class="loc-card__name" href="' + href + '">' + a.title + '</a>' +
          '<span class="loc-card__dist"><i data-lucide="map-pin"></i> ' + a.distance + '</span>' +
          '<p class="loc-card__excerpt">' + a.excerpt + '</p>' +
          '<a class="loc-card__more" href="' + href + '">Подробнее <i data-lucide="arrow-right"></i></a>' +
        '</div>' +
      '</article>';
    }).join("");
  })();

  /* ---------- render: reviews + stars ---------- */
  (function () {
    var star = '<i data-lucide="star"></i>';
    var head = document.getElementById("head-stars");
    if (head) head.innerHTML = star + star + star + star + star;
    var grid = document.getElementById("review-grid");
    if (!grid) return;
    grid.innerHTML = REVIEWS.map(function (r) {
      return '<article class="review-card reveal">' +
        '<div class="review-card__head">' +
          '<div class="review-card__ava"><div class="ph"><i data-lucide="user"></i></div></div>' +
          '<div><div class="review-card__name">' + r.name + ', ' + r.city + '</div><div class="review-card__meta">' + r.date + '</div></div>' +
        '</div>' +
        '<div class="review-card__stars">' + star + star + star + star + star + '</div>' +
        '<p class="review-card__text">' + r.text + '</p>' +
        '<div class="review-card__src"><i data-lucide="badge-check" style="width:15px;height:15px;"></i> Источник: <b>' + r.src + '</b></div>' +
      '</article>';
    }).join("");
  })();

  icons();

  /* ---------- header scroll state ---------- */
  var header = document.getElementById("header");
  var onScroll = function () {
    if (window.scrollY > window.innerHeight * 0.7) header.classList.add("is-solid");
    else header.classList.remove("is-solid");
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- reveal on scroll (robust, no IntersectionObserver dependency) ---------- */
  var reveals = [].slice.call(document.querySelectorAll(".reveal"));
  var revealCheck = function () {
    var vh = window.innerHeight || document.documentElement.clientHeight;
    for (var i = reveals.length - 1; i >= 0; i--) {
      var el = reveals[i];
      var r = el.getBoundingClientRect();
      if (r.top < vh * 0.9 && r.bottom > -50) {
        el.classList.add("is-in");
        reveals.splice(i, 1);
      }
    }
  };
  revealCheck();
  window.addEventListener("scroll", revealCheck, { passive: true, capture: true });
  window.addEventListener("resize", revealCheck);
  window.addEventListener("load", revealCheck);

  /* ---------- booking → Bnovo redirect ----------
     Кнопки «Забронировать» открывают модуль бронирования Bnovo в новой вкладке.
     BNOVO_URL — рабочая ссылка модуля. Даты/гостей в ссылке — дефолтные,
     гость меняет их прямо в Bnovo. */
  var BNOVO_URL = "https://reservationsteps.ru/rooms/index/5654a38f-bca6-4872-a41c-bda30832e4e6?lang=ru&utm_source=share_from_pms&scroll_to_rooms=1&token=5bf6a&is_auto_search=1&colorSchemePreview=0&onlyrooms=&name=&surname=&email=&phone=&orderid=&servicemode=0&firstroom=0&vkapp=&insidePopup=0&exval=dev9904_B%7CgetPricesBooster_B%7Cdev19855_A%7Cdev19856_A%7Cdev17860_A&dfrom=15-06-2026&dto=17-06-2026&adults=1";
  var goToBnovo = function () {
    window.open(BNOVO_URL, "_blank", "noopener");
  };
  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-book]");
    if (t) { e.preventDefault(); goToBnovo(); }
  });

  /* ---------- transfer → messenger ----------
     Кнопка «Заказать трансфер» ведёт в Telegram базы.
     Замените на ваш ник/ссылку при необходимости. */
  var MESSENGER_URL = "https://t.me/dobryvolk_arkhyz";
  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-transfer]");
    if (t) { e.preventDefault(); window.open(MESSENGER_URL, "_blank", "noopener"); }
  });

  /* ---------- lightbox ---------- */
  var lb = document.getElementById("lightbox");
  var lbPh = document.getElementById("lb-ph");
  document.addEventListener("click", function (e) {
    var card = e.target.closest("[data-lb]");
    if (!card) return;
    var name = card.getAttribute("data-lb");
    lbPh.className = "ph ph--dark";
    lbPh.innerHTML = '<span class="ph__corner">Фото локации</span><i data-lucide="mountain-snow"></i><span class="ph__tag">' + name + '</span>';
    icons();
    lb.classList.add("is-open"); lb.setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden";
  });
  document.getElementById("lb-close").addEventListener("click", function () { lb.classList.remove("is-open"); lb.setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; });
  lb.addEventListener("click", function (e) { if (e.target === lb) { lb.classList.remove("is-open"); document.body.style.overflow = ""; } });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { lb.classList.remove("is-open"); document.body.style.overflow = ""; }
  });

  /* ---------- forms: validation + success ---------- */
  document.querySelectorAll("form[data-form]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true;
      form.querySelectorAll("input[required]").forEach(function (inp) {
        var field = inp.closest(".field");
        var valid = inp.type === "checkbox" ? inp.checked :
          inp.type === "email" ? /.+@.+\..+/.test(inp.value) : inp.value.trim().length > 1;
        if (field) field.classList.toggle("field--error", !valid);
        if (!valid) ok = false;
      });
      if (!ok) return;
      form.classList.add("is-sent");
      var okEl = form.querySelector(".form__ok");
      if (okEl) okEl.classList.add("is-on");
      icons();
    });
    form.querySelectorAll("input").forEach(function (inp) {
      inp.addEventListener("input", function () { var f = inp.closest(".field"); if (f) f.classList.remove("field--error"); });
    });
  });

  /* ---------- cookie ---------- */
  var cookie = document.getElementById("cookie");
  var hideCookie = function () { cookie.classList.add("is-hidden"); try { localStorage.setItem("dv_cookie", "1"); } catch (e) {} };
  try { if (localStorage.getItem("dv_cookie")) cookie.classList.add("is-hidden"); } catch (e) {}
  document.getElementById("cookie-ok").addEventListener("click", hideCookie);
  document.getElementById("cookie-no").addEventListener("click", hideCookie);

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll(".faq__item").forEach(function (item) {
    var q = item.querySelector(".faq__q");
    if (!q) return;
    q.addEventListener("click", function () {
      var open = item.classList.contains("is-open");
      document.querySelectorAll(".faq__item.is-open").forEach(function (o) { o.classList.remove("is-open"); });
      if (!open) item.classList.add("is-open");
    });
  });

  /* ---------- mobile menu ---------- */
  (function () {
    var toggle = document.getElementById("nav-toggle");
    var menu = document.getElementById("mobile-menu");
    var closeBtn = document.getElementById("menu-close");
    if (!toggle || !menu) return;
    var setOpen = function (open) {
      menu.classList.toggle("is-open", open);
      toggle.classList.toggle("is-active", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.classList.toggle("menu-open", open);
    };
    toggle.addEventListener("click", function () { setOpen(!menu.classList.contains("is-open")); });
    if (closeBtn) closeBtn.addEventListener("click", function () { setOpen(false); });
    menu.querySelectorAll("a, [data-book]").forEach(function (el) {
      el.addEventListener("click", function () { setOpen(false); });
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(false); });
  })();

})();
