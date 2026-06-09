export type Category =
  | "main" // curries / sekuwa / fried items
  | "rice" // biryani / jeera / fried rice / dal bhat
  | "noodles" // chowmein / thukpa / spaghetti
  | "snacks" // momo / chatamari / samosa / sandwich
  | "veg" // paneer / mushroom / aloo
  | "combo" // thali / family pack
  | "sides" // achar / papad / fries
  | "drinks"; // lassi / chiya / cold

export interface AddOn {
  name: string;
  price: number;
}

export interface MenuItem {
  id: string;
  name: string;
  nameNp?: string; // Devanagari, optional
  category: Category;
  price: number; // NPR
  mealdealPrice?: number; // optional second tier (+ rice + drink, etc.)
  originalPrice?: number; // strikethrough for discounted items
  shortDesc: string;
  longDesc: string;
  photo: string; // /menu/<id>.jpg
  isVeg: boolean;
  spiceLevel: 0 | 1 | 2 | 3;
  isBestseller?: boolean;
  isNew?: boolean;
  isHalal?: boolean;
  comesWithCombo?: boolean; // already includes sides + drink → no mealdeal toggle
  ingredients: string[];
  layers: string[]; // top → bottom for stacked dishes; [] if N/A
  addOns?: AddOn[];
  comboOptions?: string[];
}

export const CATEGORY_LABELS: Record<Category, string> = {
  snacks: "Momo & Snacks",
  main: "Sekuwa & Mains",
  rice: "Biryani & Rice",
  noodles: "Chowmein & Noodles",
  veg: "Pure Veg",
  combo: "Thali & Combos",
  sides: "Sides & Extras",
  drinks: "Drinks",
};

// Display order for category groups in the menu list.
export const CATEGORY_ORDER: Category[] = [
  "snacks",
  "main",
  "rice",
  "noodles",
  "veg",
  "combo",
  "sides",
  "drinks",
];

export const menu: MenuItem[] = [
  // ---------------- SNACKS / MOMO ----------------
  {
    id: "chicken-momo-steam",
    name: "Chicken Momo (Steam)",
    nameNp: "कुखुराको मम",
    category: "snacks",
    price: 180,
    mealdealPrice: 260,
    shortDesc: "10 juicy steamed dumplings with sesame achar.",
    longDesc:
      "Hand-folded dumplings stuffed with minced chicken, onion, ginger and a hint of timur. Steamed to order and served with our signature sesame-tomato achar.",
    photo: "/menu/chicken-momo-steam.jpg",
    isVeg: false,
    spiceLevel: 1,
    isBestseller: true,
    isHalal: true,
    ingredients: ["Minced chicken", "Onion", "Ginger", "Timur", "Sesame achar"],
    layers: [],
    addOns: [
      { name: "Extra achar", price: 30 },
      { name: "Extra 5 pcs", price: 90 },
      { name: "Cheese filling", price: 60 },
    ],
    comboOptions: ["+ Coke 250ml", "+ Masala Chiya"],
  },
  {
    id: "buff-momo-jhol",
    name: "Buff Momo (Jhol)",
    nameNp: "रांगाको झोल मम",
    category: "snacks",
    price: 200,
    mealdealPrice: 290,
    shortDesc: "Steamed buff momo drowned in warm sesame jhol.",
    longDesc:
      "Classic Kathmandu jhol momo — soft buff dumplings bathing in a spiced sesame-and-tomato soup. Slurp the bowl, that's the point.",
    photo: "/menu/buff-momo-jhol.jpg",
    isVeg: false,
    spiceLevel: 2,
    isBestseller: true,
    isHalal: true,
    ingredients: ["Minced buff", "Sesame", "Tomato", "Timur", "Garlic"],
    layers: ["Jhol soup", "Momo", "Sesame paste base"],
    addOns: [
      { name: "Extra jhol", price: 40 },
      { name: "Extra 5 pcs", price: 100 },
    ],
  },
  {
    id: "veg-momo-fry",
    name: "Veg Momo (Fry)",
    nameNp: "तरकारी मम",
    category: "snacks",
    price: 160,
    mealdealPrice: 240,
    shortDesc: "Pan-fried cabbage & paneer dumplings, crisp bottoms.",
    longDesc:
      "Cabbage, carrot, paneer and spring onion folded and fried until the bottoms turn golden and crackly. Served with schezwan dip.",
    photo: "/menu/veg-momo-fry.jpg",
    isVeg: true,
    spiceLevel: 1,
    ingredients: ["Cabbage", "Carrot", "Paneer", "Spring onion", "Schezwan dip"],
    layers: [],
    addOns: [
      { name: "Extra schezwan", price: 30 },
      { name: "Extra 5 pcs", price: 80 },
    ],
  },
  {
    id: "chatamari",
    name: "Chatamari (Chicken)",
    nameNp: "चटामरी",
    category: "snacks",
    price: 190,
    shortDesc: "Newari rice crepe topped with minced chicken & egg.",
    longDesc:
      "The 'Newari pizza' — a thin rice-flour crepe griddled with minced chicken, egg, onion and coriander. Crisp edges, soft middle.",
    photo: "/menu/chatamari.jpg",
    isVeg: false,
    spiceLevel: 1,
    isNew: true,
    isHalal: true,
    comesWithCombo: false,
    ingredients: ["Rice flour", "Minced chicken", "Egg", "Onion", "Coriander"],
    layers: ["Egg & coriander", "Minced chicken", "Rice crepe"],
    addOns: [{ name: "Extra egg", price: 30 }],
  },
  {
    id: "veg-sandwich",
    name: "Grilled Veg Sandwich",
    category: "snacks",
    price: 150,
    comesWithCombo: true,
    shortDesc: "Toasted sandwich with fries on the side.",
    longDesc:
      "Grilled multigrain sandwich with cucumber, tomato, cheese and mint chutney — comes with a handful of crispy fries.",
    photo: "/menu/veg-sandwich.jpg",
    isVeg: true,
    spiceLevel: 0,
    ingredients: ["Multigrain bread", "Cheese", "Cucumber", "Tomato", "Mint chutney", "Fries"],
    layers: [],
  },

  // ---------------- MAIN / SEKUWA ----------------
  {
    id: "chicken-sekuwa",
    name: "Chicken Sekuwa Plate",
    nameNp: "कुखुरा सेकुवा",
    category: "main",
    price: 280,
    mealdealPrice: 390,
    shortDesc: "Charcoal-grilled marinated chicken with beaten rice.",
    longDesc:
      "Boneless chicken marinated in mustard oil, garlic, ginger and Nepali spices, then grilled over charcoal. Served with chiura (beaten rice) and onion-chilli salad.",
    photo: "/menu/chicken-sekuwa.jpg",
    isVeg: false,
    spiceLevel: 2,
    isBestseller: true,
    isHalal: true,
    ingredients: ["Boneless chicken", "Mustard oil", "Garlic", "Ginger", "Chiura"],
    layers: [],
    addOns: [
      { name: "Extra chiura", price: 40 },
      { name: "Green chilli salad", price: 30 },
    ],
    comboOptions: ["+ Plain rice", "+ Coke 250ml"],
  },
  {
    id: "mutton-sekuwa",
    name: "Mutton Sekuwa Plate",
    nameNp: "खसी सेकुवा",
    category: "main",
    price: 420,
    mealdealPrice: 540,
    shortDesc: "Tender grilled mutton, chiura & spicy achar.",
    longDesc:
      "Slow-marinated mutton chunks grilled over charcoal until smoky and tender. A proper sekuwa plate with chiura, achar and raw onion.",
    photo: "/menu/mutton-sekuwa.jpg",
    isVeg: false,
    spiceLevel: 2,
    isHalal: true,
    ingredients: ["Mutton", "Mustard oil", "Timur", "Garlic", "Chiura"],
    layers: [],
    addOns: [{ name: "Extra chiura", price: 40 }],
  },
  {
    id: "buff-choila",
    name: "Buff Choila",
    nameNp: "रांगा छोयला",
    category: "main",
    price: 260,
    shortDesc: "Smoky spiced grilled buff, Newari style.",
    longDesc:
      "Grilled buff tossed with mustard oil, roasted timur, garlic, ginger and fiery chilli. Sharp, smoky and built for chiura.",
    photo: "/menu/buff-choila.jpg",
    isVeg: false,
    spiceLevel: 3,
    isHalal: true,
    ingredients: ["Grilled buff", "Mustard oil", "Timur", "Garlic", "Dried chilli"],
    layers: [],
    addOns: [{ name: "Extra chiura", price: 40 }],
  },
  {
    id: "paneer-tikka-masala",
    name: "Paneer Tikka Masala",
    nameNp: "पनिर टिक्का",
    category: "main",
    price: 320,
    mealdealPrice: 430,
    shortDesc: "Grilled paneer in a creamy tomato gravy.",
    longDesc:
      "Charred paneer cubes simmered in a rich tomato, cashew and butter gravy with kasuri methi. Comes with two butter naan in the mealdeal.",
    photo: "/menu/paneer-tikka-masala.jpg",
    isVeg: true,
    spiceLevel: 1,
    ingredients: ["Paneer", "Tomato", "Cashew", "Butter", "Kasuri methi"],
    layers: [],
    addOns: [
      { name: "Extra naan", price: 50 },
      { name: "Extra gravy", price: 60 },
    ],
    comboOptions: ["+ 2 Butter naan", "+ Jeera rice"],
  },
  {
    id: "dal-bhat-set",
    name: "Veg Dal Bhat Set",
    nameNp: "दाल भात",
    category: "main",
    price: 260,
    comesWithCombo: true,
    shortDesc: "Rice, dal, tarkari, achar, saag & papad.",
    longDesc:
      "The everyday Nepali plate done right — steamed rice, lentil dal, seasonal vegetable tarkari, saag, achar and a crisp papad. Free refills of rice and dal in-store; one serve on delivery.",
    photo: "/menu/dal-bhat-set.jpg",
    isVeg: true,
    spiceLevel: 1,
    isBestseller: true,
    ingredients: ["Rice", "Dal", "Seasonal tarkari", "Saag", "Achar", "Papad"],
    layers: [],
    addOns: [
      { name: "Add chicken curry", price: 120 },
      { name: "Add mutton curry", price: 180 },
    ],
  },

  // ---------------- RICE / BIRYANI ----------------
  {
    id: "chicken-biryani",
    name: "Chicken Biryani",
    nameNp: "कुखुरा बिरयानी",
    category: "rice",
    price: 320,
    mealdealPrice: 410,
    shortDesc: "Dum-cooked basmati with chicken & raita.",
    longDesc:
      "Long-grain basmati layered with marinated chicken, fried onions and whole spices, sealed and cooked on dum. Served with cooling raita.",
    photo: "/menu/chicken-biryani.jpg",
    isVeg: false,
    spiceLevel: 2,
    isBestseller: true,
    isHalal: true,
    ingredients: ["Basmati rice", "Chicken", "Fried onion", "Whole spices", "Raita"],
    layers: ["Fried onion & herbs", "Spiced chicken", "Saffron basmati", "Plain basmati"],
    addOns: [
      { name: "Extra raita", price: 30 },
      { name: "Boiled egg", price: 30 },
    ],
    comboOptions: ["+ Coke 250ml", "+ Sweet Lassi"],
  },
  {
    id: "mutton-biryani",
    name: "Mutton Biryani",
    nameNp: "खसी बिरयानी",
    category: "rice",
    price: 450,
    mealdealPrice: 560,
    shortDesc: "Slow-cooked mutton dum biryani with raita.",
    longDesc:
      "Bone-in mutton slow-cooked with basmati, saffron and fried onions until fall-apart tender. Rich, fragrant and generous.",
    photo: "/menu/mutton-biryani.jpg",
    isVeg: false,
    spiceLevel: 2,
    isHalal: true,
    ingredients: ["Basmati rice", "Mutton", "Saffron", "Fried onion", "Raita"],
    layers: ["Fried onion & herbs", "Spiced mutton", "Saffron basmati", "Plain basmati"],
    addOns: [{ name: "Extra raita", price: 30 }],
  },
  {
    id: "egg-fried-rice",
    name: "Egg Fried Rice",
    category: "rice",
    price: 200,
    mealdealPrice: 280,
    shortDesc: "Wok-tossed rice with egg & spring onion.",
    longDesc:
      "Day-fresh rice tossed hard over high flame with egg, spring onion, soy and a touch of garlic. Simple, hot, satisfying.",
    photo: "/menu/egg-fried-rice.jpg",
    isVeg: false,
    spiceLevel: 1,
    ingredients: ["Rice", "Egg", "Spring onion", "Soy sauce", "Garlic"],
    layers: [],
    addOns: [{ name: "Extra egg", price: 30 }],
  },
  {
    id: "veg-jeera-rice",
    name: "Veg Jeera Rice",
    category: "rice",
    price: 170,
    shortDesc: "Cumin-tempered basmati with peas.",
    longDesc:
      "Fluffy basmati tempered with cumin, whole spices and green peas. The perfect partner for any gravy.",
    photo: "/menu/veg-jeera-rice.jpg",
    isVeg: true,
    spiceLevel: 0,
    ingredients: ["Basmati rice", "Cumin", "Green peas", "Ghee"],
    layers: [],
  },

  // ---------------- NOODLES ----------------
  {
    id: "chicken-chowmein",
    name: "Chicken Chowmein",
    nameNp: "कुखुरा चाउचाउ",
    category: "noodles",
    price: 220,
    mealdealPrice: 300,
    shortDesc: "Street-style stir-fried noodles with chicken.",
    longDesc:
      "Wok-fried noodles with chicken, cabbage, carrot, capsicum and a smoky soy-chilli toss. Properly charred, just like the street.",
    photo: "/menu/chicken-chowmein.jpg",
    isVeg: false,
    spiceLevel: 1,
    isBestseller: true,
    isHalal: true,
    ingredients: ["Noodles", "Chicken", "Cabbage", "Carrot", "Soy sauce"],
    layers: [],
    addOns: [
      { name: "Fried egg on top", price: 30 },
      { name: "Extra chicken", price: 80 },
    ],
  },
  {
    id: "veg-thukpa",
    name: "Veg Thukpa",
    nameNp: "तरकारी थुक्पा",
    category: "noodles",
    price: 190,
    shortDesc: "Himalayan noodle soup, warming & brothy.",
    longDesc:
      "A steaming bowl of hand-pulled noodles in a clear vegetable broth with garlic, ginger and seasonal greens. Comfort in a bowl.",
    photo: "/menu/veg-thukpa.jpg",
    isVeg: true,
    spiceLevel: 1,
    ingredients: ["Noodles", "Vegetable broth", "Cabbage", "Carrot", "Ginger"],
    layers: ["Greens & chilli oil", "Noodles", "Clear broth"],
    addOns: [{ name: "Add egg", price: 30 }],
  },
  {
    id: "buff-hakka-noodles",
    name: "Buff Hakka Noodles",
    category: "noodles",
    price: 240,
    mealdealPrice: 320,
    shortDesc: "Indo-Chinese hakka noodles with buff.",
    longDesc:
      "Thin hakka noodles tossed with buff, peppers and a punchy schezwan-soy sauce. Spicy, slick and addictive.",
    photo: "/menu/buff-hakka-noodles.jpg",
    isVeg: false,
    spiceLevel: 2,
    isHalal: true,
    ingredients: ["Hakka noodles", "Buff", "Capsicum", "Schezwan", "Soy sauce"],
    layers: [],
    addOns: [{ name: "Extra buff", price: 90 }],
  },

  // ---------------- PURE VEG ----------------
  {
    id: "mushroom-chilly",
    name: "Mushroom Chilly",
    category: "veg",
    price: 250,
    shortDesc: "Crispy mushrooms in sweet-spicy chilli sauce.",
    longDesc:
      "Button mushrooms battered, fried and tossed with onion, capsicum and a glossy sweet-chilli-soy sauce. Great with fried rice.",
    photo: "/menu/mushroom-chilly.jpg",
    isVeg: true,
    spiceLevel: 2,
    isNew: true,
    ingredients: ["Mushroom", "Capsicum", "Onion", "Chilli sauce", "Soy sauce"],
    layers: [],
    addOns: [{ name: "Make it gravy", price: 40 }],
  },
  {
    id: "paneer-butter-masala",
    name: "Paneer Butter Masala",
    nameNp: "पनिर बटर मसला",
    category: "veg",
    price: 300,
    mealdealPrice: 410,
    shortDesc: "Soft paneer in silky buttery tomato gravy.",
    longDesc:
      "Cottage cheese cubes in a velvety tomato-butter gravy finished with cream and a whisper of sugar. Mealdeal adds two butter naan.",
    photo: "/menu/paneer-butter-masala.jpg",
    isVeg: true,
    spiceLevel: 1,
    ingredients: ["Paneer", "Tomato", "Butter", "Cream", "Kasuri methi"],
    layers: [],
    addOns: [{ name: "Extra naan", price: 50 }],
    comboOptions: ["+ 2 Butter naan", "+ Jeera rice"],
  },
  {
    id: "aloo-tama",
    name: "Aloo Tama",
    nameNp: "आलु तामा",
    category: "veg",
    price: 220,
    shortDesc: "Tangy potato & bamboo-shoot curry with beans.",
    longDesc:
      "A beloved Newari curry of potato, fermented bamboo shoot (tama) and black-eyed beans in a tangy, spiced broth. Best with rice.",
    photo: "/menu/aloo-tama.jpg",
    isVeg: true,
    spiceLevel: 2,
    ingredients: ["Potato", "Bamboo shoot", "Black-eyed beans", "Turmeric", "Timur"],
    layers: [],
  },

  // ---------------- COMBO ----------------
  {
    id: "nepali-thali",
    name: "Nepali Thali (1 Person)",
    nameNp: "नेपाली थाली",
    category: "combo",
    price: 380,
    comesWithCombo: true,
    shortDesc: "Rice, dal, meat curry, veg, achar & dessert.",
    longDesc:
      "A complete single-person thali — rice, dal, a meat curry, seasonal vegetable, saag, achar, papad and a small sweet to finish.",
    photo: "/menu/nepali-thali.jpg",
    isVeg: false,
    spiceLevel: 1,
    isHalal: true,
    ingredients: ["Rice", "Dal", "Chicken curry", "Tarkari", "Achar", "Sweet"],
    layers: [],
    addOns: [{ name: "Upgrade to mutton curry", price: 90 }],
  },
  {
    id: "family-feast-pack",
    name: "Family Feast Pack",
    nameNp: "फ्यामिली प्याक",
    category: "combo",
    price: 1499,
    originalPrice: 1899,
    comesWithCombo: true,
    shortDesc: "Feeds 4 — biryani, momo, sekuwa, sides & drinks.",
    longDesc:
      "Our biggest value box, built for four: 1 full chicken biryani, 10 pcs chicken momo, a chicken sekuwa plate, crispy fries, achar plate and 2 large Coke. Save Rs. 400.",
    photo: "/menu/family-feast-pack.jpg",
    isVeg: false,
    spiceLevel: 2,
    isBestseller: true,
    isHalal: true,
    ingredients: [
      "Chicken biryani",
      "10 pcs chicken momo",
      "Chicken sekuwa",
      "Crispy fries",
      "Achar plate",
      "2 × Coke 1L",
    ],
    layers: [],
  },

  // ---------------- SIDES ----------------
  {
    id: "crispy-fries",
    name: "Crispy Fries",
    category: "sides",
    price: 130,
    shortDesc: "Golden salted fries with house mayo.",
    longDesc: "Hand-cut potatoes double-fried to a crisp, dusted with salt and served with garlic mayo.",
    photo: "/menu/crispy-fries.jpg",
    isVeg: true,
    spiceLevel: 0,
    ingredients: ["Potato", "Salt", "Garlic mayo"],
    layers: [],
    addOns: [{ name: "Make it peri-peri", price: 30 }],
  },
  {
    id: "aloo-chop",
    name: "Aloo Chop",
    nameNp: "आलु चप",
    category: "sides",
    price: 110,
    shortDesc: "Spiced mashed-potato fritters (4 pcs).",
    longDesc: "Mashed potato spiced with cumin and coriander, coated in gram-flour batter and deep-fried. Served with achar.",
    photo: "/menu/aloo-chop.jpg",
    isVeg: true,
    spiceLevel: 1,
    ingredients: ["Potato", "Gram flour", "Cumin", "Coriander", "Achar"],
    layers: [],
  },
  {
    id: "achar-plate",
    name: "Achar Plate",
    nameNp: "अचार",
    category: "sides",
    price: 90,
    shortDesc: "Trio of house pickles — sesame, tomato, radish.",
    longDesc: "A small plate of three house achars: sesame-tomato, fiery dalle, and tangy radish. The table essential.",
    photo: "/menu/achar-plate.jpg",
    isVeg: true,
    spiceLevel: 3,
    ingredients: ["Sesame-tomato achar", "Dalle chilli", "Radish", "Timur"],
    layers: [],
  },

  // ---------------- DRINKS ----------------
  {
    id: "sweet-lassi",
    name: "Sweet Lassi",
    nameNp: "मिठो लस्सी",
    category: "drinks",
    price: 120,
    shortDesc: "Chilled sweet yoghurt drink.",
    longDesc: "Thick house-set curd blended with sugar and a pinch of cardamom, served ice-cold.",
    photo: "/menu/sweet-lassi.jpg",
    isVeg: true,
    spiceLevel: 0,
    ingredients: ["Curd", "Sugar", "Cardamom"],
    layers: [],
  },
  {
    id: "masala-chiya",
    name: "Masala Chiya",
    nameNp: "मसला चिया",
    category: "drinks",
    price: 60,
    shortDesc: "Spiced Nepali milk tea.",
    longDesc: "Black tea simmered with milk, cardamom, ginger and cinnamon — the everyday Nepali cup.",
    photo: "/menu/masala-chiya.jpg",
    isVeg: true,
    spiceLevel: 0,
    ingredients: ["Tea", "Milk", "Cardamom", "Ginger", "Cinnamon"],
    layers: [],
  },
  {
    id: "coca-cola-250",
    name: "Coca-Cola 250ml",
    category: "drinks",
    price: 70,
    shortDesc: "Chilled bottle of Coke.",
    longDesc: "Ice-cold 250ml Coca-Cola.",
    photo: "/menu/coca-cola-250.jpg",
    isVeg: true,
    spiceLevel: 0,
    ingredients: ["Coca-Cola"],
    layers: [],
  },
];
