// The restaurants and bars. Edit this file to add, remove or correct a place.
//
// RESTAURANTS
//
// location: "Makati", "BGC", "Alabang" or "Quezon City"
// budget:   1 = under ₱500, 2 = ₱500 to ₱1,000, 3 = over ₱1,000 (per person, estimates)
//           The guides give no peso amounts for a full dinner. Burger places are set to 2 to be safe.
// price:    optional, 4 for Michelin's top price level, shown as ₱₱₱₱
// who:      any of "Solo", "Group", "Couple"            (first guesses, correct these)
// choice:   "Filipino", "Japanese", "Other Asian" or "Western"
// cuisine:  the words shown on the result
// vibe:     any of "Date night", "Client meeting", "Night out"; [] if none fits (first guesses)
// near:     optional neighbourhood, so dinner and the bar can be matched more closely
// address:  used for the map links
// guide:    the list the place came from; leave it out for your own picks
// closed:   optional, days the place is listed as closed
// photo:    optional, a picture you may use, such as "photos/ember.jpg"; without one, a drawing is shown
// credit:   optional, the line under the photo, such as "Photo: Ember"
//
// BARS use the same location, who, vibe, near, address and guide fields, plus "style" for the
// words shown. No bar prices were found, so the budget question covers dinner only.
//
// Sources, read 30 December 2026: Michelin Guide Philippines, Tatler Best Bars Philippines 2026,
// and Zoy To The World's Metro Manila burger guide.

const RESTAURANTS = [
  // Makati
  { name: "Ember", location: "Makati", budget: 3, who: ["Group", "Couple"], choice: "Western", cuisine: "European contemporary", vibe: ["Date night", "Client meeting"], near: "Ayala Center", address: "Greenbelt 3, 3 Greenbelt Drive", guide: "Michelin Selected" },
  { name: "The Test Kitchen", location: "Makati", budget: 3, who: ["Group", "Couple"], choice: "Western", cuisine: "European", vibe: ["Date night", "Client meeting"], near: "Rockwell", address: "One Rockwell East Tower, Rockwell Drive", guide: "Michelin Selected" },
  { name: "Old Manila", location: "Makati", budget: 3, price: 4, who: ["Group", "Couple"], choice: "Western", cuisine: "French", vibe: ["Date night", "Client meeting"], near: "Ayala Triangle", address: "The Peninsula Manila, Ayala and Makati Avenues", guide: "Michelin Selected" },
  { name: "Helm", location: "Makati", budget: 3, price: 4, who: ["Solo", "Couple"], choice: "Western", cuisine: "Creative tasting menu", vibe: ["Date night", "Client meeting"], near: "Ayala Triangle", address: "The Shops at Ayala Triangle Gardens, Makati Avenue", guide: "Michelin Two Stars" },
  { name: "Kása Palma", location: "Makati", budget: 3, price: 4, who: ["Solo", "Couple"], choice: "Filipino", cuisine: "Filipino tasting menu", vibe: ["Date night"], near: "Poblacion", address: "6042 R. Palma, Poblacion", guide: "Michelin One Star" },
  { name: "FLOW", location: "Makati", budget: 3, price: 4, who: ["Group", "Couple"], choice: "Western", cuisine: "Creative", vibe: ["Date night", "Client meeting"], near: "Chino Roces", address: "Green Sun Hotel, 2285 Chino Roces Avenue", guide: "Michelin One Star" },
  { name: "Toyo Eatery", location: "Makati", budget: 3, price: 4, who: ["Group", "Couple"], choice: "Filipino", cuisine: "Filipino", vibe: ["Date night", "Client meeting"], near: "Chino Roces", address: "Karrivin Plaza, 2316 Chino Roces Avenue Extension", guide: "Michelin One Star" },
  { name: "Celera", location: "Makati", budget: 3, price: 4, who: ["Group", "Couple"], choice: "Other Asian", cuisine: "Asian contemporary", vibe: ["Date night", "Night out"], address: "Comuna, 238 Pablo Ocampo Senior Extension", guide: "Michelin One Star" },
  { name: "Inatô", location: "Makati", budget: 3, who: ["Solo", "Couple"], choice: "Filipino", cuisine: "Filipino", vibe: ["Date night"], near: "Chino Roces", address: "Karrivin Plaza, 2316 Chino Roces Avenue Extension", guide: "Michelin One Star" },
  { name: "Hapag", location: "Makati", budget: 3, price: 4, who: ["Group", "Couple"], choice: "Filipino", cuisine: "Filipino", vibe: ["Date night", "Client meeting"], near: "Rockwell", address: "The Balmori Suites, Hidalgo Drive, Rockwell Center", guide: "Michelin One Star" },
  { name: "Pilya's Kitchen", location: "Makati", budget: 2, who: ["Solo", "Group"], choice: "Other Asian", cuisine: "Chinese-style noodles", vibe: ["Night out"], near: "Rockwell", address: "The Grid Food Market, Power Plant Mall", guide: "Michelin Bib Gourmand" },
  { name: "The Underbelly", location: "Makati", budget: 2, who: ["Solo", "Group"], choice: "Japanese", cuisine: "Ramen", vibe: ["Night out"], near: "Chino Roces", address: "Karrivin Plaza, 2316 Chino Roces Avenue Extension", guide: "Michelin Bib Gourmand" },
  { name: "Sarsa", location: "Makati", budget: 2, who: ["Group"], choice: "Filipino", cuisine: "Filipino", vibe: ["Client meeting"], near: "Legazpi Village", address: "109 Rada, Legazpi Village", guide: "Michelin Bib Gourmand" },
  { name: "La Pita (Poblacion)", location: "Makati", budget: 2, who: ["Group", "Couple"], choice: "Western", cuisine: "Middle Eastern", vibe: ["Date night", "Night out"], near: "Poblacion", address: "5652 Don Pedro, Poblacion", guide: "Michelin Bib Gourmand", closed: "Mondays" },
  { name: "Lampara", location: "Makati", budget: 2, who: ["Group", "Couple"], choice: "Filipino", cuisine: "Filipino", vibe: ["Date night", "Night out"], near: "Poblacion", address: "5883 Enriquez Street, Poblacion", guide: "Michelin Bib Gourmand" },
  { name: "C.H.E. Bacolod Chicken House Express", location: "Makati", budget: 1, who: ["Solo", "Group"], choice: "Filipino", cuisine: "Barbecue", vibe: [], near: "Chino Roces", address: "Savana Market, Metropolitan Avenue, Chino Roces Avenue", guide: "Michelin Bib Gourmand" },
  { name: "Taquería Franco", location: "Makati", budget: 2, who: ["Solo", "Group"], choice: "Western", cuisine: "Mexican", vibe: ["Night out"], near: "Salcedo Village", address: "LPL Center, L.P. Leviste Street, Salcedo Village", guide: "Michelin Bib Gourmand" },
  { name: "Manam at the Triangle", location: "Makati", budget: 2, who: ["Group"], choice: "Filipino", cuisine: "Filipino", vibe: ["Client meeting"], near: "Ayala Triangle", address: "Restaurant Arcade, Ayala Triangle Walkways", guide: "Michelin Bib Gourmand" },
  { name: "Txanton", location: "Makati", budget: 3, price: 4, who: ["Group", "Couple"], choice: "Western", cuisine: "Spanish", vibe: ["Date night", "Client meeting"], near: "Chino Roces", address: "Alegria Alta Building, 2294 Chino Roces Avenue Extension", guide: "Michelin Selected" },
  { name: "Aurora", location: "Makati", budget: 3, who: ["Group", "Couple"], choice: "Other Asian", cuisine: "Asian", vibe: ["Date night", "Client meeting"], address: "Pacific Star Building, Sen. Gil Puyat Avenue corner Makati Avenue", guide: "Michelin Selected" },
  { name: "Ramen Ron (Makati)", location: "Makati", budget: 2, who: ["Solo", "Group"], choice: "Japanese", cuisine: "Ramen", vibe: [], near: "Rockwell", address: "Edades Tower Rockwell, Amorsolo Drive", guide: "Michelin Selected" },
  { name: "Benjarong", location: "Makati", budget: 2, who: ["Group", "Couple"], choice: "Other Asian", cuisine: "Thai", vibe: ["Date night", "Client meeting"], near: "Ayala Center", address: "Dusit Thani Makati, Ayala Centre", guide: "Michelin Selected" },
  { name: "Fresca Trattoria", location: "Makati", budget: 3, who: ["Group", "Couple"], choice: "Western", cuisine: "Italian contemporary", vibe: ["Date night", "Client meeting"], near: "Legazpi Village", address: "The Grand Midori, Bolanos, Legazpi Village", guide: "Michelin Selected" },
  { name: "Oak & Smoke", location: "Makati", budget: 3, who: ["Group", "Couple"], choice: "Western", cuisine: "Meats and grills", vibe: ["Client meeting", "Night out"], near: "Salcedo Village", address: "Pacquiao Mansion, 324 H.V. Dela Costa", guide: "Michelin Selected" },
  { name: "Hálong", location: "Makati", budget: 2, who: ["Group", "Couple"], choice: "Other Asian", cuisine: "Creative, Asian and Latin American", vibe: ["Date night", "Night out"], near: "Salcedo Village", address: "First Midland Condominium Building, 109 Gamboa", guide: "Michelin Selected" },
  { name: "Your Local", location: "Makati", budget: 2, who: ["Group", "Couple"], choice: "Other Asian", cuisine: "Asian contemporary", vibe: ["Date night", "Night out"], near: "Legazpi Village", address: "106 Esteban, Legazpi Village", guide: "Michelin Selected" },
  { name: "Automat", location: "Makati", budget: 3, who: ["Group", "Couple"], choice: "Filipino", cuisine: "Filipino", vibe: ["Date night", "Night out"], near: "Chino Roces", address: "Karrivin Plaza, 2316 Chino Roces Avenue Extension", guide: "Michelin Selected" },
  { name: "12/10", location: "Makati", budget: 3, who: ["Group", "Couple"], choice: "Japanese", cuisine: "Japanese contemporary", vibe: ["Date night", "Night out"], near: "Rockwell", address: "8 Rockwell, Lopez Drive, Rockwell Center", guide: "Michelin Selected" },
  { name: "Cirkulo", location: "Makati", budget: 2, who: ["Group", "Couple"], choice: "Western", cuisine: "Spanish", vibe: ["Date night", "Client meeting"], address: "Milky Way Building, 900 Arnaiz Avenue corner Paseo de Roxas", guide: "Michelin Selected" },
  { name: "Goxo", location: "Makati", budget: 3, who: ["Solo", "Couple"], choice: "Western", cuisine: "Basque", vibe: ["Date night"], near: "Salcedo Village", address: "V Corporate Centre, L.P. Leviste Street, Salcedo Village", guide: "Michelin Selected" },
  { name: "Metiz", location: "Makati", budget: 3, who: ["Group", "Couple"], choice: "Filipino", cuisine: "Filipino", vibe: ["Date night", "Night out"], near: "Chino Roces", address: "Karrivin Plaza, 2316 Chino Roces Avenue Extension", guide: "Michelin Selected" },
  { name: "Kodawari (Salcedo)", location: "Makati", budget: 2, who: ["Solo", "Group"], choice: "Other Asian", cuisine: "Asian", vibe: ["Night out"], near: "Salcedo Village", address: "Adamson Centre, 121 L.P. Leviste Street, Salcedo Village", guide: "Michelin Selected" },
  { name: "Blackbird", location: "Makati", budget: 3, who: ["Group", "Couple"], choice: "Western", cuisine: "International", vibe: ["Date night", "Client meeting"], near: "Ayala Triangle", address: "Nielson Tower, Ayala Triangle, Makati Avenue", guide: "Michelin Selected" },
  { name: "Ayà", location: "Makati", budget: 3, who: ["Group", "Couple"], choice: "Filipino", cuisine: "Filipino", vibe: ["Date night", "Client meeting"], near: "Rockwell", address: "The Balmori Suites, Hidalgo Drive, Rockwell Center", guide: "Michelin Selected" },
  { name: "Kong", location: "Makati", budget: 2, who: ["Solo", "Group"], choice: "Other Asian", cuisine: "Asian", vibe: ["Night out"], near: "Ayala Triangle", address: "Ayala Triangle Gardens, Paseo de Roxas corner Makati Avenue", guide: "Michelin Selected" },
  { name: "Aida's Chicken", location: "Makati", budget: 1, who: ["Solo", "Group"], choice: "Filipino", cuisine: "Filipino", vibe: [], near: "Little Tokyo", address: "Makati Cinema Square, 2130 Chino Roces Avenue", guide: "Michelin Selected" },
  { name: "People's Palace", location: "Makati", budget: 2, who: ["Group", "Couple"], choice: "Other Asian", cuisine: "Thai", vibe: ["Date night", "Client meeting"], near: "Ayala Center", address: "Greenbelt 3, Esperanza Street", guide: "Michelin Selected" },
  { name: "Sala", location: "Makati", budget: 3, price: 4, who: ["Group", "Couple"], choice: "Western", cuisine: "European", vibe: ["Date night", "Client meeting"], near: "Ayala Center", address: "L.V. Locsin Building, 6752 Ayala Avenue", guide: "Michelin Selected" },
  { name: "Carmelo's Steakhouse", location: "Makati", budget: 3, price: 4, who: ["Group", "Couple"], choice: "Western", cuisine: "Steakhouse", vibe: ["Date night", "Client meeting"], near: "Rockwell", address: "The Proscenium Retail Row, Rockwell Center", guide: "Michelin Selected" },
  { name: "Tandem", location: "Makati", budget: 3, who: ["Solo", "Couple"], choice: "Western", cuisine: "Contemporary", vibe: ["Date night"], near: "Legazpi Village", address: "Greenbelt Hamilton, 151 Legazpi Street, Legazpi Village", guide: "Michelin Selected" },
  { name: "Bombvinos Bodega", location: "Makati", budget: 2, who: ["Group", "Couple"], choice: "Filipino", cuisine: "Filipino", vibe: ["Date night", "Night out"], address: "Zone Sports Center, 7224 Malugay Street, Bel-Air", guide: "Michelin Selected" },
  { name: "Idalia", location: "Makati", budget: 2, who: ["Group", "Couple"], choice: "Western", cuisine: "Modern cuisine", vibe: ["Date night", "Client meeting"], near: "Salcedo Village", address: "112 Valero, Salcedo Village", guide: "Michelin Selected" },
  { name: "Offbeat", location: "Makati", budget: 2, who: ["Group", "Couple"], choice: "Filipino", cuisine: "Filipino", vibe: ["Date night", "Night out"], near: "Ayala Triangle", address: "The Shops at Ayala Triangle Gardens, Makati Avenue", guide: "Michelin Selected" },
  { name: "Umu", location: "Makati", budget: 3, who: ["Solo", "Group", "Couple"], choice: "Japanese", cuisine: "Japanese", vibe: ["Date night", "Client meeting"], near: "Ayala Center", address: "Dusit Thani Makati, Ayala Centre", guide: "Michelin Selected", closed: "Mondays" },
  { name: "Chie Chie's Pancit Batil Patung", location: "Makati", budget: 1, who: ["Solo", "Group"], choice: "Filipino", cuisine: "Pancit batil patung", vibe: [], address: "1827 Dian Street", guide: "Michelin Selected" },
  { name: "Super Uncle Claypot (Makati)", location: "Makati", budget: 2, who: ["Group"], choice: "Other Asian", cuisine: "Cantonese", vibe: ["Night out"], near: "Poblacion", address: "5887 Enriquez Street, Poblacion", guide: "Michelin Selected" },
  { name: "Pablo", location: "Makati", budget: 2, who: ["Group", "Couple"], choice: "Western", cuisine: "Spanish", vibe: ["Date night", "Night out"], near: "Salcedo Village", address: "The Picasso, 119 L.P. Leviste Street, Salcedo Village", guide: "Michelin Selected" },
  { name: "Tadhanà", location: "Makati", budget: 3, price: 4, who: ["Group", "Couple"], choice: "Filipino", cuisine: "Filipino tasting menu", vibe: ["Date night"], near: "Jupiter Street", address: "389 Levanto Building, Jupiter Street, Bel-Air", guide: "Michelin Selected" },
  { name: "Papillon", location: "Makati", budget: 2, who: ["Group", "Couple"], choice: "Other Asian", cuisine: "Asian", vibe: ["Date night", "Night out"], near: "Salcedo Village", address: "Frabelle Corporate Plaza, 129 Tordesillas Street, Salcedo Village", guide: "Michelin Selected" },
  { name: "Scratch (Poblacion)", location: "Makati", budget: 2, who: ["Solo", "Group"], choice: "Western", cuisine: "Burgers", vibe: ["Night out"], near: "Poblacion", address: "5666 Don Pedro, Poblacion", guide: "Zoy To The World burger guide" },
  { name: "TA-KA MNL", location: "Makati", budget: 2, who: ["Solo", "Group"], choice: "Western", cuisine: "Burgers and fried chicken", vibe: ["Night out"], near: "Poblacion", address: "5675 Dona Carmen Street, Poblacion", guide: "Zoy To The World burger guide", closed: "Mondays" },
  { name: "Bun Run (Legazpi Village)", location: "Makati", budget: 2, who: ["Solo", "Group"], choice: "Western", cuisine: "Burgers", vibe: ["Night out"], near: "Legazpi Village", address: "Legazpi Village", guide: "Zoy To The World burger guide" },
  { name: "Hungry Homies (Makati)", location: "Makati", budget: 2, who: ["Solo", "Group"], choice: "Western", cuisine: "Burgers", vibe: ["Night out"], address: "Makati branch", guide: "Zoy To The World burger guide" },
  { name: "Love Burgers", location: "Makati", budget: 2, who: ["Solo", "Group"], choice: "Western", cuisine: "Burgers", vibe: [], address: "8 Mola Street, La Paz", guide: "Zoy To The World burger guide" },
  { name: "Sterv Burger", location: "Makati", budget: 2, who: ["Solo", "Group"], choice: "Western", cuisine: "Burgers", vibe: [], address: "The Zone Sports Complex, Malugay Street", guide: "Zoy To The World burger guide" },
  { name: "Sweet Ecstasy (Jupiter Street)", location: "Makati", budget: 2, who: ["Solo", "Group"], choice: "Western", cuisine: "Burgers", vibe: ["Night out"], near: "Jupiter Street", address: "Jupiter Street", guide: "Zoy To The World burger guide" },
  { name: "Shake Shack (Greenbelt)", location: "Makati", budget: 2, who: ["Solo", "Group"], choice: "Western", cuisine: "Burgers", vibe: ["Night out"], near: "Ayala Center", address: "Greenbelt", guide: "Zoy To The World burger guide" },
  { name: "Bored and Hungry (Power Plant Mall)", location: "Makati", budget: 2, who: ["Solo", "Group"], choice: "Western", cuisine: "Burgers", vibe: ["Night out"], near: "Rockwell", address: "Power Plant Mall, Rockwell", guide: "Zoy To The World burger guide" },

  // BGC
  { name: "COCHI", location: "BGC", budget: 2, who: ["Group", "Couple"], choice: "Filipino", cuisine: "Filipino", vibe: ["Date night", "Client meeting"], near: "High Street", address: "Verve Residences Tower 2, 27th Street corner 9th Avenue", guide: "Michelin Bib Gourmand" },
  { name: "Em Hà Nội", location: "BGC", budget: 2, who: ["Solo", "Group"], choice: "Other Asian", cuisine: "Vietnamese", vibe: [], address: "F1 Hotel, 32nd Street corner Lane A", guide: "Michelin Bib Gourmand" },
  { name: "Brick Corner", location: "BGC", budget: 2, who: ["Group"], choice: "Other Asian", cuisine: "Indian", vibe: ["Client meeting"], near: "Forbestown", address: "151 Forbeswood Heights, Forbestown Road", guide: "Michelin Bib Gourmand" },
  { name: "Los Tacos", location: "BGC", budget: 2, who: ["Solo", "Group"], choice: "Western", cuisine: "Mexican", vibe: ["Night out"], near: "Uptown", address: "One Uptown Residences, 36th Street", guide: "Michelin Bib Gourmand" },
  { name: "Bolero", location: "BGC", budget: 2, who: ["Group", "Couple"], choice: "Western", cuisine: "Spanish", vibe: ["Date night", "Night out"], near: "High Street", address: "Verve Residences Tower 2, High Street South", guide: "Michelin Bib Gourmand" },
  { name: "Canton Road", location: "BGC", budget: 3, who: ["Group", "Couple"], choice: "Other Asian", cuisine: "Chinese", vibe: ["Date night", "Client meeting"], near: "Shangri-La The Fort", address: "Shangri-La The Fort, 30th Street corner 5th Avenue", guide: "Michelin Selected" },
  { name: "Terraza Martinez", location: "BGC", budget: 3, who: ["Group", "Couple"], choice: "Western", cuisine: "Spanish", vibe: ["Date night", "Client meeting"], near: "Shangri-La The Fort", address: "Shangri-La The Fort, 30th Street corner 5th Avenue", guide: "Michelin Selected" },
  { name: "Uma Nota", location: "BGC", budget: 3, who: ["Group", "Couple"], choice: "Japanese", cuisine: "Japanese contemporary", vibe: ["Date night", "Night out"], near: "Shangri-La The Fort", address: "Shangri-La The Fort, 30th Street corner 5th Avenue", guide: "Michelin Selected" },
  { name: "Taupe", location: "BGC", budget: 3, price: 4, who: ["Group", "Couple"], choice: "Western", cuisine: "Contemporary", vibe: ["Date night", "Client meeting"], address: "The Maridien Tower 2, 26th Street", guide: "Michelin Selected" },
  { name: "Gallery by Chele", location: "BGC", budget: 3, price: 4, who: ["Group", "Couple"], choice: "Western", cuisine: "Creative", vibe: ["Date night", "Client meeting"], address: "Clipp Center, 11th Avenue corner 39th Street", guide: "Michelin One Star" },
  { name: "Kei", location: "BGC", budget: 2, who: ["Solo", "Group"], choice: "Japanese", cuisine: "Japanese", vibe: ["Night out"], near: "High Street", address: "Verve Residences Tower 1, 26th Street corner 7th Avenue", guide: "Michelin Selected", closed: "Mondays" },
  { name: "Lore", location: "BGC", budget: 2, who: ["Group", "Couple"], choice: "Filipino", cuisine: "Filipino", vibe: ["Client meeting"], near: "High Street", address: "One Bonifacio High Street Mall, 3rd Avenue", guide: "Michelin Selected" },
  { name: "Steak & Frice", location: "BGC", budget: 3, who: ["Group", "Couple"], choice: "Western", cuisine: "Steakhouse", vibe: ["Client meeting", "Night out"], near: "High Street", address: "Central Square, 5th Avenue corner 30th Street", guide: "Michelin Selected" },
  { name: "Liyab", location: "BGC", budget: 3, price: 4, who: ["Group", "Couple"], choice: "Filipino", cuisine: "Filipino", vibe: ["Date night", "Client meeting"], near: "High Street", address: "W Highstreet roof deck, 28th Street corner 11th Avenue", guide: "Michelin Selected" },
  { name: "Locavore (Taguig)", location: "BGC", budget: 2, who: ["Group", "Couple"], choice: "Filipino", cuisine: "Filipino", vibe: ["Client meeting", "Night out"], near: "Forbestown", address: "Forbes Town Center, Burgos Circle", guide: "Michelin Selected" },
  { name: "Origine", location: "BGC", budget: 2, who: ["Group", "Couple"], choice: "Western", cuisine: "Spanish", vibe: ["Date night", "Client meeting"], address: "Brittany Hotel, 6 McKinley Parkway", guide: "Michelin Selected" },
  { name: "Mamacita (Taguig)", location: "BGC", budget: 2, who: ["Group", "Couple"], choice: "Western", cuisine: "Mexican", vibe: ["Night out"], near: "Forbestown", address: "Forbestown Road", guide: "Michelin Selected" },
  { name: "Makanai", location: "BGC", budget: 2, who: ["Group", "Couple"], choice: "Japanese", cuisine: "Creative Japanese", vibe: ["Date night", "Night out"], near: "High Street", address: "West Gallery Place, 9th Avenue corner 28th Street", guide: "Michelin Selected" },
  { name: "Iai", location: "BGC", budget: 3, price: 4, who: ["Solo", "Couple"], choice: "Japanese", cuisine: "Japanese contemporary", vibe: ["Date night", "Client meeting"], address: "The Montane, 8th Avenue corner 35th Street", guide: "Michelin Selected" },
  { name: "Abé (Taguig)", location: "BGC", budget: 2, who: ["Group"], choice: "Filipino", cuisine: "Filipino", vibe: ["Client meeting"], near: "High Street", address: "Serendra, 11th Avenue", guide: "Michelin Selected" },
  { name: "Greenlight Burgers by Alvin Cailan", location: "BGC", budget: 2, who: ["Solo", "Group"], choice: "Western", cuisine: "Burgers", vibe: ["Night out"], near: "High Street", address: "West Gallery Place, 9th Avenue", guide: "Zoy To The World burger guide" },
  { name: "Scratch (BGC)", location: "BGC", budget: 2, who: ["Solo", "Group"], choice: "Western", cuisine: "Burgers", vibe: ["Night out"], address: "4th Avenue", guide: "Zoy To The World burger guide" },
  { name: "Shake Shack (Central Square)", location: "BGC", budget: 2, who: ["Solo", "Group"], choice: "Western", cuisine: "Burgers", vibe: ["Night out"], near: "High Street", address: "Central Square, Bonifacio High Street", guide: "Zoy To The World burger guide" },

  // Alabang
  { name: "Butcher Boy", location: "Alabang", budget: 2, who: ["Group"], choice: "Other Asian", cuisine: "Asian", vibe: ["Client meeting", "Night out"], address: "Alabang West Parade, Daang Hari Road, Las Piñas", guide: "Michelin Bib Gourmand" },
  { name: "Siklab, Festival Mall", location: "Alabang", budget: 2, who: ["Group"], choice: "Filipino", cuisine: "Filipino", vibe: ["Client meeting", "Night out"], address: "Festival Mall" },
  { name: "Ramen Yushoken, Molito", location: "Alabang", budget: 2, who: ["Solo", "Group"], choice: "Japanese", cuisine: "Ramen", vibe: [], near: "Molito", address: "Molito Lifestyle Center" },
  { name: "Mendokoro Ramenba, Molito", location: "Alabang", budget: 2, who: ["Solo", "Couple"], choice: "Japanese", cuisine: "Ramen", vibe: ["Date night"], near: "Molito", address: "Molito Lifestyle Center" },
  { name: "CIBO, Alabang Town Center", location: "Alabang", budget: 2, who: ["Group", "Couple"], choice: "Western", cuisine: "Italian", vibe: ["Date night", "Client meeting"], near: "Alabang Town Center", address: "Alabang Town Center" },
  { name: "8 Cuts Burger Blends, Alabang Town Center", location: "Alabang", budget: 1, who: ["Solo", "Group"], choice: "Western", cuisine: "Burgers", vibe: ["Night out"], near: "Alabang Town Center", address: "Alabang Town Center" },
  { name: "Hungry Homies (Molito)", location: "Alabang", budget: 2, who: ["Solo", "Group"], choice: "Western", cuisine: "Burgers", vibe: ["Night out"], near: "Molito", address: "Molito Lifestyle Center", guide: "Zoy To The World burger guide" },
  { name: "Shake Shack (Alabang)", location: "Alabang", budget: 2, who: ["Solo", "Group"], choice: "Western", cuisine: "Burgers", vibe: ["Night out"], address: "Alabang branch", guide: "Zoy To The World burger guide" },

  // Quezon City
  { name: "Morning Sun Eatery", location: "Quezon City", budget: 1, who: ["Solo", "Group"], choice: "Filipino", cuisine: "Ilocano", vibe: [], address: "120 J.P. Rizal, Project 4", guide: "Michelin Bib Gourmand", closed: "Sundays" },
  { name: "Palm Grill (Diliman)", location: "Quezon City", budget: 2, who: ["Group"], choice: "Filipino", cuisine: "Southern Mindanao", vibe: ["Client meeting"], near: "Tomas Morato", address: "179 Tomas Morato Avenue", guide: "Michelin Bib Gourmand" },
  { name: "SOME THAI (Tomas Morato)", location: "Quezon City", budget: 2, who: ["Group", "Couple"], choice: "Other Asian", cuisine: "Thai", vibe: ["Date night", "Night out"], near: "Tomas Morato", address: "195 Tomas Morato, Scout Fuentebella Street", guide: "Michelin Bib Gourmand" },
  { name: "Fong Wei Wu", location: "Quezon City", budget: 1, who: ["Group"], choice: "Other Asian", cuisine: "Taiwanese", vibe: [], address: "82 Banawe Street corner Samat Street", guide: "Michelin Selected", closed: "Wednesdays" },
  { name: "Deo Gracias", location: "Quezon City", budget: 2, who: ["Group", "Couple"], choice: "Western", cuisine: "Spanish", vibe: ["Date night", "Client meeting"], address: "12 11th Jamboree Street", guide: "Michelin Selected" },
  { name: "Flipside Burgers", location: "Quezon City", budget: 2, who: ["Solo", "Group"], choice: "Western", cuisine: "Burgers", vibe: ["Night out"], address: "Gyud Food Market, UP Diliman", guide: "Zoy To The World burger guide" },
  { name: "Hackensack 1950s Diner", location: "Quezon City", budget: 2, who: ["Solo", "Group"], choice: "Western", cuisine: "Burgers", vibe: ["Night out"], address: "Devour Food Hub", guide: "Zoy To The World burger guide" },
  { name: "POPS Beyond Better Burgers", location: "Quezon City", budget: 2, who: ["Solo", "Group"], choice: "Western", cuisine: "Burgers", vibe: [], address: "Petron Square, Katipunan Avenue", guide: "Zoy To The World burger guide" },
  { name: "Bored and Hungry (Robinsons Magnolia)", location: "Quezon City", budget: 2, who: ["Solo", "Group"], choice: "Western", cuisine: "Burgers", vibe: ["Night out"], address: "Robinsons Magnolia", guide: "Zoy To The World burger guide" },
  { name: "Shake Shack (SM North EDSA)", location: "Quezon City", budget: 2, who: ["Solo", "Group"], choice: "Western", cuisine: "Burgers", vibe: ["Night out"], address: "SM North EDSA", guide: "Zoy To The World burger guide" },
];

const BARS = [
  { name: "Big Fuzz", location: "Makati", style: "Vinyl and cocktails", who: ["Solo", "Group", "Couple"], vibe: ["Date night", "Night out"], near: "Little Tokyo", address: "Creekside Building, Amorsolo corner V.A. Rufino Streets", guide: "Tatler Best Bars 2026" },
  { name: "Fat Cat", location: "Makati", style: "Small, warm cocktail bar", who: ["Solo", "Group", "Couple"], vibe: ["Date night"], near: "Little Tokyo", address: "Makati Central Square, Amorsolo Street", guide: "Tatler Best Bars 2026" },
  { name: "Run Rabbit Run", location: "Makati", style: "Creative cocktails", who: ["Group", "Couple"], vibe: ["Date night", "Night out"], near: "Poblacion", address: "Six Axis Center, 4347 B. Valdez Street, Poblacion", guide: "Tatler Best Bars 2026" },
  { name: "The Spirits Library", location: "Makati", style: "Cocktails and playful music", who: ["Group", "Couple"], vibe: ["Date night", "Night out"], near: "Poblacion", address: "4963 Guerrero Street, Poblacion", guide: "Tatler Best Bars 2026" },
  { name: "Good Morning Wines", location: "Makati", style: "Japanese wine bar", who: ["Solo", "Couple"], vibe: ["Date night", "Client meeting"], near: "Salcedo Village", address: "Prince Tower, 14 Tordesillas Street, Salcedo Village", guide: "Tatler Best Bars 2026" },
  { name: "Blind Pig", location: "Makati", style: "Speakeasy", who: ["Solo", "Couple"], vibe: ["Date night", "Client meeting"], near: "Legazpi Village", address: "Windsor Tower, 163 Legazpi Street, Legazpi Village", guide: "Tatler Best Bars 2026" },
  { name: "The Grasshopper Bar", location: "Makati", style: "Ingredient-led cocktails", who: ["Solo", "Couple"], vibe: ["Date night", "Night out"], near: "Legazpi Village", address: "OPL Building, C. Palanca Street, Legazpi Village", guide: "Tatler Best Bars 2026" },
  { name: "Ito", location: "Makati", style: "Cocktail flights with Filipino ingredients", who: ["Solo", "Couple"], vibe: ["Date night", "Client meeting"], near: "Legazpi Village", address: "107 Aguirre Street, Legazpi Village", guide: "Tatler Best Bars 2026" },
  { name: "Problem Child", location: "Makati", style: "Bold, colour-driven cocktails", who: ["Group", "Couple"], vibe: ["Night out"], near: "Jupiter Street", address: "Executive Building, Jupiter Street", guide: "Tatler Best Bars 2026" },

  { name: "No Entry", location: "BGC", style: "Hidden speakeasy with live jazz", who: ["Group", "Couple"], vibe: ["Date night", "Night out"], near: "High Street", address: "One/Neo, 3rd Avenue corner 26th Street", guide: "Tatler Best Bars 2026" },
  { name: "The Back Room", location: "BGC", style: "1920s-style speakeasy", who: ["Group", "Couple"], vibe: ["Date night", "Client meeting"], near: "Shangri-La The Fort", address: "Shangri-La The Fort, 30th Street corner 5th Avenue", guide: "Tatler Best Bars 2026" },
  { name: "Lit", location: "BGC", style: "Whisky bar", who: ["Solo", "Group"], vibe: ["Client meeting"], near: "High Street", address: "Serendra", guide: "Tatler Best Bars 2026" },
  { name: "Southbank Café + Lounge", location: "BGC", style: "Melbourne-style lounge with DJs", who: ["Group"], vibe: ["Night out"], address: "World Plaza, 5th Avenue", guide: "Tatler Best Bars 2026" },
  { name: "Tipsy Pig, Forbestown Road", location: "BGC", style: "Gastropub", who: ["Solo", "Group"], vibe: ["Night out"], near: "Forbestown", address: "Forbestown Road" },

  { name: "Alibi Lounge Bar, Crimson Hotel", location: "Alabang", style: "Hidden Art Deco speakeasy", who: ["Solo", "Group", "Couple"], vibe: ["Date night", "Client meeting"], address: "Crimson Hotel" },
  { name: "Tipsy Pig, Westgate", location: "Alabang", style: "Gastropub", who: ["Solo", "Group"], vibe: ["Night out"], address: "Westgate" },

  { name: "ReCraft", location: "Quezon City", style: "Cocktail bar, with whisky upstairs", who: ["Solo", "Group", "Couple"], vibe: ["Date night", "Client meeting"], near: "Tomas Morato", address: "39 Scout Tobias, Laging Handa", guide: "Tatler Best Bars 2026" },
  { name: "Bar.Flora", location: "Quezon City", style: "Gin and tea cocktails", who: ["Solo", "Couple"], vibe: ["Date night"], near: "Tomas Morato", address: "49 Scout Rallos Street, Laging Handa", guide: "Tatler Best Bars 2026" },
  { name: "Wrong Door", location: "Quezon City", style: "Small, dim bar open until 3 AM", who: ["Solo", "Group", "Couple"], vibe: ["Night out"], near: "Tomas Morato", address: "Tomas Morato area" },
  { name: "Skybar", location: "Quezon City", style: "Rooftop bar on the 38th floor", who: ["Group", "Couple"], vibe: ["Date night", "Client meeting"], address: "Solaire Resort North, Vertis North", guide: "Tatler Best Bars 2026" },
];

// Places on the same lists that are outside the four areas. The site does not suggest these.
// To use one, add its area to the first question in app.js, then move it into the lists above
// with "who" and "vibe" filled in. An area needs at least one bar as well.
const OTHER_AREAS = [
  { name: "Juniper", location: "Mandaluyong", kind: "restaurant", price: 2, style: "Contemporary", guide: "Michelin Selected" },
  { name: "Osteria Antica", location: "Mandaluyong", kind: "restaurant", price: 2, style: "Italian contemporary", guide: "Michelin Selected" },
  { name: "Now Now", location: "Mandaluyong", kind: "restaurant", price: 2, style: "Contemporary", guide: "Michelin Selected" },
  { name: "Cantabria by Chele Gonzalez", location: "Mandaluyong", kind: "restaurant", price: 3, style: "Spanish", guide: "Michelin Selected" },
  { name: "Summer Palace", location: "Mandaluyong", kind: "restaurant", price: 3, style: "Chinese", guide: "Michelin Selected" },
  { name: "Blank Space", location: "Mandaluyong", kind: "bar", style: "Cocktail bar", guide: "Tatler Best Bars 2026" },
  { name: "Seva", location: "San Juan", kind: "restaurant", price: 3, style: "Contemporary", guide: "Michelin Selected" },
  { name: "717 Deli", location: "San Juan", kind: "restaurant", style: "Sandwiches and burgers", guide: "Zoy To The World burger guide" },
  { name: "Raion", location: "San Juan", kind: "bar", style: "Cocktail bar", guide: "Tatler Best Bars 2026" },
  { name: "Digámo", location: "Marikina", kind: "restaurant", price: 3, style: "Filipino", guide: "Michelin Selected" },
  { name: "Lola Helen", location: "Marikina", kind: "restaurant", price: 1, style: "Filipino", guide: "Michelin Selected" },
  { name: "Bar by East", location: "Marikina", kind: "bar", style: "Cocktail bar", guide: "Tatler Best Bars 2026" },
  { name: "Yamazato", location: "Pasay", kind: "restaurant", price: 3, style: "Japanese", guide: "Michelin Selected" },
  { name: "Man Ho", location: "Pasay", kind: "restaurant", price: 3, style: "Cantonese", guide: "Michelin Selected" },
  { name: "Cru Steakhouse", location: "Pasay", kind: "restaurant", price: 3, style: "Grills", guide: "Michelin Selected" },
  { name: "Gordon Ramsay Bar & Grill", location: "Pasay", kind: "restaurant", price: 4, style: "Meats and seafood", guide: "Michelin Selected" },
  { name: "China Blue", location: "Pasay", kind: "restaurant", price: 2, style: "Cantonese", guide: "Michelin Selected" },
  { name: "Linamnam", location: "Parañaque", kind: "restaurant", price: 4, style: "Filipino", guide: "Michelin One Star" },
  { name: "Kumba", location: "Parañaque", kind: "restaurant", price: 2, style: "Asian", guide: "Michelin Bib Gourmand" },
  { name: "Ginza Nagaoka", location: "Parañaque", kind: "restaurant", price: 4, style: "Sushi", guide: "Michelin Selected" },
  { name: "Haliya", location: "Parañaque", kind: "restaurant", price: 2, style: "Filipino", guide: "Michelin Selected" },
  { name: "Hackensack 1950s Diner (BF Homes)", location: "Parañaque", kind: "restaurant", style: "Burgers", guide: "Zoy To The World burger guide" },
  { name: "Azela (Manila)", location: "Manila", kind: "restaurant", price: 2, style: "Filipino", guide: "Michelin Bib Gourmand" },
  { name: "Cabel", location: "Manila", kind: "restaurant", price: 2, style: "Filipino", guide: "Michelin Bib Gourmand" },
  { name: "El Poco Cantina (Malate)", location: "Manila", kind: "restaurant", price: 1, style: "Mexican", guide: "Michelin Selected" },
  { name: "Burnt Diner", location: "Manila", kind: "restaurant", style: "Burgers", guide: "Zoy To The World burger guide" },
  { name: "Asador Alfonso", location: "Cavite", kind: "restaurant", price: 4, style: "Spanish contemporary", guide: "Michelin One Star" },
  { name: "Balay Dako", location: "Cavite", kind: "restaurant", price: 2, style: "Filipino", guide: "Michelin Bib Gourmand" },
  { name: "Bawai's Vietnamese Kitchen", location: "Cavite", kind: "restaurant", price: 2, style: "Vietnamese", guide: "Michelin Bib Gourmand" },
  { name: "Elaia by Cyma", location: "Cavite", kind: "restaurant", price: 2, style: "Mediterranean", guide: "Michelin Selected" },
  { name: "Antonio's", location: "Cavite", kind: "restaurant", price: 4, style: "European", guide: "Michelin Selected" },
  { name: "Apag Marangle", location: "Pampanga", kind: "restaurant", price: 2, style: "Filipino", guide: "Michelin Bib Gourmand" },
  { name: "Tito Boy", location: "Pampanga", kind: "restaurant", price: 2, style: "European", guide: "Michelin Bib Gourmand" },
  { name: "Mila's Tokwa't Baboy (San Andres)", location: "Pampanga", kind: "restaurant", price: 2, style: "Filipino", guide: "Michelin Selected" },
  { name: "Souq", location: "Pampanga", kind: "restaurant", price: 2, style: "Filipino", guide: "Michelin Selected" },
  { name: "Enye by Chele Gonzalez", location: "Cebu", kind: "restaurant", price: 3, style: "Spanish", guide: "Michelin Selected" },
  { name: "Kalipay!", location: "Cebu", kind: "restaurant", price: 2, style: "Filipino", guide: "Michelin Bib Gourmand" },
  { name: "Tatang's Lechon", location: "Cebu", kind: "restaurant", price: 1, style: "Filipino", guide: "Michelin Bib Gourmand" },
  { name: "Lasa", location: "Cebu", kind: "restaurant", price: 2, style: "Filipino", guide: "Michelin Bib Gourmand" },
  { name: "ATO-AH", location: "Cebu", kind: "restaurant", price: 2, style: "Filipino", guide: "Michelin Bib Gourmand" },
  { name: "Esmen", location: "Cebu", kind: "restaurant", price: 1, style: "Street food", guide: "Michelin Bib Gourmand" },
  { name: "Abaseria Deli & Cafe", location: "Cebu", kind: "restaurant", price: 2, style: "Filipino", guide: "Michelin Bib Gourmand" },
  { name: "The Pig & Palm", location: "Cebu", kind: "restaurant", price: 2, style: "European contemporary", guide: "Michelin Bib Gourmand" },
  { name: "COCO", location: "Cebu", kind: "restaurant", price: 2, style: "Asian", guide: "Michelin Selected" },
  { name: "Lantaw (Compostela)", location: "Cebu", kind: "restaurant", price: 1, style: "Filipino", guide: "Michelin Selected" },
  { name: "Sialo", location: "Cebu", kind: "restaurant", price: 4, style: "Filipino", guide: "Michelin Selected" },
  { name: "Abli", location: "Cebu", kind: "restaurant", price: 2, style: "Filipino", guide: "Michelin Selected" },
  { name: "Playa (Gov. M. Cuenco Avenue)", location: "Cebu", kind: "restaurant", price: 2, style: "Italian", guide: "Michelin Selected" },
  { name: "Marjo's Pochero", location: "Cebu", kind: "restaurant", price: 1, style: "Filipino", guide: "Michelin Selected" },
  { name: "Kumedor", location: "Cebu", kind: "restaurant", price: 1, style: "Filipino", guide: "Michelin Selected" },
  { name: "Cyria's Kandingan", location: "Cebu", kind: "restaurant", price: 1, style: "Filipino", guide: "Michelin Selected" },
  { name: "Kamakura", location: "Cebu", kind: "restaurant", price: 3, style: "Japanese", guide: "Michelin Selected" },
  { name: "Socarrat", location: "Cebu", kind: "restaurant", price: 2, style: "Spanish", guide: "Michelin Selected" },
  { name: "House of Lechon", location: "Cebu", kind: "restaurant", price: 1, style: "Filipino", guide: "Michelin Selected" },
  { name: "Oyster Bay", location: "Cebu", kind: "restaurant", price: 2, style: "Seafood", guide: "Michelin Selected" },
  { name: "Maya", location: "Cebu", kind: "restaurant", price: 2, style: "Mexican", guide: "Michelin Selected" },
  { name: "DIP", location: "Cebu", kind: "restaurant", price: 3, style: "Japanese", guide: "Michelin Selected" },
  { name: "Kokeek's Manokan", location: "Cebu", kind: "restaurant", price: 1, style: "Grills", guide: "Michelin Selected" },
  { name: "The Lost Unicorn", location: "Cebu", kind: "bar", style: "Korean-inspired cocktail bar", guide: "Tatler Best Bars 2026" },
];
