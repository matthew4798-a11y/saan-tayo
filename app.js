// The questions, in order. "key" matches a field in places.js. "say" is what each button shows:
// the big words, then the plain meaning. Change the wording freely, but keep "options" as it is.
// The one marked "topping" is optional: people can skip it and go straight to the plan.
// The meal isn't asked. It is guessed from the time in Manila, and can be changed at the top of the page.
const MEALS = ["Breakfast", "Lunch", "Dinner"];
const manilaHour = () => +new Date().toLocaleString("en-US", { hour: "numeric", hourCycle: "h23", timeZone: "Asia/Manila" });
const guessMeal = (hour = manilaHour()) => hour >= 4 && hour < 10 ? "Breakfast" : hour >= 10 && hour < 14 ? "Lunch" : "Dinner";
const day = (a) => a.meal !== "Dinner";
// Someone going solo sees "Main character" in place of "Date night". Couples get five date plots of their own.
// Groups get only their own four: "Boys night out", "Titas of Manila", "College besties" and "Workmates". Clients get their own set. A plot left empty in "say" is not offered.
const solo = (a) => a.who === "Solo";
const QUESTIONS = [
  { key: "location", label: "Location", ask: () => "Saan tayo?", options: ["Makati", "BGC", "Quezon City", "San Juan", "Manila", "Pasig", "Pasay", "Parañaque", "Las Piñas", "Alabang", "Anywhere"],
    say: () => [["Makati"], ["BGC"], ["Quezon City"], ["San Juan"], ["Manila", "The city"], ["Pasig"], ["Pasay"], ["Parañaque"], ["Las Piñas"], ["Alabang"], ["Kahit saan", "Anywhere"]] },
  { key: "who", label: "Who's going", ask: () => "Sino kasama?", options: ["Solo", "Group", "Couple", "Clients"],
    say: () => [["Just me", "Solo"], ["The barkada", "Group"], ["My person", "Couple"], ["Clients", "Strictly business"]] },
  { key: "vibe", label: "Vibe", ask: () => "What's the plot?", options: ["Date night", "Client meeting", "Night out", "Close the deal", "Boys night out", "Titas of Manila", "College besties", "Workmates",
      "Serious lovers", "Bumble date", "Husband and wife date", "Cute fling", "Time to put a label", "Just eat", "Meet new people"],
    say: (a) => a.who === "Clients"
      ? [null, ["Good impression", "Client meeting"], ["Loosen the tie", day(a) ? "A relaxed hangout" : "Night out"], ["Close the deal", "Quiet enough to talk"]]
      : a.who === "Group"
      ? [null, null, null, null, [day(a) ? "Boys day out" : "Boys night out", "Loud and hungry"], ["Titas of Manila", "Good food, better chismis"],
        ["College besties", "Same old jokes"], ["Workmates", day(a) ? "Out of office, briefly" : "Clocked out, finally"]]
      : a.who === "Couple"
      ? [null, null, null, null, null, null, null, null, ["Serious lovers", "Go all out"], ["Bumble date", "First meet-up"],
        ["Husband and wife date", "Comfy, just you two"], ["Cute fling", "Flirty and fun"], ["Time to put a label kinda date", "Quiet enough for The Talk"]]
      : [[day(a) ? "Main character moment" : "Main character night", "A date with yourself"],
        null, !day(a) && ["Walang uwian", "Night out"], null, null, null, null, null, null, null, null, null, null,
        ["I just want to eat bruh", "No plot, just food"], ["Meet new people", "Somewhere lively"]] },
  { key: "budget", label: "Budget", ask: () => "Kumusta wallet?", options: [1, 2, 3],
    say: () => [["Petsa de peligro", "₱ under ₱500 each"], ["Doing okay", "₱₱ ₱500 to ₱1,000 each"], ["Kaka-sweldo lang", "₱₱₱ over ₱1,000 each"]] },
  { key: "choice", label: "Cuisine", ask: () => "Ano'ng cravings?", options: ["Filipino", "Japanese", "Other Asian", "Western", "Surprise me"],
    say: () => [["Filipino"], ["Japanese"], ["Other Asian"], ["Western"], ["Ikaw bahala", "Surprise me"]] },
  { key: "day", label: "Your day", topping: true, ask: () => "How's your day, really?", options: ["Rough", "Okay", "Great"],
    say: () => [["Don't ask", "Rough"], ["Keri lang", "Okay"], ["Nailed it", "Great"]] },
];
const MAIN = QUESTIONS.filter((q) => !q.topping).length;
// Words written beside the glass.
const TAGS = { Clients: "Clients", Rough: "Rough day", Okay: "Okay day", Great: "Great day" };
const PESOS = { 1: "Under ₱500", 2: "₱500 to ₱1,000", 3: "Over ₱1,000" };
const SIGNS = { 1: "₱", 2: "₱₱", 3: "₱₱₱", 4: "₱₱₱₱" };
const POINTS = { choice: 3, who: 2, vibe: 2 };
const BAR_POINTS = { vibe: 3, who: 2, near: 2 };
// The day question is worth up to 1 point, so it chooses between places that fit the main answers equally well.
// A rough day leans to comfort food and places to unwind, a great one to a treat or something new.
const DAY_POINTS = {
  Rough: [["food", "Comfort", 0.5, "comfort food"], ["mood", "Unwinding", 0.5, "unwinding"]],
  Great: [["mood", "Celebrating", 0.6, "celebrating"], ["food", "New", 0.4, "trying something new"]],
};
const LISTED = 1;         // for a café an editor or a community picked, over one from a directory
const NEAR_BUDGET = 0.1;  // per price level below the budget, so ₱₱₱ leans to ₱₱₱ places
const TIE = 0.05;         // a little chance, so equal places take turns

// ---------- Picking ----------

// A solo "date with yourself" looks for quiet, cozy places. Every other plot uses the place's "vibe".
// Every couple plot starts from date places, then looks for something of its own.
const COUPLE_PLOTS = {
  "Serious lovers": (p) => p.mood.includes("Celebrating") || (CAFES.includes(p) && p.noise.includes("Quiet")), // worth dressing up for
  "Bumble date": (p) => p.noise.includes("Lively"),              // some noise to cover awkward silences
  "Husband and wife date": (p) => p.mood.includes("Unwinding"),  // easygoing
  "Cute fling": (p) => p.vibe.includes("Night out"),             // playful
  "Time to put a label": (p) => p.noise.includes("Quiet"),       // easy to talk in
};
const mainCharacter = (a) => solo(a) && a.vibe === "Date night";
const fitsVibe = (p, a) => mainCharacter(a) ? p.noise.includes("Quiet")
  : COUPLE_PLOTS[a.vibe] ? p.vibe.includes("Date night") && COUPLE_PLOTS[a.vibe](p)
  : a.vibe === "Just eat" ? p.mood.includes(RESTAURANTS.includes(p) ? "Just hungry" : "Unwinding") // no fuss, then somewhere easygoing
  : a.vibe === "Meet new people" ? p.vibe.includes("Night out") && p.noise.includes("Lively")
  : a.vibe === "Close the deal" ? p.vibe.includes("Client meeting") && p.noise.includes("Quiet")
  : a.vibe === "Boys night out" ? p.vibe.includes("Night out") && !p.vibe.includes("Date night")
  : a.vibe === "College besties" ? p.vibe.includes("Night out") && p.noise.includes("Lively") // fun and loud, dates or not
  : a.vibe === "Workmates" ? p.who.includes("Group") && (p.vibe.includes("Client meeting") || p.noise.length > 1) // presentable or easygoing, for a mixed crowd
  : a.vibe === "Titas of Manila" ? p.noise.includes("Quiet") && p.who.includes("Group") // easy to talk in, and fits everyone
  : p.vibe.includes(a.vibe);
// Clients suit any place that is good for a client meeting.
const fitsWho = (p, a) => a.who === "Clients" ? p.vibe.includes("Client meeting") : p.who.includes(a.who);

function score(place, a) {
  let points = 0;
  if (a.choice === "Surprise me" || place.choice === a.choice) points += POINTS.choice;
  if (fitsWho(place, a)) points += POINTS.who;
  if (fitsVibe(place, a)) points += POINTS.vibe;
  return points;
}

// What a place offers for the kind of day someone is having.
const suits = (p, a) => (DAY_POINTS[a.day] || []).filter(([key, value]) => (p[key] || []).includes(value));
const moodScore = (p, a) => suits(p, a).reduce((sum, [, , points]) => sum + points, 0);

// Location, budget and meal are strict; the rest is points. Between places that match the answers
// equally well, the budget chosen and what the site has learned (learn.js) decide, then chance.
// Those extras add up to less than one matched answer, so the answers always come first.
function extras(place, a) {
  return -NEAR_BUDGET * (a.budget - place.budget) + taste.points(place, a) + TIE * Math.random();
}
// Places listed as closed today (in Manila) are left out.
const serves = (p, meal) => p.meals ? p.meals.includes(meal) : meal === "Dinner" || (meal === "Lunch" && !p.dinnerOnly);
const open = (p, on) => ![].concat(p.closed || []).includes(on) && (!p.only || p.only === on);
const today = () => new Date().toLocaleDateString("en-US", { weekday: "long", timeZone: "Asia/Manila" }) + "s";
function rank(a, on = today()) {
  return RESTAURANTS
    .filter((p) => serves(p, a.meal) && open(p, on) && (a.location === "Anywhere" || p.location === a.location) && p.budget <= a.budget)
    .map((place) => ({ place, points: score(place, a) + moodScore(place, a) + extras(place, a) }))
    .sort((x, y) => y.points - x.points)
    .map((x) => x.place);
}

// The second stop is a bar after dinner, or a café after breakfast or lunch.
// It must be in the same area as the meal; vibe, company and neighbourhood add points.
function barScore(bar, dinner, a) {
  return (fitsVibe(bar, a) ? BAR_POINTS.vibe : 0)
    + (fitsWho(bar, a) ? BAR_POINTS.who : 0)
    + (bar.near && bar.near === dinner.near ? BAR_POINTS.near : 0);
}
function rankBars(dinner, a, on = today()) {
  const pool = day(a) ? CAFES.concat(RESTAURANTS.filter((p) => p.cafe)) : BARS.concat(RESTAURANTS.filter((p) => p.bar));
  return pool
    .filter((b) => b.location === dinner.location && b !== dinner && open(b, on))
    .map((bar) => ({ bar, points: barScore(bar, dinner, a) + moodScore(bar, a) + (day(a) && !/^Plateful/.test(bar.guide) ? LISTED : 0) + taste.points(bar, a) + TIE * Math.random() }))
    .sort((x, y) => y.points - x.points)
    .map((x) => x.bar);
}

// Suggested times. Someone who opens the site in the middle of a meal is told to go now.
const TIMES = { Breakfast: [9, 11, "around 9 AM", "around 11 AM"], Lunch: [12, 14, "around 12 NN", "around 2 PM"], Dinner: [19, 21, "around 7 PM", "around 9 PM"] };
const goNow = (a, hour = manilaHour()) => hour >= TIMES[a.meal][0] && hour < TIMES[a.meal][1];
const lateNight = (a, hour = manilaHour()) => a.meal === "Dinner" && (hour >= 21 || hour < 4);
const times = (a) => goNow(a) ? ["now", "about two hours later"] : lateNight(a) ? ["if the kitchen is still open", "after dinner"] : TIMES[a.meal].slice(2);

// ---------- The side quest ----------
// Couples on a date also get an art gallery in the same area. It must be open for an hour from the time shown.
const QUEST_AT = { Breakfast: 12.5, Lunch: 15.5, Dinner: 16 };
const MISSIONS = [
  "Each pick the piece you'd hang at home. Defend your choice.",
  "Find the artwork that looks most like your person. Be nice.",
  "Make up a title for one piece before you read the real one.",
  "Pick the piece that feels like your first date.",
  "Choose one artwork and tell its whole backstory. Lying is allowed.",
];
const onDate = (a) => a.who === "Couple" && a.vibe in COUPLE_PLOTS;
const tooLate = (a, hour = manilaHour()) => hour >= Math.floor(QUEST_AT[a.meal]) + 1;
function rankGalleries(meal, bar, a, on = today(), late = tooLate(a)) {
  const at = QUEST_AT[a.meal];
  const near = (g) => (g.near && g.near === meal.near ? 2 : 0) + (g.near && bar && g.near === bar.near ? 1 : 0);
  return GALLERIES
    .filter((g) => g.location === meal.location && g.hours[0] <= at && g.hours[1] >= at + 1 && (late || !g.closed.includes(on)))
    .map((g) => ({ g, points: near(g) + Math.random() }))
    .sort((x, y) => y.points - x.points)
    .map((x) => x.g);
}
const clock = (h) => `${Math.floor(h) % 12 || 12}${h % 1 ? ":30" : ""} ${h < 12 ? "AM" : h === 12 ? "NN" : "PM"}`;
function drawQuest(meal) {
  const g = quests[questAt];
  if (!g) return "";
  const late = tooLate(answers);
  const time = `around ${answers.meal === "Breakfast" ? "12:30 PM" : clock(QUEST_AT[answers.meal])}`;
  const when = late ? `Next time, go ${time}` : answers.meal === "Dinner" ? `Before dinner, ${time}` : goNow(answers) ? "After coffee" : `After coffee, ${time}`;
  return `<section class="quest">${picture({ ...g, art: "frame" })}
    <p class="when">Side quest for two</p>
    <h3>${esc(g.name)}</h3>
    <p class="facts">${when}</p>
    <p class="facts">${esc(g.location)}, ${esc(g.style)}${{ free: ", free entry", ticket: ", may charge entry" }[g.entry] || ""}</p>
    <p class="why"><b>Your mission:</b> ${esc(MISSIONS[mission])}</p>
    <p class="why">Listed hours: ${clock(g.hours[0])} to ${clock(g.hours[1])}${g.closed.length ? `, closed ${g.closed.join(" and ")}` : ""}. Check first, as many close on holidays.${g.near && g.near === meal.near ? ` It's in the same neighborhood as ${answers.meal.toLowerCase()}.` : ""}</p>
    ${g.note ? `<p class="why">${esc(g.note)}.</p>` : ""}
    <div class="act"><a class="map" href="${esc(mapLink(g))}" target="_blank" rel="noopener" aria-label="Map of ${esc(g.name)}">Map</a>${linkTo(g)}
    ${quests.length > 1 ? `<button class="quiet" data-do="quest">Another gallery</button>` : ""}</div>
  </section>`;
}

const COMPANY = { Solo: "going solo", Group: "a group", Couple: "a couple", Clients: "clients" };
const vibeWords = (a) => ({ "Date night": `a main character ${day(a) ? "moment" : "night"}`, "Client meeting": "a client meeting", "Night out": day(a) ? "a fun hangout" : "a night out", "Serious lovers": "serious lovers", "Bumble date": "a Bumble date", "Husband and wife date": "a husband and wife date", "Cute fling": "a cute fling", "Time to put a label": "putting a label on it", "Just eat": "just eating", "Meet new people": "meeting new people", "Close the deal": "closing the deal", "Boys night out": day(a) ? "a boys day out" : "a boys night out", "Titas of Manila": "the Titas of Manila", "College besties": "college besties", "Workmates": "workmates" })[a.vibe];
const join = (w, last) => (w.length > 1 ? w.slice(0, -1).join(", ") + ` ${last} ` + w[w.length - 1] : w[0]);

function moodReason(p, a) {
  const hits = suits(p, a).map(([, , , words]) => words);
  return hits.length ? ` Also good for ${join(hits, "and")}.` : "";
}

// Says which answers the place meets, and is honest about the ones it misses.
function reason(place, a) {
  const hits = [], misses = [];
  if (a.choice !== "Surprise me") (place.choice === a.choice ? hits : misses).push(a.choice + " food");
  (fitsWho(place, a) ? hits : misses).push(COMPANY[a.who]);
  (fitsVibe(place, a) ? hits : misses).push(vibeWords(a));
  if (!hits.length) return "Within your budget, but not a close match for your main answers." + moodReason(place, a);
  return `Fits ${join(hits, "and")}` + (misses.length ? `, but not matched for ${join(misses, "or")}.` : ", and your budget.") + moodReason(place, a);
}

function barReason(bar, dinner, a) {
  const hits = [];
  if (fitsVibe(bar, a)) hits.push(vibeWords(a));
  if (fitsWho(bar, a)) hits.push(COMPANY[a.who]);
  const near = bar.near && bar.near === dinner.near ? ` Both stops are around ${bar.near}.` : "";
  return (hits.length ? `Good for ${join(hits, "and")}.` : `In ${bar.location}, though not a close match for your main answers.`) + near + moodReason(bar, a);
}

const address = (p) => encodeURIComponent([p.name, p.address, p.location, "Metro Manila"].filter(Boolean).join(", "));
const mapLink = (p) => "https://www.google.com/maps/search/?api=1&query=" + address(p);
const routeLink = (from, to) => `https://www.google.com/maps/dir/?api=1&origin=${address(from)}&destination=${address(to)}`;

// The link's words say honestly where it goes.
const GUIDES = [[/instagram\.com/, "Instagram"], [/facebook\.com/, "Facebook"], [/guide\.michelin/, "Michelin page"], [/tatlerasia\.com\/dining\/food\//, "Tatler article"], [/tatlerasia\.com/, "Tatler page"], [/plateful\.ph/, "Plateful page"],
  [/primer\.com|remyeats|thebeat|bistroedit|anotsopopularkid|theartling|filipinoart|spot\.ph|mb\.com|quezoncity\.gov|prosperna|overheremanila|wowmanila|wanderlog|freecityguides|restaurantguru|crownasia|dmcihomes|tribune|manilabarsandclubs|rooftopguide|whatsonmnl|frecelynne|booky\.ph|bluprint|zoytotheworld|ldltravel/, "Read about it"], [/molito\.com/, "Mall page"], [/recs\.ph/, "Recs page"], [/opentable\.com/, "OpenTable page"]];
const linkTo = (p, like = "") => p.link ? `<a class="map"${like && ` data-like="${like}"`} href="${esc(p.link)}" target="_blank" rel="noopener" aria-label="${esc(p.name)}: ${linkWord(p)}">${linkWord(p)}</a>` : "";
const linkWord = (p) => (GUIDES.find(([re]) => re.test(p.link)) || [0, "Website"])[1];

// ---------- Screen ----------

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const extra = (p) => (p.guide || p.closed || p.only) ? `<p class="facts">${esc([p.guide, p.closed && `listed as closed on ${[].concat(p.closed).join(" and ")}`, p.only && `${p.only} only`].filter(Boolean).join(", "))}</p>` : "";

let answers = {};
let step = 0;
let ranked = [];
let first = 0;       // which ranked place is tonight's dinner
let bars = [];
let barAt = 0;       // which bar follows it
let quests = [];     // art galleries for a couple's date
let questAt = 0;
let mission = 0;
let said = null;     // the group chat's latest reply
let doubted = false; // true once "Kahit saan" has been questioned
let fortune = "";    // Halo's prediction for this plan
let swaps = 0;       // how often someone asked for another place
let widened = false; // true once we look outside the chosen location

try { answers = JSON.parse(sessionStorage.getItem("answers")) || {}; } catch {}
for (const q of QUESTIONS) if (!q.options.includes(answers[q.key]) || !q.say(answers)[q.options.indexOf(answers[q.key])]) delete answers[q.key];

function dropPlot() {
  const plot = QUESTIONS.find((x) => x.key === "vibe");
  if (answers.vibe && !plot.say(answers)[plot.options.indexOf(answers.vibe)]) delete answers.vibe;
}

// The guess follows the clock until someone picks a meal or gets a plan.
function setMeal() {
  if (!MEALS.includes(answers.meal) || (answers.guessed && !answers.seen)) { answers.meal = guessMeal(); answers.guessed = true; }
}
setMeal();

// "skip" is set when someone goes to the plan without the topping.
const nextOpen = () => { const i = QUESTIONS.findIndex((q) => !(q.key in answers) && !(q.topping && answers.skip)); return i < 0 ? QUESTIONS.length : i; };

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
  quests = onDate(answers) ? rankGalleries(ranked[first], bars[0], answers) : [];
  questAt = 0;
  mission = Math.floor(Math.random() * MISSIONS.length);
}
function widen() {
  // Keep any places in the chosen location first, then add the best from elsewhere.
  const here = rank(answers);
  ranked = here.concat(rank({ ...answers, location: "Anywhere" }).filter((p) => !here.includes(p)));
  widened = true;
}

// ---------- The big reveal ----------
// "mix": tap to mix the glass. "roll": names flash by and slow down. "sealed": the meal is out,
// the second stop is still in ice. "": everything is open. answers.seen is set once it has played,
// so changing an answer later goes straight to the new plan.
let reveal = "";
let mixes = 0;
let landed = false; // true for the one drawing in which the meal's name lands
let cracked = false; // the same for the second stop
let reel = 0;
const opener = () => ({ Breakfast: "Breakfast is at…", Lunch: "Lunch is at…", Dinner: "Tonight, you're eating at…" })[answers.meal];

function toPlan() {
  findPlaces();
  reveal = answers.seen ? "" : "mix";
  mixes = 0;
}
function drawMix() {
  const n = ranked.length;
  const lines = [
    n > 1 ? `${n} places are in the running.` : "We have a match.",
    n > 3 ? "Ooh, we're down to 3." : "Ooh, it's coming together.",
    "We have a winner. One more!",
  ];
  $("panel").innerHTML = `
    <h2 tabindex="-1">${mixes ? ["", "Halo pa!", "Last na!"][mixes] : "Haluin mo na!"}</h2>
    <p class="lead">${lines[mixes]}</p>
    <p class="lead">Stir the glass with your finger, or tap.</p>
    <div class="choices"><button class="mix" data-do="mix">${["Mix my halo-halo", "Mix it again", "Mix and reveal"][mixes]}</button></div>
    <div class="under"><button class="quiet" data-do="peek">Just show me</button></div>`;
  $("after").innerHTML = "";
}
function drawRoll() {
  $("panel").innerHTML = `<h2 tabindex="-1">${opener()}</h2><p class="reel" id="reel" aria-hidden="true">…</p>
    <p class="typing" aria-hidden="true"><span id="typist">Tita Baby</span> is typing<i></i><i></i><i></i></p>
    <div class="under"><button class="quiet" data-do="peek">Just show me</button></div>`;
  $("after").innerHTML = "";
}
// The names that flash by are real runners-up. The winner is kept for the end.
function roll() {
  const names = ranked.filter((p, i) => i !== first).slice(0, 14).map((p) => p.name);
  const waits = calm() ? [900] : [80, 80, 80, 80, 90, 100, 110, 130, 160, 200, 260, 340, 460, 700];
  let i = 0;
  clearTimeout(reel);
  (function next() {
    if (i === waits.length) return land();
    if (names.length > 1 && !calm()) $("reel").textContent = i === waits.length - 1 ? "…" : names[i % names.length];
    tick();
    if (i % 4 === 0) $("typist").textContent = ["Tita Baby", "Tito Jun", "Bunso", "Ate Kim"][(i / 4) % 4];
    reel = setTimeout(next, waits[i++]);
  })();
}
function land() {
  clearTimeout(reel);
  answers.seen = true;
  reveal = bars.length ? "sealed" : "";
  landed = true;
  said = oneOf(DECIDED);
  fortune = oneOf(FORTUNES);
  save();
  draw();
  landed = false;
  tada();
  buzz([40, 60, 90]);
  sprinkle();
}
function sprinkle() {
  if (calm()) return;
  const box = document.createElement("div");
  box.className = "sprinkles";
  box.setAttribute("aria-hidden", "true");
  const colors = ["#ffe27a", "#ff9fb2", "#8be3a8", "#ffffff", "#ff7a4d"];
  box.innerHTML = Array.from({ length: 36 }, (_, i) => `<i style="left:${Math.random() * 100}%;background:${colors[i % 5]};animation-delay:${Math.random() * 0.5}s;animation-duration:${1.4 + Math.random()}s;--turn:${Math.random() * 900 - 450}deg"></i>`).join("");
  document.body.append(box);
  setTimeout(() => box.remove(), 3200);
}

// The first question is a map, unless someone asks for the plain list.
const mapping = () => step === 0 && !metro.list;

let lastCount = 0;
function drawGlass() {
  const done = QUESTIONS.filter((q) => q.key in answers);
  const finished = step === QUESTIONS.length && reveal !== "mix" && reveal !== "roll";
  const added = done.length > lastCount;
  $("meal").innerHTML = MEALS.map((m) => `<button data-meal="${m}" aria-pressed="${m === answers.meal}">${m}</button>`).join("");
  $("glass").innerHTML = glassSvg(done.length ? answers.meal : "", done.map((q) => ({ key: q.key, value: answers[q.key], text: q.key === "budget" ? SIGNS[answers.budget] : q.key === "vibe" && mainCharacter(answers) ? "Main character" : q.key === "vibe" && q.options.indexOf(answers.vibe) > 2 ? q.say(answers)[q.options.indexOf(answers.vibe)][0] : TAGS[answers[q.key]] ?? q.say(answers)[q.options.indexOf(answers[q.key])].slice(-1)[0] })), added, reveal === "mix" ? mixes : reveal === "roll" ? 3 : -1, finished)
    + (step === 0 && !done.length ? `<div class="opening">${OPENING.map((l) => chatLine(l)).join("")}<p class="mine">Ako na ang bahala!</p></div>` : "");
  if (added) { wobble(); plink(done.length - 1); }
  document.body.dataset.meal = answers.meal;
  document.body.classList.toggle("started", step > 0);
  document.body.classList.toggle("done", finished);
  document.body.classList.toggle("fresh-plan", finished && landed);
  document.body.classList.toggle("rolling", reveal === "roll");
  document.body.classList.toggle("asking", step < QUESTIONS.length);
  document.body.classList.toggle("mixing", reveal === "mix");
  document.body.classList.toggle("mapping", mapping());
  lastCount = done.length;
}

const CRAVE = { Filipino: "rice", Japanese: "sushi", "Other Asian": "noodles", Western: "burger", "Surprise me": "pizza" };
function drawQuestion() {
  $("after").innerHTML = "";
  if (mapping()) return metro.draw();
  const q = QUESTIONS[step];
  const ask = q.ask(answers), say = q.say(answers);
  $("panel").innerHTML = `
    ${said ? chatLine(said) : ""}
    ${step === MAIN ? `<p class="lead">Your glass is full. One topping?</p>` : ""}
    <h2 tabindex="-1" aria-label="Question ${step + 1} of ${QUESTIONS.length}. ${esc(ask)}">${esc(ask)}</h2>
    <div class="choices${say.filter(Boolean).length > 6 ? " many" : ""}${q.key === "choice" ? " food" : ""}">${q.options.map((o, i) => !say[i] ? "" : `
      <button style="--i:${i}" data-choose="${i}" aria-pressed="${answers[q.key] === o}">${esc(say[i][0])}${say[i][1] ? `<small>${esc(say[i][1])}</small>` : ""}${q.key === "choice" ? `<svg viewBox="12 14 76 76" aria-hidden="true">${ART[CRAVE[o]]}</svg>` : ""}</button>`).join("")}
    </div>
    <div class="under">${step ? `<button class="quiet" data-do="back">Back</button>` : ""}
    ${q.key === "location" ? `<button class="quiet" data-do="map">Show me the map</button>` : ""}
    ${q.topping ? `<button class="quiet" data-do="skip">Skip to my plan</button>` : ""}</div>`;
  $("after").innerHTML = "";
}

function drawResult() {
  const shown = Array.from({ length: Math.min(3, ranked.length) }, (_, i) => ranked[(first + i) % ranked.length]);
  const [top, ...backups] = shown;
  const facts = (p) => `${esc(p.location)}, ${esc(p.cuisine)}, ${SIGNS[p.price || p.budget]}`;
  const local = rank(answers).length;
  const under = PESOS[answers.budget].toLowerCase();
  const morning = day(answers), meal = answers.meal.toLowerCase(), second = morning ? "café" : "bar";
  let note = "";
  if (!local) {
    note = `<p class="note">Nothing on the list in ${esc(answers.location)} for ${meal} is ${under} yet, so these are from other areas.<br><button data-do="raise">See ${esc(answers.location)} at ${PESOS[answers.budget + 1]}</button></p>`;
  } else if (local < 3 && !widened) {
    note = `<p class="note">Only ${local} ${local === 1 ? "place" : "places"} on the list in ${esc(answers.location)} ${local === 1 ? "fits" : "fit"} your budget.<br><button data-do="widen">Include other areas</button></p>`;
  }
  const bar = bars[barAt];
  const at = times(answers);
  const unsure = (p) => answers.meal === "Lunch" && !p.meals ? `<p class="facts">Lunch hours not confirmed, so check first</p>` : "";
  $("panel").innerHTML = `
    <h2 class="sr" tabindex="-1">Your ${meal} plan</h2>
    ${said ? chatLine(said) : ""}
    <p class="title"><small>${morning ? "Today" : "Tonight"}'s title</small>${esc(title(answers))}</p>
    ${note}
    <ol class="plan">
      <li class="stop dinner">${picture(top)}
        <p class="when">${answers.meal}, ${at[0]}</p>
        <h3>${esc(top.name)}</h3>
        <p class="facts">${facts(top)}</p>${extra(top)}${unsure(top)}
        <p class="why">${esc(reason(top, answers))}</p>${craving(top)}
        <div class="act"><a class="map" data-like="dinner" href="${esc(mapLink(top))}" target="_blank" rel="noopener" aria-label="Map of ${esc(top.name)}">Map</a>${linkTo(top, "dinner")}
        ${ranked.length > 1 ? `<button class="quiet" data-do="again">Another restaurant</button>` : ""}</div>
      </li>
      ${bar && reveal === "sealed" ? `<li class="stop ice">
        <p class="when">Then ${morning ? "coffee or a treat" : "drinks"}, ${at[1]}</p>
        <h3>Stop two is on ice</h3>
        <p>Hint: ${esc(bar.style || bar.cuisine)}${bar.near && bar.near === top.near ? ", in the same neighborhood" : ""}.</p>
        <button class="crack" data-do="crack">Crack the ice</button></li>` : bar ? `<li class="stop bar${cracked ? " cracked" : ""}">${picture(bar, true)}
        <p class="when">Then ${morning ? "coffee or a treat" : "drinks"}, ${at[1]}</p>
        <h3>${esc(bar.name)}</h3>
        <p class="facts">${esc(bar.location)}, ${esc(bar.style || bar.cuisine)}</p>${extra(bar)}
        <p class="why">${esc(barReason(bar, top, answers))}</p>${craving(bar, true)}
        <div class="act"><a class="map" data-like="bar" href="${esc(mapLink(bar))}" target="_blank" rel="noopener" aria-label="Map of ${esc(bar.name)}">Map</a>${linkTo(bar, "bar")}
        ${bars.length > 1 ? `<button class="quiet" data-do="bar">Another ${second}</button>` : ""}</div>
      </li>` : ""}
    </ol>
    ${bar && reveal !== "sealed" ? `<a class="map route" data-like="both" href="${esc(routeLink(top, bar))}" target="_blank" rel="noopener">Directions from ${meal} to the ${second}</a>` : ""}
    ${bar && reveal !== "sealed" ? `<button class="share" data-do="share">Send to the group chat</button><p class="shared" id="shared" role="status"></p>
    <p class="fortune"><b>Hula ni Halo</b>${fortune ||= oneOf(FORTUNES)}</p>` : ""}
    ${reveal !== "sealed" ? drawQuest(top) : ""}`;
  $("after").innerHTML = reveal === "sealed" ? "" : `
    ${backups.length ? `<details class="more"><summary>${answers.meal} full? See ${backups.length === 1 ? "a backup" : "two backups"}</summary><div class="backups">${backups.map((p) => `
      <article class="backup"><h3>${esc(p.name)}</h3><p class="facts">${facts(p)}</p>${extra(p)}${unsure(p)}<p>${esc(reason(p, answers))}</p>
      <button data-use="${ranked.indexOf(p)}" aria-label="Use ${esc(p.name)} for ${meal}">Use this one</button>${linkTo(p)}</article>`).join("")}</div></details>` : ""}
    <p class="sub">Change an answer</p>
    <div class="edit">${QUESTIONS.map((q, i) => `<button data-go="${i}">${q.label}</button>`).join("")}<button data-do="restart">Start over</button></div>
    ${taste.n ? `<p class="learned">Suggestions are learning from ${taste.n} ${taste.n === 1 ? "choice" : "choices"} on this device.<br><button class="quiet" data-do="forget">Forget my choices</button></p>` : ""}`;
}

// The title people earn for their answers.
const title = (a) => `${TITLE_START[a.budget]} ${solo(a) && a.vibe === "Date night" ? "Main Character" : day(a) && a.vibe === "Night out" ? "Chill Club" : TITLE_END[a.vibe]}`;

// The plan as a message, for the phone's own share menu, or copied when there isn't one.
function planText() {
  const top = ranked[first], bar = bars[barAt], g = quests[questAt];
  const at = times(answers), one = `${answers.meal}, ${at[0]}`, two = `${day(answers) ? "Coffee" : "Drinks"}, ${at[1]}`;
  return [`Saan tayo? May sagot na!`, "", `${one}: ${top.name}, ${top.location}`, mapLink(top), "", `${two}: ${bar.name}, ${bar.location}`, mapLink(bar), ...(g ? ["", `Side quest: ${g.name}`, mapLink(g)] : []), "", `Tayo ang ${title(answers)}. Bawal na ang "kahit saan".`].join("\n");
}
async function share() {
  const text = planText();
  const tell = (html) => { if ($("shared")) $("shared").innerHTML = html; };
  if (navigator.share) {
    try { await navigator.share({ text }); return tell("Sent! Wait for the \"G!\""); } catch (e) { if (e.name === "AbortError") return; }
  }
  try { await navigator.clipboard.writeText(text); tell("Copied! Paste it in the group chat."); }
  catch {
    tell(`Copy this into the group chat:<textarea readonly rows="8">${esc(text)}</textarea>`);
    const box = $("shared")?.querySelector("textarea");
    if (box) { box.focus(); box.select(); }
  }
}

// One turn of the spoon, from a tap or from stirring the glass.
function mixOnce() {
  mixes += 1;
  plink(mixes + 4);
  buzz(30);
  if (mixes === 3) { reveal = "roll"; save(); draw(); roll(); return true; }
}

// The glass shrinks to fit the screen; its labels stay readable.
function fitText() {
  const svg = $("glass").querySelector("svg");
  svg.style.setProperty("--scale", Math.min(svg.clientHeight / 272, svg.clientWidth / 400) || 1);
}
addEventListener("resize", fitText);

function draw(focus = true) {
  drawGlass();
  if (step < QUESTIONS.length) drawQuestion();
  else ({ mix: drawMix, roll: drawRoll })[reveal] ? ({ mix: drawMix, roll: drawRoll })[reveal]() : drawResult();
  fitText();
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
  if (act === "bite") return bite(b);
  if (b.dataset.near) return metro.open(b.dataset.near);
  if (act === "list" || act === "map") { metro.list = act === "list"; return draw(); }
  if (b.dataset.meal) {
    if (b.dataset.meal === answers.meal) return;
    answers.meal = b.dataset.meal;
    delete answers.guessed;
    said = oneOf(REPLIES.meal[answers.meal]);
    dropPlot();
    if (step > nextOpen()) step = nextOpen(); // "Walang uwian" is for dinner only, so ask again
    if (step === QUESTIONS.length) findPlaces();
    save();
    draw(false);
    $("meal").querySelector('[aria-pressed="true"]').focus({ preventScroll: true });
    return;
  }
  if (b.dataset.choose) {
    const q = QUESTIONS[step];
    // "Kahit saan" is how groups end up at home. It gets asked twice, once.
    if (q.options[b.dataset.choose] === "Anywhere" && !doubted) {
      doubted = true;
      b.innerHTML = "Sure ka na?<small>Kahit saan talaga?</small>";
      b.classList.add("doubt");
      buzz([20, 30, 20]);
      return;
    }
    answers[q.key] = q.options[b.dataset.choose];
    said = oneOf(REPLIES[q.key][answers[q.key]]);
    flyToGlass(b);
    buzz(12);
    // A plot that no longer suits the company gets asked again.
    dropPlot();
    step = nextOpen();
    if (step === QUESTIONS.length) toPlan();
  } else if (b.dataset.go) step = +b.dataset.go;
  else if (act === "back") { step -= 1; }
  else if (act === "skip") { answers.skip = true; step = QUESTIONS.length; toPlan(); }
  else if (act === "mix") {
    if (mixOnce()) return;
  }
  else if (act === "peek") { clearTimeout(reel); answers.seen = true; reveal = ""; }
  else if (act === "share") { share(); return; }
  else if (act === "crack") { const r = b.closest(".ice").getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, 34, ["#e9f8ff", "#cdebf9", "#fff", "#bfe3f5"], 24); crunch(); reveal = ""; cracked = true; }
  else if (b.dataset.use) { teach(ranked[+b.dataset.use], ranked[first]); first = +b.dataset.use; findBars(); }
  else if (act === "again") {
    const next = (first + 1) % ranked.length;
    teach(ranked[next], ranked[first], 0.5);
    first = next; findBars();
    said = CHOOSY[swaps++ % CHOOSY.length];
  }
  else if (act === "bar") {
    const next = (barAt + 1) % bars.length;
    teach(bars[next], bars[barAt], 0.5);
    barAt = next;
    said = CHOOSY[swaps++ % CHOOSY.length];
  }
  else if (act === "quest") { questAt = (questAt + 1) % quests.length; mission = (mission + 1) % MISSIONS.length; }
  else if (act === "forget") forgetTaste();
  else if (act === "widen") { const now = ranked[first]; widen(); first = ranked.indexOf(now); }
  else if (act === "raise") { answers.budget += 1; findPlaces(); }
  else if (act === "restart") { answers = {}; step = 0; reveal = ""; said = null; swaps = 0; doubted = false; setMeal(); }
  save();
  draw(!["bar", "quest", "widen", "forget", "crack", "mix"].includes(act));
  if (act === "mix") document.querySelector(".mix").focus({ preventScroll: true });
  if (act === "crack") { cracked = false; sprinkle(); document.querySelector(".bar h3").scrollIntoView({ block: "center", behavior: calm() ? "auto" : "smooth" }); }
});

// Leave the glass alone and it falls asleep. Any touch wakes it up.
let nap;
function stayUp(e) {
  if (document.body.classList.contains("asleep")) {
    document.body.classList.remove("asleep");
    wobble("poke");
    speak("Uy! Hindi ako tulog.");
  }
  clearTimeout(nap);
  if (!calm()) nap = setTimeout(() => { if (step < QUESTIONS.length && reveal === "") document.body.classList.add("asleep"); }, 15000);
}
["pointerdown", "keydown", "scroll"].forEach((x) => addEventListener(x, stayUp, { passive: true }));
stayUp();
function speak(words) {
  $("glass").querySelector(".says")?.remove();
  $("glass").insertAdjacentHTML("beforeend", `<p class="says" aria-hidden="true">${words}</p>`);
}

// Poke the glass and it answers back. While it waits to be mixed, stir it.
let stirred = 0, spoon = null;
$("glass").addEventListener("click", () => {
  if (reveal === "mix" || reveal === "roll") return;
  wobble("poke");
  plink(Math.floor(Math.random() * 6));
  speak(oneOf(POKES));
});
$("glass").addEventListener("pointermove", (e) => {
  if (reveal !== "mix") return;
  if (spoon) stirred += Math.hypot(e.clientX - spoon[0], e.clientY - spoon[1]);
  spoon = [e.clientX, e.clientY];
  if (stirred > 420) { stirred = 0; if (!mixOnce()) draw(false); }
});
$("glass").addEventListener("pointerleave", () => { spoon = null; });

$("count").textContent = `${RESTAURANTS.length} restaurants and brunch spots, ${CAFES.length} coffee shops and ${BARS.length} bars`;
step = nextOpen();
if (step === QUESTIONS.length) toPlan();
draw(false);
