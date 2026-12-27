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

// Each thing sold wears the picture it has in the game.
const PICTURES = { jungas: "lantern", jureivis: "rum_bottle", korsaras: "pistol", karalius: "bell", levels10: "experience_bottle", levels25: "experience_bottle", levelsmax: "experience_bottle",
  apples8: "enchanted_golden_apple", apples32: "enchanted_golden_apple", apples64: "enchanted_golden_apple", scroll: "class_scroll", chunks: "filled_map", herald: "battlestandard", donate: "gold_coin" };

// Treasure chests: just for fun. Each opens, throws out its loot and shuts again on the next click.
const LOOT = { wood: [["cutlass", "Kardas", "Cutlass"], ["compass", "Kompasas", "Compass"], ["rum_bottle", "Romo butelis", "Bottle of rum"], ["gold_coin", "Auksinis pinigas", "Gold coin"], ["lantern", "Žibintas", "Lantern"]],
  gold: [["enchanted_golden_apple", "Užburtas obuolys", "Enchanted apple"], ["captain_sword", "Kapitono kardas", "Captain's sword"], ["treasure_map", "Lobio žemėlapis", "Treasure map"], ["bell", "Kapitono varpas", "Captain's bell"], ["pistol", "Pistoletas", "Pistol"]],
  kraken: [["karalius_sword", "Jūrų karaliaus kardas", "Sea King's sword"], ["thunderfallhammer", "Griaustinio kūjis", "Thunderfall hammer"], ["tempestbow", "Audros lankas", "Tempest bow"], ["queenshook", "Karalienės kablys", "Queen's hook"], ["scepterofra", "Ra skeptras", "Sceptre of Ra"]] };

function burst(from, names) {
  const box = from.getBoundingClientRect();
  for (let i = 0; i < 18; i++) {
    const bit = el("img", "loot");
    bit.src = "img/item/" + names[i % names.length] + ".png";
    bit.alt = "";
    document.body.append(bit);
    const x = box.left + box.width / 2 - 24, y = box.top + box.height * 0.45, dx = (Math.random() - 0.5) * 460, up = 120 + Math.random() * 220;
    bit.animate([{ transform: `translate(${x}px, ${y}px) scale(.4)` }, { transform: `translate(${x + dx * 0.6}px, ${y - up}px) scale(1) rotate(${dx}deg)`, offset: 0.45 },
      { transform: `translate(${x + dx}px, ${y + 180}px) scale(.8) rotate(${dx * 2}deg)`, opacity: 0 }], { duration: 1100 + Math.random() * 500, easing: "ease-out", fill: "forwards" })
      .onfinish = () => bit.remove();
    bit.style.left = bit.style.top = "0";
  }
}

function chests() {
  document.querySelectorAll(".chest").forEach(button => {
    const lid = button.querySelector(".lid"), kind = button.dataset.chest;
    lid.style.backgroundImage = "url(img/3d/chest-" + kind + ".webp)";
    let frame = 0, timer = null;
    const move = (to, done) => {
      clearInterval(timer);
      timer = setInterval(() => {
        frame += Math.sign(to - frame);
        lid.style.backgroundPosition = frame * 100 / 7 + "% 0";
        if (frame === to) { clearInterval(timer); if (done) done(); }
      }, 45);
    };
    button.onclick = () => {
      if (button.classList.toggle("open")) {
        const prize = LOOT[kind][Math.floor(Math.random() * LOOT[kind].length)];
        move(7, () => {
          burst(lid, [prize[0], "gold_coin", prize[0], "gold_coin"]);
          const opened = Number(localStorage.getItem("chests") || 0) + 1;
          localStorage.setItem("chests", opened);
          document.getElementById("found").textContent = t("Radai: " + prize[1] + "! Atidaryta skrynių: " + opened, "You found: " + prize[2] + "! Chests opened: " + opened);
        });
      } else move(0);
    };
  });
}

// The 3D figures, drawn live. One hidden WebGL canvas draws each visible figure in turn and hands it over,
// because a browser only allows a handful of WebGL canvases on one page.
function figures() {
  const holders = [...document.querySelectorAll(".spin")];
  const gl = holders.length && document.createElement("canvas").getContext("webgl", { antialias: true, premultipliedAlpha: true });
  if (!gl) return;
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const shader = (type, code) => { const s = gl.createShader(type); gl.shaderSource(s, code); gl.compileShader(s); return s; };
  const program = gl.createProgram();
  gl.attachShader(program, shader(gl.VERTEX_SHADER, `
    attribute vec3 at; attribute vec3 normal; attribute vec3 colour;
    uniform float yaw; uniform vec4 fit; varying vec3 shade;
    const float cp = 0.9703, sp = 0.2419;
    vec3 look(vec3 p) {
      float x = p.x * cos(yaw) + p.z * sin(yaw), z = p.z * cos(yaw) - p.x * sin(yaw);
      return vec3(x, p.y * cp + z * sp, z * cp - p.y * sp);
    }
    void main() {
      vec3 p = look(at), n = look(normal);
      float light = abs(normal.y) > 0.5 ? 1.2 : 0.7 + 0.3 * max(0.0, -n.z) - 0.08 * n.x;
      shade = colour * light;
      gl_Position = vec4(p.x * fit.x, (p.y - fit.z) * fit.y, p.z * fit.w, 1.0);
    }`));
  gl.attachShader(program, shader(gl.FRAGMENT_SHADER, "precision mediump float; varying vec3 shade; void main() { gl_FragColor = vec4(shade, 1.0); }"));
  gl.linkProgram(program);
  gl.useProgram(program);
  gl.enable(gl.DEPTH_TEST);
  const slot = ["at", "normal", "colour"].map(n => gl.getAttribLocation(program, n));
  slot.forEach(i => gl.enableVertexAttribArray(i));
  const uYaw = gl.getUniformLocation(program, "yaw"), uFit = gl.getUniformLocation(program, "fit");

  const NORMALS = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
  const CORNERS = [[[1,0,0],[1,0,1],[1,1,1],[1,1,0]], [[0,0,0],[0,0,1],[0,1,1],[0,1,0]], [[0,1,0],[1,1,0],[1,1,1],[0,1,1]],
    [[0,0,0],[1,0,0],[1,0,1],[0,0,1]], [[0,0,1],[1,0,1],[1,1,1],[0,1,1]], [[0,0,0],[1,0,0],[1,1,0],[0,1,0]]];
  const shapes = {};

  // one download and one upload to the graphics card for each figure, however often it is shown
  const load = name => shapes[name] || (shapes[name] = fetch("img/3d/" + name + ".bin").then(r => r.arrayBuffer()).then(buffer => {
    const d = new Uint8Array(buffer), faces = d.length / 7, v = new Float32Array(faces * 54);
    let o = 0, radius = 0, top = 0;
    for (let f = 0; f < faces; f++) {
      const i = f * 7, x = d[i] - 128, y = d[i + 1], z = d[i + 2] - 128, side = d[i + 3];
      radius = Math.max(radius, Math.hypot(x, z) + 1);
      top = Math.max(top, y + 1);
      for (const c of [0, 1, 2, 0, 2, 3]) {
        const k = CORNERS[side][c];
        v.set([x + k[0], y + k[1], z + k[2], ...NORMALS[side], d[i + 4] / 255, d[i + 5] / 255, d[i + 6] / 255], o);
        o += 9;
      }
    }
    const data = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, data);
    gl.bufferData(gl.ARRAY_BUFFER, v, gl.STATIC_DRAW);
    return { data, count: faces * 6, radius, low: -radius * 0.2419, high: top * 0.9703 + radius * 0.2419 };
  }));

  const all = holders.map(e => {
    const canvas = document.createElement("canvas");
    e.append(canvas);
    const f = { e, canvas, ctx: canvas.getContext("2d"), yaw: 0.56, speed: 0, seen: false, held: null, shape: null, dirty: true };
    e.onpointerdown = ev => { f.held = ev.clientX; f.speed = 0; e.setPointerCapture(ev.pointerId); };
    e.onpointermove = ev => { if (f.held === null) return; f.speed = (ev.clientX - f.held) * 0.012; f.yaw += f.speed; f.held = ev.clientX; f.dirty = true; };
    e.onpointerup = e.onpointercancel = () => { f.held = null; };
    return f;
  });
  const watch = new IntersectionObserver(list => list.forEach(entry => {
    const f = all.find(x => x.e === entry.target);
    f.seen = entry.isIntersecting;
    f.dirty = true;
    if (f.seen && !f.shape) load(f.e.dataset.model).then(shape => { f.shape = shape; f.dirty = true; });
  }), { rootMargin: "200px" });
  all.forEach(f => watch.observe(f.e));

  function draw(f) {
    const w = Math.round(f.e.clientWidth * Math.min(devicePixelRatio, 2)), h = Math.round(w * 1.2), s = f.shape;
    if (!w) return;
    if (f.canvas.width !== w || f.canvas.height !== h) { f.canvas.width = w; f.canvas.height = h; }
    if (gl.canvas.width < w || gl.canvas.height < h) { gl.canvas.width = Math.max(w, gl.canvas.width); gl.canvas.height = Math.max(h, gl.canvas.height); }
    const k = Math.min((w / 2 - 6) / s.radius, (h - 16) / (s.high - s.low));
    gl.viewport(0, 0, w, h);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.bindBuffer(gl.ARRAY_BUFFER, s.data);
    slot.forEach((i, n) => gl.vertexAttribPointer(i, 3, gl.FLOAT, false, 36, n * 12));
    gl.uniform1f(uYaw, f.yaw);
    // the figure stands on the bottom edge of its box
    gl.uniform4f(uFit, 2 * k / w, 2 * k / h, s.low + (h / 2 - 8) / k, 1 / 400);
    gl.drawArrays(gl.TRIANGLES, 0, s.count);
    f.ctx.clearRect(0, 0, w, h);
    f.ctx.drawImage(gl.canvas, 0, gl.canvas.height - h, w, h, 0, 0, w, h);
  }

  let last = performance.now();
  requestAnimationFrame(function frame(now) {
    const passed = Math.min(0.05, (now - last) / 1000);
    last = now;
    for (const f of all) {
      if (!f.seen || !f.shape) continue;
      if (f.held === null) {
        // a flicked figure keeps spinning a moment, then settles back to its slow turn
        f.speed *= Math.pow(0.04, passed);
        const turn = f.speed + (still ? 0 : 0.5 * passed);
        if (Math.abs(turn) > 0.0005) { f.yaw += turn; f.dirty = true; }
      }
      if (f.dirty) { draw(f); f.dirty = false; }
    }
    requestAnimationFrame(frame);
  });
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
      const picture = el("img", "prize");
      picture.src = "img/item/" + PICTURES[item.id] + ".png";
      picture.alt = "";
      card.append(picture, preview(item), el("h3", "", item[lang][0]), el("p", "", item[lang][1]), el("div", "price", item.price + " €"), button);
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
figures();
chests();
