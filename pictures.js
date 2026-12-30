// The picture beside each name on the plan.
//
// To show a real photo or logo, put the image in a "photos" folder and add two fields to the
// place in places.js:   photo: "photos/ember.jpg", credit: "Photo: Ember"
// Use only pictures you took, or that the place has said you can use.
// A place with no photo gets a drawing that matches its food or drinks.

const ART = {
  burger: `<path d="M22 50q0-24 28-24t28 24z" fill="#e8963a"/><path d="M20 52h60l-6 9H26z" fill="#4caf50"/><rect x="21" y="58" width="58" height="10" rx="5" fill="#7a3b1d"/><path d="M24 56h52l-14 9z" fill="#ffc42e"/><path d="M22 70h56q0 11-9 11H31q-9 0-9-11z" fill="#e8963a"/><g fill="#fff0c9"><ellipse cx="40" cy="37" rx="3" ry="2"/><ellipse cx="52" cy="33" rx="3" ry="2"/><ellipse cx="62" cy="40" rx="3" ry="2"/></g>`,
  noodles: `<path d="M61 10L46 50M72 14L52 50" stroke="#8a4b20" stroke-width="4" stroke-linecap="round"/><ellipse cx="50" cy="50" rx="33" ry="10" fill="#ffc42e"/><path d="M24 50q6-7 12 0t12 0 12 0 14 0" fill="none" stroke="#fff0a8" stroke-width="4"/><circle cx="35" cy="46" r="7" fill="#fff"/><circle cx="35" cy="46" r="3.500" fill="#f7a81b"/><path d="M15 50h70q-3 32-25 32H40Q18 82 15 50z" fill="#d6303f"/><path d="M19 61h62" stroke="#fff" stroke-width="3"/>`,
  taco: `<path d="M22 58q4-34 32-32t28 34z" fill="#4caf50"/><g fill="#d6303f"><circle cx="38" cy="34" r="6"/><circle cx="54" cy="29" r="6"/><circle cx="69" cy="38" r="6"/></g><path d="M14 72q2-36 34-36t34 36q0 4-4 4H18q-4 0-4-4z" fill="#ffc42e"/><g fill="#e8963a"><circle cx="34" cy="60" r="2.500"/><circle cx="48" cy="50" r="2.500"/><circle cx="60" cy="64" r="2.500"/></g>`,
  sushi: `<rect x="14" y="70" width="72" height="8" rx="4" fill="#8a4b20"/><rect x="18" y="50" width="30" height="20" rx="9" fill="#fff"/><path d="M15 52q2-14 18-14t18 14q-8 5-18 5t-18-5z" fill="#ff7a4d"/><path d="M22 45l6 10M31 41l6 13" stroke="#ffc9b3" stroke-width="3"/><circle cx="68" cy="55" r="15" fill="#1f3b2d"/><circle cx="68" cy="55" r="10.500" fill="#fff"/><circle cx="68" cy="55" r="5" fill="#ff7a4d"/>`,
  steak: `<ellipse cx="50" cy="58" rx="38" ry="24" fill="#fff"/><path d="M26 56q0-20 24-18 26 2 24 17-2 14-18 11-8-2-14 3-16 3-16-13z" fill="#8c2f1f"/><path d="M33 54q2-10 16-9" stroke="#d98873" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="62" cy="54" r="5" fill="#fff0c9"/>`,
  rice: `<ellipse cx="50" cy="66" rx="38" ry="14" fill="#fff"/><path d="M20 62q2-22 19-22t19 22z" fill="#fff7dd" stroke="#e8dcb5" stroke-width="2"/><path d="M52 60q10-18 28-6 2 10-10 12-14 2-18-6z" fill="#a4501f"/><path d="M58 57q8-8 16-3" stroke="#e8963a" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M30 70q6-8 14-2" fill="#4caf50"/><circle cx="50" cy="70" r="4" fill="#d6303f"/>`,
  skewer: `<g stroke="#8a4b20" stroke-width="4" stroke-linecap="round"><path d="M14 74L84 24M22 88L90 40"/></g><g fill="#a4501f"><rect x="26" y="46" width="17" height="17" rx="5" transform="rotate(-35 34 54)"/><rect x="58" y="24" width="17" height="17" rx="5" transform="rotate(-35 66 32)"/><rect x="38" y="60" width="17" height="17" rx="5" transform="rotate(-35 46 68)"/><rect x="68" y="39" width="17" height="17" rx="5" transform="rotate(-35 76 47)"/></g><circle cx="50" cy="43" r="8" fill="#4caf50"/><circle cx="61" cy="58" r="8" fill="#ffc42e"/>`,
  curry: `<ellipse cx="50" cy="48" rx="34" ry="11" fill="#e8963a"/><path d="M28 48q10-8 20 0t24-2" stroke="#ffe27a" stroke-width="4" fill="none"/><path d="M58 42q9-9 14 0-6 8-14 0z" fill="#4caf50"/><circle cx="40" cy="45" r="5" fill="#d6303f"/><path d="M14 49h72q-4 32-26 32H40Q18 81 14 49z" fill="#2f7fb8"/><path d="M22 62h56" stroke="#bfe3f7" stroke-width="3" stroke-dasharray="6 5"/>`,
  pan: `<path d="M12 56H4M96 56h-8" stroke="#2b0f50" stroke-width="8" stroke-linecap="round"/><circle cx="50" cy="56" r="37" fill="#2b0f50"/><circle cx="50" cy="56" r="30" fill="#ffc42e"/><g fill="none" stroke="#ff7a4d" stroke-width="6" stroke-linecap="round"><path d="M34 48q4-10 13-5M58 72q10 2 11-8"/></g><g fill="#d6303f"><circle cx="61" cy="44" r="4"/><circle cx="38" cy="68" r="4"/></g><g fill="#4caf50"><circle cx="50" cy="57" r="3"/><circle cx="70" cy="54" r="3"/><circle cx="31" cy="58" r="3"/></g>`,
  pasta: `<ellipse cx="50" cy="66" rx="38" ry="15" fill="#fff"/><path d="M24 62q26-46 52 0-26 12-52 0z" fill="#ffc42e"/><path d="M31 60q19-32 38 0M40 62q10-20 20 0" fill="none" stroke="#e8963a" stroke-width="3"/><path d="M38 44q12-14 24 0-12 10-24 0z" fill="#d6303f"/><path d="M50 36q8-10 14-2-6 8-14 2z" fill="#4caf50"/>`,
  dimsum: `<path d="M18 52h64v24q0 6-6 6H24q-6 0-6-6z" fill="#c98a4b"/><path d="M18 62h64M18 72h64" stroke="#8a5a2b" stroke-width="3"/><g fill="#fff7dd" stroke="#e8dcb5" stroke-width="2"><path d="M22 52q2-18 14-18t14 18zM50 52q2-18 14-18t14 18z"/></g><path d="M36 34v7M30 36l4 6M42 36l-4 6M64 34v7M58 36l4 6M70 36l-4 6" stroke="#d9c98f" stroke-width="2"/>`,
  plate: `<circle cx="50" cy="54" r="36" fill="#fff"/><circle cx="50" cy="54" r="25" fill="#f3e9ff"/><path d="M38 58q0-14 14-14t12 12q-2 10-14 9-12 0-12-7z" fill="#ff7a4d"/><path d="M46 46q4-14 14-12-2 12-14 12z" fill="#4caf50"/><g fill="#ffc42e"><circle cx="36" cy="68" r="3"/><circle cx="45" cy="73" r="2.500"/><circle cx="66" cy="66" r="3"/></g>`,
  cocktail: `<path d="M22 28h56L50 58z" fill="#ff7a4d"/><path d="M16 22h68L50 60z" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round"/><path d="M50 60v24M34 85h32" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M58 40L74 12" stroke="#ffe27a" stroke-width="3"/><circle cx="66" cy="26" r="6" fill="#4caf50"/>`,
  wine: `<path d="M32 38h36q-1 20-18 20T32 38z" fill="#c2244a"/><path d="M33 16h34q6 44-17 44T33 16z" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round"/><path d="M50 60v24M35 85h30" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`,
  whisky: `<path d="M25 50h50l-3 28H28z" fill="#e8963a"/><rect x="36" y="42" width="17" height="17" rx="3" fill="#fff6d6" transform="rotate(-12 44 50)"/><rect x="52" y="50" width="15" height="15" rx="3" fill="#ffe3a8" transform="rotate(14 59 57)"/><path d="M20 26h60l-6 56H26z" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>`,
  beer: `<path d="M68 42h12q6 0 6 6v14q0 6-6 6H68" fill="none" stroke="#fff" stroke-width="6"/><rect x="24" y="34" width="46" height="50" rx="5" fill="#ffc42e"/><path d="M36 46v28M47 46v28M58 46v28" stroke="#f7a81b" stroke-width="5" stroke-linecap="round"/><path d="M22 40q-6-14 8-15 5-11 16-5 12-7 17 5 14 2 9 15z" fill="#fff"/>`,
};

// The first matching word wins, so the more specific ones come first.
const ART_FOR = [
  [/burger/i, "burger"], [/ramen|noodle|pancit|taiwanese|vietnamese/i, "noodles"], [/mexican/i, "taco"],
  [/barbecue|grills|middle eastern|ilocano|mindanao/i, "skewer"], [/steak|meats/i, "steak"], [/japanese/i, "sushi"],
  [/indian|thai/i, "curry"], [/spanish|basque/i, "pan"], [/italian/i, "pasta"], [/chinese|cantonese|^asian$/i, "dimsum"],
  [/tasting|contemporary|creative|modern|european|french|international/i, "plate"], [/filipino/i, "rice"],
];
const ART_FOR_BARS = [[/wine/i, "wine"], [/whisky bar/i, "whisky"], [/gastropub/i, "beer"]];

function picture(place) {
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  if (place.photo) {
    return `<figure class="pic photo"><img src="${esc(place.photo)}" alt="${esc(place.name)}">${place.credit ? `<figcaption>${esc(place.credit)}</figcaption>` : ""}</figure>`;
  }
  const hit = place.style ? ART_FOR_BARS.find(([re]) => re.test(place.style)) : ART_FOR.find(([re]) => re.test(place.cuisine));
  return `<div class="pic art" aria-hidden="true"><svg viewBox="0 0 100 100">${ART[hit ? hit[1] : place.style ? "cocktail" : "plate"]}</svg></div>`;
}
