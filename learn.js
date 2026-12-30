// Learning: gets better at ordering places from what people tap.
//
// This is a small pairwise ranking model (logistic regression on "this place was preferred
// to that one"). Each tap on the plan is one training example:
//   Map or Directions        -> that place was preferred to the next in line
//   Use this one             -> the backup was preferred to the first pick
//   Another restaurant / bar -> the next one was preferred to the one skipped (half weight)
//
// It learns likes for a cuisine, price level, neighbourhood, guide and single place, both in
// general and for the vibe, company, meal and mood chosen. The model lives in this browser only. Nothing
// is sent anywhere.
//
// The answers stay in charge: what it learns can move a place by at most LEARNED_MAX points up
// or down, which, even with the mood answers, is less than one matched main answer is worth.

const LEARNED_MAX = 0.35;
const RATE = 0.6, FORGET = 0.002, STORE = "taste-v1";

function traits(place, a) {
  const price = place.price || place.budget;
  const base = ["place:" + place.name, "guide:" + (place.guide || "own")];
  if (place.cuisine) base.push("cuisine:" + place.cuisine, "choice:" + place.choice);
  if (place.style) base.push("style:" + place.style);
  if (price) base.push("price:" + price);
  if (place.near) base.push("near:" + place.near);
  const crossed = base.slice(1).flatMap((t) => [`${a.vibe}|${t}`, `${a.who}|${t}`]);
  const mood = [a.meal, a.mood, a.noise].filter(Boolean).flatMap((m) => base.slice(2).map((t) => `${m}|${t}`));
  return base.concat(crossed, mood);
}

class Taste {
  constructor(saved) { this.w = (saved && saved.w) || {}; this.n = (saved && saved.n) || 0; }
  raw(place, a) {
    const t = traits(place, a);
    return t.reduce((sum, k) => sum + (this.w[k] || 0), 0) / Math.sqrt(t.length);
  }
  // Points to add to a place's score, between -LEARNED_MAX and +LEARNED_MAX.
  points(place, a) { return LEARNED_MAX * Math.tanh(this.raw(place, a)); }
  // One training step: "liked" was preferred to "passed".
  learn(liked, passed, a, weight = 1) {
    if (!liked || !passed || liked === passed) return;
    const gap = this.raw(liked, a) - this.raw(passed, a);
    const step = (RATE * weight) / (1 + Math.exp(gap));
    for (const k in this.w) this.w[k] *= 1 - FORGET;
    const up = traits(liked, a), down = traits(passed, a);
    for (const k of up) this.w[k] = (this.w[k] || 0) + step / Math.sqrt(up.length);
    for (const k of down) this.w[k] = (this.w[k] || 0) - step / Math.sqrt(down.length);
    this.n += 1;
  }
}

let taste = new Taste();
try { taste = new Taste(JSON.parse(localStorage.getItem(STORE))); } catch {}
function keepTaste() { try { localStorage.setItem(STORE, JSON.stringify({ w: taste.w, n: taste.n })); } catch {} }
function forgetTaste() { taste = new Taste(); try { localStorage.removeItem(STORE); } catch {} }
