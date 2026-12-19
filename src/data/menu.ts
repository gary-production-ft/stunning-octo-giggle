export type MealPeriod = "breakfast" | "lunch-dinner";

export type DietaryType = "V" | "N" | "N(egg)";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  dietary: DietaryType;
  category: string;
  mealPeriod: MealPeriod;
  variants?: string[];
  variantLabel?: string;
}

export interface MenuCategory {
  id: string;
  title: string;
  subtitle?: string;
  mealPeriod: MealPeriod;
}

export const BRAND_INFO = {
  name: "Elivaas",
  location: "Igatpuri",
  headline: "Soulful flavours & everyday classics",
  tagline: "Every meal feels like home",
  subTagline: "From chai to dessert",
  promise: "Freshly prepared. No shortcuts.",
  allergenNote:
    "Some items may contain traces of nuts, dairy or gluten. Ask your server.",
  rules: {
    breakfast: "Choose 2 items total from any breakfast category.",
    "lunch-dinner": "Free pick — build a meal across any course.",
  },
} as const;

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "indian-hot",
    title: "Indian Hot",
    subtitle: "Warm, comforting homestyle morning favourites",
    mealPeriod: "breakfast",
  },
  {
    id: "continental",
    title: "Continental",
    subtitle: "Light classics, eggs to order & griddle favourites",
    mealPeriod: "breakfast",
  },
  {
    id: "veg-of-the-day",
    title: "Veg of the Day",
    subtitle: "Seasonal & homestyle vegetable preparations",
    mealPeriod: "lunch-dinner",
  },
  {
    id: "paneer-chicken",
    title: "Paneer & Chicken",
    subtitle: "Rich, slow-simmered curries and kadhai specials",
    mealPeriod: "lunch-dinner",
  },
  {
    id: "rice-breads",
    title: "Rice & Breads",
    subtitle: "All vegetarian — fragrant basmati & whole-wheat rotis",
    mealPeriod: "lunch-dinner",
  },
  {
    id: "salads",
    title: "Salads",
    subtitle: "All vegetarian — crisp, fresh accompaniments",
    mealPeriod: "lunch-dinner",
  },
  {
    id: "papad",
    title: "Papad",
    subtitle: "All vegetarian — crispy or flame-roasted crunch",
    mealPeriod: "lunch-dinner",
  },
  {
    id: "desserts",
    title: "Desserts",
    subtitle: "All vegetarian — a sweet finale to your meal",
    mealPeriod: "lunch-dinner",
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // BREAKFAST — Indian Hot
  {
    id: "bf-paratha",
    name: "Paratha",
    description: "Stuffed paratha with filling",
    dietary: "V",
    category: "indian-hot",
    mealPeriod: "breakfast",
    variantLabel: "Choose filling",
    variants: ["Aloo", "Gobi", "Paneer", "Mix"],
  },
  {
    id: "bf-poha",
    name: "Poha",
    description: "Flattened rice, onions, spices, herbs, lemon, peanuts",
    dietary: "V",
    category: "indian-hot",
    mealPeriod: "breakfast",
  },
  {
    id: "bf-upma",
    name: "Upma",
    description: "Savoury semolina porridge with spices and vegetables",
    dietary: "V",
    category: "indian-hot",
    mealPeriod: "breakfast",
  },
  {
    id: "bf-puri-bhaji",
    name: "Puri Bhaji",
    description: "Puffed whole wheat bread with spiced potato curry",
    dietary: "V",
    category: "indian-hot",
    mealPeriod: "breakfast",
  },
  {
    id: "bf-idli-sambhar",
    name: "Idli Sambhar",
    description: "Steamed rice cakes, chutney and sambar",
    dietary: "V",
    category: "indian-hot",
    mealPeriod: "breakfast",
  },
  {
    id: "bf-chole-bhature",
    name: "Chole Bhature",
    description: "Puffed maida bread with chickpea curry",
    dietary: "V",
    category: "indian-hot",
    mealPeriod: "breakfast",
  },
  {
    id: "bf-masala-vermicelli",
    name: "Masala Vermicelli",
    description: "Spiced vermicelli with veggies",
    dietary: "V",
    category: "indian-hot",
    mealPeriod: "breakfast",
  },
  {
    id: "bf-masala-uttapam",
    name: "Masala Uttapam",
    description: "Thick rice pancake topped with spiced veggies",
    dietary: "V",
    category: "indian-hot",
    mealPeriod: "breakfast",
  },
  {
    id: "bf-misal-pao",
    name: "Misal Pao",
    description: "Spicy sprout curry with soft pav",
    dietary: "V",
    category: "indian-hot",
    mealPeriod: "breakfast",
  },

  // BREAKFAST — Continental
  {
    id: "bf-veg-sandwich",
    name: "Veg Sandwich",
    description: "Fresh vegetables between buttered bread",
    dietary: "V",
    category: "continental",
    mealPeriod: "breakfast",
  },
  {
    id: "bf-oats-porridge",
    name: "Oats & Porridge",
    description: "Warm wholesome oats prepared your way",
    dietary: "V",
    category: "continental",
    mealPeriod: "breakfast",
  },
  {
    id: "bf-eggs-to-order",
    name: "Eggs To Order",
    description: "Sunny side up, omelette, boiled",
    dietary: "N",
    category: "continental",
    mealPeriod: "breakfast",
    variantLabel: "Preparation",
    variants: ["Sunny side up", "Omelette", "Boiled"],
  },
  {
    id: "bf-pancakes",
    name: "Pancakes",
    description: "Fluffy griddle cakes with butter and sweet drizzle",
    dietary: "N(egg)",
    category: "continental",
    mealPeriod: "breakfast",
  },
  {
    id: "bf-akuri-toast",
    name: "Akuri With Toast",
    description: "Creamy spiced scrambled eggs, buttered toast",
    dietary: "N",
    category: "continental",
    mealPeriod: "breakfast",
  },

  // LUNCH & DINNER — Veg of the Day
  {
    id: "ld-veg-kolhapuri",
    name: "Veg Kolhapuri",
    description: "Spicy mixed vegetable curry, Kolhapuri masala",
    dietary: "V",
    category: "veg-of-the-day",
    mealPeriod: "lunch-dinner",
  },
  {
    id: "ld-mushroom-do-pyaza",
    name: "Mushroom Do Pyaza",
    description: "Mushrooms with onions in gravy",
    dietary: "V",
    category: "veg-of-the-day",
    mealPeriod: "lunch-dinner",
  },
  {
    id: "ld-jeera-aloo",
    name: "Jeera Aloo",
    description: "Stir-fried potatoes, cumin, mild spices",
    dietary: "V",
    category: "veg-of-the-day",
    mealPeriod: "lunch-dinner",
  },
  {
    id: "ld-mix-veg",
    name: "Mix Veg",
    description: "Seasonal vegetables in homestyle gravy",
    dietary: "V",
    category: "veg-of-the-day",
    mealPeriod: "lunch-dinner",
  },

  // LUNCH & DINNER — Paneer / Chicken
  {
    id: "ld-butter-paneer-masala",
    name: "Butter Paneer Masala",
    description: "Paneer in buttery tomato gravy",
    dietary: "V",
    category: "paneer-chicken",
    mealPeriod: "lunch-dinner",
  },
  {
    id: "ld-kadhai-paneer",
    name: "Kadhai Paneer",
    description: "Paneer in creamy cardamom-scented onion gravy",
    dietary: "V",
    category: "paneer-chicken",
    mealPeriod: "lunch-dinner",
  },
  {
    id: "ld-paneer-lababdar",
    name: "Paneer Lababdar",
    description: "Paneer in creamy tomato gravy",
    dietary: "V",
    category: "paneer-chicken",
    mealPeriod: "lunch-dinner",
  },
  {
    id: "ld-matar-paneer",
    name: "Matar Paneer",
    description: "Cottage cheese and green peas in creamy gravy",
    dietary: "V",
    category: "paneer-chicken",
    mealPeriod: "lunch-dinner",
  },
  {
    id: "ld-paneer-do-pyaza",
    name: "Paneer Do Pyaza",
    description: "Paneer with double onions in spiced gravy",
    dietary: "V",
    category: "paneer-chicken",
    mealPeriod: "lunch-dinner",
  },
  {
    id: "ld-butter-chicken",
    name: "Butter Chicken",
    description: "Chicken in buttery rich smooth tomato gravy",
    dietary: "N",
    category: "paneer-chicken",
    mealPeriod: "lunch-dinner",
  },
  {
    id: "ld-chicken-curry",
    name: "Chicken Curry",
    description: "Tender chicken in homestyle onion-tomato gravy",
    dietary: "N",
    category: "paneer-chicken",
    mealPeriod: "lunch-dinner",
  },
  {
    id: "ld-bhuna-chicken",
    name: "Bhuna Chicken",
    description: "Slow-cooked in rich spiced masala",
    dietary: "N",
    category: "paneer-chicken",
    mealPeriod: "lunch-dinner",
  },
  {
    id: "ld-kadhai-chicken",
    name: "Kadhai Chicken",
    description: "Chicken with onion and bell peppers in kadhai gravy",
    dietary: "N",
    category: "paneer-chicken",
    mealPeriod: "lunch-dinner",
  },
  {
    id: "ld-chicken-lababdar",
    name: "Chicken Lababdar",
    description: "Rich creamy tomato gravy",
    dietary: "N",
    category: "paneer-chicken",
    mealPeriod: "lunch-dinner",
  },
  {
    id: "ld-chicken-kolhapuri",
    name: "Chicken Kolhapuri",
    description: "Maharashtrian chicken curry",
    dietary: "N",
    category: "paneer-chicken",
    mealPeriod: "lunch-dinner",
  },

  // LUNCH & DINNER — Rice & Breads
  {
    id: "ld-steam-rice",
    name: "Steam Rice",
    description: "Fluffy plain steamed rice",
    dietary: "V",
    category: "rice-breads",
    mealPeriod: "lunch-dinner",
  },
  {
    id: "ld-jeera-rice",
    name: "Jeera Rice",
    description: "Basmati tempered with cumin",
    dietary: "V",
    category: "rice-breads",
    mealPeriod: "lunch-dinner",
  },
  {
    id: "ld-veg-pulao",
    name: "Veg Pulao",
    description: "Fragrant rice cooked with vegetables",
    dietary: "V",
    category: "rice-breads",
    mealPeriod: "lunch-dinner",
  },
  {
    id: "ld-tawa-chapati",
    name: "Tawa Chapati",
    description: "Soft whole-wheat flatbread",
    dietary: "V",
    category: "rice-breads",
    mealPeriod: "lunch-dinner",
  },
  {
    id: "ld-butter-chapati",
    name: "Butter Chapati",
    description: "Whole-wheat flatbread with butter",
    dietary: "V",
    category: "rice-breads",
    mealPeriod: "lunch-dinner",
  },
  {
    id: "ld-paratha",
    name: "Paratha",
    description: "Soft layered whole-wheat flatbread",
    dietary: "V",
    category: "rice-breads",
    mealPeriod: "lunch-dinner",
  },

  // LUNCH & DINNER — Salads
  {
    id: "ld-green-salad",
    name: "Farm Fresh Green Salad",
    description: "Crisp seasonal greens and garden vegetables",
    dietary: "V",
    category: "salads",
    mealPeriod: "lunch-dinner",
  },
  {
    id: "ld-kachumber-salad",
    name: "Kachumber Salad",
    description: "Finely diced cucumber, tomato, onion with lemon & herbs",
    dietary: "V",
    category: "salads",
    mealPeriod: "lunch-dinner",
  },
  {
    id: "ld-sprout-salad",
    name: "Sprout Salad",
    description: "Wholesome sprouted lentils tossed with mild spices & lemon",
    dietary: "V",
    category: "salads",
    mealPeriod: "lunch-dinner",
  },

  // LUNCH & DINNER — Papad
  {
    id: "ld-fry-papad",
    name: "Fry Papad",
    description: "Deep-fried, crispy",
    dietary: "V",
    category: "papad",
    mealPeriod: "lunch-dinner",
  },
  {
    id: "ld-roasted-papad",
    name: "Roasted Papad",
    description: "Flame-roasted, crunchy",
    dietary: "V",
    category: "papad",
    mealPeriod: "lunch-dinner",
  },

  // LUNCH & DINNER — Desserts
  {
    id: "ld-ice-cream",
    name: "Choice of Ice Cream",
    description: "Ask your server for today's flavours",
    dietary: "V",
    category: "desserts",
    mealPeriod: "lunch-dinner",
  },
  {
    id: "ld-gulab-jamun",
    name: "Gulab Jamun",
    description: "Soft milk dumplings in sugar syrup",
    dietary: "V",
    category: "desserts",
    mealPeriod: "lunch-dinner",
  },
  {
    id: "ld-dessert-of-the-day",
    name: "Dessert of the Day",
    description: "Chef's pick",
    dietary: "V",
    category: "desserts",
    mealPeriod: "lunch-dinner",
  },
];
