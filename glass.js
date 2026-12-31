// The halo-halo glass. Each main answer adds the next layer, labelled with that answer.
// The meal sets the sky behind it, and the optional question adds a topping.
const LAYERS = {
  location: { y: 212, art: `<path d="M121 224h58l6-34h-70z" fill="#8c1c2c"/><g fill="#c04a5d"><ellipse cx="132" cy="212" rx="8" ry="6"/><ellipse cx="151" cy="203" rx="8" ry="6"/><ellipse cx="168" cy="214" rx="8" ry="6"/></g>` },
  who: { y: 178, art: `<path d="M115 190h70l6-34h-82z" fill="#2fae66"/><g fill="#8be3a8"><rect x="120" y="166" width="15" height="15" rx="3"/><rect x="144" y="161" width="15" height="15" rx="3"/><rect x="166" y="168" width="15" height="15" rx="3"/></g>` },
  vibe: { y: 145, art: `<path d="M109 156h82l6-32h-94z" fill="#ffc42e"/><g fill="#fff0a8"><circle cx="124" cy="140" r="9"/><circle cx="150" cy="138" r="9"/><circle cx="176" cy="141" r="9"/></g>` },
  budget: { y: 111, art: `<path d="M103 124h94l7-36q-54-26-108 0z" fill="#f4fbff"/><g fill="#cfe9f7"><path d="M118 104l12-8 7 12-12 6zM150 92l12 5-5 12-12-5zM176 106l11-5 4 12-11 4z"/></g>` },
  choice: { y: 62, art: `<circle cx="136" cy="62" r="30" fill="#6d3bb0"/><path d="M118 50q10-12 24-10" stroke="#a884dc" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M158 76l8-30h38l8 30z" fill="#f7a81b"/><path d="M166 46h38l-2-7h-34z" fill="#a34c0c"/><path d="M106 72L84 14" stroke="#e8432e" stroke-width="7" stroke-linecap="round"/>` },
};

const sun = (y) => `<g fill="#ffe27a"><circle cx="18" cy="${y}" r="21"/><g stroke="#ffe27a" stroke-width="6" stroke-linecap="round"><path d="M18 ${y - 32}v-6M18 ${y + 32}v6M-14 ${y}h-6M50 ${y}h6M-5 ${y - 23}l-4-4M41 ${y - 23}l4-4M-5 ${y + 23}l-4 4M41 ${y + 23}l4 4"/></g></g>`;
const SKY = {
  Breakfast: sun(56) + `<path d="M-40 74q14-14 28 0 14-14 28 0 14-14 28 0 14-14 28 0v14h-112z" fill="#fff"/>`,
  Lunch: sun(44),
  Dinner: `<path d="M26 20a27 27 0 1 0 14 44 31 31 0 0 1-14-44z" fill="#ffe27a"/><g fill="#fff"><circle cx="50" cy="24" r="3"/><circle cx="62" cy="46" r="2.500"/><circle cx="-18" cy="26" r="2.500"/></g>`,
};
const TOPPINGS = {
  day: { y: 130, art: `<g fill="#c98a4b"><ellipse cx="112" cy="90" rx="5" ry="3"/><ellipse cx="126" cy="96" rx="5" ry="3" transform="rotate(30 126 96)"/><ellipse cx="143" cy="92" rx="5" ry="3"/><ellipse cx="159" cy="97" rx="5" ry="3" transform="rotate(-25 159 97)"/><ellipse cx="174" cy="90" rx="5" ry="3"/><ellipse cx="190" cy="94" rx="5" ry="3" transform="rotate(20 190 94)"/></g>` },
};

// What the glass looks like as it gets mixed: 0 is not yet, 3 is fully blended.
const BLEND = `<path d="M103 124h94l7-34q-54-28-108 0z" fill="#c9a6ee"/><path d="M102 120h96l-18 108h-60z" fill="#b58be0"/><g fill="none" stroke-width="9" stroke-linecap="round"><path d="M112 118q36-20 74 2" stroke="#ff9fb2"/><path d="M114 142q30 22 70-4" stroke="#fff"/><path d="M120 164q34-20 58 4" stroke="#ffc42e"/><path d="M122 188q26 18 54-4" stroke="#8be3a8"/><path d="M128 210q22-12 44 2" stroke="#c04a5d"/></g>`;

// The glass has a face, and it changes with the newest answer.
const EYES = `<g fill="#fff"><circle cx="135" cy="168" r="10"/><circle cx="165" cy="168" r="10"/></g><g class="pupils" fill="#2b0f50"><circle cx="135" cy="168" r="5.500"/><circle cx="165" cy="168" r="5.500"/><circle cx="137" cy="166" r="1.800" fill="#fff"/><circle cx="167" cy="166" r="1.800" fill="#fff"/></g>`;
const line = (d) => `<path d="${d}" fill="none" stroke="#2b0f50" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"/>`;
const CHEEKS = `<g fill="#ff7a9a" opacity=".75"><ellipse cx="124" cy="182" rx="6" ry="4"/><ellipse cx="176" cy="182" rx="6" ry="4"/></g>`;
const SMILE = `<path d="M139 183h22q-1 12-11 12t-11-12z" fill="#2b0f50"/><path d="M144 191q6-4 12 0-2 4-6 4t-6-4z" fill="#ff7a9a"/>`;
const heart = (x) => `<path d="M${x} 180c-16-10-12-22-5-21 3 0 5 3 5 5 0-2 2-5 5-5 7-1 11 11-5 21z" fill="#e8203f" stroke="#fff" stroke-width="2.500"/>`;
const SHADES = `<path d="M119 160h62v7q-2 13-14 13-11 0-13-12h-8q-2 12-13 12-12 0-14-13z" fill="#2b0f50"/><path d="M126 165l8 8M160 165l8 8" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`;
const FACES = {
  happy: `<g class="blink">${EYES}</g>${CHEEKS}${SMILE}`,
  hello: `<g class="blink">${EYES}</g>${CHEEKS}${line("M142 185q8 8 16 0")}`,
  sleepy: `${line("M126 169q9 6 18 0M156 169q9 6 18 0")}<ellipse cx="150" cy="188" rx="6" ry="7" fill="#2b0f50"/>`,
  worried: `<g class="blink">${EYES}</g>${line("M127 153l13-4M173 153l-13-4M139 189q5-6 11 0t11 0")}<path d="M184 152q8 11 0 15-8-4 0-15z" fill="#cdebf9" stroke="#2b0f50" stroke-width="2"/>`,
  rich: `<g fill="#ffe27a" stroke="#2b0f50" stroke-width="2.500" stroke-linejoin="round"><path d="M135 155l4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1zM165 155l4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1z"/></g>${SMILE}`,
  love: `${heart(134)}${heart(166)}${SMILE}`,
  cool: `${SHADES}${line("M143 189q9 5 16-4")}`,
  posh: `${SHADES}<path d="M142 187q8-5 16 0-8 9-16 0z" fill="#d6203a"/><g fill="#fff" stroke="#c9a6ee">${[[126, 206], [134, 211], [142, 214], [150, 215], [158, 214], [166, 211], [174, 206]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.500"/>`).join("")}</g>`,
  pro: `<g class="blink">${EYES}</g>${line("M127 153h15M158 153h15M143 187h14")}<path d="M144 200h12l-3 7 5 17-8 7-8-7 5-17z" fill="#e8432e" stroke="#fff" stroke-width="2"/>`,
  sad: `<g class="blink">${EYES}</g>${line("M127 156l12-5M173 156l-12-5M142 191q8-8 16 0")}<path class="tear" d="M126 178q7 10 0 13-7-3 0-13z" fill="#cdebf9" stroke="#2b0f50" stroke-width="1.500"/>`,
  wow: `<g class="blink">${EYES}</g>${line("M127 151q8-6 15 0M158 151q8-6 15 0")}<ellipse cx="150" cy="190" rx="7" ry="8" fill="#2b0f50"/>`,
  dizzy: `${line("M128 161l13 13M141 161l-13 13M159 161l13 13M172 161l-13 13M137 190q4-6 8 0t8 0 8 0")}`,
  done: `${line("M126 170q9-10 18 0M156 170q9-10 18 0")}${CHEEKS}${SMILE}`,
};
const FEELS = {
  1: "worried", 3: "rich", Couple: "love", Clients: "pro", "Surprise me": "wow",
  "Date night": "love", "Serious lovers": "love", "Bumble date": "cool", "Just eat": "wow", "Meet new people": "cool", "Husband and wife date": "love", "Cute fling": "love", "Time to put a label": "worried", "Client meeting": "pro", "Close the deal": "pro", "Night out": "cool", "Boys night out": "cool", "Titas of Manila": "posh", "College besties": "cool", Workmates: "pro",
  Rough: "sad", Great: "rich",
};

// meal: sets the sky, or "" before the first answer. mix: -1 when nobody is mixing. answers: { key, value, text } for each answer so far, in order. fresh: true drops the newest one in.
function glassSvg(meal, answers, fresh, mix = -1, finished = false) {
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const newest = fresh && answers.length ? answers[answers.length - 1].key : "";
  const part = (a, art) => `<g${a.key === newest ? ' class="fresh"' : ""}>${art}</g>`;
  const of = (set) => answers.filter((a) => a.key in set);
  const last = answers[answers.length - 1];
  const plot = FEELS[answers.find((a) => a.key === "vibe")?.value]; // the finished glass wears the plot's face
  const face = mix > 0 ? "dizzy" : finished ? (["cool", "posh", "love"].includes(plot) ? plot : "done") : last ? FEELS[last.value] || "happy" : "hello";
  const said = answers.map((a) => a.text).filter(Boolean);
  return `<svg${mix > 0 ? ` class="stir"` : ""} viewBox="-50 -10 400 272" role="img" aria-label="${said.length ? "Your answers so far: " + esc(said.join(", ")) : "An empty halo-halo glass"}">
    ${meal ? SKY[meal] + `<text x="18" y="104" text-anchor="middle">${esc(meal)}</text>` : ""}
    <path d="M94 84h112l-24 144h-64z" fill="#ffd3dc"/>
    ${of(LAYERS).map((a) => part(a, LAYERS[a.key].art)).join("")}
    ${mix > 0 ? `<g opacity="${[0, 0.45, 0.8, 1][mix]}">${BLEND}</g>` : ""}
    ${of(TOPPINGS).map((a) => part(a, TOPPINGS[a.key].art)).join("")}
    <path d="M92 84l26 144h64l26-144" fill="none" stroke="#fff" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M142 228h16v18h28v12h-72v-12h28z" fill="#fff"/>
    ${answers.length > 4 ? `<path class="melt" d="M112 82h74v5q0 5-5 5t-5-5q-2 22-9 22t-8-20q-2 9-7 9t-6-10q-2 32-9 32t-9-32q-3 6-8 5t-8-11z" fill="#8a55cc"/><path d="M137 92v16M168 91v9" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6"/>` : ""}
    <g class="frost" fill="#fff"><circle cx="112" cy="128" r="3"/><circle cx="186" cy="142" r="3.500"/><circle cx="118" cy="176" r="2.500"/><circle cx="178" cy="196" r="3"/><path class="drop" d="M187 104q5 8 0 11t-5-3 5-8z"/></g>
    <g class="face${newest ? " react" : ""}">${FACES[face]}</g>
    <g class="nap">${FACES.sleepy}<g class="zzz" fill="#fff"><text x="196" y="66">Z</text><text x="212" y="44">Z</text><text x="230" y="20">Z</text></g></g>
    ${newest ? `<g class="splash" fill="#fff"><circle cx="112" cy="80" r="5"/><circle cx="188" cy="80" r="5"/><circle cx="132" cy="72" r="4"/><circle cx="170" cy="70" r="4"/></g>` : ""}
    ${mix > 0 ? "" : of(LAYERS).map((a) => `<text x="${a.key === "choice" ? 222 : 219}" y="${LAYERS[a.key].y}">${esc(a.text)}</text>`).join("") + of(TOPPINGS).map((a) => `<text x="78" y="${TOPPINGS[a.key].y}" text-anchor="end">${esc(a.text)}</text>`).join("")}</svg>`;
}
