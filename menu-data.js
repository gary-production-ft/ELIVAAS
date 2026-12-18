// Elivaas · Igatpuri — Menu Data

const MENU_DATA = {
  brand: {
    name: "Elivaas",
    location: "Igatpuri",
    subtitle: "Soulful flavours & everyday classics",
    tagline: "Every meal feels like home",
    highlights: ["From chai to dessert", "Freshly prepared. No shortcuts."],
    allergenNote: "Some items may contain traces of nuts, dairy or gluten. Ask your server.",
    legend: "V = veg · N = non-veg"
  },
  meals: {
    breakfast: {
      id: "breakfast",
      label: "Breakfast",
      rule: "Choose 2 items total from any breakfast category.",
      maxItems: 2,
      categories: [
        {
          id: "indian-hot",
          name: "Indian Hot",
          items: [
            {
              id: "bf-paratha",
              name: "Paratha (Aloo/Gobi/Paneer/Mix)",
              diet: "V",
              description: "Stuffed paratha with filling",
              options: ["Aloo", "Gobi", "Paneer", "Mix"]
            },
            {
              id: "bf-poha",
              name: "Poha",
              diet: "V",
              description: "Flattened rice, onions, spices, herbs, lemon, peanuts"
            },
            {
              id: "bf-upma",
              name: "Upma",
              diet: "V",
              description: "Savoury semolina porridge with spices and vegetables"
            },
            {
              id: "bf-puri-bhaji",
              name: "Puri Bhaji",
              diet: "V",
              description: "Puffed whole wheat bread with spiced potato curry"
            },
            {
              id: "bf-idli-sambhar",
              name: "Idli Sambhar",
              diet: "V",
              description: "Steamed rice cakes, chutney and sambar"
            },
            {
              id: "bf-chole-bhature",
              name: "Chole Bhature",
              diet: "V",
              description: "Puffed maida bread with chickpea curry"
            },
            {
              id: "bf-masala-vermicelli",
              name: "Masala Vermicelli",
              diet: "V",
              description: "Spiced vermicelli with veggies"
            },
            {
              id: "bf-masala-uttapam",
              name: "Masala Uttapam",
              diet: "V",
              description: "Thick rice pancake topped with spiced veggies"
            },
            {
              id: "bf-misal-pao",
              name: "Misal Pao",
              diet: "V",
              description: "Spicy sprout curry with soft pav"
            }
          ]
        },
        {
          id: "continental",
          name: "Continental",
          items: [
            {
              id: "bf-veg-sandwich",
              name: "Veg Sandwich",
              diet: "V",
              description: "Fresh vegetables between buttered bread"
            },
            {
              id: "bf-oats-porridge",
              name: "Oats & Porridge",
              diet: "V",
              description: "Warm wholesome oats prepared your way"
            },
            {
              id: "bf-eggs-to-order",
              name: "Eggs To Order",
              diet: "N",
              description: "Sunny side up, omelette, boiled",
              options: ["Sunny side up", "Omelette", "Boiled"]
            },
            {
              id: "bf-pancakes",
              name: "Pancakes",
              diet: "N(egg)",
              description: "Fluffy griddle cakes with butter and sweet drizzle"
            },
            {
              id: "bf-akuri-toast",
              name: "Akuri With Toast",
              diet: "N",
              description: "Creamy spiced scrambled eggs, buttered toast"
            }
          ]
        }
      ]
    },
    lunchDinner: {
      id: "lunchDinner",
      label: "Lunch & Dinner",
      rule: "Free pick — build a meal at your own pace.",
      maxItems: null,
      categories: [
        {
          id: "veg-of-the-day",
          name: "Veg of the Day",
          items: [
            {
              id: "ld-veg-kolhapuri",
              name: "Veg Kolhapuri",
              diet: "V",
              description: "Spicy mixed vegetable curry, Kolhapuri masala"
            },
            {
              id: "ld-mushroom-do-pyaza",
              name: "Mushroom Do Pyaza",
              diet: "V",
              description: "Mushrooms with onions in gravy"
            },
            {
              id: "ld-jeera-aloo",
              name: "Jeera Aloo",
              diet: "V",
              description: "Stir-fried potatoes, cumin, mild spices"
            },
            {
              id: "ld-mix-veg",
              name: "Mix Veg",
              diet: "V",
              description: "Seasonal vegetables in homestyle gravy"
            }
          ]
        },
        {
          id: "paneer-chicken",
          name: "Paneer / Chicken",
          items: [
            {
              id: "ld-butter-paneer-masala",
              name: "Butter Paneer Masala",
              diet: "V",
              description: "Paneer in buttery tomato gravy"
            },
            {
              id: "ld-kadhai-paneer",
              name: "Kadhai Paneer",
              diet: "V",
              description: "Paneer in creamy cardamom-scented onion gravy"
            },
            {
              id: "ld-paneer-lababdar",
              name: "Paneer Lababdar",
              diet: "V",
              description: "Paneer in creamy tomato gravy"
            },
            {
              id: "ld-matar-paneer",
              name: "Matar Paneer",
              diet: "V",
              description: "Cottage cheese and green peas in creamy gravy"
            },
            {
              id: "ld-paneer-do-pyaza",
              name: "Paneer Do Pyaza",
              diet: "V",
              description: "Paneer with double onions in spiced gravy"
            },
            {
              id: "ld-butter-chicken",
              name: "Butter Chicken",
              diet: "N",
              description: "Chicken in buttery rich smooth tomato gravy"
            },
            {
              id: "ld-chicken-curry",
              name: "Chicken Curry",
              diet: "N",
              description: "Tender chicken in homestyle onion-tomato gravy"
            },
            {
              id: "ld-bhuna-chicken",
              name: "Bhuna Chicken",
              diet: "N",
              description: "Slow-cooked in rich spiced masala"
            },
            {
              id: "ld-kadhai-chicken",
              name: "Kadhai Chicken",
              diet: "N",
              description: "Chicken with onion and bell peppers in kadhai gravy"
            },
            {
              id: "ld-chicken-lababdar",
              name: "Chicken Lababdar",
              diet: "N",
              description: "Rich creamy tomato gravy"
            },
            {
              id: "ld-chicken-kolhapuri",
              name: "Chicken Kolhapuri",
              diet: "N",
              description: "Maharashtrian chicken curry"
            }
          ]
        },
        {
          id: "rice-breads",
          name: "Rice & Breads",
          badge: "All V",
          items: [
            {
              id: "ld-steam-rice",
              name: "Steam Rice",
              diet: "V",
              description: "Fluffy plain steamed rice"
            },
            {
              id: "ld-jeera-rice",
              name: "Jeera Rice",
              diet: "V",
              description: "Basmati tempered with cumin"
            },
            {
              id: "ld-veg-pulao",
              name: "Veg Pulao",
              diet: "V",
              description: "Fragrant rice cooked with vegetables"
            },
            {
              id: "ld-tawa-chapati",
              name: "Tawa Chapati",
              diet: "V",
              description: "Soft whole-wheat flatbread"
            },
            {
              id: "ld-butter-chapati",
              name: "Butter Chapati",
              diet: "V",
              description: "Whole-wheat flatbread with butter"
            },
            {
              id: "ld-paratha",
              name: "Paratha",
              diet: "V",
              description: "Soft layered whole-wheat flatbread"
            }
          ]
        },
        {
          id: "salads",
          name: "Salads",
          badge: "All V",
          items: [
            {
              id: "ld-green-salad",
              name: "Farm Fresh Green Salad",
              diet: "V",
              description: ""
            },
            {
              id: "ld-kachumber-salad",
              name: "Kachumber Salad",
              diet: "V",
              description: ""
            },
            {
              id: "ld-sprout-salad",
              name: "Sprout Salad",
              diet: "V",
              description: ""
            }
          ]
        },
        {
          id: "papad",
          name: "Papad",
          badge: "All V",
          items: [
            {
              id: "ld-fry-papad",
              name: "Fry Papad",
              diet: "V",
              description: "Deep-fried, crispy"
            },
            {
              id: "ld-roasted-papad",
              name: "Roasted Papad",
              diet: "V",
              description: "Flame-roasted, crunchy"
            }
          ]
        },
        {
          id: "desserts",
          name: "Desserts",
          badge: "All V",
          items: [
            {
              id: "ld-ice-cream",
              name: "Choice of Ice Cream",
              diet: "V",
              description: ""
            },
            {
              id: "ld-gulab-jamun",
              name: "Gulab Jamun",
              diet: "V",
              description: "Soft milk dumplings in sugar syrup"
            },
            {
              id: "ld-dessert-of-the-day",
              name: "Dessert of the Day",
              diet: "V",
              description: "Chef's pick"
            }
          ]
        }
      ]
    }
  }
};
