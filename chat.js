// The group chat. Four members react to every answer. Change any line freely.
// Each answer has one or more replies: [who, what they say]. "who" is a key of MEMBERS.
const MEMBERS = {
  bunso: { name: "Bunso", color: "#8be3a8", art: `<path d="M9 21q0-14 11-14t11 14z" fill="#e8432e"/><path d="M8 20h29q1 4-3 4H8z" fill="#b92c1c"/><circle cx="15" cy="28" r="2"/><circle cx="25" cy="28" r="2"/><path d="M15 33q5 4 10 0" fill="none" stroke="#3a1766" stroke-width="2" stroke-linecap="round"/>` },
  ate: { name: "Ate Kim", color: "#cdebf9", art: `<path d="M7 34Q3 7 20 7t13 27h-6V20H13v14z" fill="#5a2f17"/><g fill="none" stroke="#3a1766" stroke-width="2"><circle cx="15" cy="24" r="4.500"/><circle cx="25" cy="24" r="4.500"/><path d="M16 32q4 3 8 0" stroke-linecap="round"/></g><circle cx="15" cy="24" r="1.500"/><circle cx="25" cy="24" r="1.500"/>` },
  tito: { name: "Tito Jun", color: "#ffc42e", art: `<path d="M8 20q0-13 12-13t12 13q-3-6-12-6T8 20z" fill="#6b6177"/><circle cx="15" cy="22" r="2"/><circle cx="25" cy="22" r="2"/><path d="M11 30q4-6 9-2 5-4 9 2-5 2-9-1-4 3-9 1z" fill="#6b6177"/><path d="M17 33q3 2 6 0" fill="none" stroke="#3a1766" stroke-width="2" stroke-linecap="round"/>` },
  tita: { name: "Tita Baby", color: "#ff9fb2", art: `<path d="M5 24Q1 4 20 4t15 20q2 8-5 8V18q-10 0-14-5-1 5-6 6v13q-7 0-5-8z" fill="#8c1c2c"/><rect x="10" y="20" width="9" height="7" rx="3" fill="#3a1766"/><rect x="21" y="20" width="9" height="7" rx="3" fill="#3a1766"/><path d="M18 22h4" stroke="#3a1766" stroke-width="2"/><path d="M15 31q5 5 10 0z" fill="#d6203a"/><g fill="#fff"><circle cx="13" cy="37" r="2"/><circle cx="18" cy="38.500" r="2"/><circle cx="23" cy="38.500" r="2"/><circle cx="28" cy="37" r="2"/></g>` },
  halo: { name: "Halo", color: "#fff", art: `<path d="M10 14h20l-4 21H14z" fill="#b58be0"/><circle cx="17" cy="12" r="7" fill="#6d3bb0"/><circle cx="17" cy="23" r="2"/><circle cx="24" cy="23" r="2"/><path d="M17 28q3 3 7 0" fill="none" stroke="#3a1766" stroke-width="2" stroke-linecap="round"/>` },
};

// The chat before anyone decides, shown around the empty glass.
const OPENING = [["ate", "Gutom na 'ko!"], ["bunso", "Kahit saan"], ["tito", "Ikaw bahala"], ["tita", "Kayo, saan n'yo gusto?"]];

const REPLIES = {
  meal: {
    Breakfast: [["tita", "Ang aga! Sino'ng gising na?"], ["bunso", "Morning person ka na? Since when?"]],
    Lunch: [["tito", "Basta may kanin, G ako."], ["ate", "Lunch out, inbox off."]],
    Dinner: [["bunso", "Dinner? Say less."], ["tito", "Sige, pero may parking ba?"]],
  },
  location: {
    Makati: [["ate", "Makati! Alis na bago mag-traffic."], ["bunso", "In my Makati era."]],
    BGC: [["bunso", "BGC? OOTD check muna."], ["tita", "BGC! Magdadala ako ng jacket."]],
    Alabang: [["tito", "Alabang! Skyway na 'yan."], ["tita", "South people, this is our moment."]],
    "Quezon City": [["tito", "QC! Tambayan namin noong college."], ["ate", "QC food trip? In."]],
    "San Juan": [["tita", "Greenhills! Dadaan tayo sa tiangge."], ["ate", "San Juan. Small city, big gutom."]],
    Manila: [["tito", "Maynila! Doon kami nag-date ng Tita mo."], ["bunso", "Manila, but make it cinematic."]],
    Pasig: [["ate", "Kapitolyo! Isang kalye, sampung cravings."], ["tito", "Pasig? Diyan ako nag-o-OT dati. Masarap pala."]],
    Pasay: [["tito", "Pasay! Seaside, sunset, tapos kain."], ["bunso", "MOA? Mawawala na naman tayo sa loob."]],
    "Parañaque": [["tito", "BF Homes! Sana may parking."], ["ate", "Parañaque food crawl? G."]],
    "Las Piñas": [["tita", "Las Piñas! Malapit lang… sa mga taga-Las Piñas."], ["bunso", "South side, represent."]],
    Anywhere: [["tita", "Kahit saan daw. Narinig ko na 'yan."], ["bunso", "\"Kahit saan\" is crazy work."]],
  },
  budget: {
    1: [["ate", "Adulting. We see you."], ["bunso", "Petsa de peligro besties, unite."]],
    2: [["tita", "Tama lang. Practical tayo."], ["tito", "Sakto, may pang-gas pa."]],
    3: [["tito", "Naks! Sino'ng manlilibre?"], ["bunso", "Bahala na si future me."]],
  },
  who: {
    Solo: [["ate", "Table for one is self-care."], ["tita", "Tama 'yan, walang kaagaw sa ulam."]],
    Group: [["tito", "Matutuloy ba 'to o drawing na naman?"], ["ate", "Good luck sa schedule ng lahat."]],
    Couple: [["tita", "Ay! Kailan ang kasal?"], ["bunso", "Third wheel has left the chat."]],
    Clients: [["ate", "Per my last email, gutom na kami."], ["tito", "Suot mo 'yung magandang polo."]],
  },
  choice: {
    Filipino: [["tita", "Extra rice na agad, please."]],
    Japanese: [["bunso", "Chopstick skills: loading…"]],
    "Other Asian": [["ate", "Extra chili. No regrets."]],
    Western: [["tito", "May kanin ba sila doon?"]],
    "Surprise me": [["ate", "\"Ikaw bahala.\" The two scariest words."]],
  },
  vibe: {
    "Date night": [["ate", "Treat yourself. You earned it."]],
    "Client meeting": [["tito", "Firm handshake. Eye contact."]],
    "Night out": [["bunso", "Bawal KJ."]],
    "Serious lovers": [["tita", "Ganyan din kami ng tito n'yo dati."], ["bunso", "Kinikilig ako for you."]],
    "Just eat": [["bunso", "Bruh. Same."], ["tito", "Finally, a simple request."]],
    "Meet new people": [["tita", "Anak, may ipapakilala ako sa 'yo."], ["ate", "Extrovert era? Proud of you."]],
    "Bumble date": [["bunso", "Share your location, ha."], ["ate", "Kamukha ba niya 'yung photos?"]],
    "Husband and wife date": [["tito", "Walang pag-uusapang bills. Subukan lang."], ["tita", "Sa wakas, may maghuhugas na iba."]],
    "Cute fling": [["ate", "Fling lang daw. Okay."], ["tita", "Ano'ng fling? Kasal na 'yan."]],
    "Time to put a label": [["bunso", "\"Ano ba tayo?\" Good luck."], ["ate", "Order muna bago mag-The Talk."]],
    "Close the deal": [["tito", "Dessert muna bago presyo."]],
    "Boys night out": [["tito", "Isang bote lang daw. Sure."]],
    "Titas of Manila": [["tita", "Finally, my people! May aircon ba?"]],
    "College besties": [["ate", "Bawal pag-usapan ang thesis."], ["tito", "Kami rin, 30 years na. Drawing pa rin."]],
    Workmates: [["ate", "Bawal ang shop talk. Five minutes lang."], ["bunso", "Mute n'yo muna si boss."]],
  },
  day: { Rough: [["ate", "Virtual hug. Kain na tayo."]], Okay: [["tito", "Okay na ang okay."]], Great: [["bunso", "Ate and left no crumbs."]] },
};
const DECIDED = [["tita", "Sa wakas, may napili na!"], ["tito", "O, tara na. Ako ang driver."], ["ate", "Decided without 47 messages. Iconic."], ["bunso", "It's giving reservation."]];
// When someone keeps asking for another place.
const CHOOSY = [["bunso", "Next! Choosy era, respect."], ["ate", "Tiningnan muna ang menu online, 'no?"], ["tito", "Gutom na ako. Last na 'yan ha."], ["tita", "Pumili ka na, lalamig ang kanin."]];
// When someone pokes the glass.
const POKES = ["Uy, may kiliti ako diyan!", "Ang lamig ng kamay mo. Wait, ako pala 'yon.", "Huwag mo akong lunurin sa gatas.", "Natutunaw na ako. Bilisan natin.", "Ube ako ngayon. Emotionally."];

// The prediction under the plan.
const FORTUNES = ["May magsasabing busog na siya. Oorder pa rin ng dessert.", "Forty photos of the food. Zero of the group.", "May sisigaw ng \"KKB!\" bago dumating ang bill.", "Someone will say \"5 minutes away\" from their house.", "You will discuss where to eat next while still eating.", "May magpapabalot. Huwag nang mahiya.", "The tito beside you will ask kung may hot water sila.", "Someone will say \"last na 'to.\" It will not be last."];

// The title people earn: a word for the budget, then one for the plot.
const TITLE_START = { 1: "Petsa de Peligro", 2: "Keri Lang", 3: "Galante" };
const TITLE_END = { "Date night": "Lovebirds", "Client meeting": "Boss Mode", "Night out": "Walang Uwian Club", "Serious lovers": "Endgame Couple", "Just eat": "Kain Lang Bruh", "Meet new people": "Friendly Stranger", "Bumble date": "Swipe Rights", "Husband and wife date": "Mr. and Mrs.", "Cute fling": "Flirty Duo", "Time to put a label": "Ano Ba Tayo Club", "Close the deal": "Deal Closer", "Boys night out": "Boys Club", "Titas of Manila": "Titas of Manila", "College besties": "Block Section", Workmates: "Overtime Club" };

const oneOf = (list) => list[Math.floor(Math.random() * list.length)];
function chatLine([who, text], extra = "") {
  const m = MEMBERS[who];
  return `<div class="chat ${extra}"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="20" fill="${m.color}"/><g fill="#3a1766">${m.art}</g></svg><p><b>${m.name}</b>${text}</p></div>`;
}
