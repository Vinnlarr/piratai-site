// Shared by every page: header, footer, pixel textures, language, status and store.
const S = window.SITE;
const PAGE = document.body.dataset.page;
let lang = localStorage.getItem("lang") || "lt";   // Lithuanian first, the EN button switches
const t = (lt, en) => lang === "lt" ? lt : en;

// Same ids as the plugin's cosmetics.yml.
const ITEMS = [
  { id: "jungas", group: "rank", color: "#7cd66b", price: 2, lt: ["Jungas", "Žyma pokalbiuose, kasdienis /kit jungas (su žibintu), /hat, /sell all, 1.1x XP, 3 namai, +2 įgulos plotai, 10 skelbimų aukcione."], en: ["Jungas (Cabin boy)", "Chat tag, daily /kit jungas (with a lantern), /hat, /sell all, 1.1x XP, 3 homes, +2 crew chunks, 10 auction listings."] },
  { id: "jureivis", group: "rank", color: "#3f8fe0", price: 5, lt: ["Jūreivis", "Viskas iš Jungo, plius /fly savo žemėje, kasdienis /kit jureivis (su romu), /workbench, atvykimo žinutė, 1.2x XP, 4 namai, +4 įgulos plotai, 14 skelbimų."], en: ["Jūreivis (Sailor)", "Everything in Jungas, plus /fly on your land, daily /kit jureivis (with rum), /workbench, join message, 1.2x XP, 4 homes, +4 crew chunks, 14 listings."] },
  { id: "korsaras", group: "rank", color: "#c45cff", price: 9, lt: ["Korsaras", "Viskas iš Jūreivio, plius kasdienis /kit korsaras (su pistoletu), /enderchest, /anvil, /nick, du pėdsakai, 1.3x XP, 5 namai, +6 plotai, 18 skelbimų."], en: ["Korsaras (Corsair)", "Everything in Jūreivis, plus daily /kit korsaras (with a pistol), /enderchest, /anvil, /nick, two trails, 1.3x XP, 5 homes, +6 chunks, 18 listings."] },
  { id: "karalius", group: "rank", color: "#ff981f", price: 13, lt: ["Jūrų Karalius", "Viskas iš Korsaro, plius /fly uoste, kasdienis /kit karalius (su kapitono varpu), spalvotas vardas, savo pasisveikinimas, visi pėdsakai, 1.5x XP, 8 namai, +10 plotų, 25 skelbimai."], en: ["Jūrų Karalius (Sea King)", "Everything in Korsaras, plus /fly at spawn, daily /kit karalius (with the captain's bell), a coloured name, your own join message, all trails, 1.5x XP, 8 homes, +10 chunks, 25 listings."] },
  { id: "levels10", group: "boost", color: "#7cd66b", price: 3, lt: ["10 klasės lygių", "Tavo klasė iškart pakyla 10 lygių (iki 100)."], en: ["10 class levels", "Your class jumps 10 levels at once (up to 100)."] },
  { id: "levels25", group: "boost", color: "#7cd66b", price: 6, lt: ["25 klasės lygiai", "Tavo klasė iškart pakyla 25 lygiais (iki 100)."], en: ["25 class levels", "Your class jumps 25 levels at once (up to 100)."] },
  { id: "levelsmax", group: "boost", color: "#ff981f", price: 20, lt: ["Maksimalus klasės lygis", "Tavo klasė iškart pasiekia 100 lygį."], en: ["Max class level", "Your class goes straight to level 100."] },
  { id: "apples8", group: "boost", color: "#e8b830", price: 1, lt: ["8 užburti auksiniai obuoliai", "Gauni juos tiesiai į inventorių."], en: ["8 enchanted golden apples", "They go straight into your inventory."] },
  { id: "apples32", group: "boost", color: "#e8b830", price: 3, lt: ["32 užburti auksiniai obuoliai", "Gauni juos tiesiai į inventorių."], en: ["32 enchanted golden apples", "They go straight into your inventory."] },
  { id: "apples64", group: "boost", color: "#e8b830", price: 5, lt: ["64 užburti auksiniai obuoliai", "Gauni juos tiesiai į inventorių."], en: ["64 enchanted golden apples", "They go straight into your inventory."] },
  { id: "scroll", group: "boost", color: "#c45cff", price: 5, lt: ["Klasės keitimo ritinys", "Leidžia pakeisti klasę. Nauja klasė prasideda nuo 1 lygio."], en: ["Class change scroll", "Lets you switch class. The new class starts at level 1."] },
  { id: "chunks", group: "boost", color: "#3f8fe0", price: 4, lt: ["+5 įgulos plotai", "Tavo įgula visam laikui gali užimti 5 plotais daugiau."], en: ["+5 crew chunks", "Your crew can claim 5 more chunks, for good."] },
  { id: "herald", group: "other", color: "#e8b830", price: 2, lt: ["Kapitono atvykimas", "Visas serveris sužino, kad prisijungei."], en: ["Captain's arrival", "The whole server hears you join."] },
  { id: "donate", group: "other", color: "#d8343c", price: 5, lt: ["Parama serveriui", "Padėk išlaikyti laivą virš vandens."], en: ["Support the server", "Help keep the ship afloat."] }
];
const GROUPS = { rank: ["Rangai", "Ranks"], boost: ["Stiprinimai", "Boosts"], other: ["Kita", "Other"] };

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
  } else if (item.group === "boost") {
    mark.textContent = "+";
    box.append(mark, item[lang][0]);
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
