// The playful extras: flying answers, bursts, sounds, floating toppings and eyes that follow you.
// People who ask their device for less motion don't get the moving parts.
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const CANDY = ["#ffe27a", "#8be3a8", "#ffffff", "#ff7a4d", "#6d3bb0", "#cdebf9"];

// A burst of little pieces from a point on the screen.
function burst(x, y, n = 14, colors = CANDY, size = 11) {
  if (calm()) return;
  for (let i = 0; i < n; i++) {
    const bit = document.createElement("i");
    bit.className = "bit";
    const angle = Math.random() * 6.300, far = 50 + Math.random() * 90, s = size * (0.6 + Math.random());
    bit.style.cssText = `left:${x}px;top:${y}px;width:${s}px;height:${s}px;background:${colors[i % colors.length]};border-radius:${i % 3 ? 99 : 3}px`;
    document.body.append(bit);
    bit.animate([{ transform: "translate(-50%,-50%) scale(1)" }, { transform: `translate(${Math.cos(angle) * far}px,${Math.sin(angle) * far - 30}px) rotate(300deg)`, offset: 0.6 }, { transform: `translate(${Math.cos(angle) * far * 1.2}px,${Math.sin(angle) * far + 70}px) scale(0)` }], { duration: 700 + Math.random() * 300, easing: "ease-out" }).onfinish = () => bit.remove();
  }
}
// The tapped answer jumps out of its button and into the glass.
function flyToGlass(button) {
  if (calm()) return;
  const from = button.getBoundingClientRect(), to = document.getElementById("glass").getBoundingClientRect();
  burst(from.left + from.width / 2, from.top + from.height / 2);
  if (to.bottom < 0) return;
  const pill = document.createElement("span");
  pill.className = "flying";
  pill.setAttribute("aria-hidden", "true");
  pill.textContent = button.dataset.fly || button.firstChild.textContent;
  pill.style.cssText = `left:${from.left}px;top:${from.top}px;width:${from.width}px;height:${from.height}px`;
  document.body.append(pill);
  const dx = to.left + to.width / 2 - from.left - from.width / 2, dy = to.top + to.height * 0.35 - from.top - from.height / 2;
  pill.animate([{ transform: "none" }, { transform: `translate(${dx * 0.6}px,${dy - 60}px) scale(.8) rotate(-12deg)`, offset: 0.6 }, { transform: `translate(${dx}px,${dy}px) scale(.15) rotate(20deg)`, opacity: 0.6 }], { duration: 480, easing: "ease-in-out" }).onfinish = () => pill.remove();
}
function wobble(kind = "gulp") {
  const g = document.getElementById("glass");
  g.classList.remove("gulp", "poke");
  void g.offsetWidth;
  g.classList.add(kind);
}

// A small buzz on phones that allow it.
const buzz = (p) => { if (!calm()) navigator.vibrate?.(p); };

// Sounds are made on the spot and are always on. Browsers keep a page silent until the first tap.
let audio;
function wake() {
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio || !navigator.userActivation?.hasBeenActive && navigator.userActivation) return false;
  audio = audio || new Audio();
  if (audio.state !== "running") audio.resume().catch(() => {});
  return true;
}
function note(freq, at = 0, long = 0.18, type = "triangle", loud = 0.16) {
  if (!wake()) return;
  const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + at;
  o.type = type; o.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(loud, t); g.gain.exponentialRampToValueAtTime(0.001, t + long);
  o.connect(g).connect(audio.destination); o.start(t); o.stop(t + long);
}
// Every tap makes a soft bubble pop and a tiny buzz. Louder moments add their own sound on top.
function pop() {
  if (!wake()) return;
  const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime, f = 300 + Math.random() * 140;
  o.type = "sine"; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 2.800, t + 0.07);
  g.gain.setValueAtTime(0.001, t); g.gain.exponentialRampToValueAtTime(0.28, t + 0.012); g.gain.exponentialRampToValueAtTime(0.001, t + 0.11);
  o.connect(g).connect(audio.destination); o.start(t); o.stop(t + 0.12);
}
addEventListener("click", (e) => {
  if (!e.target.closest?.("button, a, summary, #glass")) return;
  pop();
  buzz(10);
}, true);
const SCALE = [392, 440, 494, 587, 659, 784, 880, 988, 1175, 1319];
const plink = (i) => { note(SCALE[i % 10]); note(SCALE[i % 10] * 2, 0.05, 0.12, "sine", 0.06); };
const tick = () => note(240, 0, 0.05, "square", 0.05);
const tada = () => [523, 659, 784, 1047].forEach((f, i) => note(f, i * 0.09, 0.5));
const munch = () => [150, 210, 130].forEach((f, i) => note(f + Math.random() * 60, i * 0.05, 0.07, "sawtooth", 0.07));
const glug = () => [260, 340, 300, 420].forEach((f, i) => note(f, i * 0.09, 0.1, "sine", 0.18));
const crunch = () => [1900, 1300, 2300, 900].forEach((f, i) => note(f, i * 0.03, 0.06, "square", 0.05));

// Dishes that float up behind the page.
const MENU = ["burger", "sweet", "noodles", "pizza", "dimsum", "sushi", "taco", "coffee", "rice", "skewer", "brunch", "pasta"];
document.body.insertAdjacentHTML("afterbegin", `<div class="drift" aria-hidden="true">${MENU.map((k, i) => `<svg viewBox="0 0 100 100" style="left:${(i * 37 + 3) % 94}%;--s:${38 + (i * 13) % 24}px;--t:${20 + (i * 7) % 15}s;--d:-${i * 3.700}s;--turn:${i % 2 ? 40 : -40}deg">${ART[k]}</svg>`).join("")}</div>`);

// The glass looks at your finger or cursor.
addEventListener("pointermove", (e) => {
  const eyes = document.querySelector(".pupils");
  if (!eyes || calm()) return;
  const r = eyes.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2, d = Math.hypot(x, y) || 1;
  eyes.style.transform = `translate(${x / d * 3.500}px,${y / d * 3.500}px)`;
});

// A nudge in the browser tab when someone wanders off.
const TAB = document.title;
document.addEventListener("visibilitychange", () => { document.title = document.hidden ? "Huy, saan na?" : TAB; });
