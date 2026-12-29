// Shared by every page: header, footer, pixel textures, language, status and store.
const S = window.SITE;
const PAGE = document.body.dataset.page;
let lang = localStorage.getItem("lang") || "lt";   // Lithuanian first, the EN button switches
const t = (lt, en) => lang === "lt" ? lt : en;

// Same ids as the plugin's cosmetics.yml.
const ITEMS = [
  { id: "jungas", group: "rank", color: "#7cd66b", price: 2, lt: ["Jungas", "Žyma pokalbiuose, kasdienis /kit jungas (su žibintu), /hat, /sell all, 1.1x XP, 3 namai, 10 skelbimų aukcione."], en: ["Jungas (Cabin boy)", "Chat tag, daily /kit jungas (with a lantern), /hat, /sell all, 1.1x XP, 3 homes, 10 auction listings."] },
  { id: "jureivis", group: "rank", color: "#3f8fe0", price: 5, lt: ["Jūreivis", "Viskas iš Jungo, plius /fly savo įgulos saloje, kasdienis /kit jureivis (su romu), /workbench, atvykimo žinutė, 1.2x XP, 4 namai, 14 skelbimų."], en: ["Jūreivis (Sailor)", "Everything in Jungas, plus /fly on your crew island, daily /kit jureivis (with rum), /workbench, join message, 1.2x XP, 4 homes, 14 listings."] },
  { id: "korsaras", group: "rank", color: "#c45cff", price: 9, lt: ["Korsaras", "Viskas iš Jūreivio, plius kasdienis /kit korsaras (su pistoletu), /enderchest, /anvil, /nick, du pėdsakai, 1.3x XP, 5 namai, 18 skelbimų."], en: ["Korsaras (Corsair)", "Everything in Jūreivis, plus daily /kit korsaras (with a pistol), /enderchest, /anvil, /nick, two trails, 1.3x XP, 5 homes, 18 listings."] },
  { id: "karalius", group: "rank", color: "#ff981f", price: 13, lt: ["Jūrų Karalius", "Viskas iš Korsaro, plius /fly uoste, kasdienis /kit karalius (su kapitono varpu), spalvotas vardas, savo pasisveikinimas, visi pėdsakai, 1.5x XP, 8 namai, 25 skelbimai."], en: ["Jūrų Karalius (Sea King)", "Everything in Korsaras, plus /fly at spawn, daily /kit karalius (with the captain's bell), a coloured name, your own join message, all trails, 1.5x XP, 8 homes, 25 listings."] },
  { id: "apples8", group: "boost", color: "#e8b830", price: 1, lt: ["8 užburti auksiniai obuoliai", "Gauni juos tiesiai į inventorių."], en: ["8 enchanted golden apples", "They go straight into your inventory."] },
  { id: "apples32", group: "boost", color: "#e8b830", price: 3, lt: ["32 užburti auksiniai obuoliai", "Gauni juos tiesiai į inventorių."], en: ["32 enchanted golden apples", "They go straight into your inventory."] },
  { id: "apples64", group: "boost", color: "#e8b830", price: 5, lt: ["64 užburti auksiniai obuoliai", "Gauni juos tiesiai į inventorių."], en: ["64 enchanted golden apples", "They go straight into your inventory."] },
  { id: "scroll", group: "boost", color: "#c45cff", price: 5, lt: ["Klasės keitimo ritinys", "Leidžia pakeisti klasę. Nauja klasė prasideda nuo 1 lygio."], en: ["Class change scroll", "Lets you switch class. The new class starts at level 1."] },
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
const PICTURES = { jungas: "lantern", jureivis: "rum_bottle", korsaras: "pistol", karalius: "bell",
  apples8: "enchanted_golden_apple", apples32: "enchanted_golden_apple", apples64: "enchanted_golden_apple", scroll: "class_scroll", herald: "battlestandard", donate: "gold_coin" };

// The card that opens over an item. Each: colour, name, what kind it is, what it does, where it comes from.
// Lines are [Lithuanian, English]; the numbers are the ones the game uses.
const BROKEN = ["Sulūžta po 50 panaudojimų", "Breaks after 50 uses"];
const piece = { head: ["Šalmas", "Helm"], chest: ["Krūtinšarviai", "Chestplate"], legs: ["Kelnės", "Leggings"], feet: ["Batai", "Boots"] };
const TIPS = {
  captain_sword: { c: "#40d8c8", name: ["Nuskendusio kapitono kardas", "Drowned Captain's sword"], kind: ["Kardas", "Sword"], stats: [["Sharpness III", "Sharpness III"], ["Looting II", "Looting II"]], from: ["Žvejyba: lobis iš gelmių", "Fishing: treasure from the deep"] },
  karalius_sword: { c: "#ffa030", name: ["Karaliaus kardas", "King's sword"], kind: ["Kardas", "Sword"], stats: [["Sharpness IV", "Sharpness IV"]], from: ["Jūrų Karaliaus rango dienos rinkinys", "Daily kit of the Sea King rank"] },
  kraggcleaver: { c: "#ff4848", name: ["Kraggo kirvis", "Kragg Cleaver"], kind: ["Legendinis kirvis", "Legendary axe"], use: ["Sūkis, kertantis viską aplink: 20 žalos, 5 blokų spinduliu", "A spin that hits everything around you: 20 damage, 5 blocks"], stats: [["Kraunasi 4 sek.", "4 s cooldown"], BROKEN], from: ["Karo vadas Kraggas, 8%", "Warlord Kragg, 8%"] },
  thunderfallhammer: { c: "#55e0ff", name: ["Griaustinio kūjis", "Thunderfall Hammer"], kind: ["Legendinis kūjis", "Legendary hammer"], use: ["Šuolis apie 20 blokų ten, kur žiūri. Jokios kritimo žalos, nusileidus smūgio banga", "Leap about 20 blocks where you look. No fall damage, a shockwave on landing"], stats: [["Kraunasi 3 sek.", "3 s cooldown"], BROKEN], from: ["Ledo Milžinas, 12%", "Frost Colossus, 12%"] },
  tempestbow: { c: "#70a8ff", name: ["Audros lankas", "Tempest Bow"], kind: ["Legendinis lankas", "Legendary bow"], use: ["Strėlė kerta 4 papildomos žalos, tada žaibas peršoka į artimiausią priešą dar 4", "Arrows hit 4 extra, then lightning jumps to the nearest foe for 4 more"], stats: [["Power V", "Power V"], ["Unbreaking III", "Unbreaking III"]], from: ["Kaeltaras arba Žvėrių šeimininkas", "Kaelthar, or the Beast Master"] },
  queenshook: { c: "#c478ff", name: ["Karalienės kablys", "Queen's Hook"], kind: ["Legendinis kablys", "Legendary hook"], use: ["Persimesk į bloką, į kurį taikai, arba atitrauk priešą prie savęs (iki 35 blokų)", "Swing to the block you aim at, or drag an enemy to you (up to 35 blocks)"], stats: [["Kraunasi 1 sek.", "1 s cooldown"], BROKEN], from: ["Pelkių Karalienė, 12%", "Mire Queen, 12%"] },
  scepterofra: { c: "#ffd030", name: ["Ra skeptras", "Scepter of Ra"], kind: ["Legendinis skeptras", "Legendary sceptre"], use: ["Saulės spindulys iki 35 blokų: 12 žalos, tada tris kartus po 4", "A sun beam up to 35 blocks: 12 damage, then 4 three times more"], stats: [["Kraunasi 3 sek.", "3 s cooldown"], BROKEN], from: ["Faraonas Khetas, 12%", "Pharaoh Khet, 12%"] },
  heartwoodstaff: { c: "#6ee05a", name: ["Šerdies lazda", "Heartwood Staff"], kind: ["Legendinė lazda", "Legendary staff"], use: ["Pagydo tave ir šalia esančius įgulos narius ketvirtadaliu gyvybių", "Heals you and nearby crew for a quarter of their health"], stats: [["Kraunasi 30 sek.", "30 s cooldown"], BROKEN], from: ["Senasis Entas, 12%", "Elder Ent, 12%"] },
  bow: { c: "#7cd66b", name: ["Lankininkas", "Archer"], kind: ["Klasė", "Class"], use: ["Taiklūs šūviai iš toli, su savo įgūdžiais ir pasyvais", "Sharp shooting from range, with its own skills and passives"] },
  enchanted_book: { c: "#c478ff", name: ["Magas", "Mage"], kind: ["Klasė", "Class"], use: ["Burtai: sprogimai, šalčio banga ir gydymas", "Spells: blasts, a frost wave and healing"] },
  cutlass: { c: "#ff981f", name: ["Piratas", "Pirate"], kind: ["Klasė", "Class"], use: ["Artima kova: kardo kirčiai ir veržlūs puolimai", "Close combat: cutlass flurries and charges"] },
};
const SETS = {
  glacierwarden: { c: "#55e0ff", set: ["Ledo sargo", "Glacier Warden"], use: ["Atsparumas. 15% šansas užšaldyti puolėją. Du kartus sneak: ledo blokas", "Resistance. 15% chance to freeze an attacker. Double sneak: Ice Block"], from: ["Ledo Milžinas", "Frost Colossus"] },
  pharaohregalia: { c: "#ffd030", set: ["Faraono", "Pharaoh Regalia"], use: ["Atsparumas ugniai ir greitis. 10% prakeiksmas. Du kartus sneak: smėlio žingsnis", "Fire resistance and speed. 10% curse. Double sneak: Sand Step"], from: ["Faraonas Khetas", "Pharaoh Khet"] },
  entwood: { c: "#6ee05a", set: ["Miško", "Entwood"], use: ["Regeneracija ir aukšti šuoliai, dieną gyja. Du kartus sneak: šaknys suriša priešus", "Regeneration and high jumps, heals by day. Double sneak: roots hold your foes"], from: ["Senasis Entas", "Elder Ent"] },
  tidecaller: { c: "#c478ff", set: ["Potvynio", "Tidecaller"], use: ["Kvėpavimas po vandeniu, naktinis matymas, 10% žalos grįžta gyvybėmis. Du kartus sneak: banga", "Water breathing, night vision, 10% of your damage heals you. Double sneak: Tidal Wave"], from: ["Pelkių Karalienė", "Mire Queen"] },
};
for (const [key, set] of Object.entries(SETS))
  for (const [part, name] of Object.entries(piece))
    TIPS[key + "_" + part] = { c: set.c, name: [set.set[0] + " " + name[0].toLowerCase(), set.set[1] + " " + name[1]], kind: ["Šarvų komplektas", "Armour set"],
      use: set.use, stats: [["Protection III", "Protection III"], ["Galioja dėvint visas 4 dalis", "Bonus needs all 4 pieces"]], from: set.from };
for (const [tool, lt, en] of [["pickaxe", "Kirtiklis", "Pickaxe"], ["axe", "Kirvis", "Axe"], ["shovel", "Kastuvas", "Shovel"], ["hoe", "Kauptukas", "Hoe"], ["sword", "Kardas", "Sword"]])
  TIPS["diamond_" + tool] = { c: "#40d8ff", name: [lt, en], kind: ["Kalvės įrankis", "Forge tool"], use: ["Atlik užduotį ir patobulink kalvėje", "Finish its task, then upgrade it at the forge"] };
TIPS.fishing_rod = { c: "#40d8ff", name: ["Meškerė", "Fishing rod"], kind: ["Kalvės įrankis", "Forge tool"], use: ["Gaudyk žuvis ir lobius, tobulink kalvėje", "Catch fish and treasure, upgrade it at the forge"] };

TIPS.forge_bow = { c: "#40d8ff", name: ["Lankas", "Bow"], kind: ["Kalvės įrankis", "Forge tool"], use: ["Atlik užduotį ir patobulink kalvėje", "Finish its task, then upgrade it at the forge"] };

// The rules scroll: the seal unrolls it, and the oath at the bottom throws coins.
function scrollRules() {
  const roll = document.getElementById("scroll");
  if (!roll) return;
  document.getElementById("seal").onclick = () => roll.classList.add("open");
  document.getElementById("oath").onclick = ev => {
    burst(ev.currentTarget, ["gold_coin", "cutlass", "gold_coin", "rum_bottle"]);
    ev.currentTarget.hidden = true;
    document.getElementById("sworn").hidden = false;
  };
}

// How to join: every step finished sails the ship further, the last one reaches the treasure.
function voyage() {
  const join = document.getElementById("join");
  if (!join) return;
  const steps = [...join.querySelectorAll(".steps li")];
  steps.forEach(step => {
    const button = step.querySelector("button");
    button.onclick = () => {
      if (button.classList.contains("copy") && S.address) navigator.clipboard.writeText(S.address);
      burst(button, ["gold_coin", "compass", "gold_coin"]);
      step.classList.add("done");
      const count = steps.filter(x => x.classList.contains("done")).length;
      join.style.setProperty("--sailed", count / steps.length);
      if (count < steps.length) return;
      join.querySelector(".arrived").hidden = false;
      burst(join.querySelector(".goal"), ["gold_coin", "captain_sword", "rum_bottle", "gold_coin", "enchanted_golden_apple"]);
    };
  });
}

function tips() {
  const card = el("div", "tip");
  card.hidden = true;
  document.body.append(card);
  const pictures = [...document.querySelectorAll(".shelf img, .icons img")];
  const place = img => {
    const r = img.getBoundingClientRect(), w = card.offsetWidth, h = card.offsetHeight;
    card.style.left = Math.max(10, Math.min(innerWidth - w - 10, r.left + r.width / 2 - w / 2)) + "px";
    card.style.top = (r.top - h - 14 > 80 ? r.top - h - 14 : r.bottom + 14) + "px";
  };
  pictures.forEach(img => {
    let key = img.getAttribute("src").split("/").pop().replace(".png", "");
    // the same bow stands for the Archer class and, among the forge's tools, for the bow itself
    if (key === "bow" && img.parentElement.querySelector('[src$="diamond_pickaxe.png"]')) key = "forge_bow";
    const tip = TIPS[key];
    if (!tip) return;
    img.tabIndex = 0;
    img.style.setProperty("--c", tip.c);
    const open = () => {
      const say = pair => pair[lang === "lt" ? 0 : 1];
      const head = el("div", "tip-head"), big = el("img", "");
      big.src = img.src; big.alt = "";
      const words = el("div", "");
      words.append(el("strong", "", say(tip.name)), el("small", "", say(tip.kind)));
      head.append(big, words);
      card.replaceChildren(head);
      if (tip.use) card.append(el("p", "tip-use", "✦ " + say(tip.use)));
      (tip.stats || []).forEach(line => card.append(el("p", line === BROKEN ? "tip-warn" : "tip-stat", say(line))));
      if (tip.from) card.append(el("p", "tip-from", "☠ " + say(tip.from)));
      card.style.setProperty("--c", tip.c);
      card.hidden = false;
      place(img);
    };
    img.onmouseenter = img.onfocus = img.onclick = open;
    img.onmouseleave = img.onblur = () => { card.hidden = true; };
  });
  addEventListener("scroll", () => { card.hidden = true; }, { passive: true });
}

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
  if (S.voteEnabled) {
    const a = el("a", "mc green", t("Balsuok", "Vote"));
    a.href = "vote.html";
    nav.insertBefore(a, nav.querySelector('a[href="store.html"]'));
  }
  const b = el("button", "mc", lang === "lt" ? "EN" : "LT");
  b.type = "button";
  b.onclick = () => { lang = lang === "lt" ? "en" : "lt"; localStorage.setItem("lang", lang); render(); };
  nav.append(b);
  if (S.music) {
    const m = el("button", "mc music", "\u266B");
    m.type = "button";
    m.title = t("Muzika", "Music");
    m.classList.toggle("off", !musicOn());
    m.onclick = () => { localStorage.setItem("music", musicOn() ? "off" : "on"); m.classList.toggle("off", !musicOn()); if (musicOn()) play(); else tune.pause(); };
    nav.append(m);
  }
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

// The vote page: each list is a cannon; firing it opens the vote and sails the ship a third of the way.
// Only this browser remembers it; the game itself pays out when the list reports the vote.
const DAY = 24 * 3600 * 1000;

function fired() {
  const all = JSON.parse(localStorage.getItem("votes") || "{}");
  return Object.fromEntries(Object.entries(all).filter(([, at]) => Date.now() - at < DAY));
}

function vote() {
  const box = document.getElementById("cannons");
  if (!box) return;
  if (!S.voteEnabled) { box.replaceChildren(el("p", "", t("Balsavimas išjungtas.", "Voting is closed."))); return; }
  const nick = document.getElementById("nick");
  nick.value = localStorage.getItem("nick") || "";
  nick.oninput = () => localStorage.setItem("nick", nick.value.trim());
  const done = fired(), links = S.voteLinks, count = links.filter(l => done[l]).length;
  box.replaceChildren(...links.map((link, n) => {
    const card = el("article", "slot cannon" + (done[link] ? " spent" : ""));
    const picture = el("img", "prize");
    picture.src = "img/item/" + (done[link] ? "gold_coin" : "tnt_cannon") + ".png";
    picture.alt = "";
    const go = el("a", done[link] ? "mc" : "mc green", done[link] ? t("Iššauta! Dar kartą?", "Fired! Again?") : t("UGNIS!", "FIRE!"));
    go.href = link;
    go.target = "_blank";
    go.rel = "noopener";
    go.onclick = () => {
      const name = nick.value.trim();
      if (name) navigator.clipboard.writeText(name);
      const all = fired();
      all[link] = Date.now();
      localStorage.setItem("votes", JSON.stringify(all));
      card.classList.add("boom");
      burst(go, ["gold_coin", "gold_coin", "gold_coin"]);
      setTimeout(vote, 900);
    };
    card.append(picture, el("h3", "", [t("Pirmoji patranka", "First cannon"), t("Antroji patranka", "Second cannon"), t("Trečioji patranka", "Third cannon")][n] || "Patranka"),
      el("p", "", new URL(link).hostname.replace("www.", "")), go);
    return card;
  }));
  document.getElementById("vote-ship").style.left = "calc(" + count / links.length * 100 + "% - " + count / links.length * 110 + "px)";
  document.getElementById("vote-say").textContent = [
    t("Laivas uoste. Kapitone, užtaisyk patrankas!", "The ship is in port. Load the cannons, captain!"),
    t("Pirmas šūvis! Inkaras pakeltas.", "First shot! Anchor up."),
    t("Jau matosi sala... liko viena patranka!", "Land in sight... one cannon left!"),
    t("LOBIS TAVO! Ačiū, kad balsavai.", "THE TREASURE IS YOURS! Thanks for voting.")][Math.min(3, count)];
  const lid = document.querySelector("#hoard .lid"), open = count >= links.length;
  lid.style.backgroundImage = "url(img/3d/chest-gold.webp)";
  lid.style.backgroundPosition = open ? "100% 0" : "0 0";
  lid.classList.toggle("open", open);
}

// The port's tune. Browsers allow no sound until the visitor does something, so it starts on the first click, key or
// scroll. Some browsers do not count a scroll: then the next click or tap starts it. The place in the song is kept
// from page to page.
const tune = new Audio();
const musicOn = () => localStorage.getItem("music") !== "off";
const WAKE = ["pointerdown", "keydown", "touchend", "wheel", "scroll"];

function play() {
  if (!S.music || !musicOn() || !tune.paused) return;
  tune.play().then(() => WAKE.forEach(w => removeEventListener(w, play))).catch(() => { });
}

if (S.music) {
  tune.src = S.music;
  tune.loop = true;
  tune.volume = 0.35;
  tune.currentTime = Number(sessionStorage.getItem("at") || 0);
  addEventListener("pagehide", () => sessionStorage.setItem("at", tune.currentTime));
  WAKE.forEach(w => addEventListener(w, play, { passive: true }));
  play();
}

function render() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-lt]").forEach(e => e.textContent = e.dataset[lang]);
  document.querySelectorAll(".storeonly").forEach(e => e.hidden = !S.storeEnabled);
  chrome();
  status();
  store();
  vote();
}
render();
figures();
chests();
tips();
scrollRules();
voyage();
