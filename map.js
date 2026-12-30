// The map for the "Saan tayo?" question. It shows a city's joke in the panel, and the button there
// answers the question the same way the plain list does. Faces, props and labels sit in SPOTS.
const metro = (() => {
  const D = "#3a1766";
  // Little props, each in a 40 by 40 box.
  const line = (d, w = 3, c = D) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const PROPS = {
    "caloocan-n": `<circle cx="20" cy="20" r="11" fill="#ff7a4d"/><ellipse cx="20" cy="20" rx="19" ry="5" fill="none" stroke="${D}" stroke-width="3" transform="rotate(-20 20 20)"/>`,
    "qc-n": `<rect x="3" y="9" width="34" height="21" rx="4" fill="#e8432e"/><path d="M7 13h7v7H7zm9 0h7v7h-7zm9 0h8v7h-8z" fill="#cdebf9"/><circle cx="11" cy="31" r="4" fill="${D}"/><circle cx="29" cy="31" r="4" fill="${D}"/>`,
    valenzuela: `<path d="M4 34V12h32v22h-6V19H10v15z" fill="#fff" stroke="${D}" stroke-width="2.500"/><path d="M12 28h16" stroke="#e8432e" stroke-width="4"/>`,
    malabon: `<path d="M8 18q3-9 6 0 3-10 6 0 3-10 6 0 3-9 6 0" fill="none" stroke="#ff7a1a" stroke-width="4"/><path d="M3 19h34q-2 15-17 15T3 19z" fill="#fff" stroke="${D}" stroke-width="2.500"/>`,
    navotas: `<path d="M3 20q14-15 25 0l9-8v16l-9-8Q17 35 3 20z" fill="#fff" stroke="${D}" stroke-width="2.500" stroke-linejoin="round"/><circle cx="11" cy="19" r="2" fill="${D}"/>`,
    caloocan: `<path d="M16 34l2-26h4l2 26z" fill="#fff" stroke="${D}" stroke-width="2.500"/><path d="M10 34h20" stroke="${D}" stroke-width="4"/><circle cx="20" cy="6" r="4" fill="#e8432e"/>`,
    qc: `<path d="M9 36L18 6h4l9 30h-6L20 18l-5 18z" fill="#fff" stroke="${D}" stroke-width="2.500" stroke-linejoin="round"/><path d="M13 25h14" stroke="${D}" stroke-width="3"/>`,
    manila: `<path d="M4 29q0-17 16-20 16 3 16 20 0 5-16 5T4 29z" fill="#fff" stroke="${D}" stroke-width="2.500"/>` + line("M20 10v7M14 12l3 7M26 12l-3 7", 2),
    sanjuan: `<path d="M6 14h28l3 22H3z" fill="#ff4d79" stroke="${D}" stroke-width="2.500" stroke-linejoin="round"/>` + line("M13 18V9q7-8 14 0v9", 2.500),
    mandaluyong: `<path d="M8 11h28l-4 15H12z" fill="#fff" stroke="${D}" stroke-width="2.500" stroke-linejoin="round"/>` + line("M2 6h5l5 20", 2.500) + `<circle cx="15" cy="32" r="3.500" fill="${D}"/><circle cx="29" cy="32" r="3.500" fill="${D}"/>`,
    marikina: `<path d="M4 12h9l12 11q11 1 12 8H4z" fill="#e8432e" stroke="${D}" stroke-width="2.500" stroke-linejoin="round"/>` + line("M16 20l4-3M20 23l4-3", 2, "#fff") + line("M3 32h35", 3),
    pasig: `<path d="M3 23h34l-6 11H9z" fill="#fff" stroke="${D}" stroke-width="2.500" stroke-linejoin="round"/><path d="M10 13h18v10H10z" fill="#4db4e8" stroke="${D}" stroke-width="2.500"/>` + line("M2 38q5-4 9 0t9 0 9 0 9 0", 2),
    makati: `<path d="M15 4h10l-3 8 6 17-8 8-8-8 6-17z" fill="#d6203a" stroke="${D}" stroke-width="2.500" stroke-linejoin="round"/>` + line("M16 22l8 5M15 28l6 5", 2, "#fff"),
    bgc: `<path d="M10 12h20l-3 25H13z" fill="#c98a56" stroke="${D}" stroke-width="2.500" stroke-linejoin="round"/><path d="M11 12h18l-.7 6H11.700z" fill="#fff"/>` + line("M8 12h24M21 12l4-10") + `<path d="M15 23h5v5h-5zm6 5h5v5h-5z" fill="#fff" opacity=".7"/>`,
    taguig: `<path d="M8 4l12 14L32 4" fill="none" stroke="#e8432e" stroke-width="4"/><rect x="9" y="16" width="22" height="20" rx="3" fill="#fff" stroke="${D}" stroke-width="2.500"/><circle cx="20" cy="23" r="3.500" fill="${D}"/><path d="M13 32q7-7 14 0z" fill="${D}"/>`,
    pateros: `<path d="M20 4q12 9 12 20 0 12-12 12T8 24Q8 13 20 4z" fill="#fff6e0" stroke="${D}" stroke-width="2.500"/>` + line("M9 22l5 4 5-5 5 5 7-4", 2.500),
    "manila-s": `<path d="M5 25a15 15 0 0130 0z" fill="#ff7a1a"/>` + line("M2 27h36M7 33h26M20 2v4M5 9l3 3M35 9l-3 3", 2.500),
    pasay: `<circle cx="20" cy="17" r="14" fill="#fff" stroke="${D}" stroke-width="2.500"/>` + line("M20 3v28M6 17h28M10 7l20 20M30 7L10 27", 1.500) + line("M20 17l-9 20h18z", 2.500) + `<g fill="#e8432e"><circle cx="20" cy="3" r="3"/><circle cx="34" cy="17" r="3"/><circle cx="6" cy="17" r="3"/></g>`,
    paranaque: `<path d="M37 6q-4-4-9 1l-6 6-17-4-3 3 14 8-6 6-6-1-2 2 7 4 4 7 2-2-1-6 6-6 8 14 3-3-4-17 6-6q5-4 4-6z" fill="#fff" stroke="${D}" stroke-width="2.500" stroke-linejoin="round"/>`,
    laspinas: [16, 22, 28, 22, 16].map((h, i) => `<rect x="${3 + i * 7}" y="${32 - h}" width="6" height="${h}" rx="2" fill="#e0b13f" stroke="${D}" stroke-width="2"/>`).join("") + line("M2 35h36", 4),
    muntinlupa: `<path d="M14 5l19 7-19 8z" fill="#e8432e" stroke="${D}" stroke-width="2" stroke-linejoin="round"/>` + line("M14 4v31") + `<ellipse cx="18" cy="36" rx="14" ry="3" fill="${D}"/><circle cx="29" cy="31" r="4" fill="#fff" stroke="${D}" stroke-width="2"/>`,
  };

  // Where things sit: face [x, y, size], prop [x, y, size], label [x, y, size, tilt, lines...].
  const SPOTS = {
    "caloocan-n": { face: [207, 32, .8], prop: [297, 26, .6], label: [247, 24, 15, -3, "North", "Caloocan"] },
    "qc-n": { face: [252, 57, 1], prop: [296, 56, .75], label: [262, 90, 19, -4, "Upper QC"] },
    valenzuela: { face: [122, 53, .85], prop: [145, 35, .6], label: [112, 83, 14, 8, "Valenzuela"] },
    malabon: { face: [71, 105, .6], label: [94, 125, 13, 6, "Malabon"] },
    navotas: { face: [51, 96, .45], label: [36, 146, 13, 0, "Navotas"] },
    caloocan: { face: [139, 118, .7], label: [120, 147, 14, -6, "Caloocan"] },
    qc: { face: [218, 135, 1.500], prop: [276, 118, 1.050], label: [222, 175, 25, -3, "Quezon City"] },
    manila: { face: [108, 194, 1], prop: [82, 182, .6], label: [111, 224, 19, 4, "Manila"] },
    sanjuan: { face: [203, 226, .65], label: [212, 246, 14, 0, "San Juan"] },
    mandaluyong: { face: [214, 262, .7], label: [217, 283, 13, 0, "Mandaluyong"] },
    marikina: { face: [343, 134, .95], prop: [364, 158, .55], label: [341, 178, 14, -6, "Marikina"] },
    pasig: { face: [297, 262, 1.100], prop: [325, 235, .7], label: [297, 295, 19, 0, "Pasig"] },
    makati: { face: [172, 326, 1.100], prop: [212, 322, .7], label: [177, 361, 20, 0, "Makati"] },
    bgc: { face: [229, 372, .6], label: [220, 395, 16, -20, "BGC"] },
    taguig: { face: [270, 421, 1], prop: [306, 414, .65], label: [272, 451, 19, 0, "Taguig"] },
    pateros: { face: [283, 361, .5], label: [292, 381, 13, 0, "Pateros"] },
    "manila-s": { face: [117, 268, .85], label: [115, 291, 13, 0, "Lower", "Manila"] },
    pasay: { face: [119, 354, .8], prop: [143, 399, .65], label: [160, 432, 16, 0, "Pasay"] },
    paranaque: { face: [185, 468, 1], prop: [225, 468, .7], label: [184, 500, 17, 5, "Parañaque"] },
    laspinas: { face: [125, 508, .85], prop: [109, 488, .55], label: [135, 535, 15, 30, "Las Piñas"] },
    muntinlupa: { face: [204, 545, 1], prop: [237, 520, .7], label: [201, 577, 15, 0, "Muntinlupa"] },
  };
  const face = ([x, y, s], n = 0) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="eyes" style="--d:-${(n * 1.700) % 5}s"><circle cx="-8" r="7" fill="#fff"/><circle cx="8" r="7" fill="#fff"/><g class="pupils" fill="${D}"><circle cx="-8" r="3.500"/><circle cx="8" r="3.500"/></g></g><path d="${["M-5 10q5 5 10 0", "M-5 9q5 8 10 0z", "M-4 11h8", "M-5 12q5-5 10 0"][n % 4]}" fill="${n % 4 == 1 ? "#d6203a" : "none"}" stroke="${D}" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  const prop = (id, [x, y, s]) => `<g transform="translate(${x - 20 * s} ${y - 20 * s}) scale(${s})">${PROPS[id]}</g>`;
  const words = ([x, y, size, tilt, ...rows]) => `<text class="sticker" font-size="${size}" transform="translate(${x} ${y}) rotate(${tilt})">${rows.map((r, i) => `<tspan x="0" y="${i * size * .95}">${r}</tspan>`).join("")}</text>`;
  const ids = Object.keys(CITIES), box = document.getElementById("map"), get = (id) => document.getElementById(id);
  const waves = [[-8, 232], [20, 262], [10, 412], [48, 392], [318, 480], [352, 575], [-52, 330], [430, 540]];
  box.innerHTML = `<svg viewBox="0 0 400 632" role="group" aria-label="Map of Metro Manila">
    ${Object.values(LAND_SHAPES).map((d) => `<path class="land" fill-rule="evenodd" d="${d}"/>`).join("")}
    ${waves.map(([x, y]) => `<path class="wave" d="M${x} ${y}q5-5 10 0t10 0"/>`).join("")}
    ${[["bulacan", 60, 6, 0], ["rizal", 379, 262, 90], ["cavite", 62, 556, 0], ["laguna", 292, 627, 0]].map(([k, x, y, t]) => `<g class="spot" data-out="${k}" role="button" tabindex="0" aria-label="${OUTSIDE[k][0]}"><rect x="${x - (t ? 22 : 45)}" y="${y - (t ? 45 : 28)}" width="${t ? 44 : 90}" height="${t ? 90 : 44}" fill="transparent"/><text class="around" font-size="17" transform="translate(${x} ${y}) rotate(${t})">${OUTSIDE[k][0]}</text></g>`).join("")}
    <g class="spot" data-out="araw" role="button" tabindex="0" aria-label="${OUTSIDE.araw[0]}"><circle cx="38" cy="335" r="23" fill="#ffc42e" stroke="#fff" stroke-width="3"/><path d="M22 328h32l-2 9q-6 4-11 0l-2-5h-2l-2 5q-5 4-11 0z" fill="${D}"/><path d="M32 346q6 5 12 0" fill="none" stroke="${D}" stroke-width="2.500" stroke-linecap="round"/></g>
    ${ids.map((k) => `<path class="edge" d="${CITY_SHAPES[k]}" transform="translate(0 3)"/>`).join("")}
    <g id="cities">${ids.map((k) => `<g class="city" id="city-${k}" data-city="${k}" role="button" tabindex="0" aria-label="${CITIES[k].name}" style="--c:var(--${CITIES[k].region})"><g class="lift"><path class="side" d="${CITY_SHAPES[k]}" transform="translate(0 6)"/><path class="top" d="${CITY_SHAPES[k]}"/></g></g>`).join("")}</g>
    <g id="labels" aria-hidden="true">${ids.map((k, n) => `<g class="bits" id="bits-${k}" data-city="${k}" style="--c:var(--${CITIES[k].region})">${SPOTS[k].prop ? prop(k, SPOTS[k].prop) : ""}${face(SPOTS[k].face, n)}${words(SPOTS[k].label)}</g>`).join("")}</g><g id="front"></g>
    <g class="spot" data-out="anywhere" role="button" tabindex="0" aria-label="Kahit saan"><rect x="282" y="478" width="112" height="104" fill="transparent"/><g class="bob"><path d="M336 484v50" stroke="${D}" stroke-width="4"/><path d="M340 486q42 12 40 44h-40z" fill="#ff7a4d" stroke="#fff" stroke-width="3"/><path d="M332 494q-26 12-26 36h26z" fill="#ffe27a" stroke="#fff" stroke-width="3"/><path d="M288 536h100q-6 34-24 34h-52q-18 0-24-34z" fill="#fff" stroke="${D}" stroke-width="3"/><text x="338" y="558" font-size="14">Kahit saan</text></g></g>
  </svg><p id="blurt" aria-hidden="true"></p>`;
  const svg = box.firstElementChild, blurt = get("blurt"), turns = {};
  let hush;
  function say(text, x, y) {
    blurt.textContent = text;
    const p = new DOMPoint(x, y).matrixTransform(svg.getScreenCTM()), b = box.getBoundingClientRect(), w = blurt.offsetWidth, h = blurt.offsetHeight;
    blurt.style.transform = `translate(${Math.max(8, Math.min(b.width - w - 8, p.x - b.left - w / 2))}px,${Math.max(0, p.y - b.top - h - 12)}px)`;
    blurt.classList.remove("pop"); void blurt.offsetWidth; blurt.classList.add("pop");
    clearTimeout(hush); hush = setTimeout(quiet, 3200);
  }
  const quiet = () => { blurt.textContent = ""; };
  // The chosen city comes to the front and takes its face and label along.
  function light(k) {
    const had = document.activeElement, old = get("front").firstElementChild;
    if (old) { old.classList.remove("on", "jelly"); if (old.dataset.city !== k) { get("labels").append(get("bits-" + old.dataset.city)); get("cities").append(old); } }
    if (k) { const e = get("city-" + k); if (e !== old) { get("front").append(e); e.firstElementChild.append(get("bits-" + k)); } e.classList.add("on"); }
    if (had?.dataset?.city) had.focus({ preventScroll: true });
  }
  const pick = (location, fly) => { const i = QUESTIONS[0].options.indexOf(location); return `<button class="go" data-choose="${i}" data-fly="${fly}">${location === "Anywhere" ? "Sige, kahit saan" : "Dito tayo!"}</button>`; };
  const card = (title, text, button = "") => { get("mapcard").innerHTML = `<div><h2 tabindex="-1">${title}</h2><p>${text}</p></div>${button}`; };
  function open(k, loud = true) {
    const c = CITIES[k], [x, y, s] = SPOTS[k].face;
    light(k);
    card(c.site === "Alabang" ? "Alabang" : c.name, c.bio, c.site ? pick(c.site, c.site) : `<button class="go" data-near="${c.near}">Wala pa rito. ${CITIES[c.near].name}?</button>`);
    if (!loud) return;
    void svg.getBoundingClientRect(); get("city-" + k).classList.add("jelly");
    const t = turns[k] = (turns[k] ?? -1) + 1;
    say(c.says[t % c.says.length], x, y - 16 * s - 6);
    plink(9 - Math.min(9, Math.floor(y / 62)));
  }
  function act(e) {
    const t = e.target.closest?.("[data-city], [data-out]");
    if (!t) return;
    pop(); buzz(10);
    if (t.dataset.city) return open(t.dataset.city);
    light(null); quiet(); doubted = false;
    if (t.dataset.out === "anywhere") return card("Kahit saan?", "Ako na ang pipili. Walang sisihan.", pick("Anywhere", "Kahit saan"));
    card(...OUTSIDE[t.dataset.out]);
  }
  box.addEventListener("click", act);
  box.addEventListener("keydown", (e) => { if ((e.key === "Enter" || e.key === " ") && e.target.closest("[role=button]")) { e.preventDefault(); act(e); } });
  // All eyes on your finger.
  const eyes = [...svg.querySelectorAll(".pupils")]; let waiting;
  const look = (e) => {
    if (waiting || calm() || !document.body.classList.contains("mapping")) return;
    waiting = requestAnimationFrame(() => {
      waiting = 0;
      const at = eyes.map((p) => p.parentNode.getBoundingClientRect());
      eyes.forEach((p, i) => { const x = e.clientX - at[i].left - at[i].width / 2, y = e.clientY - at[i].top - at[i].height / 2, d = Math.hypot(x, y) || 1; p.setAttribute("transform", `translate(${x / d * 3} ${y / d * 3})`); });
    });
  };
  addEventListener("pointermove", look); addEventListener("pointerdown", look);
  return {
    list: innerHeight < 600, // very short screens start with the plain buttons
    open,
    draw() {
      get("panel").innerHTML = `<div id="mapcard"></div><div class="under"><button class="quiet" data-do="list">Show me a list instead</button></div>`;
      quiet();
      const was = ids.find((k) => CITIES[k].site && CITIES[k].site === answers.location);
      if (was) open(was, false);
      else { light(null); card("Saan tayo?", "Pumindot ng city sa mapa."); }
    },
  };
})();
