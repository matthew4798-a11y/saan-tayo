// The five questions, in order. "key" matches a field in places.js.
const QUESTIONS = [
  { key: "location", ask: "Where are you eating?", label: "Location", options: ["Makati", "BGC", "Alabang", "Quezon City", "Anywhere"] },
  { key: "budget", ask: "What's your budget per person?", label: "Budget", options: [1, 2, 3] },
  { key: "who", ask: "Who's going?", label: "Who's going", options: ["Solo", "Group", "Couple"] },
  { key: "choice", ask: "What cuisine do you want?", label: "Cuisine", options: ["Filipino", "Japanese", "Other Asian", "Western", "Surprise me"] },
  { key: "vibe", ask: "What's the vibe?", label: "Vibe", options: ["Date night", "Client meeting", "Night out"] },
];
const PESOS = { 1: "Under ₱500", 2: "₱500 to ₱1,000", 3: "Over ₱1,000" };
const SIGNS = { 1: "₱", 2: "₱₱", 3: "₱₱₱", 4: "₱₱₱₱" };
const POINTS = { choice: 3, who: 2, vibe: 2 };
const BAR_POINTS = { vibe: 3, who: 2, near: 2 };
const NEAR_BUDGET = 0.25; // per price level below the budget, so ₱₱₱ leans to ₱₱₱ places
const TIE = 0.05;         // a little chance, so equal places take turns

// ---------- Picking ----------

function score(place, a) {
  let points = 0;
  if (a.choice === "Surprise me" || place.choice === a.choice) points += POINTS.choice;
  if (place.who.includes(a.who)) points += POINTS.who;
  if (place.vibe.includes(a.vibe)) points += POINTS.vibe;
  return points;
}

// Location and budget are strict; the rest is points. Between places that match the answers
// equally well, the budget chosen and what the site has learned (learn.js) decide, then chance.
// Those extras add up to less than one matched answer, so the answers always come first.
function extras(place, a) {
  return -NEAR_BUDGET * (a.budget - place.budget) + taste.points(place, a) + TIE * Math.random();
}
// Places listed as closed today (in Manila) are left out.
const today = () => new Date().toLocaleDateString("en-US", { weekday: "long", timeZone: "Asia/Manila" }) + "s";
function rank(a, day = today()) {
  return RESTAURANTS
    .filter((p) => p.closed !== day && (a.location === "Anywhere" || p.location === a.location) && p.budget <= a.budget)
    .map((place) => ({ place, points: score(place, a) + extras(place, a) }))
    .sort((x, y) => y.points - x.points)
    .map((x) => x.place);
}

// Bars must be in the same area as dinner; vibe, company and neighbourhood add points.
function barScore(bar, dinner, a) {
  return (bar.vibe.includes(a.vibe) ? BAR_POINTS.vibe : 0)
    + (bar.who.includes(a.who) ? BAR_POINTS.who : 0)
    + (bar.near && bar.near === dinner.near ? BAR_POINTS.near : 0);
}
function rankBars(dinner, a) {
  return BARS
    .filter((b) => b.location === dinner.location)
    .map((bar) => ({ bar, points: barScore(bar, dinner, a) + taste.points(bar, a) + TIE * Math.random() }))
    .sort((x, y) => y.points - x.points)
    .map((x) => x.bar);
}

const COMPANY = { Solo: "going solo", Group: "a group", Couple: "a couple" };
const VIBES = { "Date night": "date night", "Client meeting": "a client meeting", "Night out": "a night out" };
const join = (w, last) => (w.length > 1 ? w.slice(0, -1).join(", ") + ` ${last} ` + w[w.length - 1] : w[0]);

// Says which answers the place meets, and is honest about the ones it misses.
function reason(place, a) {
  const hits = [], misses = [];
  if (a.choice !== "Surprise me") (place.choice === a.choice ? hits : misses).push(a.choice + " food");
  (place.who.includes(a.who) ? hits : misses).push(COMPANY[a.who]);
  (place.vibe.includes(a.vibe) ? hits : misses).push(VIBES[a.vibe]);
  if (!hits.length) return "Within your budget, but not a close match for your other answers.";
  return `Fits ${join(hits, "and")}` + (misses.length ? `, but not matched for ${join(misses, "or")}.` : ", and your budget.");
}

function barReason(bar, dinner, a) {
  const hits = [];
  if (bar.vibe.includes(a.vibe)) hits.push(VIBES[a.vibe]);
  if (bar.who.includes(a.who)) hits.push(COMPANY[a.who]);
  const near = bar.near && bar.near === dinner.near ? ` Both stops are around ${bar.near}.` : "";
  return (hits.length ? `Good for ${join(hits, "and")}.` : `In ${bar.location}, though not a close match for your answers.`) + near;
}

const address = (p) => encodeURIComponent([p.name, p.address, p.location, "Metro Manila"].filter(Boolean).join(", "));
const mapLink = (p) => "https://www.google.com/maps/search/?api=1&query=" + address(p);
const routeLink = (from, to) => `https://www.google.com/maps/dir/?api=1&origin=${address(from)}&destination=${address(to)}`;

// ---------- Screen ----------

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const extra = (p) => (p.guide || p.closed) ? `<p class="facts">${esc([p.guide, p.closed && `listed as closed on ${p.closed}`].filter(Boolean).join(", "))}</p>` : "";

let answers = {};
let step = 0;
let ranked = [];
let first = 0;       // which ranked place is tonight's dinner
let bars = [];
let barAt = 0;       // which bar follows it
let widened = false; // true once we look outside the chosen location

try { answers = JSON.parse(sessionStorage.getItem("answers")) || {}; } catch {}
for (const q of QUESTIONS) if (!q.options.includes(answers[q.key])) delete answers[q.key];

const nextOpen = () => { const i = QUESTIONS.findIndex((q) => !(q.key in answers)); return i < 0 ? QUESTIONS.length : i; };

function findPlaces() {
  taught = new Set();
  ranked = rank(answers);
  first = 0;
  widened = false;
  if (!ranked.length) widen();
  findBars();
}
function findBars() {
  bars = rankBars(ranked[first], answers);
  barAt = 0;
}
function widen() {
  // Keep any places in the chosen location first, then add the best from elsewhere.
  const here = rank(answers);
  ranked = here.concat(rank({ ...answers, location: "Anywhere" }).filter((p) => !here.includes(p)));
  widened = true;
}

let lastCount = 0;
function drawGlass() {
  const done = QUESTIONS.filter((q) => q.key in answers);
  const finished = step === QUESTIONS.length;
  const added = done.length > lastCount;
  $("glass").innerHTML = glassSvg(done.map((q) => (q.key === "budget" ? SIGNS[answers.budget] : answers[q.key])), added);
  document.body.classList.toggle("done", finished);
  document.body.classList.toggle("fresh-plan", finished && added);
  lastCount = done.length;
}

function drawQuestion() {
  const q = QUESTIONS[step];
  $("panel").innerHTML = `
    <h2 tabindex="-1" aria-label="Question ${step + 1} of ${QUESTIONS.length}. ${esc(q.ask)}">${esc(q.ask)}</h2>
    <div class="choices">${q.options.map((o, i) => `
      <button data-choose="${i}" aria-pressed="${answers[q.key] === o}">${q.key === "budget" ? `${SIGNS[o]}<small>${PESOS[o]}</small>` : esc(o)}</button>`).join("")}
    </div>
    ${step ? `<button class="quiet" data-do="back">Back</button>` : ""}`;
  $("after").innerHTML = "";
}

function drawResult() {
  const shown = Array.from({ length: Math.min(3, ranked.length) }, (_, i) => ranked[(first + i) % ranked.length]);
  const [top, ...backups] = shown;
  const facts = (p) => `${esc(p.location)}, ${esc(p.cuisine)}, ${SIGNS[p.price || p.budget]}`;
  const local = rank(answers).length;
  const under = PESOS[answers.budget].toLowerCase();
  let note = "";
  if (!local) {
    note = `<p class="note">Nothing on the list in ${esc(answers.location)} is ${under} yet, so these are from other areas.<br><button data-do="raise">See ${esc(answers.location)} at ${PESOS[answers.budget + 1]}</button></p>`;
  } else if (local < 3 && !widened) {
    note = `<p class="note">Only ${local} ${local === 1 ? "place" : "places"} on the list in ${esc(answers.location)} ${local === 1 ? "fits" : "fit"} your budget.<br><button data-do="widen">Include other areas</button></p>`;
  }
  const bar = bars[barAt];
  $("panel").innerHTML = `
    <h2 class="sr" tabindex="-1">Your plan for tonight</h2>
    ${note}
    <ol class="plan">
      <li class="stop dinner">${picture(top)}
        <p class="when">Dinner, around 7 PM</p>
        <h3>${esc(top.name)}</h3>
        <p class="facts">${facts(top)}</p>${extra(top)}
        <p class="why">${esc(reason(top, answers))}</p>
        <div class="act"><a class="map" data-like="dinner" href="${esc(mapLink(top))}" target="_blank" rel="noopener" aria-label="Map of ${esc(top.name)}">Map</a>
        ${ranked.length > 1 ? `<button class="quiet" data-do="again">Another restaurant</button>` : ""}</div>
      </li>
      ${bar ? `<li class="stop bar">${picture(bar)}
        <p class="when">Then drinks, around 9 PM</p>
        <h3>${esc(bar.name)}</h3>
        <p class="facts">${esc(bar.location)}, ${esc(bar.style)}</p>${extra(bar)}
        <p class="why">${esc(barReason(bar, top, answers))}</p>
        <div class="act"><a class="map" data-like="bar" href="${esc(mapLink(bar))}" target="_blank" rel="noopener" aria-label="Map of ${esc(bar.name)}">Map</a>
        ${bars.length > 1 ? `<button class="quiet" data-do="bar">Another bar</button>` : ""}</div>
      </li>` : ""}
    </ol>
    ${bar ? `<a class="map route" data-like="both" href="${esc(routeLink(top, bar))}" target="_blank" rel="noopener">Directions from dinner to the bar</a>` : ""}`;
  $("after").innerHTML = `
    ${backups.length ? `<details class="more"><summary>Dinner full? See ${backups.length === 1 ? "a backup" : "two backups"}</summary><div class="backups">${backups.map((p) => `
      <article class="backup"><h3>${esc(p.name)}</h3><p class="facts">${facts(p)}</p>${extra(p)}<p>${esc(reason(p, answers))}</p>
      <button data-use="${ranked.indexOf(p)}" aria-label="Use ${esc(p.name)} for dinner">Use this one</button></article>`).join("")}</div></details>` : ""}
    <p class="sub">Change an answer</p>
    <div class="edit">${QUESTIONS.map((q, i) => `<button data-go="${i}">${q.label}</button>`).join("")}<button data-do="restart">Start over</button></div>
    ${taste.n ? `<p class="learned">Suggestions are learning from ${taste.n} ${taste.n === 1 ? "choice" : "choices"} on this device.<br><button class="quiet" data-do="forget">Forget my choices</button></p>` : ""}`;
}

function draw(focus = true) {
  drawGlass();
  step < QUESTIONS.length ? drawQuestion() : drawResult();
  if (focus) {
    $("panel").querySelector("h2").focus({ preventScroll: true });
    scrollTo(0, 0);
  }
}
function save() { try { sessionStorage.setItem("answers", JSON.stringify(answers)); } catch {} }

// Each of these teaches the model once per plan, so repeated taps don't count twice.
let taught = new Set();
function teach(liked, passed, weight) {
  const key = liked.name + ">" + passed.name;
  if (liked === passed || taught.has(key)) return;
  taught.add(key);
  taste.learn(liked, passed, answers, weight);
  keepTaste();
}
function likeDinner() {
  if (ranked.length > 1) teach(ranked[first], ranked[(first + 1) % ranked.length]);
}
function likeBar() {
  if (bars.length > 1) teach(bars[barAt], bars[(barAt + 1) % bars.length]);
}

document.querySelector("main").addEventListener("click", (e) => {
  const like = e.target.closest("[data-like]");
  if (like) {
    if (like.dataset.like !== "bar") likeDinner();
    if (like.dataset.like !== "dinner") likeBar();
    return;
  }
  const b = e.target.closest("button");
  if (!b) return;
  const act = b.dataset.do;
  if (b.dataset.choose) {
    const q = QUESTIONS[step];
    answers[q.key] = q.options[b.dataset.choose];
    step = nextOpen();
    if (step === QUESTIONS.length) findPlaces();
  } else if (b.dataset.go) step = +b.dataset.go;
  else if (act === "back") { step -= 1; }
  else if (b.dataset.use) { teach(ranked[+b.dataset.use], ranked[first]); first = +b.dataset.use; findBars(); }
  else if (act === "again") {
    const next = (first + 1) % ranked.length;
    teach(ranked[next], ranked[first], 0.5);
    first = next; findBars();
  }
  else if (act === "bar") {
    const next = (barAt + 1) % bars.length;
    teach(bars[next], bars[barAt], 0.5);
    barAt = next;
  }
  else if (act === "forget") forgetTaste();
  else if (act === "widen") { const now = ranked[first]; widen(); first = ranked.indexOf(now); }
  else if (act === "raise") { answers.budget += 1; findPlaces(); }
  else if (act === "restart") { answers = {}; step = 0; }
  save();
  draw(act !== "bar" && act !== "widen" && act !== "forget");
});

$("count").textContent = `${RESTAURANTS.length} restaurants and ${BARS.length} bars`;
step = nextOpen();
if (step === QUESTIONS.length) findPlaces();
draw(false);
