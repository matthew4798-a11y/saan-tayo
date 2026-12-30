// The halo-halo glass. Each main answer adds the next layer, labelled with that answer.
// The meal sets the sky behind it, and the optional questions add toppings.
const LAYERS = {
  location: { y: 212, art: `<path d="M121 224h58l6-34h-70z" fill="#8c1c2c"/><g fill="#c04a5d"><ellipse cx="132" cy="212" rx="8" ry="6"/><ellipse cx="151" cy="203" rx="8" ry="6"/><ellipse cx="168" cy="214" rx="8" ry="6"/></g>` },
  budget: { y: 178, art: `<path d="M115 190h70l6-34h-82z" fill="#2fae66"/><g fill="#8be3a8"><rect x="120" y="166" width="15" height="15" rx="3"/><rect x="144" y="161" width="15" height="15" rx="3"/><rect x="166" y="168" width="15" height="15" rx="3"/></g>` },
  who: { y: 145, art: `<path d="M109 156h82l6-32h-94z" fill="#ffc42e"/><g fill="#fff0a8"><circle cx="124" cy="140" r="9"/><circle cx="150" cy="138" r="9"/><circle cx="176" cy="141" r="9"/></g>` },
  choice: { y: 111, art: `<path d="M103 124h94l7-36q-54-26-108 0z" fill="#f4fbff"/><g fill="#cfe9f7"><path d="M118 104l12-8 7 12-12 6zM150 92l12 5-5 12-12-5zM176 106l11-5 4 12-11 4z"/></g>` },
  vibe: { y: 62, art: `<circle cx="136" cy="62" r="30" fill="#6d3bb0"/><path d="M118 50q10-12 24-10" stroke="#a884dc" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M158 76l8-30h38l8 30z" fill="#f7a81b"/><path d="M166 46h38l-2-7h-34z" fill="#a34c0c"/><path d="M106 72L84 14" stroke="#e8432e" stroke-width="7" stroke-linecap="round"/>` },
};

const sun = (y) => `<g fill="#ffe27a"><circle cx="18" cy="${y}" r="21"/><g stroke="#ffe27a" stroke-width="6" stroke-linecap="round"><path d="M18 ${y - 32}v-6M18 ${y + 32}v6M-14 ${y}h-6M50 ${y}h6M-5 ${y - 23}l-4-4M41 ${y - 23}l4-4M-5 ${y + 23}l-4 4M41 ${y + 23}l4 4"/></g></g>`;
const SKY = {
  Breakfast: sun(56) + `<path d="M-40 74q14-14 28 0 14-14 28 0 14-14 28 0 14-14 28 0v14h-112z" fill="#fff"/>`,
  Lunch: sun(44),
  Dinner: `<path d="M26 20a27 27 0 1 0 14 44 31 31 0 0 1-14-44z" fill="#ffe27a"/><g fill="#fff"><circle cx="50" cy="24" r="3"/><circle cx="62" cy="46" r="2.500"/><circle cx="-18" cy="26" r="2.500"/></g>`,
};
const TOPPINGS = {
  day: { y: 130, art: `<g fill="#c98a4b"><ellipse cx="112" cy="90" rx="5" ry="3"/><ellipse cx="126" cy="96" rx="5" ry="3" transform="rotate(30 126 96)"/><ellipse cx="143" cy="92" rx="5" ry="3"/><ellipse cx="159" cy="97" rx="5" ry="3" transform="rotate(-25 159 97)"/><ellipse cx="174" cy="90" rx="5" ry="3"/><ellipse cx="190" cy="94" rx="5" ry="3" transform="rotate(20 190 94)"/></g>` },
  mood: { y: 156, art: `<path d="M137 26q2-16 14-20" stroke="#2fae66" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="136" cy="32" r="10" fill="#d6203a"/><circle cx="133" cy="29" r="3" fill="#ff9fb2"/>` },
  noise: { y: 182, art: `<g transform="rotate(24 206 60)"><rect x="200" y="14" width="13" height="74" rx="4" fill="#e8963a"/><path d="M200 28l13-8M200 44l13-8M200 60l13-8M200 76l13-8" stroke="#8a4b20" stroke-width="4"/></g>` },
  food: { y: 208, art: `<path d="M182 40V2" stroke="#3a1766" stroke-width="4" stroke-linecap="round"/><path d="M184 2l26 9-26 10z" fill="#fff"/>` },
};

// What the glass looks like as it gets mixed: 0 is not yet, 3 is fully blended.
const BLEND = `<path d="M103 124h94l7-34q-54-28-108 0z" fill="#c9a6ee"/><path d="M102 120h96l-18 108h-60z" fill="#b58be0"/><g fill="none" stroke-width="9" stroke-linecap="round"><path d="M112 118q36-20 74 2" stroke="#ff9fb2"/><path d="M114 142q30 22 70-4" stroke="#fff"/><path d="M120 164q34-20 58 4" stroke="#ffc42e"/><path d="M122 188q26 18 54-4" stroke="#8be3a8"/><path d="M128 210q22-12 44 2" stroke="#c04a5d"/></g>`;

// mix: -1 when nobody is mixing. answers: { key, value, text } for each answer so far, in order. fresh: true drops the newest one in.
function glassSvg(answers, fresh, mix = -1) {
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const newest = fresh && answers.length ? answers[answers.length - 1].key : "";
  const part = (a, art) => `<g${a.key === newest ? ' class="fresh"' : ""}>${art}</g>`;
  const of = (set) => answers.filter((a) => a.key in set);
  const meal = answers.find((a) => a.key === "meal");
  const said = answers.map((a) => a.text).filter(Boolean);
  return `<svg${mix > 0 ? ` class="stir"` : ""} viewBox="-50 -10 400 272" role="img" aria-label="${said.length ? "Your answers so far: " + esc(said.join(", ")) : "An empty halo-halo glass"}">
    ${meal ? part(meal, SKY[meal.value]) + `<text x="18" y="104" text-anchor="middle">${esc(meal.value)}</text>` : ""}
    <path d="M94 84h112l-24 144h-64z" fill="#ffd3dc"/>
    ${of(TOPPINGS).filter((a) => a.key === "noise").map((a) => part(a, TOPPINGS.noise.art)).join("")}
    ${of(LAYERS).map((a) => part(a, LAYERS[a.key].art)).join("")}
    ${mix > 0 ? `<g opacity="${[0, 0.45, 0.8, 1][mix]}">${BLEND}</g>` : ""}
    ${of(TOPPINGS).filter((a) => a.key !== "noise").map((a) => part(a, TOPPINGS[a.key].art)).join("")}
    <path d="M92 84l26 144h64l26-144" fill="none" stroke="#fff" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M142 228h16v18h28v12h-72v-12h28z" fill="#fff"/>
    ${mix > 0 ? "" : of(LAYERS).map((a) => `<text x="${a.key === "vibe" ? 222 : 219}" y="${LAYERS[a.key].y}">${esc(a.text)}</text>`).join("") + of(TOPPINGS).map((a) => `<text x="78" y="${TOPPINGS[a.key].y}" text-anchor="end">${esc(a.text)}</text>`).join("")}</svg>`;
}
