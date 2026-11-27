"use strict";

const strings = {
  ky: {
    skip: "Мазмунга өтүү", language: "Интерфейстин тили", menu: "Негизги меню", catalog: "Каталог", cart: "Себет",
    navRooms: "Түрлөрү", navHow: "Буйрутма", navFaq: "Суроолор",
    heroTitle: "Үйүңүзгө жылуулук кошкон эмеректер.",
    heroText: "Ноокат үчүн диван, керебет, шкаф жана үстөлдөр. Буйрутма — WhatsApp аркылуу.",
    heroAlt: "Кечки жарыкта жумшак диван жана чырак",
    browse: "Каталогду көрүү", catalogTitle: "Бардык эмеректер", catalogText: "Конок бөлмөсүнөн уктоочу бөлмөгө чейин.",
    roomsTitle: "Эмнени издеп жатасыз?",
    category: "Эмеректин түрү", all: "Баары", sofas: "Дивандар", beds: "Керебеттер", armchairs: "Креслолор", wardrobes: "Шкафтар", tables: "Үстөлдөр",
    sofasOne: "Диван", armchairsOne: "Кресло", bedsOne: "Керебет", wardrobesOne: "Шкаф", tablesOne: "Үстөл",
    search: "Аталышы боюнча издөө", searchPlaceholder: "Аталышы боюнча…", sort: "Иреттөө", defaultSort: "Иреттөө",
    asc: "Арзандан кымбатка", desc: "Кымбаттан арзанга", count: n => `${n} товар`,
    noResults: "Эч нерсе табылган жок", tryAgain: "Башка аталыш менен издеп көрүңүз же чыпкаларды тазалаңыз.",
    reset: "Чыпкаларды тазалоо", footer: "Ноокат · Эмерек каталогу",
    close: "Жабуу", view: name => `${name}: товарды көрүү`, add: "Себетке кошуу", addShort: "Себетке",
    addName: name => `${name}: себетке кошуу`, added: name => `${name} себетке кошулду`,
    photo: "Жалпы көрүнүш", detailPhoto: "Жакындан", size: "Өлчөмү (туурасы × тереңдиги × бийиктиги)", cm: "см",
    material: "Материалы", quantity: "Саны", similar: "Окшош эмеректер",
    minus: name => `${name}: санын азайтуу`, plus: name => `${name}: санын көбөйтүү`,
    remove: "Өчүрүү", removeName: name => `${name}: себеттен өчүрүү`, removed: name => `${name} себеттен өчүрүлдү`, undo: "Кайтаруу",
    cartEmpty: "Себет азырынча бош.", total: "Жалпы сумма", orderSummary: "Буйрутма", continueShopping: "Каталогго кайтуу",
    orderNote: "Даяр буйрутма WhatsApp чатында ачылат.",
    whatsapp: "WhatsApp аркылуу буйрутма берүү",
    orderIntro: name => `Саламатсызбы! «${name}» каталогунан төмөнкү эмеректерге буйрутма бергим келет:`, unit: "даана",
    howTitle: "Буйрутма — үч кадам",
    s1t: "Тандаңыз", s1p: "Жаккан эмеректи себетке кошуңуз.",
    s2t: "Текшериңиз", s2p: "Себеттен санын жана жалпы сумманы караңыз.",
    s3t: "Жөнөтүңүз", s3p: "Даяр билдирүү WhatsApp'та ачылат. Аны жөнөтүү гана калат.",
    faqTitle: "Көп берилүүчү суроолор",
    q1: "Буйрутманы кантип берем?", a1: "Эмеректи себетке кошуп, «WhatsApp аркылуу буйрутма берүү» баскычын басыңыз. Тизмеси жана суммасы менен даяр билдирүү ачылат.",
    q2: "Жеткирүү барбы?", a2: "Жеткирүү шарттарын жана мөөнөтүн WhatsApp аркылуу тактаңыз.",
    q3: "Өлчөмдөрүн кайдан көрөм?", a3: "Товарды ачыңыз: анда өлчөмү сантиметр менен жана материалы жазылган.",
    q4: "Баалар акыркыбы?", a4: "Баалар сом менен көрсөтүлгөн. Акыркы бааны буйрутма учурунда тактаңыз.",
    ctaTitle: "Суроо барбы?", ctaText: "WhatsApp'ка жазыңыз — эмерек тандоого жардам беребиз.", ctaButton: "WhatsApp'ка жазуу",
    ctaMessage: name => `Саламатсызбы! «${name}» каталогу боюнча суроом бар.`
  },
  ru: {
    skip: "К содержимому", language: "Язык интерфейса", menu: "Основное меню", catalog: "Каталог", cart: "Корзина",
    navRooms: "Разделы", navHow: "Как заказать", navFaq: "Вопросы",
    heroTitle: "Мебель, с которой дома теплее.",
    heroText: "Диваны, кровати, шкафы и столы для Нооката. Заказ — через WhatsApp.",
    heroAlt: "Мягкий диван и лампа в вечернем свете",
    browse: "Смотреть каталог", catalogTitle: "Вся мебель", catalogText: "От гостиной до спальни.",
    roomsTitle: "Что вы ищете?",
    category: "Категория мебели", all: "Всё", sofas: "Диваны", beds: "Кровати", armchairs: "Кресла", wardrobes: "Шкафы", tables: "Столы",
    sofasOne: "Диван", armchairsOne: "Кресло", bedsOne: "Кровать", wardrobesOne: "Шкаф", tablesOne: "Стол",
    search: "Поиск по названию", searchPlaceholder: "Поиск по названию…", sort: "Сортировка", defaultSort: "Сортировка",
    asc: "Сначала дешевле", desc: "Сначала дороже",
    count: n => `${n} ${{one: "товар", few: "товара", many: "товаров"}[new Intl.PluralRules("ru").select(n)]}`,
    noResults: "Ничего не найдено", tryAgain: "Попробуйте другое название или сбросьте фильтры.",
    reset: "Сбросить фильтры", footer: "Ноокат · Каталог мебели",
    close: "Закрыть", view: name => `Посмотреть товар «${name}»`, add: "Добавить в корзину", addShort: "В корзину",
    addName: name => `Добавить «${name}» в корзину`, added: name => `«${name}» в корзине`,
    photo: "Общий вид", detailPhoto: "Крупный план", size: "Размеры (ширина × глубина × высота)", cm: "см",
    material: "Материал", quantity: "Количество", similar: "Похожая мебель",
    minus: name => `Уменьшить количество «${name}»`, plus: name => `Увеличить количество «${name}»`,
    remove: "Удалить", removeName: name => `Удалить «${name}» из корзины`, removed: name => `«${name}» удалён из корзины`, undo: "Вернуть",
    cartEmpty: "Корзина пока пуста.", total: "Итого", orderSummary: "Ваш заказ", continueShopping: "Вернуться в каталог",
    orderNote: "Откроется чат с готовым заказом.",
    whatsapp: "Заказать через WhatsApp",
    orderIntro: name => `Здравствуйте! Хочу заказать мебель из каталога «${name}»:`, unit: "шт.",
    howTitle: "Заказ — три шага",
    s1t: "Выберите", s1p: "Добавьте понравившуюся мебель в корзину.",
    s2t: "Проверьте", s2p: "В корзине видно количество и общую сумму.",
    s3t: "Отправьте", s3p: "Готовое сообщение откроется в WhatsApp. Останется только отправить.",
    faqTitle: "Частые вопросы",
    q1: "Как сделать заказ?", a1: "Добавьте мебель в корзину и нажмите «Заказать через WhatsApp». Откроется готовое сообщение со списком и суммой.",
    q2: "Есть ли доставка?", a2: "Условия и сроки доставки уточните в WhatsApp.",
    q3: "Где посмотреть размеры?", a3: "Откройте товар: там указаны размеры в сантиметрах и материал.",
    q4: "Цены окончательные?", a4: "Цены указаны в сомах. Окончательную стоимость уточните при заказе.",
    ctaTitle: "Остались вопросы?", ctaText: "Напишите в WhatsApp — поможем выбрать мебель.", ctaButton: "Написать в WhatsApp",
    ctaMessage: name => `Здравствуйте! У меня вопрос по каталогу «${name}».`
  }
};

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const asset = filename => `./assets/${filename}`;
const storage = {
  get(key) { try { return JSON.parse(localStorage.getItem(`zhailuu:${key}`)); } catch { return null; } },
  set(key, value) { try { localStorage.setItem(`zhailuu:${key}`, JSON.stringify(value)); } catch { /* память страницы */ } }
};
const catalog = new Map(shop.products.map(product => [product.id, product]));
const categoryKeys = [...new Set(shop.products.map(product => product.category))];
const productDialog = $("#product-dialog");
const cartDialog = $("#cart-dialog");
const number = new Intl.NumberFormat("ru-KG");
const price = value => `${number.format(value)} сом`;
const maxQuantity = 99;
const contact = String(shop.whatsapp).replace(/[\s()+-]/g, "");
const hasWhatsapp = /^[1-9]\d{7,14}$/.test(contact);
let language = storage.get("language") === "ru" ? "ru" : "ky";
let t = strings[language];
let category = "all";
let undo = null;
let toastTimer;
let activeProduct;
let photoIndex = 0;
let detailQuantity = 1;
const savedCart = storage.get("cart");
const cart = new Map(Object.entries(savedCart ?? {}).filter(([id, quantity]) =>
  catalog.has(id) && Number.isInteger(quantity) && quantity >= 1 && quantity <= maxQuantity
));

function node(tag, className, value) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (value !== undefined) element.textContent = value;
  return element;
}
function icon(id) {
  const wrap = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  wrap.setAttribute("class", "ic");
  wrap.setAttribute("aria-hidden", "true");
  const use = document.createElementNS("http://www.w3.org/2000/svg", "use");
  use.setAttribute("href", `#${id}`);
  wrap.append(use);
  return wrap;
}
function button(content, className, label, onClick) {
  const element = node("button", className);
  element.type = "button";
  if (typeof content === "string") element.textContent = content; else if (content) element.append(...[].concat(content));
  if (label) element.setAttribute("aria-label", label);
  element.addEventListener("click", onClick);
  return element;
}
function image(filename, alt, size, lazy = false) {
  const element = node("img");
  element.width = size;
  element.height = size;
  element.alt = alt;
  if (lazy) element.loading = "lazy";
  element.src = asset(filename);
  return element;
}
const productName = product => `${t[product.category + "One"]} «${product[language][0]}»`;
const normalize = value => value.trim().normalize("NFC").toLowerCase().replaceAll("ё", "е");

function stepper(value, name, onMinus, onPlus, minusDisabled, plusDisabled) {
  const box = node("div", "stepper");
  const minus = button(icon("i-minus"), "", t.minus(name), onMinus);
  minus.dataset.quantity = "minus";
  minus.disabled = minusDisabled;
  const plus = button(icon("i-plus"), "", t.plus(name), onPlus);
  plus.dataset.quantity = "plus";
  plus.disabled = plusDisabled;
  const out = node("output", "", number.format(value));
  out.setAttribute("aria-label", t.quantity);
  box.append(minus, out, plus);
  return box;
}

function setLanguage(next) {
  language = next;
  t = strings[language];
  storage.set("language", next);
  document.documentElement.lang = language;
  document.title = `${shop.name} — ${t.catalog}`;
  $$("[data-brand]").forEach(element => { element.textContent = shop.name; });
  $$("[data-i]").forEach(element => { const value = t[element.dataset.i]; if (typeof value === "string") element.textContent = value; });
  $$("[data-label]").forEach(element => { element.setAttribute("aria-label", t[element.dataset.label]); });
  $$("[data-placeholder]").forEach(element => { element.placeholder = t[element.dataset.placeholder]; });
  $$("[data-alt]").forEach(element => { element.alt = t[element.dataset.alt]; });
  $$("[data-lang]").forEach(element => { element.setAttribute("aria-pressed", element.dataset.lang === next); });
  const cta = $("#cta-whatsapp");
  cta.hidden = !hasWhatsapp;
  if (hasWhatsapp) cta.href = `https://wa.me/${contact}?text=${encodeURIComponent(t.ctaMessage(shop.name))}`;
  renderHeroProduct();
  renderRooms();
  renderCategories();
  renderCatalog();
  renderCart();
  if (productDialog.open) renderProduct();
}

function renderHeroProduct() {
  const product = catalog.get("jashyl") ?? shop.products[0];
  const hero = $("#hero-product");
  const copy = node("span", "hero-product-copy");
  copy.append(node("span", "hero-product-name", productName(product)), node("span", "hero-product-price", price(product.price)));
  hero.replaceChildren(image(product.cover, "", 72), copy, icon("i-arrow"));
  hero.setAttribute("aria-label", t.view(productName(product)));
  hero.onclick = () => openProduct(product);
}

function chooseCategory(key, scroll) {
  category = key;
  renderCategories();
  renderCatalog();
  if (scroll) {
    $("#catalog").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    $("#catalog-title").focus({ preventScroll: true });
  }
}

function renderRooms() {
  $("#room-grid").replaceChildren(...categoryKeys.map(key => {
    const items = shop.products.filter(product => product.category === key);
    const tile = button("", "room", "", () => chooseCategory(key, true));
    const label = node("span", "room-label");
    label.append(node("span", "room-name", t[key]), node("span", "room-count", t.count(items.length)));
    const arrow = node("span", "room-arrow");
    arrow.append(icon("i-arrow"));
    tile.append(image(items[0].cover, "", 600, true), label, arrow);
    return tile;
  }));
}

function renderCategories() {
  const categoryList = $("#categories");
  categoryList.replaceChildren(...["all", ...categoryKeys].map(key => {
    const control = button(t[key], "", "", () => chooseCategory(key, false));
    control.setAttribute("aria-pressed", key === category);
    return control;
  }));
}

function renderCatalog() {
  const query = normalize($("#query").value);
  const sort = $("#sort").value;
  const results = shop.products.filter(product => {
    const matchesName = [productName(product), product.ky[0], product.ru[0]].some(value => normalize(value).includes(query));
    return matchesName && (category === "all" || product.category === category);
  });
  if (sort === "asc") results.sort((a, b) => a.price - b.price);
  if (sort === "desc") results.sort((a, b) => b.price - a.price);
  $("#result-count").textContent = t.count(results.length);
  $("#no-results").hidden = results.length > 0;
  $("#products").replaceChildren(...results.map((product, index) => createCard(product, index)));
}

function createCard(product, index) {
  const name = productName(product);
  const card = node("article", "card");
  card.style.setProperty("--i", index % 6);
  const view = button("", "card-view", t.view(name), () => openProduct(product));
  const media = node("span", "card-media");
  const main = image(product.cover, "", 600, true);
  const second = image(product.images[1] ?? product.images[0], "", 600, true);
  second.className = "card-alt";
  media.append(main, second);
  view.append(media, node("span", "card-category", t[product.category + "One"]),
    node("span", "card-name", product[language][0]), node("span", "card-material", product[language][1]));
  const heading = node("h3");
  heading.append(view);
  const actions = node("div", "card-footer");
  const add = button([icon("i-plus"), node("span", "", t.addShort)], "add-btn", t.addName(name), () => addProduct(product, 1));
  add.dataset.quickAdd = product.id;
  add.disabled = (cart.get(product.id) ?? 0) >= maxQuantity;
  actions.append(node("span", "money", price(product.price)), add);
  card.append(heading, actions);
  return card;
}

function openProduct(product) {
  activeProduct = product;
  photoIndex = 0;
  detailQuantity = 1;
  renderProduct();
  if (!productDialog.open) productDialog.showModal();
  productDialog.scrollTop = 0;
}

function renderProduct() {
  const product = activeProduct;
  const [name, material, description] = product[language];
  const fullName = productName(product);
  const gallery = node("div", "detail-gallery");
  const photo = image(product.images[photoIndex], photoIndex ? `${name} — ${t.detailPhoto}` : name, 900);
  photo.className = "detail-image";
  const thumbs = node("div", "thumbs");
  product.images.forEach((filename, index) => {
    const caption = index ? t.detailPhoto : t.photo;
    const thumb = button(image(filename, "", 120), "thumb", caption, () => {
      photoIndex = index;
      photo.src = asset(filename);
      photo.alt = index ? `${name} — ${caption}` : name;
      [...thumbs.children].forEach(item => item.setAttribute("aria-pressed", item === thumb));
    });
    thumb.setAttribute("aria-pressed", index === photoIndex);
    thumbs.append(thumb);
  });
  gallery.append(photo, thumbs);

  const copy = node("div", "detail-copy");
  const title = node("h2", "", name);
  title.id = "product-title";
  const specs = node("dl", "specs");
  specs.append(node("dt", "", t.size), node("dd", "", `${product.size} ${t.cm}`), node("dt", "", t.material), node("dd", "", material));
  const feedback = node("p", "detail-feedback");
  feedback.setAttribute("role", "status");
  const inCart = cart.get(product.id) ?? 0;
  const room = maxQuantity - inCart;
  detailQuantity = Math.max(1, Math.min(detailQuantity, room || 1));
  const buy = node("div", "buy-row");
  const qty = stepper(detailQuantity, fullName,
    () => { detailQuantity--; renderProduct(); $("#product-detail [data-quantity=minus]:not(:disabled), #product-detail [data-quantity=plus]")?.focus(); },
    () => { detailQuantity++; renderProduct(); $("#product-detail [data-quantity=plus]:not(:disabled), #product-detail [data-quantity=minus]")?.focus(); },
    detailQuantity <= 1, detailQuantity >= room);
  const add = button([icon("i-bag"), node("span", "", `${t.add} · ${price(product.price * detailQuantity)}`)], "primary big grow", "", () => {
    addProduct(product, detailQuantity, feedback);
    detailQuantity = 1;
    const left = maxQuantity - (cart.get(product.id) ?? 0);
    add.disabled = left <= 0;
  });
  add.disabled = room <= 0;
  buy.append(qty, add);
  copy.append(node("p", "detail-category", t[product.category + "One"]), title, node("p", "money detail-price", price(product.price)),
    node("p", "detail-text", description), specs, buy, feedback);

  const similar = shop.products.filter(item => item.category === product.category && item.id !== product.id).slice(0, 3);
  const more = node("div", "similar");
  if (similar.length) {
    more.append(node("h3", "", t.similar));
    const list = node("div", "similar-list");
    similar.forEach(item => {
      const card = button("", "similar-card", t.view(productName(item)), () => openProduct(item));
      card.append(image(item.cover, "", 300, true), node("span", "similar-name", item[language][0]), node("span", "money", price(item.price)));
      list.append(card);
    });
    more.append(list);
  }
  $("#product-detail").replaceChildren(gallery, copy, more);
}

function saveCart() {
  storage.set("cart", Object.fromEntries(cart));
  $$("[data-quick-add]").forEach(control => { control.disabled = (cart.get(control.dataset.quickAdd) ?? 0) >= maxQuantity; });
  renderCart();
}

function bumpBasket() {
  const badge = $("#basket-count");
  badge.classList.remove("bump");
  void badge.offsetWidth;
  badge.classList.add("bump");
}

function addProduct(product, amount = 1, feedback) {
  const quantity = cart.get(product.id) ?? 0;
  const next = Math.min(maxQuantity, quantity + amount);
  if (next === quantity) return;
  cart.set(product.id, next);
  saveCart();
  bumpBasket();
  const message = t.added(productName(product));
  if (feedback) { feedback.textContent = message; return; }
  clearTimeout(toastTimer);
  $("#toast").textContent = message;
  toastTimer = setTimeout(() => { $("#toast").textContent = ""; }, 2200);
}

function changeQuantity(id, quantity, action) {
  cart.set(id, quantity);
  saveCart();
  const current = $(`[data-cart-id="${id}"]`);
  const target = current.querySelector(`[data-quantity="${action}"]`);
  (target.disabled ? current.querySelector("button:not(:disabled)") : target).focus();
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
  row.append(image(product.cover, "", 160), copy);
  return row;
}

function renderCart() {
  const rows = [];
  const lines = [];
  let count = 0;
  let total = 0;
  for (const [id, quantity] of cart) {
    const product = catalog.get(id);
    const lineTotal = product.price * quantity;
    count += quantity;
    total += lineTotal;
    rows.push(cartRow(product, quantity));
    lines.push(`• ${productName(product)} × ${number.format(quantity)} ${t.unit} — ${price(lineTotal)}`);
  }
  $("#basket-count").textContent = number.format(count);
  $("[data-open-cart]").setAttribute("aria-label", `${t.cart}, ${t.count(count)}`);
  $("#cart-item-count").textContent = count ? t.count(count) : "";
  $("#continue-shopping").hidden = Boolean(count);
  if (undo) {
    const message = node("div", "undo-row");
    const status = node("span", "", t.removed(productName(undo.product)));
    status.setAttribute("role", "status");
    message.append(status, button(t.undo, "undo-button", "", () => {
      const id = undo.product.id;
      cart.set(id, Math.min(maxQuantity, (cart.get(id) ?? 0) + undo.quantity));
      undo = null;
      saveCart();
      $(`[data-cart-id="${id}"] button:not(:disabled)`)?.focus();
    }));
    rows.push(message);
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
  const whatsapp = $("#whatsapp");
  whatsapp.hidden = !count || !hasWhatsapp;
  $("#order-note").hidden = whatsapp.hidden;
  if (whatsapp.hidden) {
    whatsapp.removeAttribute("href");
  } else {
    const order = [t.orderIntro(shop.name), "", ...lines, "", `${t.total}: ${price(total)}`].join("\n");
    whatsapp.href = `https://wa.me/${contact}?text=${encodeURIComponent(order)}`;
  }
}

$$("[data-lang]").forEach(control => control.addEventListener("click", () => setLanguage(control.dataset.lang)));
$("#query").addEventListener("input", renderCatalog);
$("#sort").addEventListener("change", renderCatalog);
$("#reset").addEventListener("click", () => {
  $("#query").value = "";
  $("#sort").value = "default";
  chooseCategory("all", false);
  $("#query").focus();
});
$("[data-open-cart]").addEventListener("click", () => {
  undo = null;
  renderCart();
  cartDialog.showModal();
});
$$("[data-close]").forEach(control => control.addEventListener("click", () => control.closest("dialog").close()));
$$("dialog").forEach(dialog => dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); }));
$("#continue-shopping").addEventListener("click", () => {
  cartDialog.close();
  $("#catalog").scrollIntoView();
  $("#catalog-title").focus({ preventScroll: true });
});
setLanguage(language);
