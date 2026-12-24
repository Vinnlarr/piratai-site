// Shared by every page: header, footer, pixel textures, language, status and store.
const S = window.SITE;
const PAGE = document.body.dataset.page;
let lang = localStorage.getItem("lang") || (navigator.language.startsWith("lt") ? "lt" : "en");
const t = (lt, en) => lang === "lt" ? lt : en;

/* ---------- our own pixel textures ---------- */
function texture(name, colors, seed, extra) {
  const c = document.createElement("canvas");
  c.width = c.height = 16;
  const g = c.getContext("2d");
  let s = seed;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let x = 0; x < 16; x++) for (let y = 0; y < 16; y++) {
    g.fillStyle = colors[Math.floor(rnd() * colors.length)];
    g.fillRect(x, y, 1, 1);
  }
  if (extra) extra(g, rnd);
  document.documentElement.style.setProperty(name, `url(${c.toDataURL()})`);
}
texture("--dirt", ["#3b2a1c", "#45311f", "#4f3924", "#33241a"], 7);
texture("--stone", ["#6f6f6f", "#767676", "#7d7d7d", "#696969"], 11);
texture("--wood", ["#8a6232", "#94693a", "#825c2f"], 5, g => {
  g.fillStyle = "#5c3f1f";
  [0, 4, 8, 12].forEach((y, i) => { g.fillRect(0, y, 16, 1); g.fillRect((i * 7 + 3) % 16, y, 1, 4); });
});

/* ---------- 8x8 item art ---------- */
const ART = {
  tag:   ["..####..", ".#oooo#.", "#oo##oo#", "#oooooo#", "#oooooo#", ".#oooo#.", "..#oo#..", "...##..."],
  flame: ["...#....", "..##..#.", "..#o#...", ".#oo##..", "#oooo##.", "#oo++o#.", "#o++++#.", ".####..."],
  drop:  ["...#....", "..#o#...", "..#o#...", ".#+oo#..", "#+oooo#.", "#oooooo#", ".#oooo#.", "..####.."],
  skull: [".######.", "#oooooo#", "#o##o##o", "#o##o##o", "#ooo#oo#", ".#oooo#.", ".#o#o#..", "..#.#..."],
  bell:  ["...##...", "..#oo#..", ".#+ooo#.", ".#+ooo#.", ".#oooo#.", "#oooooo#", "########", "...##..."],
  heart: [".##..##.", "#++##oo#", "#+oooooo", "#oooooo#", ".#oooo#.", "..#oo#..", "...##...", "........"]
};
function art(shape, main, light) {
  const c = document.createElement("canvas");
  c.width = c.height = 8;
  const g = c.getContext("2d");
  ART[shape].forEach((row, y) => [...row].forEach((ch, x) => {
    if (ch === ".") return;
    g.fillStyle = ch === "#" ? "#1c1410" : ch === "o" ? main : light;
    g.fillRect(x, y, 1, 1);
  }));
  const img = document.createElement("img");
  img.src = c.toDataURL();
  img.alt = "";
  img.className = "pixel";
  return img;
}

// Same ids as the plugin's cosmetics.yml.
const ITEMS = [
  { id: "corsair", group: "tag", art: ["tag", "#a24bd0", "#d99bff"], price: 2, lt: ["Korsaro žyma", "[Korsaras] prieš tavo vardą pokalbiuose."], en: ["Corsair tag", "[Corsair] before your name in chat."] },
  { id: "admiral", group: "tag", art: ["tag", "#e8b830", "#ffe58a"], price: 4, lt: ["Admirolo žyma", "[Admirolas] prieš tavo vardą."], en: ["Admiral tag", "[Admiral] before your name."] },
  { id: "kraken", group: "tag", art: ["skull", "#35b5b0", "#9af2ee"], price: 5, lt: ["Krakeno žyma", "[Krakenas] prieš tavo vardą."], en: ["Kraken tag", "[Kraken] before your name."] },
  { id: "embers", group: "trail", art: ["flame", "#f07a1d", "#ffd23e"], price: 3, lt: ["Žarijų pėdsakas", "Liepsnelės lieka tau einant."], en: ["Ember trail", "Flames follow your steps."] },
  { id: "bubbles", group: "trail", art: ["drop", "#3f8fe0", "#bfe4ff"], price: 3, lt: ["Jūros putų pėdsakas", "Burbulai lieka už tavęs."], en: ["Sea foam trail", "Bubbles rise behind you."] },
  { id: "souls", group: "trail", art: ["flame", "#35c9d6", "#d5fbff"], price: 5, lt: ["Vaiduoklių įgulos pėdsakas", "Mėlyna sielų ugnis."], en: ["Ghost crew trail", "Blue soul fire."] },
  { id: "herald", group: "other", art: ["bell", "#e8b830", "#ffe58a"], price: 2, lt: ["Kapitono atvykimas", "Visas serveris sužino, kad prisijungei."], en: ["Captain's arrival", "The whole server hears you join."] },
  { id: "donate", group: "other", art: ["heart", "#d8343c", "#ff9aa0"], price: 5, lt: ["Parama serveriui", "Padėk išlaikyti laivą virš vandens."], en: ["Support the server", "Help keep the ship afloat."] }
];
const GROUPS = { tag: ["Žymos", "Chat tags"], trail: ["Pėdsakai", "Trails"], other: ["Kita", "Other"] };

function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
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
      card.append(art(...item.art), el("h3", "", item[lang][0]), el("p", "", item[lang][1]), el("div", "price", item.price + " €"), button);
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
