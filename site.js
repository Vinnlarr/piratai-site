// Shared by every page: header, footer, pixel textures, language, status and store.
const S = window.SITE;
const PAGE = document.body.dataset.page;
let lang = localStorage.getItem("lang") || (navigator.language.startsWith("lt") ? "lt" : "en");
const t = (lt, en) => lang === "lt" ? lt : en;

// Same ids as the plugin's cosmetics.yml.
const ITEMS = [
  { id: "jungas", group: "rank", color: "#7cd66b", price: 2, lt: ["Jungas", "Žyma pokalbiuose, /kit jungas, /hat, 1.1x XP, 3 namai, +2 įgulos plotai, 10 skelbimų aukcione."], en: ["Jungas (Cabin boy)", "Chat tag, /kit jungas, /hat, 1.1x XP, 3 homes, +2 crew chunks, 10 auction listings."] },
  { id: "jureivis", group: "rank", color: "#3f8fe0", price: 5, lt: ["Jūreivis", "Viskas iš Jungo, plius /fly savo žemėje, /kit jureivis, /workbench, atvykimo žinutė, 1.2x XP, 4 namai, +4 įgulos plotai, 14 skelbimų."], en: ["Jūreivis (Sailor)", "Everything in Jungas, plus /fly on your land, /kit jureivis, /workbench, join message, 1.2x XP, 4 homes, +4 crew chunks, 14 listings."] },
  { id: "korsaras", group: "rank", color: "#c45cff", price: 9, lt: ["Korsaras", "Viskas iš Jūreivio, plius /kit korsaras, /enderchest, /anvil, /nick, du pėdsakai, 1.3x XP, 5 namai, +6 plotai, 18 skelbimų."], en: ["Korsaras (Corsair)", "Everything in Jūreivis, plus /kit korsaras, /enderchest, /anvil, /nick, two trails, 1.3x XP, 5 homes, +6 chunks, 18 listings."] },
  { id: "karalius", group: "rank", color: "#ff981f", price: 13, lt: ["Jūrų Karalius", "Viskas iš Korsaro, plius /fly uoste, /kit karalius, spalvotas vardas, savo pasisveikinimas, visi pėdsakai, 1.5x XP, 8 namai, +10 plotų, 25 skelbimai."], en: ["Jūrų Karalius (Sea King)", "Everything in Korsaras, plus /fly at spawn, /kit karalius, a coloured name, your own join message, all trails, 1.5x XP, 8 homes, +10 chunks, 25 listings."] },
  { id: "admiral", group: "tag", color: "#e8b830", price: 4, lt: ["Admirolo žyma", "[Admirolas] prieš tavo vardą."], en: ["Admiral tag", "[Admiral] before your name."] },
  { id: "kraken", group: "tag", color: "#35b5b0", price: 5, lt: ["Krakeno žyma", "[Krakenas] prieš tavo vardą."], en: ["Kraken tag", "[Kraken] before your name."] },
  { id: "embers", group: "trail", color: "#f07a1d", price: 3, lt: ["Žarijų pėdsakas", "Liepsnelės lieka tau einant."], en: ["Ember trail", "Flames follow your steps."] },
  { id: "bubbles", group: "trail", color: "#3f8fe0", price: 3, lt: ["Jūros putų pėdsakas", "Burbulai lieka už tavęs."], en: ["Sea foam trail", "Bubbles rise behind you."] },
  { id: "souls", group: "trail", color: "#35c9d6", price: 5, lt: ["Vaiduoklių įgulos pėdsakas", "Mėlyna sielų ugnis."], en: ["Ghost crew trail", "Blue soul fire."] },
  { id: "herald", group: "other", color: "#e8b830", price: 2, lt: ["Kapitono atvykimas", "Visas serveris sužino, kad prisijungei."], en: ["Captain's arrival", "The whole server hears you join."] },
  { id: "donate", group: "other", color: "#d8343c", price: 5, lt: ["Parama serveriui", "Padėk išlaikyti laivą virš vandens."], en: ["Support the server", "Help keep the ship afloat."] }
];
const GROUPS = { rank: ["Rangai", "Ranks"], tag: ["Žymos", "Chat tags"], trail: ["Pėdsakai", "Trails"], other: ["Kita", "Other"] };

function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}

// What the buyer will see in chat.
function preview(item) {
  const box = el("div", "preview");
  const mark = el("b", "");
  mark.style.color = item.color;
  const name = t("Jonas", "Jack");
  if (item.group === "rank") {
    mark.textContent = "[" + item[lang][0].split(" (")[0] + "]";
    box.append(mark, name + ": ahoy!");
  } else if (item.group === "tag") {
    mark.textContent = item[lang][1].match(/\[.*?\]/)[0];
    box.append(mark, name + ": ahoy!");
  } else if (item.group === "trail") {
    mark.textContent = "\u2022 \u2022 \u2022 \u2022";
    box.append(mark, name);
  } else if (item.id === "herald") {
    mark.textContent = "\u2693";
    box.append(mark, t("Kapitonas " + name + " atvyko!", "Captain " + name + " has arrived!"));
  } else {
    mark.textContent = "\u2665";
    box.append(mark, t("A\u010di\u016b!", "Thank you!"));
  }
  return box;
}

function chrome() {
  const links = [["index.html", "home", t("Pradžia", "Home")], ["index.html#join", "", t("Kaip žaisti", "How to join")],
    ["index.html#bosses", "", t("Bosai", "Bosses")], ["rules.html", "rules", t("Taisyklės", "Rules")]];
  const nav = document.getElementById("nav");
  nav.replaceChildren(...links.map(([href, page, label]) => {
    const a = el("a", page === PAGE ? "on" : "", label);
    a.href = href;
    return a;
  }));
  if (S.storeEnabled) {
    const a = el("a", "mc green", t("Parduotuvė", "Store"));
    a.href = "store.html";
    nav.append(a);
  }
  const b = el("button", "mc", lang === "lt" ? "EN" : "LT");
  b.type = "button";
  b.onclick = () => { lang = lang === "lt" ? "en" : "lt"; localStorage.setItem("lang", lang); render(); };
  nav.append(b);
  document.getElementById("foot").textContent = t("Piratai MC nėra susijęs su Mojang ar Microsoft.", "Piratai MC is not affiliated with Mojang or Microsoft.")
    + (S.contactEmail ? " " + t("Susisiekti: ", "Contact: ") + S.contactEmail : "");
}

function status() {
  const ip = document.getElementById("ip");
  if (ip) {
    ip.querySelector("strong").textContent = S.address || t("Netrukus atsidarome", "Opening soon");
    ip.querySelector("span").textContent = S.address ? t("Paspausk, kad nukopijuotum", "Click to copy the address") : t("Sek naujienas Discord", "Follow us for the date");
    ip.onclick = () => {
      if (!S.address) return;
      navigator.clipboard.writeText(S.address);
      ip.querySelector("span").textContent = t("Nukopijuota!", "Copied!");
    };
  }
  document.querySelectorAll(".discord").forEach(a => {
    a.hidden = !S.discord;
    if (S.discord) a.href = S.discord;
  });
  const count = document.getElementById("online");
  if (!count) return;
  count.textContent = t("Dar neatidaryta", "Not open yet");
  if (!S.address) return;
  fetch("https://api.mcsrvstat.us/3/" + encodeURIComponent(S.address)).then(r => r.json()).then(d => {
    count.textContent = d.online ? d.players.online + " " + t("žaidžia dabar", "playing now") : t("Išjungtas", "Offline");
  }).catch(() => { count.textContent = "?"; });
}

function store() {
  const box = document.getElementById("items");
  if (!box) return;
  if (!S.storeEnabled) { box.replaceChildren(el("p", "", t("Parduotuvė uždaryta.", "The store is closed."))); return; }
  box.replaceChildren(...Object.keys(GROUPS).map(group => {
    const section = el("section", "panel");
    section.append(el("h2", "plank", GROUPS[group][lang === "lt" ? 0 : 1]));
    const grid = el("div", "grid");
    ITEMS.filter(i => i.group === group).forEach(item => {
      const card = el("article", "slot");
      const link = S.payLinks[item.id];
      const button = el("a", link ? "mc green" : "mc off", link ? t("Pirkti", "Buy") : t("Netrukus", "Coming soon"));
      if (link) { button.href = link; button.target = "_blank"; button.rel = "noopener"; }
      card.append(preview(item), el("h3", "", item[lang][0]), el("p", "", item[lang][1]), el("div", "price", item.price + " €"), button);
      grid.append(card);
    });
    section.append(grid);
    return section;
  }));
}

function render() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-lt]").forEach(e => e.textContent = e.dataset[lang]);
  document.querySelectorAll(".storeonly").forEach(e => e.hidden = !S.storeEnabled);
  chrome();
  status();
  store();
}
render();
