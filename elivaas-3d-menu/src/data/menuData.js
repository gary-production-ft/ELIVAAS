// Complete Elivaas · Igatpuri Menu Data (43 dishes, zero skipped)

export const BRAND = {
  name: "ELIVAAS",
  location: "IGATPURI",
  title: "Soulful flavours & everyday classics",
  tagline: "Every meal feels like home · From chai to dessert · Freshly prepared. No shortcuts.",
  allergenNote: "Note: Some food items may contain traces of nuts, dairy, or gluten. Please ask your server for details."
};

export const SECTIONS = [
  { id: "breakfast", label: "Wholesome Breakfasts", rule: "Choose 2 items total from any breakfast category", maxItems: 2 },
  { id: "lunchDinner", label: "Lunch & Dinner", rule: "Free pick — build a meal at your own pace", maxItems: null },
  { id: "dessertsSnacks", label: "Desserts & Snacks", rule: "Salads, Papad & Desserts — free pick", maxItems: null }
];

export const MENU_ITEMS = [
  // BREAKFAST — Indian Hot (9)
  { id: "bf-paratha", section: "breakfast", cat: "Indian Hot", name: "Paratha (Aloo/Gobi/Paneer/Mix)", diet: "V", art: "roti", desc: "Stuffed paratha with filling.", options: ["Aloo", "Gobi", "Paneer", "Mix"] },
  { id: "bf-poha", section: "breakfast", cat: "Indian Hot", name: "Poha", diet: "V", art: "rice", desc: "Flattened rice made with onions, spices, herbs, lemon juice & peanuts." },
  { id: "bf-upma", section: "breakfast", cat: "Indian Hot", name: "Upma", diet: "V", art: "rice", desc: "Savoury semolina porridge tempered with spices and vegetables." },
  { id: "bf-puri-bhaji", section: "breakfast", cat: "Indian Hot", name: "Puri Bhaji", diet: "V", art: "puri", desc: "Deep fried puffed whole wheat bread served with spiced potato curry." },
  { id: "bf-idli-sambhar", section: "breakfast", cat: "Indian Hot", name: "Idli Sambhar", diet: "V", art: "idli", desc: "Steamed rice cakes served with chutney & sambar." },
  { id: "bf-chole-bhature", section: "breakfast", cat: "Indian Hot", name: "Chole Bhature", diet: "V", art: "puri", desc: "Deep fried puffed all purpose flour (maida) bread served with chickpea curry." },
  { id: "bf-masala-vermicelli", section: "breakfast", cat: "Indian Hot", name: "Masala Vermicelli", diet: "V", art: "rice", desc: "Spiced vermicelli with veggies." },
  { id: "bf-masala-uttapam", section: "breakfast", cat: "Indian Hot", name: "Masala Uttapam", diet: "V", art: "idli", desc: "Thick rice pancake topped with spiced veggies." },
  { id: "bf-misal-pao", section: "breakfast", cat: "Indian Hot", name: "Misal Pao", diet: "V", art: "curry", desc: "Spicy sprout curry served with soft pav." },

  // BREAKFAST — Continental (5)
  { id: "bf-veg-sandwich", section: "breakfast", cat: "Continental", name: "Veg Sandwich", diet: "V", art: "sandwich", desc: "Fresh vegetables layered between buttered bread slices." },
  { id: "bf-oats-porridge", section: "breakfast", cat: "Continental", name: "Oats & Porridge", diet: "V", art: "oats", desc: "Warm, wholesome oats prepared your way." },
  { id: "bf-eggs-to-order", section: "breakfast", cat: "Continental", name: "Eggs To Order", diet: "N", art: "egg", desc: "Sunny side up, Omelette, Boiled.", options: ["Sunny side up", "Omelette", "Boiled"] },
  { id: "bf-pancakes", section: "breakfast", cat: "Continental", name: "Pancakes", diet: "N(egg)", art: "pancake", desc: "Soft, fluffy griddle cake served with butter and sweet drizzle." },
  { id: "bf-akuri-toast", section: "breakfast", cat: "Continental", name: "Akuri With Toast", diet: "N", art: "egg", desc: "Creamy spiced scrambled eggs served with buttered toast." },

  // LUNCH & DINNER — Veg of the Day (4)
  { id: "ld-veg-kolhapuri", section: "lunchDinner", cat: "Veg of the Day", name: "Veg Kolhapuri", diet: "V", art: "curry", desc: "Spicy mixed vegetable curry with Kolhapuri masala." },
  { id: "ld-mushroom-do-pyaza", section: "lunchDinner", cat: "Veg of the Day", name: "Mushroom Do Pyaza", diet: "V", art: "curry", desc: "Mushrooms with onions in gravy." },
  { id: "ld-jeera-aloo", section: "lunchDinner", cat: "Veg of the Day", name: "Jeera Aloo", diet: "V", art: "curry", desc: "Stir-fried potatoes seasoned with cumin seeds and mild spices." },
  { id: "ld-mix-veg", section: "lunchDinner", cat: "Veg of the Day", name: "Mix Veg", diet: "V", art: "curry", desc: "Assorted seasonal vegetables cooked in homestyle gravy." },

  // LUNCH & DINNER — Paneer / Chicken (11)
  { id: "ld-butter-paneer-masala", section: "lunchDinner", cat: "Paneer / Chicken", name: "Butter Paneer Masala", diet: "V", art: "curry", desc: "Paneer in buttery tomato gravy." },
  { id: "ld-kadhai-paneer", section: "lunchDinner", cat: "Paneer / Chicken", name: "Kadhai Paneer", diet: "V", art: "curry", desc: "Paneer in creamy cardamom-scented onion gravy." },
  { id: "ld-paneer-lababdar", section: "lunchDinner", cat: "Paneer / Chicken", name: "Paneer Lababdar", diet: "V", art: "curry", desc: "Paneer in creamy tomato gravy." },
  { id: "ld-matar-paneer", section: "lunchDinner", cat: "Paneer / Chicken", name: "Matar Paneer", diet: "V", art: "curry", desc: "Cottage cheese and green peas in creamy gravy." },
  { id: "ld-paneer-do-pyaza", section: "lunchDinner", cat: "Paneer / Chicken", name: "Paneer Do Pyaza", diet: "V", art: "curry", desc: "Paneer with double onions in spiced gravy." },
  { id: "ld-butter-chicken", section: "lunchDinner", cat: "Paneer / Chicken", name: "Butter Chicken", diet: "N", art: "curry", desc: "Traditional Indian chicken chunks simmered in buttery rich and smooth tomato gravy." },
  { id: "ld-chicken-curry", section: "lunchDinner", cat: "Paneer / Chicken", name: "Chicken Curry", diet: "N", art: "curry", desc: "Tender chicken cooked in home style onion tomato based gravy." },
  { id: "ld-bhuna-chicken", section: "lunchDinner", cat: "Paneer / Chicken", name: "Bhuna Chicken", diet: "N", art: "curry", desc: "Chicken slow-cooked in rich, spiced masala." },
  { id: "ld-kadhai-chicken", section: "lunchDinner", cat: "Paneer / Chicken", name: "Kadhai Chicken", diet: "N", art: "curry", desc: "Chicken cooked with onion and bell peppers in kadhai gravy." },
  { id: "ld-chicken-lababdar", section: "lunchDinner", cat: "Paneer / Chicken", name: "Chicken Lababdar", diet: "N", art: "curry", desc: "In rich, creamy tomato gravy." },
  { id: "ld-chicken-kolhapuri", section: "lunchDinner", cat: "Paneer / Chicken", name: "Chicken Kolhapuri", diet: "N", art: "curry", desc: "Maharashtrian chicken curry." },

  // LUNCH & DINNER — Rice & Breads (6)
  { id: "ld-steam-rice", section: "lunchDinner", cat: "Rice & Breads", name: "Steam Rice", diet: "V", art: "rice", desc: "Fluffy plain steamed rice." },
  { id: "ld-jeera-rice", section: "lunchDinner", cat: "Rice & Breads", name: "Jeera Rice", diet: "V", art: "rice", desc: "Basmati rice tempered with cumin seeds." },
  { id: "ld-veg-pulao", section: "lunchDinner", cat: "Rice & Breads", name: "Veg Pulao", diet: "V", art: "rice", desc: "Fragrant basmati rice cooked with garden vegetables." },
  { id: "ld-tawa-chapati", section: "lunchDinner", cat: "Rice & Breads", name: "Tawa Chapati", diet: "V", art: "roti", desc: "Soft whole-wheat flatbread." },
  { id: "ld-butter-chapati", section: "lunchDinner", cat: "Rice & Breads", name: "Butter Chapati", diet: "V", art: "roti", desc: "Soft whole-wheat flatbread with butter." },
  { id: "ld-paratha", section: "lunchDinner", cat: "Rice & Breads", name: "Paratha", slug: "paratha-plain", diet: "V", art: "roti", desc: "Soft whole-wheat flatbread." },

  // DESSERTS & SNACKS (also available in Lunch & Dinner) — 8 items
  { id: "ds-green-salad", section: "dessertsSnacks", alsoLunch: true, cat: "Salads", name: "Farm Fresh Green Salad", diet: "V", art: "salad", desc: "Greens, fresh and refreshing." },
  { id: "ds-kachumber-salad", section: "dessertsSnacks", alsoLunch: true, cat: "Salads", name: "Kachumber Salad", diet: "V", art: "salad", desc: "Fresh chopped veggies." },
  { id: "ds-sprout-salad", section: "dessertsSnacks", alsoLunch: true, cat: "Salads", name: "Sprout Salad", diet: "V", art: "salad", desc: "Fresh sprouts tossed with light seasoning." },
  { id: "ds-fry-papad", section: "dessertsSnacks", alsoLunch: true, cat: "Papad", name: "Fry Papad", diet: "V", art: "papad", desc: "Deep-fried crispy papad." },
  { id: "ds-roasted-papad", section: "dessertsSnacks", alsoLunch: true, cat: "Papad", name: "Roasted Papad", diet: "V", art: "papad", desc: "Flame-roasted crunchy papad." },
  { id: "ds-ice-cream", section: "dessertsSnacks", alsoLunch: true, cat: "Desserts", name: "Choice of Ice Cream", diet: "V", art: "dessert", desc: "Chilled creamy ice cream." },
  { id: "ds-gulab-jamun", section: "dessertsSnacks", alsoLunch: true, cat: "Desserts", name: "Gulab Jamun", diet: "V", art: "dessert", desc: "Soft milk dumplings in sugar syrup." },
  { id: "ds-dessert-day", section: "dessertsSnacks", alsoLunch: true, cat: "Desserts", name: "Dessert of the Day", diet: "V", art: "dessert", desc: "Chef's special daily sweet treat." }
];
