// Everything the map says. Change any line freely.
// site:   the area name on Saan Tayo?  Cities without one are not on the site yet, so "near" names a neighbour that is.
// bio:    one line about the city.   flag: its red flag.   says: what it blurts out when tapped, one at a time.
const CITIES = {
  "caloocan-n": { name: "North Caloocan", region: "supernorth", near: "qc-n", bio: "May kambal sa south. Hindi sila magkatabi.", flag: "\"Caloocan lang\" pero may stopover.", says: ["Long distance relationship kami ng sarili ko.", "Oo, Metro Manila pa rin ako!", "Nauna pa akong ma-Bulacan."] },
  "qc-n": { name: "Upper QC", region: "supernorth", site: "Quezon City", bio: "Fairview, Lagro, Novaliches. May sariling time zone.", flag: "\"QC lang ako\" pero dalawang podcast ang biyahe.", says: ["Malamig dito, promise.", "Commonwealth is my cardio.", "Pa-Fairview? Pa-Fairview? Isa na lang!"] },
  valenzuela: { name: "Valenzuela", region: "supernorth", near: "qc-n", bio: "Unang bati pagpasok ng NLEX. Huling paalam paglabas.", flag: "Laging sinasabing \"malapit lang sa NLEX.\"", says: ["Hindi ako Bulacan!", "Dumadaan lang kayo. Stay naman.", "NLEX and chill?"] },
  malabon: { name: "Malabon", region: "north", near: "manila", bio: "May pancit na sariling apelyido.", flag: "Hindi ka paaalisin nang hindi busog.", says: ["Pancit muna bago problema.", "Extra calamansi? Always.", "Long noodles, long life, long pila."] },
  navotas: { name: "Navotas", region: "north", near: "manila", bio: "Mas sariwa pa sa pamangkin mong Gen Alpha.", flag: "Gising na ng 3 AM. Nagcha-chat na rin.", says: ["Sariwa 'to, boss!", "Seafood? I sea you.", "May something fishy. Ako 'yon."] },
  caloocan: { name: "Caloocan", region: "north", near: "manila", bio: "Monumento ang meeting place since birth.", flag: "\"Sa Monumento tayo magkita.\" Saan banda? \"Basta.\"", says: ["Nasa Monumento na 'ko. Saan ka?", "Umikot ka na sa rotonda? Isa pa.", "May kapatid ako sa north. Mahabang kuwento."] },
  qc: { name: "Quezon City", region: "north", site: "Quezon City", bio: "Hindi city. Lifestyle. Halos bansa na.", flag: "\"QC lang\" is not an address.", says: ["Saan sa QC? Yes.", "Maginhawa ba o Tomas Morato? Both.", "Ang laki ko, may sarili akong north and south."] },
  manila: { name: "Manila", region: "north", site: "Manila", bio: "Binondo, Quiapo, U-Belt. The original main character.", flag: "Food crawl daw. Naging pilgrimage.", says: ["Siopao muna bago seryosong usapan.", "Matanda na 'ko. Respeto naman.", "U-Belt survivor since freshman year."] },
  sanjuan: { name: "San Juan", region: "north", site: "San Juan", bio: "Small but terrible. Sa tawaran, lalo na.", flag: "\"Dadaan lang sa Greenhills.\" Apat na oras.", says: ["Last price na 'yan, ma'am.", "Tuwing June, basa kayong lahat.", "Travel size, full price."] },
  mandaluyong: { name: "Mandaluyong", region: "north", near: "sanjuan", bio: "Nasa gitna ng lahat, pati ng traffic.", flag: "Pumasok sa mall para sa CR. Lumabas na may sofa.", says: ["Shang, Mega, o Podium? Magkikita rin tayo sa EDSA.", "Shaw ako. Shaw ka rin ba?", "Saan ka nag-park? Good luck."] },
  marikina: { name: "Marikina", region: "east", near: "qc", bio: "Malinis, disente, maganda ang sapatos.", flag: "Titingnan muna ang sapatos mo bago mukha.", says: ["Bawal magkalat. Seryoso ako.", "Ano'ng size mo?", "Sole mate kita."] },
  pasig: { name: "Pasig", region: "east", site: "Pasig", bio: "Corporate sa Ortigas, chill sa Kapitolyo.", flag: "\"Sa Ortigas ako.\" Which Ortigas? Tatlong city 'yon.", says: ["Kapitolyo food trip? G.", "Per my last email, gutom na 'ko.", "May ferry ako. Flex ko lang."] },
  makati: { name: "Makati", region: "central", site: "Makati", bio: "CBD by day, Poblacion by night. Never sleeps, laging pagod.", flag: "\"Quick drinks lang\" sa Pobla. Umuwing may araw na.", says: ["Let's circle back over dinner.", "One drink lang. Per bar.", "OOO: out of oras."] },
  bgc: { name: "BGC", region: "central", site: "BGC", bio: "Hindi raw siya Taguig. Taguig siya.", flag: "Bawal tumawid kahit walang kotse.", says: ["Naka-activewear ako. Hindi ako nag-exercise.", "Iced latte is a personality.", "Tumawid ka sa tamang tawiran, please."] },
  taguig: { name: "Taguig", region: "central", near: "bgc", bio: "Magulang ni BGC. Hindi laging ipinapakilala.", flag: "Mahilig magpaalala na anak niya si BGC.", says: ["Anak ko 'yang si BGC!", "May lake view ako. Ikaw?", "Dumalaw ka naman, BGC."] },
  pateros: { name: "Pateros", region: "central", near: "bgc", bio: "Ang nag-iisang munisipyo. Small egg, big energy.", flag: "Nakaka-offend daw kapag tinawag mong city.", says: ["Hoy, nandito ako! Dito! Sa baba!", "Balut? Huwag mong tingnan. Higop lang.", "Blink and you'll miss me."] },
  "manila-s": { name: "Lower Manila", region: "central", site: "Manila", bio: "Intramuros, Ermita, Malate. Sunset ang love language.", flag: "Dalawang tao, isang sunset, limampung selfie.", says: ["Sunset tayo, tapos usap.", "Kalesa muna, feelings later.", "Tito nights in Malate? Classic."] },
  pasay: { name: "Pasay", region: "central", site: "Pasay", bio: "MOA, concert, at lahat ng maleta ng kamag-anak mo.", flag: "\"Sa MOA tayo.\" Saan sa MOA? \"Sa globe.\"", says: ["Nasa globe na 'ko. Kanina pa.", "Concert o airport? Parehong mahaba ang pila.", "Terminal 3 ka? Terminal 1 'yan, beh."] },
  paranaque: { name: "Parañaque", region: "south", site: "Parañaque", bio: "BF Homes: papasok ka sa dinner, lalabas ka next week.", flag: "Lahat ng kanto sa BF, magkakamukha.", says: ["Aguirre lang, promise.", "Naligaw ka sa BF? Welcome home.", "Ingay ng eroplano? Ano'ng eroplano? ANO?"] },
  laspinas: { name: "Las Piñas", region: "south", site: "Las Piñas", bio: "May organ na bamboo at pasensyang bakal.", flag: "\"Malapit na 'ko.\" Nasa Alabang-Zapote pa.", says: ["Isang kanta na lang, nandiyan na 'ko.", "Bamboo organ solo! Tenen!", "South din kami! Isama n'yo kami!"] },
  muntinlupa: { name: "Muntinlupa", region: "south", site: "Alabang", bio: "Alabang to its friends. Tito sa umaga, wine sa gabi.", flag: "Ayaw lumabas ng South. \"May ATC naman.\"", says: ["Bakit pa aakyat ng Makati?", "Molito tayo. Dala ko si doggo.", "Isang Skyway lang, nandiyan na 'ko."] },
};
// The places around the metro, plus the sun.
const OUTSIDE = {
  bulacan: ["Bulacan", "Lampas ka na. Pero may chicharon, so okay lang."],
  rizal: ["Rizal", "Overlooking ang view. Overthinking ang pasahero."],
  cavite: ["Cavite", "\"Taga-Manila ako.\" Sir, Imus po 'yan."],
  laguna: ["Laguna", "Buko pie muna. Saka na ang plano."],
  araw: ["Manila Bay sunset", "Naka-shades ako kasi ang init ko."],
};
