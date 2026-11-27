"use strict";

const strings = {
  ky: {
    skip: "Мазмунга өтүү", language: "Интерфейстин тили", menu: "Негизги меню", catalog: "Каталог", cart: "Себет",
    navHome: "Башкы", navSearch: "Издөө",
    heroTitle: "Үйүңүзгө жылуулук кошкон эмеректер.",
    heroText: "Ноокат үчүн диван, кресло, керебет, шкаф жана үстөлдөр. Буйрутма — WhatsApp аркылуу.",
    browse: "Каталогду көрүү", catalogTitle: "Бардык эмеректер",
    category: "Эмеректин түрү", all: "Баары", sofas: "Дивандар", armchairs: "Креслолор", beds: "Керебеттер", wardrobes: "Шкафтар", tables: "Үстөлдөр",
    sofasOne: "Диван", armchairsOne: "Кресло", bedsOne: "Керебет", wardrobesOne: "Шкаф", tablesOne: "Үстөл",
    search: "Аталышы боюнча издөө", searchPlaceholder: "Эмерек издөө…", sort: "Иреттөө", defaultSort: "Иреттөө",
    asc: "Арзандан кымбатка", desc: "Кымбаттан арзанга", count: n => `${n} товар`,
    noResults: "Эч нерсе табылган жок", tryAgain: "Башка аталыш менен издеп көрүңүз же чыпкаларды тазалаңыз.",
    reset: "Чыпкаларды тазалоо", footer: "Ноокат · Эмерек каталогу",
    close: "Жабуу", view: name => `${name}: товарды көрүү`, add: "Себетке кошуу", addName: name => `${name}: себетке кошуу`,
    added: name => `${name} себетке кошулду`, openCart: "Себетти ачуу", inCart: n => `Себетте: ${n}`,
    hit: "Хит", seeAll: "Баарын көрүү", prev: "Артка", next: "Алдыга",
    photo: "Жалпы көрүнүш", detailPhoto: "Жакындан", size: "Өлчөмү", sizeHint: "туурасы × тереңдиги × бийиктиги", cm: "см",
    material: "Материалы", quantity: "Саны", similar: "Окшош эмеректер",
    angle: "Башка ракурс", texture: "Материалы жакындан", dims: "Өлчөмдөрү", zoom: "Чоңойтуу", zoomIn: "Жакындатуу", zoomOut: "Алыстатуу",
    photoOf: (n, total) => `Сүрөт ${n} / ${total}`, gallery: "Сүрөттөр", color: "Түсү", type: "Түрү", seats: "Орун саны", mattress: "Матрас",
    delivery: "Жеткирүү", deliveryValue: "WhatsApp аркылуу тактаңыз", width: "Туурасы", depth: "Тереңдиги", height: "Бийиктиги",
    viewHint: "Сүрөттү басып чоңойтуңуз",
    minus: name => `${name}: санын азайтуу`, plus: name => `${name}: санын көбөйтүү`,
    remove: "Өчүрүү", removeName: name => `${name}: себеттен өчүрүү`, removed: name => `${name} себеттен өчүрүлдү`, undo: "Кайтаруу",
    cartEmpty: "Себет азырынча бош.", total: "Жалпы сумма", continueShopping: "Каталогго кайтуу",
    orderNote: "Даяр буйрутма WhatsApp чатында ачылат.", whatsapp: "WhatsApp аркылуу буйрутма берүү",
    orderIntro: name => `Саламатсызбы! «${name}» каталогунан төмөнкү эмеректерге буйрутма бергим келет:`, unit: "даана",
    howTitle: "Буйрутма — үч кадам",
    s1t: "Тандаңыз", s1p: "Жаккан эмеректи «+» баскычы менен себетке кошуңуз.",
    s2t: "Текшериңиз", s2p: "Себеттен санын жана жалпы сумманы караңыз.",
    s3t: "Жөнөтүңүз", s3p: "Даяр билдирүү WhatsApp'та ачылат. Аны жөнөтүү гана калат.",
    faqTitle: "Көп берилүүчү суроолор",
    q1: "Буйрутманы кантип берем?", a1: "Эмеректи себетке кошуп, «WhatsApp аркылуу буйрутма берүү» баскычын басыңыз. Тизмеси жана суммасы менен даяр билдирүү ачылат.",
    q2: "Жеткирүү барбы?", a2: "Жеткирүү шарттарын жана мөөнөтүн WhatsApp аркылуу тактаңыз.",
    q3: "Өлчөмдөрүн кайдан көрөм?", a3: "Товарды ачыңыз: анда өлчөмү сантиметр менен жана материалы жазылган.",
    q4: "Баалар акыркыбы?", a4: "Баалар сом менен көрсөтүлгөн. Акыркы бааны буйрутма учурунда тактаңыз.",
    ctaTitle: "Суроо барбы?", ctaButton: "WhatsApp'ка жазуу",
    ctaMessage: name => `Саламатсызбы! «${name}» каталогу боюнча суроом бар.`
  },
  ru: {
    skip: "К содержимому", language: "Язык интерфейса", menu: "Основное меню", catalog: "Каталог", cart: "Корзина",
    navHome: "Главная", navSearch: "Поиск",
    heroTitle: "Мебель, с которой дома теплее.",
    heroText: "Диваны, кресла, кровати, шкафы и столы для Нооката. Заказ — через WhatsApp.",
    browse: "Смотреть каталог", catalogTitle: "Вся мебель",
    category: "Категория мебели", all: "Всё", sofas: "Диваны", armchairs: "Кресла", beds: "Кровати", wardrobes: "Шкафы", tables: "Столы",
    sofasOne: "Диван", armchairsOne: "Кресло", bedsOne: "Кровать", wardrobesOne: "Шкаф", tablesOne: "Стол",
    search: "Поиск по названию", searchPlaceholder: "Найти мебель…", sort: "Сортировка", defaultSort: "Сортировка",
    asc: "Сначала дешевле", desc: "Сначала дороже",
    count: n => `${n} ${{one: "товар", few: "товара", many: "товаров"}[new Intl.PluralRules("ru").select(n)]}`,
    noResults: "Ничего не найдено", tryAgain: "Попробуйте другое название или сбросьте фильтры.",
    reset: "Сбросить фильтры", footer: "Ноокат · Каталог мебели",
    close: "Закрыть", view: name => `Посмотреть товар «${name}»`, add: "В корзину", addName: name => `Добавить «${name}» в корзину`,
    added: name => `«${name}» в корзине`, openCart: "Открыть корзину", inCart: n => `В корзине: ${n}`,
    hit: "Хит", seeAll: "Смотреть все", prev: "Назад", next: "Вперёд",
    photo: "Общий вид", detailPhoto: "Крупный план", size: "Размеры", sizeHint: "ширина × глубина × высота", cm: "см",
    material: "Материал", quantity: "Количество", similar: "Похожая мебель",
    angle: "Другой ракурс", texture: "Материал крупно", dims: "Размеры", zoom: "Увеличить", zoomIn: "Приблизить", zoomOut: "Отдалить",
    photoOf: (n, total) => `Фото ${n} из ${total}`, gallery: "Фото", color: "Цвет", type: "Тип", seats: "Мест", mattress: "Матрас",
    delivery: "Доставка", deliveryValue: "Уточните в WhatsApp", width: "Ширина", depth: "Глубина", height: "Высота",
    viewHint: "Нажмите на фото, чтобы увеличить",
    minus: name => `Уменьшить количество «${name}»`, plus: name => `Увеличить количество «${name}»`,
    remove: "Удалить", removeName: name => `Удалить «${name}» из корзины`, removed: name => `«${name}» удалён из корзины`, undo: "Вернуть",
    cartEmpty: "Корзина пока пуста.", total: "Итого", continueShopping: "Вернуться в каталог",
    orderNote: "Откроется чат с готовым заказом.", whatsapp: "Заказать через WhatsApp",
    orderIntro: name => `Здравствуйте! Хочу заказать мебель из каталога «${name}»:`, unit: "шт.",
    howTitle: "Заказ — три шага",
    s1t: "Выберите", s1p: "Добавьте понравившуюся мебель кнопкой «+».",
    s2t: "Проверьте", s2p: "В корзине видно количество и общую сумму.",
    s3t: "Отправьте", s3p: "Готовое сообщение откроется в WhatsApp. Останется только отправить.",
    faqTitle: "Частые вопросы",
    q1: "Как сделать заказ?", a1: "Добавьте мебель в корзину и нажмите «Заказать через WhatsApp». Откроется готовое сообщение со списком и суммой.",
    q2: "Есть ли доставка?", a2: "Условия и сроки доставки уточните в WhatsApp.",
    q3: "Где посмотреть размеры?", a3: "Откройте товар: там указаны размеры в сантиметрах и материал.",
    q4: "Цены окончательные?", a4: "Цены указаны в сомах. Окончательную стоимость уточните при заказе.",
    ctaTitle: "Остались вопросы?", ctaButton: "Написать в WhatsApp",
    ctaMessage: name => `Здравствуйте! У меня вопрос по каталогу «${name}».`
  }
};

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const asset = f => `./assets/${f}`;
const storage = {
  get(key) { try { return JSON.parse(localStorage.getItem(`zhailuu:${key}`)); } catch { return null; } },
  set(key, value) { try { localStorage.setItem(`zhailuu:${key}`, JSON.stringify(value)); } catch { /* память страницы */ } }
};
const catalog = new Map(shop.products.map(p => [p.id, p]));
const categoryKeys = [...new Set(shop.products.map(p => p.category))];
const productDialog = $("#product-dialog");
const cartDialog = $("#cart-dialog");
const number = new Intl.NumberFormat("ru-KG");
const price = v => `${number.format(v)} сом`;
const maxQuantity = 99;
const contact = String(shop.whatsapp).replace(/[\s()+-]/g, "");
const hasWhatsapp = /^[1-9]\d{7,14}$/.test(contact);
const reduceMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const FEATURED = "zumurut";
let language = storage.get("language") === "ru" ? "ru" : "ky";
let t = strings[language];
let category = "all";
let undo = null;
let toastTimer;
let activeProduct;
let detailQuantity = 1;
let searchScrolled = false;
const cart = new Map(Object.entries(storage.get("cart") ?? {}).filter(([id, q]) =>
  catalog.has(id) && Number.isInteger(q) && q >= 1 && q <= maxQuantity));

/* ---------- помощники ---------- */
function node(tag, className, value) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (value !== undefined) el.textContent = value;
  return el;
}
function icon(id) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("class", "ic");
  svg.setAttribute("aria-hidden", "true");
  const use = document.createElementNS("http://www.w3.org/2000/svg", "use");
  use.setAttribute("href", `#${id}`);
  svg.append(use);
  return svg;
}
function button(content, className, label, onClick) {
  const el = node("button", className);
  el.type = "button";
  if (typeof content === "string") el.textContent = content; else if (content) el.append(...[].concat(content));
  if (label) el.setAttribute("aria-label", label);
  if (onClick) el.addEventListener("click", onClick);
  return el;
}
function image(file, alt, size, lazy = true) {
  const img = node("img");
  img.width = size; img.height = size; img.alt = alt; img.decoding = "async";
  if (lazy) img.loading = "lazy";
  img.src = asset(file);
  return img;
}
const productName = p => `${t[p.category + "One"]} «${p[language][0]}»`;
const normalize = v => v.trim().normalize("NFC").toLowerCase().replaceAll("ё", "е");
const inCart = id => cart.get(id) ?? 0;

function stepper(value, name, onMinus, onPlus, minusDisabled, plusDisabled) {
  const box = node("div", "stepper");
  const minus = button(icon("i-minus"), "", t.minus(name), onMinus);
  minus.dataset.quantity = "minus"; minus.disabled = minusDisabled;
  const plus = button(icon("i-plus"), "", t.plus(name), onPlus);
  plus.dataset.quantity = "plus"; plus.disabled = plusDisabled;
  const out = node("output", "", number.format(value));
  out.setAttribute("aria-label", t.quantity);
  box.append(minus, out, plus);
  return box;
}

/* Кнопка «+» на карточке: показывает количество, если товар уже в корзине */
function quickAdd(product, extraClass = "") {
  const control = button("", `quick ${extraClass}`.trim(), "", event => {
    event.stopPropagation();
    addProduct(product, 1);
  });
  control.dataset.quickAdd = product.id;
  paintQuick(control);
  return control;
}
function paintQuick(control) {
  const product = catalog.get(control.dataset.quickAdd);
  const q = inCart(product.id);
  control.replaceChildren(q ? node("span", "quick-count", number.format(q)) : icon("i-plus"));
  control.classList.toggle("is-in", q > 0);
  control.disabled = q >= maxQuantity;
  control.setAttribute("aria-label", q ? `${t.addName(productName(product))}. ${t.inCart(q)}` : t.addName(productName(product)));
}

/* ---------- отрисовка ---------- */
function setLanguage(next) {
  language = next;
  t = strings[language];
  storage.set("language", next);
  document.documentElement.lang = language;
  document.title = `${shop.name} — ${t.catalog}`;
  $$("[data-brand]").forEach(el => { el.textContent = shop.name; });
  $$("[data-i]").forEach(el => { const v = t[el.dataset.i]; if (typeof v === "string") el.textContent = v; });
  $$("[data-label]").forEach(el => el.setAttribute("aria-label", t[el.dataset.label]));
  $$("[data-placeholder]").forEach(el => { el.placeholder = t[el.dataset.placeholder]; });
  $$("[data-lang]").forEach(el => el.setAttribute("aria-pressed", el.dataset.lang === next));
  $$(".js-wa").forEach(el => {
    el.hidden = !hasWhatsapp;
    if (hasWhatsapp) el.href = `https://wa.me/${contact}?text=${encodeURIComponent(t.ctaMessage(shop.name))}`;
  });
  renderFeature();
  renderCatTile();
  renderChips();
  renderRails();
  renderCategories();
  renderCatalog();
  renderCart();
  if (productDialog.open) renderProduct();
}

function renderFeature() {
  const p = catalog.get(FEATURED) ?? shop.products[0];
  const tile = $("#feature");
  const open = button("", "feature-open", t.view(productName(p)), () => openProduct(p));
  open.append(image(p.cover, "", 900, false));
  const chip = node("span", "chip chip-accent");
  chip.append(icon("i-star"), document.createTextNode(t.hit));
  const info = node("div", "feature-info");
  const text = node("div", "feature-text");
  text.append(node("span", "feature-cat", t[p.category + "One"]), node("span", "feature-name", p[language][0]), node("span", "feature-price", price(p.price)));
  info.append(text, quickAdd(p, "quick-lg"));
  tile.replaceChildren(open, chip, info);
}

function renderCatTile() {
  const key = "beds";
  const items = shop.products.filter(p => p.category === key);
  const tile = $("#tile-cat");
  const label = node("span", "cat-label");
  label.append(node("span", "cat-name", t[key]), node("span", "cat-count", t.count(items.length)));
  const go = node("span", "cat-go");
  go.append(icon("i-arrow"));
  tile.replaceChildren(image(items[0].cover, "", 600, false), label, go);
  tile.onclick = () => chooseCategory(key, true);
}

function renderChips() {
  $("#cat-chips").replaceChildren(...categoryKeys.map(key => {
    const items = shop.products.filter(p => p.category === key);
    const chip = button("", "cat-chip", "", () => chooseCategory(key, true));
    chip.append(image(items[0].cover, "", 96), node("span", "cat-chip-name", t[key]), node("span", "cat-chip-count", String(items.length)));
    return chip;
  }));
}

function card(product, index = 0) {
  const name = productName(product);
  const el = node("article", "card");
  el.style.setProperty("--i", index % 8);
  const open = button("", "card-open", t.view(name), () => openProduct(product));
  const media = node("span", "card-media");
  media.append(image(product.cover, "", 600));
  // При наведении — другой ракурс (грузится только при первом наведении)
  const second = product.gallery.find(x => x.kind === "angle") ?? product.gallery.find(x => x.kind === "detail");
  if (second) {
    const alt = node("img", "card-alt");
    alt.alt = ""; alt.decoding = "async";
    media.append(alt);
    open.addEventListener("pointerenter", () => { if (!alt.src) alt.src = asset(second.mid); }, { once: true });
  }
  const photos = product.gallery.length;
  const badge = node("span", "card-photos");
  badge.append(icon("i-camera"), document.createTextNode(String(photos)));
  badge.setAttribute("aria-label", t.photoOf(photos, photos));
  media.append(badge);
  const body = node("span", "card-body");
  body.append(node("span", "card-name", product[language][0]), node("span", "card-meta", product[language][1]));
  open.append(media, body);
  const foot = node("div", "card-foot");
  foot.append(node("span", "money", price(product.price)), quickAdd(product));
  el.append(open, foot);
  return el;
}

function renderRails() {
  $("#rails").replaceChildren(...categoryKeys.map(key => {
    const items = shop.products.filter(p => p.category === key);
    const section = node("section", "rail wrap");
    section.setAttribute("aria-label", t[key]);
    const head = node("div", "rail-head");
    const title = node("h2", "rail-title");
    title.append(document.createTextNode(t[key]), node("span", "rail-count", String(items.length)));
    const track = node("div", "rail-track");
    const scrollBy = dir => track.scrollBy({ left: dir * track.clientWidth * 0.8, behavior: reduceMotion() ? "auto" : "smooth" });
    const controls = node("div", "rail-controls");
    controls.append(
      button(icon("i-left"), "round", t.prev, () => scrollBy(-1)),
      button(icon("i-right"), "round", t.next, () => scrollBy(1)),
      button([node("span", "", t.seeAll), icon("i-arrow")], "see-all", "", () => chooseCategory(key, true)));
    head.append(title, controls);
    track.append(...items.map((p, i) => card(p, i)));
    section.append(head, track);
    return section;
  }));
}

function chooseCategory(key, scroll) {
  category = key;
  renderCategories();
  renderCatalog();
  if (scroll) {
    $("#catalog").scrollIntoView({ behavior: reduceMotion() ? "auto" : "smooth" });
    $("#catalog-title").focus({ preventScroll: true });
  }
}

function renderCategories() {
  $("#categories").replaceChildren(...["all", ...categoryKeys].map(key => {
    const b = button(t[key], "pill", "", () => chooseCategory(key, false));
    b.setAttribute("aria-pressed", key === category);
    return b;
  }));
}

function renderCatalog() {
  const query = normalize($("#query").value);
  const sort = $("#sort").value;
  const results = shop.products.filter(p =>
    [productName(p), p.ky[0], p.ru[0], p[language][1]].some(v => normalize(v).includes(query)) &&
    (category === "all" || p.category === category));
  if (sort === "asc") results.sort((a, b) => a.price - b.price);
  if (sort === "desc") results.sort((a, b) => b.price - a.price);
  $("#result-count").textContent = t.count(results.length);
  $("#no-results").hidden = results.length > 0;
  $("#products").replaceChildren(...results.map((p, i) => card(p, i)));
}

/* ---------- окно товара ---------- */
function openProduct(product) {
  activeProduct = product;
  detailQuantity = 1;
  galleryIndex = 0;
  renderProduct();
  if (!productDialog.open) productDialog.showModal();
  $("#product-detail").scrollTop = 0;
}

const kindLabel = kind => ({ main: t.photo, angle: t.angle, detail: t.detailPhoto, texture: t.texture, dims: t.dims })[kind];
const parseSize = size => size.split("×").map(v => Number(v.trim()));

/* Схема размеров: коробка в изометрии с подписями ширины, глубины и высоты */
function dimsDrawing(p) {
  const [w, d, h] = parseSize(p.size);
  const max = Math.max(w, d * 0.6, h);
  const W = 230 * w / max, H = 170 * h / max, D = 120 * d / max;
  const ox = 70, oy = 250;                      // левый нижний передний угол
  const dx = D * 0.82, dy = -D * 0.48;          // смещение «в глубину»
  const P = (x, y) => `${(x).toFixed(1)},${(y).toFixed(1)}`;
  const front = [P(ox, oy), P(ox + W, oy), P(ox + W, oy - H), P(ox, oy - H)].join(" ");
  const top = [P(ox, oy - H), P(ox + W, oy - H), P(ox + W + dx, oy - H + dy), P(ox + dx, oy - H + dy)].join(" ");
  const side = [P(ox + W, oy), P(ox + W + dx, oy + dy), P(ox + W + dx, oy - H + dy), P(ox + W, oy - H)].join(" ");
  const label = (x, y, text, cls, anchor = "middle") => `<text class="${cls}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${anchor}">${text}</text>`;
  const svg = `<svg viewBox="0 0 440 300" aria-hidden="true">
    <polygon class="f" points="${front}"/><polygon class="t" points="${top}"/><polygon class="s" points="${side}"/>
    <line class="m" x1="${ox}" y1="${oy + 20}" x2="${ox + W}" y2="${oy + 20}"/>
    <line class="m" x1="${ox - 20}" y1="${oy}" x2="${ox - 20}" y2="${oy - H}"/>
    <line class="m" x1="${ox + W + 14}" y1="${oy + 8}" x2="${ox + W + 14 + dx}" y2="${oy + 8 + dy}"/>
    ${label(ox + W / 2, oy + 42, w, "n w")}
    ${label(ox - 28, oy - H / 2 + 6, h, "n h", "end")}
    ${label(ox + W + 22 + dx / 2, oy + 4 + dy / 2, d, "n d", "start")}
  </svg>`;
  const box = node("div", "dims");
  box.setAttribute("role", "img");
  box.setAttribute("aria-label", `${t.dims}: ${t.width} ${w} ${t.cm}, ${t.depth} ${d} ${t.cm}, ${t.height} ${h} ${t.cm}`);
  box.innerHTML = svg;
  const legend = node("div", "dims-legend");
  [["w", t.width, w], ["d", t.depth, d], ["h", t.height, h]].forEach(([cls, text, value]) => {
    const item = node("span", `dims-item ${cls}`);
    item.append(node("b", "", `${value} ${t.cm}`), node("span", "", text));
    legend.append(item);
  });
  box.append(legend);
  return box;
}

let galleryIndex = 0;
function renderProduct() {
  const p = activeProduct;
  const [name, material, description, color] = p[language];
  const views = [...p.gallery, { kind: "dims" }];
  galleryIndex = Math.min(galleryIndex, views.length - 1);

  const gallery = node("div", "gallery");
  const stage = node("div", "stage");
  const counter = node("span", "stage-count");
  const zoomBtn = button([icon("i-zoom"), node("span", "", t.zoom)], "stage-zoom", "", () => openLightbox(p, photoIndex()));
  const prev = button(icon("i-left"), "stage-nav stage-prev", t.prev, () => show(galleryIndex - 1));
  const next = button(icon("i-right"), "stage-nav stage-next", t.next, () => show(galleryIndex + 1));
  const thumbs = node("div", "thumbs");
  thumbs.setAttribute("role", "group");
  thumbs.setAttribute("aria-label", t.gallery);
  const photoIndex = () => Math.min(galleryIndex, p.gallery.length - 1);

  function show(index) {
    galleryIndex = (index + views.length) % views.length;
    const view = views[galleryIndex];
    let content;
    if (view.kind === "dims") {
      content = dimsDrawing(p);
    } else {
      content = button("", "stage-photo", `${t.zoom}: ${name} — ${kindLabel(view.kind)}`, () => {
        if (stage.dataset.swiped) return;
        openLightbox(p, galleryIndex);
      });
      const img = image(view.mid, `${name} — ${kindLabel(view.kind)}`, 1200, false);
      content.append(img);
    }
    stage.replaceChildren(content, counter, zoomBtn, prev, next);
    counter.textContent = `${galleryIndex + 1} / ${views.length} · ${kindLabel(view.kind)}`;
    zoomBtn.hidden = view.kind === "dims";
    [...thumbs.children].forEach((th, i) => th.setAttribute("aria-pressed", i === galleryIndex));
    // подгружаем соседний вид заранее
    const neighbour = views[(galleryIndex + 1) % views.length];
    if (neighbour.mid) { const pre = new Image(); pre.src = asset(neighbour.mid); }
  }

  views.forEach((view, i) => {
    let th;
    if (view.kind === "dims") {
      th = button([icon("i-ruler"), node("span", "", t.dims)], "thumb thumb-dims", t.dims, () => show(i));
    } else {
      th = button(image(view.thumb, "", 120, false), "thumb", kindLabel(view.kind), () => show(i));
    }
    thumbs.append(th);
  });

  // свайп по фото на телефоне
  let startX = null;
  stage.addEventListener("pointerdown", e => { if (e.pointerType !== "mouse") startX = e.clientX; });
  stage.addEventListener("pointerup", e => {
    if (startX === null) return;
    const dx = e.clientX - startX; startX = null;
    if (Math.abs(dx) > 45) {
      stage.dataset.swiped = "1";
      setTimeout(() => { delete stage.dataset.swiped; }, 350);
      show(galleryIndex + (dx < 0 ? 1 : -1));
    }
  });
  stage.addEventListener("pointercancel", () => { startX = null; });
  gallery.append(stage, thumbs, node("p", "gallery-hint", t.viewHint));
  show(galleryIndex);

  const info = node("div", "detail-info");
  const title = node("h2", "detail-title", name);
  title.id = "product-title";
  const rows = [
    [t.type, t[p.category + "One"]],
    [t.color, color],
    [t.material, material],
    [`${t.size} (${t.sizeHint})`, `${p.size} ${t.cm}`],
    p.seats ? [t.seats, String(p.seats)] : null,
    p.mattress ? [t.mattress, `${p.mattress} ${t.cm}`] : null,
    [t.delivery, t.deliveryValue]
  ].filter(Boolean);
  const specs = node("dl", "specs");
  rows.forEach(([label, value]) => {
    const row = node("div", "spec");
    row.append(node("dt", "spec-label", label), node("dd", "spec-value", value));
    specs.append(row);
  });
  info.append(node("span", "chip", t[p.category + "One"]), title, node("p", "detail-price", price(p.price)), node("p", "detail-text", description), specs);

  const top = node("div", "detail-top");
  top.append(gallery, info);
  const parts = [top];
  const similarItems = shop.products.filter(x => x.category === p.category && x.id !== p.id).slice(0, 4);
  if (similarItems.length) {
    const similar = node("section", "similar");
    const list = node("div", "similar-track");
    similarItems.forEach(x => {
      const s = button("", "similar-card", t.view(productName(x)), () => openProduct(x));
      s.append(image(x.cover, "", 300), node("span", "similar-name", x[language][0]), node("span", "similar-price", price(x.price)));
      list.append(s);
    });
    similar.append(node("h3", "", t.similar), list);
    parts.push(similar);
  }
  $("#product-detail").replaceChildren(...parts);
  renderProductBar();
}

function renderProductBar() {
  const p = activeProduct;
  const fullName = productName(p);
  const room = maxQuantity - inCart(p.id);
  detailQuantity = Math.max(1, Math.min(detailQuantity, room || 1));
  const bar = $("#product-bar");
  const summary = node("div", "bar-summary");
  const note = node("span", "bar-note", inCart(p.id) ? t.inCart(inCart(p.id)) : t.quantity);
  note.setAttribute("role", "status");
  summary.append(node("span", "bar-price", price(p.price * detailQuantity)), note);
  const qty = stepper(detailQuantity, fullName,
    () => { detailQuantity--; renderProductBar(); focusIn(bar, "minus"); },
    () => { detailQuantity++; renderProductBar(); focusIn(bar, "plus"); },
    detailQuantity <= 1, detailQuantity >= room);
  const add = button([icon("i-bag"), node("span", "", t.add)], "btn btn-accent bar-add", t.add, () => {
    addProduct(p, detailQuantity, true);
    detailQuantity = 1;
    renderProductBar();
    $("#product-bar .bar-add")?.focus();
  });
  add.disabled = room <= 0;
  bar.replaceChildren(summary, qty, add);
}
function focusIn(scope, which) {
  if (!scope) return;
  const target = scope.querySelector(`[data-quantity="${which}"]`);
  (target && !target.disabled ? target : scope.querySelector("[data-quantity]:not(:disabled)"))?.focus();
}

/* ---------- просмотр фото на весь экран ---------- */
const lightbox = $("#lightbox");
const lbImg = $("#lb-img");
const lbStage = $("#lb-stage");
const lb = { p: null, i: 0, s: 1, tx: 0, ty: 0, pointers: new Map(), pinch: null, drag: null, moved: false, lastTap: 0 };
const MAX_ZOOM = 4;

function openLightbox(p, index) {
  lb.p = p;
  lb.i = Math.min(index, p.gallery.length - 1);
  renderLightbox();
  if (!lightbox.open) lightbox.showModal();
}
function renderLightbox() {
  const item = lb.p.gallery[lb.i];
  const name = lb.p[language][0];
  resetZoom();
  // сначала средний размер (уже загружен), затем полный — для чёткого увеличения
  lbImg.src = asset(item.mid);
  lbImg.alt = `${name} — ${kindLabel(item.kind)}`;
  const full = new Image();
  const wanted = asset(item.src);
  full.onload = () => { if (lb.p.gallery[lb.i] === item) lbImg.src = wanted; };
  full.src = wanted;
  $("#lb-caption").textContent = `${name} · ${kindLabel(item.kind)}`;
  $("#lb-count").textContent = `${lb.i + 1} / ${lb.p.gallery.length}`;
  $("#lb-thumbs").replaceChildren(...lb.p.gallery.map((g2, i) => {
    const th = button(image(g2.thumb, "", 120, false), "lb-thumb", kindLabel(g2.kind), () => { lb.i = i; renderLightbox(); });
    th.setAttribute("aria-pressed", i === lb.i);
    return th;
  }));
  $("#lb-prev").hidden = $("#lb-next").hidden = lb.p.gallery.length < 2;
  $("#lb-zoom-out").disabled = true;
}
function stepLightbox(dir) {
  lb.i = (lb.i + dir + lb.p.gallery.length) % lb.p.gallery.length;
  renderLightbox();
}
function clampPan() {
  const w = lbImg.offsetWidth * lb.s, h = lbImg.offsetHeight * lb.s;
  const maxX = Math.max(0, (w - lbStage.clientWidth) / 2);
  const maxY = Math.max(0, (h - lbStage.clientHeight) / 2);
  lb.tx = Math.max(-maxX, Math.min(maxX, lb.tx));
  lb.ty = Math.max(-maxY, Math.min(maxY, lb.ty));
}
function applyZoom(animate) {
  clampPan();
  lbImg.classList.toggle("animate", Boolean(animate));
  lbImg.style.transform = `translate(${lb.tx}px, ${lb.ty}px) scale(${lb.s})`;
  lightbox.classList.toggle("is-zoomed", lb.s > 1.01);
  $("#lb-zoom-out").disabled = lb.s <= 1.01;
  $("#lb-zoom-in").disabled = lb.s >= MAX_ZOOM - 0.01;
}
function resetZoom() { lb.s = 1; lb.tx = 0; lb.ty = 0; applyZoom(false); }
// масштаб вокруг точки (clientX/Y), чтобы место под пальцем/курсором оставалось на месте
function zoomAt(newScale, clientX, clientY, animate) {
  const r = lbStage.getBoundingClientRect();
  const px = clientX - (r.left + r.width / 2), py = clientY - (r.top + r.height / 2);
  const s = Math.max(1, Math.min(MAX_ZOOM, newScale));
  lb.tx = px - (px - lb.tx) * (s / lb.s);
  lb.ty = py - (py - lb.ty) * (s / lb.s);
  lb.s = s;
  if (s === 1) { lb.tx = 0; lb.ty = 0; }
  applyZoom(animate);
}
function zoomCenter(factor) {
  const r = lbStage.getBoundingClientRect();
  zoomAt(lb.s * factor, r.left + r.width / 2, r.top + r.height / 2, true);
}
lbStage.addEventListener("wheel", e => { e.preventDefault(); zoomAt(lb.s * Math.exp(-e.deltaY * 0.0018), e.clientX, e.clientY, false); }, { passive: false });
lbStage.addEventListener("pointerdown", e => {
  try { lbStage.setPointerCapture(e.pointerId); } catch { /* не критично */ }
  lb.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  lb.moved = false;
  if (lb.pointers.size === 2) {
    const [a, b] = [...lb.pointers.values()];
    lb.pinch = { dist: Math.hypot(a.x - b.x, a.y - b.y), s: lb.s };
  } else {
    lb.drag = { x: e.clientX, y: e.clientY, tx: lb.tx, ty: lb.ty, startX: e.clientX };
  }
});
lbStage.addEventListener("pointermove", e => {
  if (!lb.pointers.has(e.pointerId)) {
    // мышь без нажатия: при увеличении фото «следует» за курсором
    if (e.pointerType === "mouse" && lb.s > 1.01) {
      const r = lbStage.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width * 2 - 1, ny = (e.clientY - r.top) / r.height * 2 - 1;
      const maxX = Math.max(0, (lbImg.offsetWidth * lb.s - r.width) / 2), maxY = Math.max(0, (lbImg.offsetHeight * lb.s - r.height) / 2);
      lb.tx = -nx * maxX; lb.ty = -ny * maxY;
      applyZoom(false);
    }
    return;
  }
  lb.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (lb.pinch && lb.pointers.size === 2) {
    const [a, b] = [...lb.pointers.values()];
    const dist = Math.hypot(a.x - b.x, a.y - b.y);
    zoomAt(lb.pinch.s * dist / lb.pinch.dist, (a.x + b.x) / 2, (a.y + b.y) / 2, false);
    lb.moved = true;
    return;
  }
  if (lb.drag) {
    const dx = e.clientX - lb.drag.x, dy = e.clientY - lb.drag.y;
    if (Math.abs(dx) + Math.abs(dy) > 6) lb.moved = true;
    if (lb.s > 1.01) { lb.tx = lb.drag.tx + dx; lb.ty = lb.drag.ty + dy; applyZoom(false); }
  }
});
function endPointer(e) {
  if (!lb.pointers.has(e.pointerId)) return;
  lb.pointers.delete(e.pointerId);
  if (lb.pointers.size < 2) lb.pinch = null;
  if (lb.drag && lb.pointers.size === 0) {
    const dx = e.clientX - lb.drag.startX;
    if (lb.s <= 1.01 && Math.abs(dx) > 50) stepLightbox(dx < 0 ? 1 : -1);   // свайп — следующее фото
    else if (!lb.moved && e.type === "pointerup") {
      const now = Date.now();
      const isTouch = e.pointerType !== "mouse";
      if (!isTouch || now - lb.lastTap < 320) {
        // клик мышью или двойное касание — приблизить / вернуть
        if (lb.s > 1.01) { lb.s = 1; lb.tx = 0; lb.ty = 0; applyZoom(true); }
        else zoomAt(2.5, e.clientX, e.clientY, true);
        lb.lastTap = 0;
      } else lb.lastTap = now;
    }
    lb.drag = null;
  }
}
lbStage.addEventListener("pointerup", endPointer);
lbStage.addEventListener("pointercancel", endPointer);
$("#lb-prev").addEventListener("click", () => stepLightbox(-1));
$("#lb-next").addEventListener("click", () => stepLightbox(1));
$("#lb-zoom-in").addEventListener("click", () => zoomCenter(1.6));
$("#lb-zoom-out").addEventListener("click", () => zoomCenter(1 / 1.6));
lightbox.addEventListener("keydown", e => {
  if (e.key === "ArrowRight") { e.preventDefault(); stepLightbox(1); }
  if (e.key === "ArrowLeft") { e.preventDefault(); stepLightbox(-1); }
  if (e.key === "+" || e.key === "=") zoomCenter(1.6);
  if (e.key === "-") zoomCenter(1 / 1.6);
});
lightbox.addEventListener("close", () => { resetZoom(); lb.pointers.clear(); });
addEventListener("resize", () => { if (lightbox.open) applyZoom(false); });

/* ---------- корзина ---------- */
function saveCart() {
  storage.set("cart", Object.fromEntries(cart));
  $$("[data-quick-add]").forEach(paintQuick);
  renderCart();
}
function bump() {
  $$(".js-count").forEach(b => { b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump"); });
}
function toast(message, withAction) {
  clearTimeout(toastTimer);
  const el = $("#toast");
  el.replaceChildren(node("span", "", message));
  if (withAction) el.append(button(t.openCart, "toast-action", "", () => { el.replaceChildren(); openCart(); }));
  toastTimer = setTimeout(() => el.replaceChildren(), 3200);
}
function addProduct(product, amount = 1, fromDialog = false) {
  const q = inCart(product.id);
  const next = Math.min(maxQuantity, q + amount);
  if (next === q) return;
  cart.set(product.id, next);
  saveCart();
  bump();
  toast(t.added(productName(product)), !fromDialog);
}
function changeQuantity(id, quantity, action) {
  cart.set(id, quantity);
  saveCart();
  focusIn($(`[data-cart-id="${id}"]`), action);
}
function cartRow(product, quantity) {
  const name = productName(product);
  const row = node("article", "cart-row");
  row.dataset.cartId = product.id;
  const copy = node("div", "cart-copy");
  const top = node("div", "cart-top");
  top.append(node("h3", "", name), button(icon("i-trash"), "remove", t.removeName(name), () => {
    undo = { product, quantity };
    cart.delete(product.id);
    saveCart();
    $(".undo-button")?.focus();
  }));
  const bottom = node("div", "cart-bottom");
  bottom.append(stepper(quantity, name,
    () => changeQuantity(product.id, quantity - 1, "minus"),
    () => changeQuantity(product.id, quantity + 1, "plus"),
    quantity === 1, quantity === maxQuantity), node("p", "money", price(product.price * quantity)));
  copy.append(top, node("p", "cart-unit", `${price(product.price)} / ${t.unit}`), bottom);
  row.append(image(product.cover, "", 160, false), copy);
  return row;
}
function renderCart() {
  const rows = [], lines = [];
  let count = 0, total = 0;
  for (const [id, q] of cart) {
    const p = catalog.get(id);
    count += q; total += p.price * q;
    rows.push(cartRow(p, q));
    lines.push(`• ${productName(p)} × ${number.format(q)} ${t.unit} — ${price(p.price * q)}`);
  }
  $$(".js-count").forEach(b => { b.textContent = number.format(count); b.classList.toggle("is-empty", !count); });
  $$("[data-open-cart]").forEach(b => b.setAttribute("aria-label", `${t.cart}, ${t.count(count)}`));
  $("#cart-item-count").textContent = count ? t.count(count) : "";
  $("#continue-shopping").hidden = Boolean(count);
  if (undo) {
    const msg = node("div", "undo-row");
    const status = node("span", "", t.removed(productName(undo.product)));
    status.setAttribute("role", "status");
    msg.append(status, button(t.undo, "undo-button", "", () => {
      const id = undo.product.id;
      cart.set(id, Math.min(maxQuantity, inCart(id) + undo.quantity));
      undo = null;
      saveCart();
      $(`[data-cart-id="${id}"] button:not(:disabled)`)?.focus();
    }));
    rows.push(msg);
  }
  if (!count) {
    const empty = node("div", "cart-empty");
    const circle = node("span", "cart-empty-icon");
    circle.append(icon("i-bag"));
    empty.append(circle, node("p", "", t.cartEmpty));
    rows.push(empty);
  }
  $("#cart-items").replaceChildren(...rows);
  $("#cart-summary").hidden = !count;
  $("#total").textContent = price(total);
  const wa = $("#whatsapp");
  wa.hidden = !count || !hasWhatsapp;
  $("#order-note").hidden = wa.hidden;
  if (wa.hidden) wa.removeAttribute("href");
  else wa.href = `https://wa.me/${contact}?text=${encodeURIComponent([t.orderIntro(shop.name), "", ...lines, "", `${t.total}: ${price(total)}`].join("\n"))}`;
  if (productDialog.open && activeProduct) renderProductBar();
}
function openCart() {
  undo = null;
  renderCart();
  if (productDialog.open) productDialog.close();
  if (!cartDialog.open) cartDialog.showModal();
}

/* ---------- события ---------- */
$$("[data-lang]").forEach(b => b.addEventListener("click", () => setLanguage(b.dataset.lang)));
$("#query").addEventListener("input", () => {
  renderCatalog();
  const box = $("#catalog").getBoundingClientRect();
  if (!searchScrolled && (box.top > innerHeight * 0.6 || box.bottom < 0)) {
    searchScrolled = true;
    $("#catalog").scrollIntoView({ behavior: reduceMotion() ? "auto" : "smooth" });
  }
});
$("#query").addEventListener("blur", () => { searchScrolled = false; });
$("#tab-search").addEventListener("click", () => { scrollTo({ top: 0, behavior: "auto" }); $("#query").focus(); });
$("#sort").addEventListener("change", renderCatalog);
$("#reset").addEventListener("click", () => {
  $("#query").value = "";
  $("#sort").value = "default";
  chooseCategory("all", false);
  $("#query").focus();
});
$$("[data-open-cart]").forEach(b => b.addEventListener("click", openCart));
$$("[data-close]").forEach(b => b.addEventListener("click", () => b.closest("dialog").close()));
$$("dialog").forEach(d => d.addEventListener("click", e => { if (e.target === d) d.close(); }));
$("#continue-shopping").addEventListener("click", () => {
  cartDialog.close();
  $("#catalog").scrollIntoView();
  $("#catalog-title").focus({ preventScroll: true });
});
setLanguage(language);
