// The halo-halo glass. Each answer adds the next layer, labelled with that answer.
const LAYERS = [
  { y: 212, art: `<path d="M121 224h58l6-34h-70z" fill="#8c1c2c"/><g fill="#c04a5d"><ellipse cx="132" cy="212" rx="8" ry="6"/><ellipse cx="151" cy="203" rx="8" ry="6"/><ellipse cx="168" cy="214" rx="8" ry="6"/></g>` },
  { y: 178, art: `<path d="M115 190h70l6-34h-82z" fill="#2fae66"/><g fill="#8be3a8"><rect x="120" y="166" width="15" height="15" rx="3"/><rect x="144" y="161" width="15" height="15" rx="3"/><rect x="166" y="168" width="15" height="15" rx="3"/></g>` },
  { y: 145, art: `<path d="M109 156h82l6-32h-94z" fill="#ffc42e"/><g fill="#fff0a8"><circle cx="124" cy="140" r="9"/><circle cx="150" cy="138" r="9"/><circle cx="176" cy="141" r="9"/></g>` },
  { y: 111, art: `<path d="M103 124h94l7-36q-54-26-108 0z" fill="#f4fbff"/><g fill="#cfe9f7"><path d="M118 104l12-8 7 12-12 6zM150 92l12 5-5 12-12-5zM176 106l11-5 4 12-11 4z"/></g>` },
  { y: 62, art: `<circle cx="136" cy="62" r="30" fill="#6d3bb0"/><path d="M118 50q10-12 24-10" stroke="#a884dc" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M158 76l8-30h38l8 30z" fill="#f7a81b"/><path d="M166 46h38l-2-7h-34z" fill="#a34c0c"/><path d="M106 72L84 14" stroke="#e8432e" stroke-width="7" stroke-linecap="round"/>` },
];

// labels: the answers so far, in order. fresh: true drops the newest layer in.
function glassSvg(labels, fresh) {
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  return `<svg viewBox="-20 0 340 268" role="img" aria-label="${labels.length ? "Your answers so far: " + esc(labels.join(", ")) : "An empty halo-halo glass"}">
    <path d="M94 84h112l-24 144h-64z" fill="#ffd3dc"/>
    ${labels.map((l, i) => `<g${fresh && i === labels.length - 1 ? ' class="fresh"' : ""}>${LAYERS[i].art}</g>`).join("")}
    <path d="M92 84l26 144h64l26-144" fill="none" stroke="#fff" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M142 228h16v18h28v12h-72v-12h28z" fill="#fff"/>
    ${labels.map((l, i) => `<text x="219" y="${LAYERS[i].y}">${esc(l)}</text>`).join("")}</svg>`;
}
