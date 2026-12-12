export interface PropSprite {
  id: string;
  label: string;
  image: string;
}

export interface DishItem {
  id: string;
  code: string;
  name: string;
  line1: string;
  line2: string;
  flavourType: string;
  category: 'To start' | 'From the wok' | 'From the roast' | 'Noodles & rice' | 'Something sweet';
  price: number;
  veg: boolean;
  description: string;
  image: string;
  thumb: string;
  featuredOnHero?: boolean;
  props?: { src: string; label: string; angle: number; dist: number; size: number }[];
}

export interface ComboDeal {
  id: string;
  badge: string;
  station: string;
  rating: string;
  reviews: string;
  title: string;
  subtitle: string;
  oldPrice: number;
  price: number;
  saving: number;
  image: string;
}

export interface DiningStrip {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  image: string;
}

export interface CocktailItem {
  id: string;
  num: string;
  name: string;
  notes: string;
  price: number;
  image: string;
}

export interface PromoOffer {
  id: string;
  eyebrow: string;
  headlineTop: string;
  headlineGold: string;
  schedule: string;
  badgePercent: string;
  badgeLabel: string;
  cta: string;
  deliveryNote: string;
  image: string;
}

export interface MenuBookEntry {
  name: string;
  desc: string;
  price: number;
  veg: boolean;
}

export interface MenuBookChapter {
  id: string;
  chipLabel: string;
  chapterNum: string;
  title: string;
  chinese: string;
  seal: string;
  tagline: string;
  leftHeading: string;
  leftHighlight: string;
  leftBody: string;
  leftImage: string;
  items: MenuBookEntry[];
}

export interface MoodNight {
  id: string;
  pill: string;
  title: string;
  whenLabel: string;
  description: string;
  image: string;
}

export interface SeatZone {
  id: 'bar' | 'terrace' | 'lounge' | 'sunset';
  name: string;
  subtitle: string;
  capacity: string;
  image: string;
  color: string;
}

export const RESTAURANT_INFO = {
  name: 'The Wok',
  tagline: 'The Wok · Chinese Kitchen by the Sea',
  chineseMark: '镬气',
  address: '42 Shoreline Promenade, Coastal Bay',
  phone: '+91 98204 51190',
  email: 'reservations@thewokbythesea.com',
  instagram: '@thewokbythesea',
  closedDayIndex: 2, // Tuesday closed (0=Sun, 1=Mon, 2=Tue...)
  hours: {
    openHour: 12,
    openMinute: 0,
    closeHour: 23,
    closeMinute: 30,
    closeLabel: '23:30',
  },
  tickerItems: [
    'SUNSET TABLES OPEN FROM 5:45 PM',
    'PRIVATE BEACH CABANAS FOR CELEBRATIONS',
    'TEA PAIRING MENU NOW POURING',
    'LIVE WOK STATION EVERY EVENING',
    'DIM SUM BRUNCH · SATURDAY & SUNDAY',
  ],
};

export const DISHES: DishItem[] = [
  {
    id: 'xlb',
    code: '01',
    name: 'TRUFFLE XIAO LONG BAO',
    line1: 'TRUFFLE XIAO',
    line2: 'LONG BAO',
    flavourType: 'Umami · Rich Truffle Broth',
    category: 'To start',
    price: 595,
    veg: false,
    description: 'Six soup dumplings, eighteen pleats each, a shaving of black truffle and ginger vinegar.',
    image: '/images/dishes/dish-xlb.png',
    thumb: '/images/dishes/dish-xlb-sm.webp',
    featuredOnHero: true,
    props: [
      { src: '/images/props/ginger.png', label: 'Fresh Ginger', angle: -140, dist: 195, size: 62 },
      { src: '/images/props/spring-onion.png', label: 'Scallion', angle: -42, dist: 190, size: 58 },
      { src: '/images/props/coriander.png', label: 'Coriander', angle: 38, dist: 200, size: 64 },
      { src: '/images/props/star-anise.png', label: 'Star Anise', angle: 145, dist: 192, size: 56 },
    ],
  },
  {
    id: 'wontons',
    code: '02',
    name: 'RED OIL WONTONS',
    line1: 'RED OIL',
    line2: 'WONTONS',
    flavourType: 'Fiery · Chilli Oil & Vinegar',
    category: 'To start',
    price: 475,
    veg: false,
    description: 'Silky hand-folded wontons in Sichuan chilli oil and black vinegar, crushed peanuts and sesame.',
    image: '/images/dishes/dish-wontons.png',
    thumb: '/images/dishes/dish-wontons-sm.webp',
    featuredOnHero: true,
    props: [
      { src: '/images/props/dried-chilli.png', label: 'Dried Chilli', angle: -135, dist: 195, size: 64 },
      { src: '/images/props/peppercorns.png', label: 'Sichuan Pepper', angle: -40, dist: 190, size: 58 },
      { src: '/images/props/garlic.png', label: 'Garlic', angle: 42, dist: 196, size: 60 },
      { src: '/images/props/spring-onion.png', label: 'Scallion', angle: 140, dist: 192, size: 58 },
    ],
  },
  {
    id: 'kungpao',
    code: '03',
    name: 'KUNG PAO PRAWNS',
    line1: 'KUNG PAO',
    line2: 'PRAWNS',
    flavourType: 'Bold · Spicy, Sweet & Numbing',
    category: 'From the wok',
    price: 895,
    veg: false,
    description: 'Tiger prawns tossed at full flame with dried chillies, cashews and numbing Sichuan pepper.',
    image: '/images/dishes/dish-kungpao.png',
    thumb: '/images/dishes/dish-kungpao-sm.webp',
    featuredOnHero: true,
    props: [
      { src: '/images/props/fresh-chilli.png', label: 'Bird Chilli', angle: -138, dist: 198, size: 62 },
      { src: '/images/props/cashews.png', label: 'Roasted Cashews', angle: -38, dist: 195, size: 60 },
      { src: '/images/props/peppercorns.png', label: 'Peppercorns', angle: 38, dist: 198, size: 58 },
      { src: '/images/props/lime.png', label: 'Fresh Lime', angle: 142, dist: 194, size: 62 },
    ],
  },
  {
    id: 'greens',
    code: '04',
    name: 'CHARRED PAK CHOI',
    line1: 'CHARRED',
    line2: 'PAK CHOI',
    flavourType: 'Smoky · Garlic & Wok Hei',
    category: 'From the wok',
    price: 445,
    veg: true,
    description: 'Fire-tossed baby pak choi with blistered wok hei edges, golden fried garlic and dried chillies.',
    image: '/images/dishes/dish-greens.png',
    thumb: '/images/dishes/dish-greens-sm.webp',
    featuredOnHero: true,
    props: [
      { src: '/images/props/bok-choy.png', label: 'Baby Pak Choi', angle: -140, dist: 198, size: 66 },
      { src: '/images/props/garlic.png', label: 'Garlic Bulb', angle: -42, dist: 192, size: 60 },
      { src: '/images/props/dried-chilli.png', label: 'Dried Chilli', angle: 44, dist: 195, size: 60 },
      { src: '/images/props/ginger.png', label: 'Ginger', angle: 138, dist: 192, size: 56 },
    ],
  },
  {
    id: 'duck',
    code: '05',
    name: 'CANTONESE ROAST DUCK',
    line1: 'CANTONESE',
    line2: 'ROAST DUCK',
    flavourType: 'Rich · Spiced Plum & Crisp Skin',
    category: 'From the roast',
    price: 1495,
    veg: false,
    description: 'Air-dried mahogany lacquered roast duck, carved tableside with spiced plum sauce and cucumber.',
    image: '/images/dishes/dish-duck.png',
    thumb: '/images/dishes/dish-duck-sm.webp',
    featuredOnHero: true,
    props: [
      { src: '/images/props/star-anise.png', label: 'Star Anise', angle: -142, dist: 196, size: 60 },
      { src: '/images/props/spring-onion.png', label: 'Scallion', angle: -36, dist: 192, size: 58 },
      { src: '/images/props/ginger.png', label: 'Ginger', angle: 40, dist: 198, size: 58 },
      { src: '/images/props/coriander.png', label: 'Coriander', angle: 136, dist: 194, size: 62 },
    ],
  },
  {
    id: 'dandan',
    code: '06',
    name: 'DAN DAN NOODLES',
    line1: 'DAN DAN',
    line2: 'NOODLES',
    flavourType: 'Creamy · Roasted Sesame & Chilli',
    category: 'Noodles & rice',
    price: 545,
    veg: false,
    description: 'Hand-pulled wheat noodles in roasted sesame-chilli broth, crisp minced chicken and bok choy.',
    image: '/images/dishes/dish-dandan.png',
    thumb: '/images/dishes/dish-dandan-sm.webp',
    featuredOnHero: true,
    props: [
      { src: '/images/props/peppercorns.png', label: 'Sichuan Pepper', angle: -136, dist: 196, size: 60 },
      { src: '/images/props/bok-choy.png', label: 'Bok Choy', angle: -44, dist: 198, size: 64 },
      { src: '/images/props/fresh-chilli.png', label: 'Red Chilli', angle: 42, dist: 196, size: 60 },
      { src: '/images/props/spring-onion.png', label: 'Scallion', angle: 140, dist: 192, size: 58 },
    ],
  },
  {
    id: 'friedrice',
    code: '07',
    name: 'PRAWN XO FRIED RICE',
    line1: 'PRAWN XO',
    line2: 'FRIED RICE',
    flavourType: 'Savoury · Smoky XO Seafood',
    category: 'Noodles & rice',
    price: 645,
    veg: false,
    description: 'Smoky golden jasmine rice, sweet tiger prawns, farm egg and a rich spoon of house XO sauce.',
    image: '/images/dishes/dish-friedrice.png',
    thumb: '/images/dishes/dish-friedrice-sm.webp',
    featuredOnHero: true,
    props: [
      { src: '/images/props/spring-onion.png', label: 'Spring Onion', angle: -138, dist: 194, size: 60 },
      { src: '/images/props/garlic.png', label: 'Garlic', angle: -38, dist: 192, size: 58 },
      { src: '/images/props/lime.png', label: 'Lime', angle: 40, dist: 194, size: 60 },
      { src: '/images/props/dried-chilli.png', label: 'Chilli', angle: 144, dist: 194, size: 62 },
    ],
  },
  {
    id: 'mango',
    code: '08',
    name: 'MANGO POMELO SAGO',
    line1: 'MANGO POMELO',
    line2: 'SAGO',
    flavourType: 'Bright · Sweet Mango & Pomelo',
    category: 'Something sweet',
    price: 395,
    veg: true,
    description: 'Chilled Alphonso mango cream with translucent sago pearls, ruby pomelo bursts and garden mint.',
    image: '/images/dishes/dish-mango.png',
    thumb: '/images/dishes/dish-mango-sm.webp',
    featuredOnHero: true,
    props: [
      { src: '/images/props/mint.png', label: 'Fresh Mint', angle: -135, dist: 190, size: 62 },
      { src: '/images/props/lime.png', label: 'Zesty Lime', angle: -40, dist: 192, size: 60 },
      { src: '/images/props/cashews.png', label: 'Toasted Nuts', angle: 42, dist: 190, size: 58 },
      { src: '/images/props/mint.png', label: 'Mint Leaf', angle: 138, dist: 192, size: 58 },
    ],
  },
  // Additional Set-Your-Own-Table menu items
  {
    id: 'spring-rolls',
    code: '09',
    name: 'CRISPY SPRING ROLLS',
    line1: 'CRISPY',
    line2: 'SPRING ROLLS',
    flavourType: 'Crisp · Sweet Chilli & Herb',
    category: 'To start',
    price: 345,
    veg: true,
    description: 'Golden rolls of cabbage, carrot and glass noodles with fermented sweet chilli dip.',
    image: '/images/dishes/dish-wontons.png',
    thumb: '/images/dishes/dish-wontons-sm.webp',
  },
  {
    id: 'hargow',
    code: '10',
    name: 'PRAWN HAR GOW',
    line1: 'PRAWN',
    line2: 'HAR GOW',
    flavourType: 'Delicate · Sweet Prawn & Bamboo',
    category: 'To start',
    price: 495,
    veg: false,
    description: 'Translucent crystal-skin dumplings filled with whole prawn and crisp bamboo shoots.',
    image: '/images/dishes/dish-xlb.png',
    thumb: '/images/dishes/dish-xlb-sm.webp',
  },
  {
    id: 'charsiu',
    code: '11',
    name: 'HONEY CHAR SIU',
    line1: 'HONEY',
    line2: 'CHAR SIU',
    flavourType: 'Glazed · Five-Spice & Honey',
    category: 'From the roast',
    price: 745,
    veg: false,
    description: 'Caramelized five-spice roasted pork belly glazed in wildflower honey and shaoxing.',
    image: '/images/dishes/dish-duck.png',
    thumb: '/images/dishes/dish-duck-sm.webp',
  },
  {
    id: 'black-sesame-buns',
    code: '12',
    name: 'LAVA CUSTARD BAO',
    line1: 'LAVA CUSTARD',
    line2: 'BAO',
    flavourType: 'Sweet · Salted Yolk & Vanilla',
    category: 'Something sweet',
    price: 365,
    veg: true,
    description: 'Pillow-soft steamed milk buns bursting with warm salted egg yolk and vanilla cream.',
    image: '/images/dishes/dish-mango.png',
    thumb: '/images/dishes/dish-mango-sm.webp',
  },
];

export const TABLE_TABS: DishItem['category'][] = [
  'To start',
  'From the wok',
  'From the roast',
  'Noodles & rice',
  'Something sweet',
];

export const COMBO_DEALS: ComboDeal[] = [
  {
    id: 'dim-sum-box',
    badge: "CHEF'S PICK",
    station: 'STEAMER',
    rating: '4.9',
    reviews: '3.8K',
    title: 'DIM SUM PARTY BOX',
    subtitle: '4 baskets · 2 teas · for 2',
    oldPrice: 2180,
    price: 1690,
    saving: 490,
    image: '/images/photos/dim-sum-steam.webp',
  },
  {
    id: 'roast-duck-feast',
    badge: 'SIGNATURE',
    station: 'ROAST',
    rating: '4.9',
    reviews: '2.1K',
    title: 'ROAST DUCK FEAST',
    subtitle: 'Half duck · fried rice · 2 cocktails',
    oldPrice: 3450,
    price: 2750,
    saving: 700,
    image: '/images/photos/roast-duck.webp',
  },
  {
    id: 'wok-spritz',
    badge: 'DATE NIGHT',
    station: 'WOK',
    rating: '4.8',
    reviews: '1.6K',
    title: 'WOK & SPRITZ FOR TWO',
    subtitle: '2 wok mains · noodles · 2 spritz',
    oldPrice: 2690,
    price: 2190,
    saving: 500,
    image: '/images/photos/kitchen-fire.webp',
  },
  {
    id: 'sunset-table',
    badge: 'GROUP',
    station: 'SHARING',
    rating: '5.0',
    reviews: '940',
    title: 'SUNSET TABLE FOR SIX',
    subtitle: 'Hotpot · 6 mains · pitcher',
    oldPrice: 8900,
    price: 6990,
    saving: 1910,
    image: '/images/photos/noodles-2.webp',
  },
];

export const DINING_STRIPS: DiningStrip[] = [
  {
    id: 'roast-duck',
    title: 'Roast Duck',
    subtitle: 'Air-dried 48 hours, blistered over applewood and carved warm.',
    tag: 'THE WOK',
    image: '/images/photos/roast-duck.webp',
  },
  {
    id: 'dim-sum',
    title: 'Dim Sum',
    subtitle: 'Hand-pleated every morning in cedar and bamboo baskets.',
    tag: 'THE WOK',
    image: '/images/photos/dim-sum-steam.webp',
  },
  {
    id: 'wok-station',
    title: 'Wok Station',
    subtitle: '400° cast-iron breath of the wok — charred aromatics in seconds.',
    tag: 'THE WOK',
    image: '/images/photos/kitchen-fire.webp',
  },
  {
    id: 'hand-pulled',
    title: 'Hand-Pulled Noodles',
    subtitle: 'Springy alkaline strands stretched to order before service.',
    tag: 'THE WOK',
    image: '/images/photos/noodles.webp',
  },
  {
    id: 'oolong',
    title: 'Oolong Service',
    subtitle: 'High-mountain Taiwanese oolongs steeped tableside in clay.',
    tag: 'THE WOK',
    image: '/images/photos/tea-1.webp',
  },
  {
    id: 'sichuan',
    title: 'Sichuan Pantry',
    subtitle: 'House-aged doubanjiang, tribute pepper and toasted chilli oil.',
    tag: 'THE WOK',
    image: '/images/photos/noodles-2.webp',
  },
  {
    id: 'dumpling-bar',
    title: 'Dumpling Bar',
    subtitle: 'Counter seats watching the pastry bench fold 600 parcels a night.',
    tag: 'THE WOK',
    image: '/images/photos/dim-sum-2.webp',
  },
  {
    id: 'the-bar',
    title: 'The Bar',
    subtitle: 'Clarified citrus, roasted teas and coastal botanical infusions.',
    tag: 'THE WOK',
    image: '/images/photos/cocktail-1.webp',
  },
  {
    id: 'long-tables',
    title: 'Long Tables',
    subtitle: 'Open sea breeze, lazy Susans and sharing banquets under lanterns.',
    tag: 'THE WOK',
    image: '/images/photos/interior-1.webp',
  },
];

export const COCKTAILS: CocktailItem[] = [
  {
    id: 'lychee-spritz',
    num: '01',
    name: 'LYCHEE SPRITZ',
    notes: 'Chilled lychee cordial, dry prosecco, sea salt mist',
    price: 625,
    image: '/images/photos/cocktail-2.webp',
  },
  {
    id: 'neon-sour',
    num: '02',
    name: 'NEON SOUR',
    notes: 'Hibiscus botanical gin, yuzu juice, Sichuan foam',
    price: 675,
    image: '/images/photos/cocktail-3.webp',
  },
  {
    id: 'jasmine-negroni',
    num: '03',
    name: 'JASMINE NEGRONI',
    notes: 'Jasmine-infused gin, bitter aperitivo, sweet vermouth',
    price: 725,
    image: '/images/photos/cocktail-1.webp',
  },
  {
    id: 'oolong-fashioned',
    num: '04',
    name: 'OOLONG FASHIONED',
    notes: 'Smoked bourbon, roasted oolong reduction, walnut bitters',
    price: 765,
    image: '/images/photos/cocktail-4.webp',
  },
  {
    id: 'yuzu-sunset',
    num: '05',
    name: 'YUZU SUNSET',
    notes: 'Japanese vodka, fresh yuzu, passionfruit, ginger oil',
    price: 695,
    image: '/images/photos/cocktail-5.webp',
  },
  {
    id: 'sichuan-rita',
    num: '06',
    name: 'SICHUAN RITA',
    notes: 'Reposado tequila, blood orange, tingling chilli salt rim',
    price: 715,
    image: '/images/photos/cocktail-6.webp',
  },
  {
    id: 'mandarin-highball',
    num: '07',
    name: 'MANDARIN HIGHBALL',
    notes: 'Single malt whisky, charred mandarin soda, five spice',
    price: 685,
    image: '/images/photos/cocktail-1.webp',
  },
  {
    id: 'midnight-plum',
    num: '08',
    name: 'MIDNIGHT PLUM',
    notes: 'Umeshu plum wine, dark rum, star anise smoke',
    price: 745,
    image: '/images/photos/cocktail-3.webp',
  },
];

export const JELLY_RIBBON_TEXT =
  'JASMINE NEGRONI ◆ LYCHEE SPRITZ ◆ CHAMPAGNE NIGHTS ◆ SUNSET SESSIONS ◆ NEON FRIDAYS ◆ OOLONG FASHIONED ◆ ';

export const OFFERS: PromoOffer[] = [
  {
    id: 'dim-sum-brunch',
    eyebrow: 'Hand-folded',
    headlineTop: 'DIM SUM',
    headlineGold: 'BRUNCH FEAST',
    schedule: 'Saturday & Sunday',
    badgePercent: '30%',
    badgeLabel: 'UP TO SAVE',
    cta: 'ORDER NOW',
    deliveryNote: '24/7 Home delivery',
    image: '/images/dishes/dish-xlb.png',
  },
  {
    id: 'golden-hour',
    eyebrow: 'By the sea',
    headlineTop: 'SUNSET HOUR',
    headlineGold: 'COCKTAIL FLIGHT',
    schedule: 'Daily · 5:00 – 7:30 PM',
    badgePercent: '2×1',
    badgeLabel: 'AT THE BAR',
    cta: 'RESERVE BAR',
    deliveryNote: 'Walk-ins welcome',
    image: '/images/dishes/dish-kungpao.png',
  },
  {
    id: 'sunday-roast',
    eyebrow: 'Air-dried & carved',
    headlineTop: 'CANTONESE',
    headlineGold: 'ROAST TABLE',
    schedule: 'Every Sunday Evening',
    badgePercent: '25%',
    badgeLabel: 'GROUP FEAST',
    cta: 'BOOK TABLE',
    deliveryNote: 'Free tea pairing',
    image: '/images/dishes/dish-duck.png',
  },
];

export const MENU_CHAPTERS: MenuBookChapter[] = [
  {
    id: 'cover',
    chipLabel: 'COVER',
    chapterNum: 'PREFACE',
    title: 'DIM SUM',
    chinese: '点心',
    seal: '点',
    tagline: 'Folded by hand every morning, steamed to order',
    leftHeading: 'WELCOME TO',
    leftHighlight: 'THE WOK',
    leftBody:
      'Wok hei is the smoky breath a seasoned wok gives food only at full fire. Everything on these pages is cooked for it: fast, hot, and to order.',
    leftImage: '/images/photos/dim-sum-steam.webp',
    items: [
      { name: 'Truffle Xiao Long Bao', desc: 'Soup dumplings, black truffle, ginger vinegar', price: 595, veg: false },
      { name: 'Crystal Prawn Har Gow', desc: 'Translucent wheat-starch skin, bamboo shoot', price: 545, veg: false },
      { name: 'Red Oil Wontons', desc: 'Pork & chive, Sichuan chilli oil, black vinegar', price: 475, veg: false },
      { name: 'Golden Pot Stickers', desc: 'Pan-crisped, lacy base, sesame soy dip', price: 445, veg: true },
      { name: 'Jade Spinach Dumplings', desc: 'Water chestnut, shiitake, glass noodle', price: 425, veg: true },
    ],
  },
  {
    id: 'dim-sum',
    chipLabel: 'DIM SUM',
    chapterNum: 'CHAPTER I',
    title: 'DIM SUM',
    chinese: '点心',
    seal: '点',
    tagline: 'Folded by hand every morning, steamed to order',
    leftHeading: 'STEAM &',
    leftHighlight: 'PLEAT',
    leftBody:
      'Eighteen delicate pleats per parcel, resting on cabbage leaf inside cedar baskets until the broth runs clear and aromatic.',
    leftImage: '/images/photos/dim-sum-2.webp',
    items: [
      { name: 'Truffle Xiao Long Bao', desc: 'Soup dumplings, black truffle, ginger vinegar', price: 595, veg: false },
      { name: 'Crystal Prawn Har Gow', desc: 'Translucent wheat-starch skin, bamboo shoot', price: 545, veg: false },
      { name: 'Wild Mushroom Cheung Fun', desc: 'Silky rice noodle roll, sweet light soy', price: 465, veg: true },
      { name: 'Char Siu Baked Puff', desc: 'Flaky sesame pastry, honey roast glaze', price: 485, veg: false },
      { name: 'Crispy Turnip Cake', desc: 'XO cured radish, chives, pan-seared crust', price: 395, veg: true },
    ],
  },
  {
    id: 'from-the-wok',
    chipLabel: 'FROM THE WOK',
    chapterNum: 'CHAPTER II',
    title: 'FROM THE WOK',
    chinese: '镬炒',
    seal: '炒',
    tagline: 'Blistered over 400° jet flames with house ferments',
    leftHeading: 'FIERCE',
    leftHighlight: 'WOK HEI',
    leftBody:
      'Every main hits smoking carbon steel for under ninety seconds, locking coastal seafood sweetness inside charred spice.',
    leftImage: '/images/photos/kitchen-fire.webp',
    items: [
      { name: 'Kung Pao Tiger Prawns', desc: 'Dried chillies, roasted cashews, Sichuan pepper', price: 895, veg: false },
      { name: 'Mapo Silken Tofu', desc: 'Aged doubanjiang, fermented black bean, leek', price: 565, veg: true },
      { name: 'Fire-Tossed Pak Choi', desc: 'Crisp fried garlic, dried chilli, light soy', price: 445, veg: true },
      { name: 'Black Pepper Mud Crab', desc: 'Crushed Tellicherry pepper, butter, curry leaf', price: 1690, veg: false },
      { name: 'Crispy Salt & Chilli Squid', desc: 'Sea salt, green chilli, toasted shallots', price: 695, veg: false },
    ],
  },
  {
    id: 'roast',
    chipLabel: 'ROAST',
    chapterNum: 'CHAPTER III',
    title: 'ROAST',
    chinese: '烧味',
    seal: '烧',
    tagline: 'Glazed, air-dried and hung over fruitwood embers',
    leftHeading: 'MAHOGANY',
    leftHighlight: 'LACQUER',
    leftBody:
      'Marinated in maltose, rice wine and star anise before roasting to shatteringly crisp skin and succulent meat.',
    leftImage: '/images/photos/roast-duck.webp',
    items: [
      { name: 'Cantonese Roast Duck', desc: 'Half duck, plum sauce, steamed pancakes', price: 1495, veg: false },
      { name: 'Honey Char Siu Belly', desc: 'Five-spice glaze, pickled mustard greens', price: 745, veg: false },
      { name: 'Crispy Roast Pork', desc: 'Crackling skin, yellow mustard & hoisin', price: 795, veg: false },
      { name: 'Soy Poached Free-Range Chicken', desc: 'Ginger scallion oil, master stock', price: 695, veg: false },
      { name: 'Smoked Aubergine Claypot', desc: 'Sweet basil, fermented bean, garlic crisp', price: 525, veg: true },
    ],
  },
  {
    id: 'noodles-rice',
    chipLabel: 'NOODLES & RICE',
    chapterNum: 'CHAPTER IV',
    title: 'NOODLES & RICE',
    chinese: '面饭',
    seal: '面',
    tagline: 'Hand-pulled wheat ribbons and smoky jasmine grains',
    leftHeading: 'PULLED &',
    leftHighlight: 'TOSSED',
    leftBody:
      'From numbing sesame Dan Dan bowls to blistered dry-fried ho fun and XO jasmine rice finished over high flame.',
    leftImage: '/images/photos/noodles.webp',
    items: [
      { name: 'Sichuan Dan Dan Noodles', desc: 'Chilli-sesame paste, crispy chicken, bok choy', price: 545, veg: false },
      { name: 'Prawn XO Fried Rice', desc: 'Jasmine rice, farm egg, house XO condiment', price: 645, veg: false },
      { name: 'Wok Beef Ho Fun', desc: 'Wide rice ribbons, charred bean sprouts, dark soy', price: 675, veg: false },
      { name: 'Truffle & Mushroom Fried Rice', desc: 'Shiitake, porcini oil, crisp shallots', price: 575, veg: true },
      { name: 'Scallion Oil Noodles', desc: 'Slow-charred spring onion, roasted sesame', price: 445, veg: true },
    ],
  },
  {
    id: 'bar-tea',
    chipLabel: 'BAR & TEA',
    chapterNum: 'CHAPTER V',
    title: 'BAR & TEA',
    chinese: '茶酒',
    seal: '茶',
    tagline: 'Botanical seaside pours and mountain-grown oolongs',
    leftHeading: 'POUR BY',
    leftHighlight: 'THE SEA',
    leftBody:
      'Bright yuzu, jasmine distillate and smoked tea reductions crafted to cut through rich Sichuan spice and roast meats.',
    leftImage: '/images/photos/cocktail-1.webp',
    items: [
      { name: 'Jasmine Negroni', desc: 'Jasmine gin, bitter aperitivo, sweet vermouth', price: 725, veg: true },
      { name: 'Oolong Old Fashioned', desc: 'Smoked bourbon, roasted oolong, walnut bitters', price: 765, veg: true },
      { name: 'Lychee Beach Spritz', desc: 'Lychee cordial, prosecco, sea salt mist', price: 625, veg: true },
      { name: 'Alishan High Mountain Oolong', desc: 'Whole leaf gongfu pot for two', price: 385, veg: true },
      { name: 'Aged Pu-erh & Chrysanthemum', desc: 'Earthy Yunnan leaf, floral honey finish', price: 365, veg: true },
    ],
  },
  {
    id: 'tasting',
    chipLabel: 'TASTING',
    chapterNum: 'CHAPTER VI',
    title: 'TASTING',
    chinese: '品鉴',
    seal: '宴',
    tagline: 'Seven courses curated for the entire table',
    leftHeading: 'THE SEA',
    leftHighlight: 'BANQUET',
    leftBody:
      'Designed for lingering coastal evenings: begin with warm steamed baskets, move through wok fire and roast, end on chilled mango.',
    leftImage: '/images/photos/terrace.webp',
    items: [
      { name: 'Course I · Truffle XLB & Har Gow', desc: 'Two pieces each per guest, ginger vinegar', price: 0, veg: false },
      { name: 'Course II · Red Oil Wontons', desc: 'Crushed peanuts, aged black vinegar', price: 0, veg: false },
      { name: 'Course III · Cantonese Roast Duck', desc: 'Tableside carving, plum glaze', price: 0, veg: false },
      { name: 'Course IV · Kung Pao Prawns & Greens', desc: 'Served with Prawn XO Jasmine Rice', price: 0, veg: false },
      { name: 'Full Seven-Course Tasting (Per Guest)', desc: 'Optional cocktail & tea pairing +₹1,450', price: 2450, veg: false },
    ],
  },
];

export const MOOD_NIGHTS: MoodNight[] = [
  {
    id: 'sunset-sessions',
    pill: 'THURSDAYS',
    title: 'SUNSET SESSIONS',
    whenLabel: '5:30 PM – 9 PM',
    description: 'Golden hour vinyl on the terrace, 2-for-1 Lychee Spritz and warm steamed dumplings.',
    image: '/images/photos/terrace.webp',
  },
  {
    id: 'red-room',
    pill: 'THE LOUNGE',
    title: 'RED ROOM',
    whenLabel: 'WED – SUN',
    description: 'Lantern-lit crimson lounge pouring jasmine negronis and late-night dim sum baskets.',
    image: '/images/photos/cocktail-2.webp',
  },
  {
    id: 'sichuan-rita',
    pill: 'SIGNATURE',
    title: 'SICHUAN RITA',
    whenLabel: 'EVERY NIGHT',
    description: 'Blood orange, chilli salt rim, a sprig of fire — shaken at the seafront bar.',
    image: '/images/photos/cocktail-3.webp',
  },
  {
    id: 'late-night',
    pill: 'WEEKENDS',
    title: 'LATE NIGHT',
    whenLabel: '10 PM – 1 AM',
    description: 'Wok noodles, crispy roast duck wraps and DJ sets beneath the open coastal sky.',
    image: '/images/photos/interior-1.webp',
  },
  {
    id: 'neon-fridays',
    pill: 'FRIDAY',
    title: 'NEON FRIDAYS',
    whenLabel: '8 PM ONWARDS',
    description: 'High-energy coastal cocktails, neon sour pours and live percussion by the deck.',
    image: '/images/photos/cocktail-5.webp',
  },
  {
    id: 'champagne-nights',
    pill: 'SATURDAYS',
    title: 'CHAMPAGNE NIGHTS',
    whenLabel: '7 PM – LATE',
    description: 'Truffle xiao long bao paired with chilled grower champagne flights on the terrace.',
    image: '/images/photos/interior-2.webp',
  },
];

export const SEAT_ZONES: SeatZone[] = [
  {
    id: 'bar',
    name: 'Bar counter',
    subtitle: 'Front-row cocktail theatre',
    capacity: '1–4 guests',
    image: '/images/zones/zone-bar.webp',
    color: '#D92D20',
  },
  {
    id: 'terrace',
    name: 'Terrace',
    subtitle: 'Courtyard pond & pagoda breeze',
    capacity: '2–8 guests',
    image: '/images/zones/zone-terrace.webp',
    color: '#FDB022',
  },
  {
    id: 'lounge',
    name: 'Lounge',
    subtitle: 'Velvet sofas & palace lanterns',
    capacity: '2–6 guests',
    image: '/images/zones/zone-lounge.webp',
    color: '#9F1239',
  },
  {
    id: 'sunset',
    name: 'Sunset deck',
    subtitle: 'Oceanfront fire-bowl banquet',
    capacity: '2–12 guests',
    image: '/images/zones/zone-sunset.webp',
    color: '#EA580C',
  },
];

export const TIME_SLOTS = ['12:30 PM', '1:45 PM', '6:00 PM', '7:30 PM', '8:45 PM', '10:00 PM'];
