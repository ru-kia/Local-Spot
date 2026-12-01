/* =========================================================
   LocalSpot — data for Nairobi, Naivasha and Kiambu
   ---------------------------------------------------------
   • Venues are real places. Details were compiled from public
     travel and lifestyle sources, so please double-check hours,
     prices and contact details before you launch.
   • Opening hours, phone numbers and websites are left blank
     unless a source stated them. Fill them in as you verify.
   • Photos are generic stock images (Unsplash) used as
     placeholders. Swap in each venue's own photos when you can.
   • "popularity" is a hand-set ordering used for the
     "Most popular" sort and the home page. Replace it with real
     data later.
   • No reviews are pre-filled: ratings start empty and fill up
     as your users review places.
   ========================================================= */

const IMG = (id) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1000&q=70`;

const CATEGORIES = [
  { name: 'Restaurants',   icon: '🍽️' },
  { name: 'Cafés',         icon: '☕' },
  { name: 'Activities',    icon: '🎳' },
  { name: 'Outdoors',      icon: '🌳' },
  { name: 'Entertainment', icon: '🎬' },
  { name: 'Shopping',      icon: '🛍️' },
];

const LOCATIONS = ['Nairobi', 'Naivasha', 'Kiambu'];

/* Stock photo pools (swap for real photos any time) */
const POOLS = {
  restaurant: ['1517248135467-4c7edcad34c4', '1414235077428-338989a2e8c0', '1555396273-367ea4eb4db5', '1559339352-11d035aa65de', '1514933651103-005eec06c04b', '1504674900247-0877df9cc836'],
  bbq:        ['1544025162-d76694265947', '1555396273-367ea4eb4db5', '1504674900247-0877df9cc836'],
  cafe:       ['1554118811-1e0d58224f24', '1495474472287-4d71bcdd2085', '1521017432531-fbd92d768814'],
  nature:     ['1441974231531-c6227db76b6e', '1470071459604-3b5ec3a7fe05', '1501785888041-af3ef285b470'],
  water:      ['1432405972618-c60b0225b8f9', '1501785888041-af3ef285b470', '1470071459604-3b5ec3a7fe05'],
  safari:     ['1547721064-da6cfb341d50', '1516426122078-c23e76319801', '1470071459604-3b5ec3a7fe05'],
  fun:        ['1470229722913-7c0e2dbbafd3', '1492684223066-81342ee5ff30', '1489599849927-2ee91cede3ba'],
  shop:       ['1441986300917-64674bd600d8', '1472851294608-062f824d29cc', '1519677100203-a0e668c92439'],
};
const DEFAULT_POOL = {
  Restaurants: 'restaurant', 'Cafés': 'cafe', Activities: 'fun',
  Outdoors: 'nature', Entertainment: 'fun', Shopping: 'shop',
};

const HOURS_TBC = [['Opening hours', 'Please confirm with the venue']];

const RAW_PLACES = [
  /* ---------------- Featured mix (first three feed the home-page photo mosaic) ---------------- */
  {
    name: 'Carnivore Restaurant', category: 'Restaurants', location: 'Nairobi', pool: 'bbq',
    address: 'Lang’ata Road, Lang’ata',
    short: 'A famous Nairobi meat-lovers’ destination near the Lang’ata attractions.',
    description: 'A long-running Nairobi favourite on Lang’ata Road, known for its meat-focused dining and lively group meals. It sits close to GP Karting and other Lang’ata attractions, so it pairs well with a family day out. Check with the restaurant for current menus and bookings.',
    popularity: 97, addedAt: '2026-08-02',
  },
  {
    name: 'Strikez Bowling', category: 'Activities', location: 'Nairobi',
    address: 'First floor, Westgate Mall, Westlands',
    short: '10-lane bowling alley with pool tables, arcade games and a bar.',
    description: 'Strikez is a bowling and gaming spot on the first floor of Westgate Mall. It has a 10-lane bowling alley, pool tables, arcade games including foosball, a bar, and a dining area with TV screens for watching games. A popular pick for friends, office outings and birthdays.',
    popularity: 95, addedAt: '2026-09-14',
  },
  {
    name: 'Hell’s Gate National Park', category: 'Outdoors', location: 'Naivasha', pool: 'nature',
    address: 'About 5 km from Naivasha town',
    short: 'Walk or cycle among dramatic cliffs, rock towers and gorges.',
    description: 'One of Naivasha’s signature outdoor experiences, where you can explore on foot or by bike among towering cliffs, rock formations and gorges. The Olkaria Geothermal Spa is inside the park, making it easy to turn a day of exploring into a relaxing soak.',
    popularity: 96, addedAt: '2026-07-20',
  },

  /* ---------------- Nairobi: restaurants ---------------- */
  {
    name: 'Talisman', category: 'Restaurants', location: 'Nairobi',
    address: '320 Ngong Road, Karen',
    short: 'A high-end gastropub with leafy garden dining in Karen.',
    description: 'A well-loved Karen gastropub with garden seating and a stylish, relaxed feel. It is known for creative dishes, including a popular ginger teriyaki tofu, and is a go-to for long lunches and evening catch-ups.',
    popularity: 90, addedAt: '2026-09-02',
  },
  {
    name: 'Nyama Mama', category: 'Restaurants', location: 'Nairobi',
    address: 'Westlands',
    short: 'Modern Kenyan comfort food with a fun, colourful atmosphere.',
    description: 'A Nairobi restaurant celebrating Kenyan flavours with a contemporary twist. Expect local favourites served in a lively, colourful setting that suits both visitors and locals.',
    popularity: 88, addedAt: '2026-08-18',
  },
  {
    name: 'The River Café', category: 'Restaurants', location: 'Nairobi', pool: 'nature',
    address: 'Inside Karura Forest',
    short: 'Eat on a wooden deck in the middle of Karura Forest.',
    description: 'A café-restaurant set inside Karura Forest with a wooden deck and forest views. It has a varied menu with a vegetarian section, which makes it a natural stop after a walk, run or bike ride in the forest.',
    popularity: 86, addedAt: '2026-09-27',
  },
  {
    name: 'Boho Eatery', category: 'Restaurants', location: 'Nairobi',
    address: 'Karen, Nairobi',
    short: 'A mainly vegan eatery in a converted house with a big garden.',
    description: 'Housed in a converted home, Boho Eatery serves mainly vegan food with an outdoor bar, a patio and a large garden. A relaxed spot for plant-based meals and slow weekends.',
    popularity: 80, addedAt: '2026-10-05',
  },
  {
    name: 'Chowpaty Restaurant', category: 'Restaurants', location: 'Nairobi',
    address: 'Diamond Plaza, Parklands',
    short: 'Vegetarian Indian dishes, with many options vegan on request.',
    description: 'A Parklands favourite serving vegetarian dishes from the Indian subcontinent. Many dishes can be made vegan on request, and it is often named among Nairobi’s best vegetarian restaurants.',
    popularity: 78, addedAt: '2026-10-11',
  },
  {
    name: 'Bao Box', category: 'Restaurants', location: 'Nairobi',
    address: '8th floor, Pramukh Towers, Westlands',
    short: 'Kenya’s first board-game café, with city views and a simple menu.',
    description: 'A rooftop-feel hangout on the 8th floor of Pramukh Towers with views over the city. Order burgers, chips and drinks while you play from the board-game collection with friends.',
    popularity: 76, addedAt: '2026-10-19',
  },
  {
    name: 'Fonda NBO', category: 'Restaurants', location: 'Nairobi',
    address: 'Rosslyn Riviera Mall, Limuru Road',
    short: 'Laid-back Mexican bistro with inventive tacos and organic ingredients.',
    description: 'A relaxed Mexican bistro in Rosslyn Riviera Mall that focuses on locally sourced, organic ingredients. Tacos are the star, with creative fillings and a casual atmosphere.',
    popularity: 74, addedAt: '2026-10-24',
  },
  {
    name: 'Mama Rocks', category: 'Restaurants', location: 'Nairobi',
    address: 'Argwings Kodhek Road, Westlands',
    short: 'Gourmet burgers with an African twist, served from a food truck.',
    description: 'A food truck serving gourmet burgers with a distinctly African twist, plus salads and drinks. Great for a quick, satisfying bite in Westlands.',
    popularity: 72, addedAt: '2026-10-29',
  },

  /* ---------------- Nairobi: cafés ---------------- */
  {
    name: 'Tin Roof Cafe', category: 'Cafés', location: 'Nairobi',
    address: 'The Souk (Cannon House), Karen',
    short: 'An offbeat café with a bookstore, housewares and a jewellery shop inside.',
    description: 'A café with offbeat charm at The Souk in Karen, serving salads, sandwiches, wraps and smoothies. Browse the bookstore, housewares and jewellery on the way out.',
    popularity: 70, addedAt: '2026-09-09',
  },
  {
    name: 'Wasp & Sprout', category: 'Cafés', location: 'Nairobi',
    address: 'Old Loresho Shopping Centre, Loresho',
    short: 'A cosy café with handmade furniture and monthly open-mic nights.',
    description: 'A cosy neighbourhood café serving salads, sandwiches, snacks and cold brew. It features handmade furniture and hosts open-mic sessions each month.',
    popularity: 69, addedAt: '2026-09-21',
  },

  /* ---------------- Nairobi: activities ---------------- */
  {
    name: 'Village Market Entertainment Zone', category: 'Activities', location: 'Nairobi',
    address: 'Village Market, Gigiri',
    short: 'Bowling, racing simulators, trampolines, mini golf and VR.',
    description: 'An entertainment zone inside Village Market in Gigiri with bowling, virtual racing simulators, a trampoline area, yard mini golf and virtual reality. It suits families, friends and birthday outings, and you can shop or eat in the mall afterwards.',
    popularity: 92, addedAt: '2026-08-25',
  },
  {
    name: 'GP Karting', category: 'Activities', location: 'Nairobi',
    address: 'Off Lang’ata Road, next to Splash Waterworld',
    short: 'Indoor go-kart racing, kids’ training, Saturday night races and paintball.',
    description: 'A go-karting venue off Lang’ata Road, near Splash Waterworld and the Carnivore area. It offers indoor go-kart racing for ages 5 and up, kids’ training sessions, Saturday night racing, paintball, and an on-site restaurant.',
    popularity: 91, addedAt: '2026-11-04',
  },
  {
    name: 'Madmax Karting', category: 'Activities', location: 'Nairobi',
    address: 'Two Rivers Mall',
    short: 'Go-karting inside Two Rivers Mall.',
    description: 'A go-karting spot at Two Rivers Mall, handy for combining a few laps with shopping, a meal or a visit to the nearby theme park.',
    popularity: 83, addedAt: '2026-10-02',
  },
  {
    name: 'The Hub Park', category: 'Activities', location: 'Nairobi',
    address: 'The Hub, Karen',
    short: 'Soft play, trampolines and a foam dome for kids, with eateries on site.',
    description: 'A family-friendly play park at The Hub in Karen with a soft play area, trampolines, a foam dome and more. There are eateries on site, so parents can relax while the kids burn off energy.',
    popularity: 82, addedAt: '2026-09-30',
  },
  {
    name: 'Solar Ice Rink', category: 'Activities', location: 'Nairobi',
    address: 'Panari Sky Centre, Mombasa Road',
    short: 'Ice skating in Nairobi, with instructors for beginners.',
    description: 'An indoor ice rink at Panari Sky Centre on Mombasa Road. Instructors are available for beginners, so first-timers can get on the ice with confidence. Sessions run for roughly an hour.',
    popularity: 81, addedAt: '2026-10-13',
  },
  {
    name: 'Bluesky Climbing', category: 'Activities', location: 'Nairobi',
    address: 'Diamond Plaza, Parklands',
    short: 'Indoor rock climbing for beginners and experienced climbers.',
    description: 'An indoor climbing gym in Diamond Plaza, Parklands, welcoming both beginners and experienced climbers. Good for team outings, fitness and trying something new.',
    popularity: 77, addedAt: '2026-10-17',
  },
  {
    name: 'Maji Magic', category: 'Activities', location: 'Nairobi', pool: 'water',
    address: 'Waterfront Mall, Karen',
    short: 'A waterpark with slides, trampolines and kayaking.',
    description: 'A waterpark at Waterfront Mall in Karen with water slides, trampolines, kayaking and other water courses. A fun option for hot days and family outings.',
    popularity: 79, addedAt: '2026-10-08',
  },

  /* ---------------- Nairobi: entertainment ---------------- */
  {
    name: 'Museum of Illusions', category: 'Entertainment', location: 'Nairobi',
    address: 'Westlands',
    short: 'Illusion rooms, mind-bending installations and holograms.',
    description: 'An interactive museum in Westlands packed with illusion rooms, mind-bending installations and holograms. It is a fun, photo-friendly outing for families, couples and groups of friends.',
    popularity: 85, addedAt: '2026-09-18',
  },
  {
    name: 'Two Rivers Theme Park', category: 'Entertainment', location: 'Nairobi',
    address: 'Two Rivers, Nairobi',
    short: 'Rides including a Ferris wheel, flume ride and drop tower.',
    description: 'A theme park at Two Rivers with rides including a Ferris wheel, a flume ride and a drop tower. Combine it with Madmax Karting and the mall’s shops and restaurants for a full day out.',
    popularity: 84, addedAt: '2026-10-21',
  },

  /* ---------------- Nairobi: outdoors ---------------- */
  {
    name: 'Karura Forest', category: 'Outdoors', location: 'Nairobi',
    address: 'Karura Forest, Nairobi',
    short: 'Marked bike paths, waterfalls and picnic clearings on the city’s edge.',
    description: 'A large urban forest with marked trails for walking, running and cycling (paths range from about 5 km to 15 km), waterfalls and picnic clearings. Bikes can be hired on site, and The River Café is inside the forest for a meal afterwards.',
    popularity: 93, addedAt: '2026-07-30',
  },
  {
    name: 'Nairobi National Park', category: 'Outdoors', location: 'Nairobi', pool: 'safari',
    address: 'Lang’ata, southern edge of Nairobi',
    short: 'Wildlife with the city skyline in the background.',
    description: 'A savannah reserve on the southern outskirts of the city, home to black rhinos, lions, hyenas and many other species. Go on a game drive or take a guided tour for wildlife with a unique skyline backdrop.',
    popularity: 94, addedAt: '2026-07-25',
  },
  {
    name: 'Giraffe Centre', category: 'Outdoors', location: 'Nairobi', pool: 'safari',
    address: 'Karen, Nairobi',
    short: 'Feed giraffes up close and stroll the nature trail.',
    description: 'Managed by the African Fund for Endangered Wildlife, the Giraffe Centre in Karen lets you feed giraffes from a raised platform and walk a nature trail across from the entrance. A favourite with families and visitors.',
    hours: [['Every day', '9:00 AM – 5:30 PM']],
    popularity: 89, addedAt: '2026-08-06',
  },

  /* ---------------- Nairobi: shopping ---------------- */
  {
    name: 'Village Market', category: 'Shopping', location: 'Nairobi',
    address: 'Gigiri, Nairobi',
    short: 'A popular mall for souvenirs, shops and restaurants.',
    description: 'A well-known Nairobi shopping centre in Gigiri with shops, souvenirs and restaurants. It also houses the Village Market Entertainment Zone, so you can shop, eat and play in one stop.',
    popularity: 75, addedAt: '2026-08-12',
  },
  {
    name: 'Two Rivers Mall', category: 'Shopping', location: 'Nairobi',
    address: 'Two Rivers, Nairobi',
    short: 'A large mall with shops, restaurants and family attractions.',
    description: 'A big shopping and leisure destination with souvenirs, restaurants and family attractions, including go-karting at Madmax Karting and the Two Rivers Theme Park nearby.',
    popularity: 73, addedAt: '2026-08-14',
  },
  {
    name: 'Westgate Mall', category: 'Shopping', location: 'Nairobi',
    address: 'Westlands, Nairobi',
    short: 'Retail shopping in Westlands, home to the Strikez bowling alley.',
    description: 'A retail mall in Westlands with a wide mix of shops and eateries. Strikez Bowling is on the first floor, making it an easy stop for a game after shopping.',
    popularity: 68, addedAt: '2026-08-16',
  },
  {
    name: 'K1 Flea Market', category: 'Shopping', location: 'Nairobi',
    address: 'K1, Nairobi',
    short: 'A Sunday market with brunch, live music, fashion and crafts.',
    description: 'A Sunday market with brunch from 10:00 AM and live music through the afternoon and evening. Vendors sell fashion, organic beauty products, jewellery and more.',
    hours: [['Sunday', 'Brunch from 10:00 AM, live music afternoon to evening']],
    popularity: 71, addedAt: '2026-10-27',
  },

  /* ---------------- Naivasha: restaurants ---------------- */
  {
    name: 'Ranch House Bistro', category: 'Restaurants', location: 'Naivasha',
    address: 'Lake Naivasha',
    short: 'Pizzas and bistro dishes at one of the lakeside’s best-regarded spots.',
    description: 'Opened in 2014 and widely considered one of the best dining options by the lake. Expect expertly prepared pizzas and bistro-style dishes in a relaxed setting.',
    popularity: 87, addedAt: '2026-11-06',
  },
  {
    name: 'Club House at Sanctuary Farm', category: 'Restaurants', location: 'Naivasha', pool: 'nature',
    address: 'Sanctuary Farm, Lake Naivasha',
    short: 'Farm-to-table dining with giraffes and hippos in the distance.',
    description: 'The signature eatery at Sanctuary Farm on Lake Naivasha, serving farm-to-table sustainable cuisine. You can spot giraffes and hippos in the distance while you eat.',
    popularity: 86, addedAt: '2026-10-16',
  },
  {
    name: 'Lazybones', category: 'Restaurants', location: 'Naivasha',
    address: 'Camp Carnelley, Lake Naivasha',
    short: 'A hip, laid-back restaurant with low sofas, popular on weekends.',
    description: 'A trendy restaurant at Camp Carnelley with low-slung sofas and a laid-back feel. It is popular at weekends with visitors from Nairobi and other regulars.',
    popularity: 80, addedAt: '2026-10-23',
  },
  {
    name: 'Lake Naivasha Country Club', category: 'Restaurants', location: 'Naivasha',
    address: 'Lake Naivasha',
    short: 'A local institution, loved for its daily lunch buffet.',
    description: 'A long-standing lakeside institution and a popular lunch stop, known for a very good daily buffet in a classic setting.',
    popularity: 79, addedAt: '2026-10-30',
  },
  {
    name: 'Tamu Tamu', category: 'Restaurants', location: 'Naivasha',
    address: 'Lake Naivasha',
    short: 'Local favourites like beef, beans, gari and chapati on communal benches.',
    description: 'A lively local spot with bright-blue walls and long communal benches. Try hearty local dishes such as beef, beans, gari (cassava) and chapati.',
    popularity: 74, addedAt: '2026-11-02',
  },

  /* ---------------- Naivasha: activities & outdoors ---------------- */
  {
    name: 'BMM Bikers Recreational Center', category: 'Activities', location: 'Naivasha',
    address: 'Moi South Lake Road',
    short: 'Horse riding, quad biking, archery and boot-camp challenges.',
    description: 'An adventure hub on Moi South Lake Road offering horse riding, quad and dirt biking, archery, hoverboarding, skating, table tennis, volleyball and boot-camp challenges. You can also stay overnight in sleeping pods.',
    popularity: 88, addedAt: '2026-10-09',
  },
  {
    name: 'Barons Park Golf Centre', category: 'Activities', location: 'Naivasha',
    address: 'Delamere Kobil service station, Nairobi–Nakuru highway',
    short: 'Learn and play golf on practice areas and full-size putting greens.',
    description: 'A golf centre beside the Nairobi–Nakuru highway where you can learn and play on practice areas and full-size putting greens. A good stop for beginners and a break on the road.',
    popularity: 70, addedAt: '2026-10-14',
  },
  {
    name: 'Olkaria Geothermal Spa', category: 'Activities', location: 'Naivasha', pool: 'water',
    address: 'Inside Hell’s Gate National Park',
    short: 'Soak in natural geothermal lagoons and unwind in a steam sauna.',
    description: 'Located inside Hell’s Gate National Park, the spa has three lagoons (swim in the coolest one), a steam sauna, a cafeteria and an exhibition hall. A relaxing end to a day of hiking or cycling.',
    popularity: 78, addedAt: '2026-10-18',
  },
  {
    name: 'Crescent Island Game Sanctuary', category: 'Outdoors', location: 'Naivasha', pool: 'safari',
    address: 'Eastern side of Lake Naivasha (boat access)',
    short: 'Walk among giraffes, zebras and impalas on a lake peninsula.',
    description: 'A peninsula on the eastern side of Lake Naivasha reachable only by boat. Walk among giraffes, zebras and impalas, and climb the hilltop watch tower for a 360-degree view.',
    popularity: 84, addedAt: '2026-09-23',
  },
  {
    name: 'Lake Naivasha Boat Rides', category: 'Outdoors', location: 'Naivasha', pool: 'water',
    address: 'Departures from points around Lake Naivasha',
    short: 'A water safari to spot pelicans, fish eagles and hippos.',
    description: 'Boat rides depart from various points around the lake. Look out for birdlife such as pelicans, fish eagles and herons, and hippos near the shoreline.',
    popularity: 85, addedAt: '2026-09-26',
  },
  {
    name: 'Mount Longonot', category: 'Outdoors', location: 'Naivasha',
    address: 'Near Naivasha',
    short: 'Hike an extinct volcano for views over Lake Naivasha and the Rift Valley.',
    description: 'An extinct volcano with a hike to the peak that typically takes four to six hours. Reward yourself with sweeping views of Lake Naivasha and the Rift Valley.',
    popularity: 83, addedAt: '2026-10-01',
  },

  /* ---------------- Kiambu: restaurants & cafés ---------------- */
  {
    name: 'Como Restaurant', category: 'Restaurants', location: 'Kiambu',
    address: 'Tigoni',
    short: 'Chef-led dining in Tigoni by Stephanie “Steph the Chef” Kiragu.',
    description: 'A Tigoni restaurant led by owner and head chef Stephanie Kiragu, known as “Steph the Chef”, who brings a global flavour to the area. A good stop on a drive through Limuru and Tigoni.',
    popularity: 82, addedAt: '2026-11-07',
  },
  {
    name: 'The Forest Restaurant', category: 'Restaurants', location: 'Kiambu',
    address: 'Kiambu',
    short: 'A steakhouse serving grills and African dishes.',
    description: 'A Kiambu restaurant listed for steakhouse and African dishes, handy for hearty grills and family meals.',
    popularity: 77, addedAt: '2026-10-26',
  },
  {
    name: 'Golden Eagle Spur', category: 'Restaurants', location: 'Kiambu', pool: 'bbq',
    address: 'Kiambu',
    short: 'Steakhouse and barbecue favourites for families and groups.',
    description: 'A steakhouse and barbecue restaurant in Kiambu, a casual pick for family meals and group outings.',
    popularity: 75, addedAt: '2026-10-28',
  },
  {
    name: 'Maridadi Bistro', category: 'Restaurants', location: 'Kiambu',
    address: 'Kiambu Road, Kiambu',
    short: 'A bistro on Kiambu Road for relaxed meals.',
    description: 'A bistro on Kiambu Road, a convenient stop for lunch or dinner when you’re heading in or out of town.',
    popularity: 73, addedAt: '2026-11-03',
  },
  {
    name: 'Panarottis Kiambu', category: 'Restaurants', location: 'Kiambu',
    address: 'Kiambu',
    short: 'Italian-style pizza and pasta in a family-friendly setting.',
    description: 'A branch of the Italian-style restaurant chain in Kiambu, popular for pizza, pasta and relaxed family dining.',
    popularity: 69, addedAt: '2026-10-31',
  },
  {
    name: '610 Pizza Gardens', category: 'Restaurants', location: 'Kiambu',
    address: 'Kiambu',
    short: 'Italian and American favourites with a garden feel.',
    description: 'A Kiambu restaurant listed for Italian and American dishes, with a garden setting to match its name.',
    popularity: 68, addedAt: '2026-11-01',
  },
  {
    name: 'Tsuku Tsuku', category: 'Restaurants', location: 'Kiambu',
    address: 'Kiambu',
    short: 'A mix of Italian and African dishes.',
    description: 'A Kiambu restaurant that blends Italian and African options on its menu, giving groups plenty to choose from.',
    popularity: 66, addedAt: '2026-11-05',
  },
  {
    name: 'Java House Ciata Mall', category: 'Cafés', location: 'Kiambu',
    address: 'Ciata Mall, Kiambu Road',
    short: 'The popular Kenyan coffee-house chain, inside Ciata Mall.',
    description: 'A branch of the well-known Kenyan coffee-house and restaurant chain in Ciata Mall, handy for coffee, breakfast or a casual meal between errands.',
    popularity: 67, addedAt: '2026-10-22',
  },

  /* ---------------- Kiambu: activities & outdoors ---------------- */
  {
    name: 'Kereita Forest Adventure', category: 'Activities', location: 'Kiambu', pool: 'nature',
    address: 'Kereita Forest, Lari, along the Nairobi–Nakuru highway',
    short: 'Zip lining, mountain biking, paintball, archery and horse riding.',
    description: 'An adventure forest in Lari with zip lining, mountain biking, nature walks, camping, paintballing, archery, horse riding and team-building activities. A great day trip for groups.',
    popularity: 87, addedAt: '2026-11-08',
  },
  {
    name: 'Kiambethu Tea Farm', category: 'Activities', location: 'Kiambu', pool: 'nature',
    address: 'Limuru',
    short: 'Tour a working tea farm in the Limuru highlands and stay for lunch.',
    description: 'A tea farm in Limuru offering guided farm tours, often with a lunch package. A relaxing, scenic day out in the highlands, and a popular tour from Nairobi.',
    popularity: 85, addedAt: '2026-10-10',
  },
  {
    name: 'Sigona Golf Club', category: 'Activities', location: 'Kiambu',
    address: 'Kikuyu, along the Nairobi–Naivasha highway',
    short: 'Golf in a serene setting of flower bushes and greenery.',
    description: 'A golf club in Kikuyu beside the Nairobi–Naivasha highway, known for its peaceful, green setting.',
    popularity: 65, addedAt: '2026-10-15',
  },
  {
    name: 'Paradise Lost', category: 'Outdoors', location: 'Kiambu', pool: 'water',
    address: 'Kiambu town, off the Nairobi–Kiambu Road junction',
    short: 'Waterfalls, caves, boat rides, fishing and nature trails.',
    description: 'A nature attraction with waterfalls and caves, plus bird watching, nature trails, picnics, fishing, boat riding and horse riding. A relaxed family day out close to Nairobi.',
    popularity: 90, addedAt: '2026-11-09',
  },
  {
    name: 'Fourteen Falls', category: 'Outdoors', location: 'Kiambu', pool: 'water',
    address: 'Thika, off the Thika–Garissa road at Makutano junction',
    short: 'Cascading falls on the Athi River with boat rides and fishing.',
    description: 'A series of cascades near Thika, popular for boat rides, fishing, photography and picnics.',
    popularity: 81, addedAt: '2026-10-03',
  },
  {
    name: 'Chania Falls', category: 'Outdoors', location: 'Kiambu', pool: 'water',
    address: 'Thika, off the Thika Superhighway',
    short: 'A scenic waterfall for picnics, birding and photography.',
    description: 'A waterfall off the Thika Superhighway that can be viewed from the Blue Post Hotel area. A calm spot for birding, picnics and photos.',
    popularity: 72, addedAt: '2026-10-06',
  },
  {
    name: 'Limuru Viewpoint', category: 'Outdoors', location: 'Kiambu', pool: 'nature',
    address: 'Along the Nairobi–Nakuru highway, Limuru',
    short: 'Look out over the Great Rift Valley and shop for curios.',
    description: 'A roadside viewpoint with sweeping views of the Great Rift Valley and western escarpment, with curio shops for antiques and souvenirs.',
    popularity: 71, addedAt: '2026-10-07',
  },
  {
    name: 'Kiambu Club', category: 'Activities', location: 'Kiambu',
    address: 'Near Kiambu town',
    short: 'A historic country club with golf, dining and colonial-era charm.',
    description: 'A historic country club near Kiambu town offering golf and dining in a colonial-era setting. A calm option for a round of golf followed by lunch.',
    popularity: 64, addedAt: '2026-10-25',
  },
  {
    name: 'Ndumberi Coffee Cooperative', category: 'Activities', location: 'Kiambu', pool: 'cafe',
    address: 'Kiambu County',
    short: 'Community-run coffee cooperative with tours, tastings and fresh roasts.',
    description: 'A community-run coffee cooperative offering tours, tastings and locally roasted beans. A great way to see where Kenyan coffee comes from and take some home.',
    popularity: 63, addedAt: '2026-11-01',
  },
  {
    name: 'Kilimambogo Hill', category: 'Outdoors', location: 'Kiambu', pool: 'nature',
    address: 'Off Thika–Garissa Road, about 65 km from Nairobi',
    short: 'Hike and bird-watch at the burial site of Lord Macmillan.',
    description: 'A hill off the Thika–Garissa Road for bird-watching and hiking, and where you can see the burial site of Lord Macmillan.',
    popularity: 62, addedAt: '2026-10-04',
  },
  {
    name: 'Gatamaiyu Camp & Fishing Ground', category: 'Outdoors', location: 'Kiambu', pool: 'water',
    address: 'Gatamaiyu forest, part of Kereita Forest',
    short: 'Fishing, camping and a riverside walk for birders.',
    description: 'A camp and fishing ground within Gatamaiyu forest, part of Kereita Forest. Go fishing, camp overnight or take a riverine walk for urban birding.',
    popularity: 60, addedAt: '2026-10-12',
  },
  {
    name: 'Tigoni Waterfall Inn', category: 'Restaurants', location: 'Kiambu',
    address: 'Tigoni, Limuru',
    short: 'A countryside stop in Tigoni, close to the Limuru tea country.',
    description: 'A place to eat and unwind in Tigoni, near the Limuru tea country. Check with the venue for the latest menu and opening times.',
    popularity: 61, addedAt: '2026-11-09',
  },
  {
    name: 'Muna Tree', category: 'Restaurants', location: 'Kiambu',
    address: 'Limuru',
    short: 'Relaxed dining with outdoor seating in Limuru.',
    description: 'A Limuru eatery with outdoor seating, handy on a drive through the highlands. Check with the venue for menu and hours.',
    popularity: 60, addedAt: '2026-11-09',
  },
  {
    name: 'Dash Tavern Lounge', category: 'Restaurants', location: 'Kiambu',
    address: 'Kiambu',
    short: 'A brew pub and lounge for drinks and bar bites.',
    description: 'A brew pub and bar in Kiambu for evening drinks, bites and hanging out with friends.',
    popularity: 59, addedAt: '2026-11-07',
  },
  {
    name: 'Kiambu Market Grills', category: 'Restaurants', location: 'Kiambu', pool: 'bbq',
    address: 'Near Kiambu Market, Kiambu town',
    short: 'Roadside nyama choma and mukimo near the market.',
    description: 'Roadside grills near Kiambu Market serving nyama choma and mukimo, an easy way to enjoy local flavours. Pair it with fresh mandazi and samosas from nearby vendors.',
    popularity: 70, addedAt: '2026-10-28',
  },
  {
    name: 'Stedmark Gardens', category: 'Activities', location: 'Nairobi', pool: 'nature',
    address: 'Karen Road, Karen',
    short: 'Heated pool, lunch and an animal park with snakes.',
    description: 'A garden venue along Karen Road offering swimming in a heated pool, lunch, and an animal park where visitors can see snakes, along with other outdoor activities.',
    popularity: 66, addedAt: '2026-10-20',
  },
  {
    name: 'Paintball at Shooter’s Haven', category: 'Activities', location: 'Nairobi', pool: 'nature',
    address: 'Off Garden Estate Road, off Thika Road',
    short: 'Team paintball games with gear provided.',
    description: 'A paintball venue off Garden Estate Road with games typically from around Ksh 1,000, which usually includes paintballs, overalls, head and chest protection, a gun and goggles. Great for groups and team-building.',
    popularity: 67, addedAt: '2026-10-22',
  },
  {
    name: 'Diguna High Ropes Challenge', category: 'Activities', location: 'Nairobi', pool: 'nature',
    address: 'AIC Diguna, Rongai',
    short: 'A high-ropes course that’s ideal for groups.',
    description: 'A high-ropes course at AIC Diguna in Rongai, suited to group outings and team-building. Wear comfortable shoes and expect to be challenged.',
    popularity: 58, addedAt: '2026-10-30',
  },
  {
    name: 'Funscape Arcade', category: 'Activities', location: 'Nairobi',
    address: 'Nairobi (confirm exact branch with the venue)',
    short: 'Arcade games and rides for kids and teens.',
    description: 'An arcade with games and rides, popular with kids and teens. Confirm the nearest branch and opening hours with the venue.',
    popularity: 57, addedAt: '2026-10-31',
  },
  {
    name: 'Ngong Hills', category: 'Outdoors', location: 'Nairobi', pool: 'nature',
    address: 'Ngong, near Nairobi',
    short: 'Ridge walks with views across the Rift Valley.',
    description: 'Walking trails along the Ngong Hills with views over the valleys and the Great Rift Valley. You may spot giraffes, gazelles and baboons, and it’s a popular place for workouts.',
    popularity: 80, addedAt: '2026-09-29',
  },
  {
    name: 'Party Island Lounge', category: 'Entertainment', location: 'Naivasha',
    address: 'Moi South Lake Road',
    short: 'Lakeside nightlife with music and dancing.',
    description: 'A lakeside lounge on Moi South Lake Road known for music, dancing and a lively night out. Check with the venue for event nights.',
    popularity: 69, addedAt: '2026-10-27',
  },
  {
    name: 'Naivasha Flower Farm Tours', category: 'Activities', location: 'Naivasha', pool: 'nature',
    address: 'Around Lake Naivasha',
    short: 'Free tours to learn how Naivasha’s famous flowers are grown.',
    description: 'With around 70 flower farms in the Naivasha area, you can take tours (often free) to see the varieties grown and learn how they are cultivated and packed.',
    popularity: 65, addedAt: '2026-10-19',
  },
  {
    name: 'Lakeside Camping', category: 'Outdoors', location: 'Naivasha', pool: 'nature',
    address: 'Oloiden, Crayfish, Fisherman’s Camp, Camp Carnelley, Naivasha West beach',
    short: 'Pitch a tent by the lake, from budget to luxury, with bonfires.',
    description: 'Several camps around Lake Naivasha, including Oloiden, Crayfish, Fisherman’s Camp, Camp Carnelley and Naivasha West beach, offer tent camping from budget to luxury, plus evening bonfires.',
    popularity: 68, addedAt: '2026-10-21',
  },
];

/* Build the final list: add ids, photos and defaults */
const PLACES = RAW_PLACES.map((p, i) => {
  const id = i + 1;
  const pool = POOLS[p.pool || DEFAULT_POOL[p.category]];
  const images = [0, 1, 2].map((k) => IMG(pool[(id + k) % pool.length]));
  return {
    id,
    phone: '',
    website: '',
    hours: HOURS_TBC,
    ...p,
    images,
  };
});

/* No pre-written reviews: ratings fill in as real users review places. */
const SEED_REVIEWS = [];
