const T = {
  uz: { lName: "Ism va familiyangiz", lPhone: "Telefon raqamingiz (+998) *", lAddr: "Yetkazib berish manzili *", lNote: "Qo'shimcha izoh", noteHint: "Kuryer uchun izoh", reviews: "Fikrlar", rName: "Ismingiz", rText: "Fikringizni yozing...", rSend: "Fikr qoldirish", rNote: "Namoyish: fikringiz faqat shu qurilmada saqlanadi.", menu: "Menyu", combo: "Aksiyalar", about: "Biz haqimizda", contact: "Aloqa", slogan: "Mazali va tez!", intro: "Issiq burger, pitsa va boshqa sevimli taomlar.", order: "Buyurtma berish", search: "Taom qidirish...", add: "Savatga", cart: "Savatcha", total: "Jami", send: "Buyurtmani tasdiqlash", name: "Mamasoliyev Muhammadaziz", phone: "Telefon raqamingiz", address: "Andijon, Andijon tumani, Bog'ishamol, Jahonobod MFY, 129-uy", empty: "Savatcha bo'sh", done: "Namoyish: haqiqiy buyurtma uchun +998 88 352 88 38 ga qo'ng'iroq qiling.", added: "Savatga qo'shildi", nothing: "Hech narsa topilmadi", aboutText: "Mazza Food: yangi mahsulotlar, tez xizmat va qulay narxlar.", credits: "Rasmlar manbasi", currency: "so'm", all: "Hammasi", burger: "Burgerlar", wrap: "Lavash va pita", pizza: "Pitsa", hotdog: "Hot-dog", snack: "Gazak", drink: "Ichimliklar", dessert: "Shirinliklar", ok: "Buyurtma qabul qilindi", warn: "Diqqat: bu namoyish sayti, buyurtma haqiqiy emas va hech qayerga yuborilmaydi." },
  ru: { lName: "Ваше имя и фамилия", lPhone: "Ваш телефон (+998) *", lAddr: "Адрес доставки *", lNote: "Дополнительный комментарий", noteHint: "Комментарий для курьера", reviews: "Отзывы", rName: "Ваше имя", rText: "Напишите отзыв...", rSend: "Оставить отзыв", rNote: "Демо: отзыв сохраняется только на этом устройстве.", menu: "Меню", combo: "Акции", about: "О нас", contact: "Контакты", slogan: "Вкусно и быстро!", intro: "Горячие бургеры, пицца и другие любимые блюда.", order: "Заказать", search: "Поиск блюда...", add: "В корзину", cart: "Корзина", total: "Итого", send: "Подтвердить заказ", name: "Mamasoliyev Muhammadaziz", phone: "Ваш телефон", address: "Андижан, Андижанский район, Богишамол, МСГ Жахонобод, дом 129", empty: "Корзина пуста", done: "Демо: чтобы сделать настоящий заказ, позвоните +998 88 352 88 38.", added: "Добавлено в корзину", nothing: "Ничего не найдено", aboutText: "Mazza Food: свежие продукты, быстрое обслуживание и доступные цены.", credits: "Источники фото", currency: "сум", all: "Все", burger: "Бургеры", wrap: "Лаваш и пита", pizza: "Пицца", hotdog: "Хот-доги", snack: "Закуски", drink: "Напитки", dessert: "Десерты", ok: "Заказ принят", warn: "Внимание: это демонстрационный сайт, заказ не настоящий и никуда не отправляется." },
  en: { lName: "Your full name", lPhone: "Your phone (+998) *", lAddr: "Delivery address *", lNote: "Additional note", noteHint: "Note for the courier", reviews: "Reviews", rName: "Your name", rText: "Write your review...", rSend: "Send review", rNote: "Demo: your review is saved only on this device.", menu: "Menu", combo: "Deals", about: "About us", contact: "Contact", slogan: "Tasty and fast!", intro: "Hot burgers, pizza and more favourites.", order: "Order now", search: "Search food...", add: "Add to cart", cart: "Cart", total: "Total", send: "Confirm order", name: "Mamasoliyev Muhammadaziz", phone: "Your phone", address: "Andijan, Andijan district, Bogishamol, Jahonobod mahalla, house 129", empty: "Your cart is empty", done: "Demo: for a real order, call +998 88 352 88 38.", added: "Added to cart", nothing: "Nothing found", aboutText: "Mazza Food: fresh ingredients, quick service and fair prices.", credits: "Photo credits", currency: "UZS", all: "All", burger: "Burgers", wrap: "Wraps & pita", pizza: "Pizza", hotdog: "Hot dogs", snack: "Snacks", drink: "Drinks", dessert: "Desserts", ok: "Order accepted", warn: "Note: this is a demo site. The order is not real and is not sent anywhere." }
};
const burger = "'Gourmet cheeseburger' - Bradleys Original Tea Hut at High Beach, Essex, England 1.jpg";
// [id, category, names uz/ru/en, price, photo file on Wikimedia Commons, emoji]
const P = [
  [1, "burger", ["Chizburger", "Чизбургер", "Cheeseburger"], 32000, burger, "🍔"],
  [2, "burger", ["Mol go'shtli burger", "Бургер с говядиной", "Beef burger"], 30000, "Beefburger - A114 Whips Cross Road café hut - Waltham Forest London England.jpg", "🍔"],
  [3, "wrap", ["Pita giros", "Пита гирос", "Pita gyros"], 28000, "Pita giros.JPG", "🌯"],
  [4, "wrap", ["Kabob", "Кебаб", "Kebab"], 30000, "Kebab, Turkish Restaurant, Gniezno, Poland.jpg", "🥙"],
  [5, "pizza", ["Pepperoni pitsa (bo'lak)", "Пицца пепперони (кусок)", "Pepperoni slice"], 18000, "Fat Slice pepperoni pizza slice.JPG", "🍕"],
  [6, "pizza", ["Supreme pitsa", "Пицца Суприм", "Supreme pizza"], 75000, "Supreme pizza.jpg", "🍕"],
  [7, "pizza", ["Mazza pitsa", "Пицца Mazza", "Mazza pizza"], 70000, "Pizza food.jpg", "🍕"],
  [8, "hotdog", ["Hot-dog", "Хот-дог", "Hot dog"], 18000, "Hotdog - Evan Swigart.jpg", "🌭"],
  [9, "snack", ["Kartoshka fri", "Картофель фри", "French fries"], 15000, "French Fries.JPG", "🍟"],
  [10, "drink", ["Kola 0.5 l", "Кола 0,5 л", "Cola 0.5 l"], 9000, "15-09-26-RalfR-WLC-0098 - Coca-Cola glass bottle (Germany).jpg", "🥤"],
  [11, "drink", ["Apelsin sharbati", "Апельсиновый сок", "Orange juice"], 12000, "Orange juice 1.jpg", "🧃"],
  [12, "dessert", ["Shokoladli tort", "Шоколадный торт", "Chocolate cake"], 22000, "Chocolate cake and tea service.jpg", "🍰"],
  [13, "combo", ["Kombo 1: burger + fri + kola", "Комбо 1: бургер + фри + кола", "Combo 1: burger + fries + cola"], 49000, burger, "🍔"],
  [14, "combo", ["Kombo 2: hot-dog + fri + kola", "Комбо 2: хот-дог + фри + кола", "Combo 2: hot dog + fries + cola"], 36000, "Hotdog - Evan Swigart.jpg", "🌭"]
];
const $ = s => document.querySelector(s);
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch { } };
let lang = load("lang", "uz"), cat = "all", cart = load("cart", {});
if (!T[lang]) lang = "uz";
const nameOf = p => p[2][["uz", "ru", "en"].indexOf(lang)];
const money = n => n.toLocaleString("ru-RU") + " " + T[lang].currency;
const url = f => "https://commons.wikimedia.org/wiki/Special:FilePath/" + encodeURIComponent(f) + "?width=640";
const placeholder = (img, emoji) => { const d = document.createElement("div"); d.className = "ph"; d.textContent = emoji; img.replaceWith(d) };
const pic = p => p[4] ? `<img loading="lazy" src="${url(p[4])}" alt="${nameOf(p).replace(/"/g, "")}" data-emoji="${p[5]}">` : `<div class="ph">${p[5]}</div>`;
const card = p => `<article class="card">${pic(p)}<div class="body"><h3>${nameOf(p)}</h3><span class="price">${money(p[3])}</span><button class="btn" data-add="${p[0]}">${T[lang].add}</button></div></article>`;
function watch(root) { root.querySelectorAll("img[data-emoji]").forEach(i => i.onerror = () => placeholder(i, i.dataset.emoji)) }
function renderMenu() {
  const q = $("#search").value.trim().toLowerCase();
  $("#filters").innerHTML = ["all", "burger", "wrap", "pizza", "hotdog", "snack", "drink", "dessert"].map(c => `<button data-cat="${c}" class="${c === cat ? "active" : ""}">${T[lang][c]}</button>`).join("");
  const list = P.filter(p => p[1] !== "combo" && (cat === "all" || p[1] === cat) && nameOf(p).toLowerCase().includes(q));
  $("#products").innerHTML = list.map(card).join("") || `<p>${T[lang].nothing}</p>`;
  watch($("#products"));
}
function renderCart() {
  let total = 0, count = 0;
  $("#items").innerHTML = P.filter(p => cart[p[0]] > 0).map(p => {
    const n = cart[p[0]]; total += n * p[3]; count += n;
    return `<div class="row"><span>${nameOf(p)}<br><small>${money(n * p[3])}</small></span><button data-minus="${p[0]}">−</button><b>${n}</b><button data-add="${p[0]}">+</button><button data-del="${p[0]}">🗑</button></div>`
  }).join("") || `<p>${T[lang].empty}</p>`;
  $("#checkout").hidden = !count || !$("#form").hidden; if (!count) $("#form").hidden = true;
  $("#total").textContent = money(total); $("#count").textContent = count; save("cart", cart);
}
function render() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-t]").forEach(e => e.textContent = T[lang][e.dataset.t]);
  document.querySelectorAll("[data-lang]").forEach(b => b.classList.toggle("active", b.dataset.lang === lang));
  $("#search").placeholder = T[lang].search;
  for (const f of ["name", "phone", "address"]) $("#form")[f === ("name") ? 0 : f === "phone" ? 1 : 2].placeholder = f === "phone" ? "88 352 88 38" : T[lang][f];
  $("#combos").innerHTML = P.filter(p => p[1] === "combo").map(card).join(""); watch($("#combos"));
  $("#fNote").placeholder = T[lang].noteHint;
  $("#rName").placeholder = T[lang].rName; $("#rText").placeholder = T[lang].rText;
  $("#msg").textContent = ""; renderMenu(); renderCart();
}
document.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return; const d = b.dataset;
  if (d.lang) { lang = d.lang; save("lang", lang); render() }
  if (d.cat) { cat = d.cat; renderMenu() }
  if (d.add) { cart[d.add] = (cart[d.add] || 0) + 1; $("#msg").textContent = ""; renderCart(); toast(nameOf(P.find(p => p[0] == d.add))) }
  if (d.minus) { if (--cart[d.minus] < 1) delete cart[d.minus]; renderCart() }
  if (d.del) { delete cart[d.del]; renderCart() }
});
$("#search").oninput = renderMenu;
$("#checkout").onclick = () => { $("#form").hidden = false; $("#checkout").hidden = true; $("#fName").focus() };
$("#cartBtn").onclick = () => $("#cart").hidden = false;
$("#close").onclick = () => $("#cart").hidden = true;
$("#theme").onclick = () => save("light", document.body.classList.toggle("light"));
$("#form").onsubmit = e => {
  e.preventDefault();
  if (!Object.keys(cart).length) { $("#msg").textContent = T[lang].empty; return }
  cart = {}; e.target.reset(); e.target.hidden = true; renderCart();
  $("#cart").hidden = true; $("#done").hidden = false; $("#toast").classList.remove("show");
  clearTimeout(doneTimer); doneTimer = setTimeout(() => $("#done").hidden = true, 3000)
};
let doneTimer;
// fikrlar faqat shu brauzerda saqlanadi
let reviews = load("reviews", []);
function renderReviews() {
  $("#list").replaceChildren(...reviews.map(r => {
    const d = document.createElement("div"), h = document.createElement("strong"), t = document.createElement("p");
    d.className = "review"; h.textContent = r.name + "  " + "★".repeat(r.stars); t.textContent = r.text; d.append(h, t); return d
  }));
}
$("#review").onsubmit = e => {
  e.preventDefault();
  const name = $("#rName").value.trim(), text = $("#rText").value.trim(); if (!name || !text) return;
  reviews.unshift({ name, text, stars: Number($("#rStars").value) }); save("reviews", reviews); e.target.reset(); renderReviews()
};
// raqam: faqat 9 ta raqam, 88 352 88 38 ko'rinishida (+998 alohida turadi)
$("#phone").oninput = e => {
  let d = e.target.value.replace(/\D/g, "");
  if (d.length > 9 && d.startsWith("998")) d = d.slice(3);
  d = d.slice(0, 9);
  e.target.value = [d.slice(0, 2), d.slice(2, 5), d.slice(5, 7), d.slice(7, 9)].filter(Boolean).join(" ")
};
let timer;
function toast(name) {
  const el = $("#toast"); el.textContent = "✅ " + name + ": " + T[lang].added; el.classList.add("show");
  clearTimeout(timer); timer = setTimeout(() => el.classList.remove("show"), 2000)
}
document.body.classList.toggle("light", load("light", false));
$("#heroImg").dataset.emoji = "🍔"; $("#heroImg").onerror = e => placeholder(e.target, "🍔"); $("#heroImg").src = url(burger);
$("#credits").innerHTML = [...new Set(P.map(p => p[4]).filter(Boolean))].map(f => `<a target="_blank" rel="noopener" href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f)}">${f} (Wikimedia Commons)</a>`).join("");
render();
renderReviews();
