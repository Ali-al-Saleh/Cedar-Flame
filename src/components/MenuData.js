const menuItems = [
  {
    id: 10,
    name: "French Fries",
    price: 3.0,
    category: "Side",
    description: "Golden and crispy potato fries.",
    image: "/images/fries.jpg"
  },
  {
    id: 11,
    name: "Curly Fries",
    price: 3.5,
    category: "Side",
    description: "Seasoned curly fries with extra crunch.",
    image: "/images/curly-fries.jpg"
  },
  {
    id: 12,
    name: "Onion Rings",
    price: 3.5,
    category: "Side",
    description: "Crispy fried onion rings.",
    image: "/images/onion-rings.jpg"
  },
  {
    id: 13,
    name: "Garlic Bread",
    price: 3.0,
    category: "Side",
    description: "Toasted bread with garlic butter and herbs.",
    image: "/images/garlic-bread.jpg"
  },

  // ---------- SALADS ----------
  {
    id: 14,
    name: "Caesar Salad",
    price: 5.5,
    category: "Salad",
    description: "Romaine lettuce, croutons and Caesar dressing.",
    image: "/images/caesar-salad.jpg"
  },
  {
    id: 15,
    name: "Greek Salad",
    price: 5.5,
    category: "Salad",
    description: "Tomato, cucumber, olives and feta cheese.",
    image: "/images/greek-salad.jpg"
  },

  // ---------- SOUPS ----------
  {
    id: 25,
    name: "Tomato Soup",
    price: 4.0,
    category: "Soup",
    description: "Creamy tomato soup served with croutons.",
    image: "/images/tomato-soup.jpg"
  },
  {
    id: 26,
    name: "Mushroom Soup",
    price: 4.5,
    category: "Soup",
    description: "Rich mushroom soup with herbs.",
    image: "/images/mushroom-soup.jpg"
  },

  // ---------- PIZZAS ----------
  {
    id: 1,
    name: "Margherita Pizza",
    price: 8.5,
    category: "Pizza",
    description: "Classic pizza with tomato sauce, mozzarella and basil.",
    image: "/images/margherita.jpg"
  },
  {
    id: 2,
    name: "Pepperoni Pizza",
    price: 9.5,
    category: "Pizza",
    description: "Tomato, cheese and spicy pepperoni slices.",
    image: "/images/pepperoni.jpg",
    badge: "Best seller"
  },
  {
    id: 3,
    name: "Veggie Garden Pizza",
    price: 9.0,
    category: "Pizza",
    description: "Loaded with mushrooms, peppers, olives and sweet corn.",
    image: "/images/veggie-pizza.jpg"
  },
  {
    id: 4,
    name: "Four Cheese Pizza",
    price: 10.0,
    category: "Pizza",
    description: "Mozzarella, cheddar, parmesan and blue cheese blend.",
    image: "/images/four-cheese.jpg"
  },
  {
    id: 5,
    name: "BBQ Chicken Pizza",
    price: 10.5,
    category: "Pizza",
    description: "BBQ sauce, grilled chicken and red onions.",
    image: "/images/bbq-chicken-pizza.jpg"
  },

  // ---------- BURGERS ----------
  {
    id: 6,
    name: "Classic Cheeseburger",
    price: 7.0,
    category: "Burger",
    description: "Beef patty, cheese, lettuce and tomato in a toasted bun.",
    image: "/images/cheeseburger.jpg"
  },
  {
    id: 7,
    name: "Double Beef Burger",
    price: 9.0,
    category: "Burger",
    description: "Two beef patties, cheese and special house sauce.",
    image: "/images/double-burger.jpg",
    badge: "Popular"
  },
  {
    id: 8,
    name: "Crispy Chicken Burger",
    price: 7.5,
    category: "Burger",
    description: "Crispy chicken fillet with mayo and pickles.",
    image: "/images/chicken-burger.jpg"
  },
  {
    id: 9,
    name: "Spicy Jalapeño Burger",
    price: 8.0,
    category: "Burger",
    description: "Beef patty, cheese, jalapeños and spicy sauce.",
    image: "/images/spicy-burger.jpg",
    badge: "Spicy"
  },

  // ---------- MAINS ----------
  {
    id: 19,
    name: "Grilled Chicken Plate",
    price: 9.5,
    category: "Main",
    description: "Grilled chicken breast with rice and salad.",
    image: "/images/grilled-chicken.jpg"
  },
  {
    id: 20,
    name: "Steak with Fries",
    price: 13.5,
    category: "Main",
    description: "Beef steak served with fries and pepper sauce.",
    image: "/images/steak-fries.jpg",
    badge: "Chef special"
  },
  {
    id: 21,
    name: "Mixed Grill Platter",
    price: 14.0,
    category: "Main",
    description: "Assorted grilled meats with rice and grilled vegetables.",
    image: "/images/mixed-grill.jpg"
  },

  // ---------- SEAFOOD ----------
  {
    id: 43,
    name: "Salmon Sandwich",
    price: 9.5,
    category: "Seafood",
    description: "Grilled salmon, lettuce and tartar sauce in a bun.",
    image: "/images/salmon-sandwich.jpg"
  },
  {
    id: 44,
    name: "Crispy Fish & Chips",
    price: 9.0,
    category: "Seafood",
    description: "Battered white fish fillet with fries and lemon.",
    image: "/images/fish-chips.jpg"
  },
  {
    id: 45,
    name: "Shrimp Pasta",
    price: 11.0,
    category: "Seafood",
    description: "Pasta tossed in garlic cream sauce with shrimp.",
    image: "/images/shrimp-pasta.jpg"
  },
  {
    id: 46,
    name: "Crab Roll Sandwich",
    price: 10.5,
    category: "Seafood",
    description: "Soft roll filled with crab salad and lettuce.",
    image: "/images/crab-roll.jpg"
  },

  // ---------- PASTA ----------
  {
    id: 16,
    name: "Chicken Alfredo Pasta",
    price: 8.5,
    category: "Pasta",
    description: "Creamy white sauce pasta with grilled chicken.",
    image: "/images/alfredo-pasta.jpg"
  },
  {
    id: 17,
    name: "Bolognese Pasta",
    price: 8.5,
    category: "Pasta",
    description: "Pasta tossed in slow-cooked meat sauce.",
    image: "/images/bolognese-pasta.jpg"
  },
  {
    id: 18,
    name: "Pesto Penne",
    price: 8.0,
    category: "Pasta",
    description: "Penne pasta with basil pesto and cherry tomatoes.",
    image: "/images/pesto-pasta.jpg"
  },

  // ---------- WRAPS ----------
  {
    id: 22,
    name: "Chicken Wrap",
    price: 6.5,
    category: "Wrap",
    description: "Grilled chicken, lettuce and sauce in a tortilla.",
    image: "/images/chicken-wrap.jpg"
  },
  {
    id: 23,
    name: "Beef Shawarma Wrap",
    price: 6.5,
    category: "Wrap",
    description: "Thin sliced beef with tahini and pickles.",
    image: "/images/beef-wrap.jpg"
  },
  {
    id: 24,
    name: "Falafel Wrap",
    price: 5.0,
    category: "Wrap",
    description: "Falafel, veggies and tahini in warm pita bread.",
    image: "/images/falafel-wrap.jpg"
  },

  // ---------- VEGAN ----------
  {
    id: 36,
    name: "Vegan Burger",
    price: 7.5,
    category: "Vegan",
    description: "Plant-based patty with lettuce, tomato and vegan mayo.",
    image: "/images/vegan-burger.jpg",
    badge: "Vegan"
  },
  {
    id: 37,
    name: "Grilled Veggie Bowl",
    price: 7.0,
    category: "Vegan",
    description: "Grilled vegetables served over rice with tahini.",
    image: "/images/veggie-bowl.jpg",
    badge: "Vegan"
  },
  {
    id: 38,
    name: "Vegan Falafel Salad",
    price: 6.5,
    category: "Vegan",
    description: "Falafel, greens, tomatoes and lemon dressing.",
    image: "/images/vegan-salad.jpg",
    badge: "Vegan"
  },
  {
    id: 39,
    name: "Hummus & Veggie Plate",
    price: 5.5,
    category: "Vegan",
    description: "Hummus served with fresh veggies and pita.",
    image: "/images/hummus-plate.jpg",
    badge: "Vegan"
  },

  // ---------- KIDS ----------
  {
    id: 40,
    name: "Kids Nuggets Box",
    price: 6.0,
    category: "Kids",
    description: "Chicken nuggets, small fries, brownie bite and juice.",
    image: "/images/kids-nuggets.jpg",
    badge: "Kids"
  },
  {
    id: 41,
    name: "Kids Mini Burger Meal",
    price: 6.5,
    category: "Kids",
    description: "Mini beef burger, fries and orange juice.",
    image: "/images/kids-burger.jpg",
    badge: "Kids"
  },
  {
    id: 42,
    name: "Kids Pizza Slice Meal",
    price: 6.0,
    category: "Kids",
    description: "Cheese pizza slice, fries and apple juice.",
    image: "/images/kids-pizza.jpg",
    badge: "Kids"
  },

  // ---------- DEALS ----------
  {
    id: 47,
    name: "Family Sharing Platter",
    price: 29.0,
    category: "Deals",
    description:
      "2 burgers, 1 large pizza, 2 fries, 2 drinks – perfect for sharing.",
    image: "/images/family-deal.jpg",
    badge: "Family deal"
  },
  {
    id: 48,
    name: "Burger Upgrade Meal",
    price: 12.0,
    category: "Deals",
    description: "Any burger with fries, side salad and soft drink.",
    image: "/images/burger-deal.jpg",
    badge: "Combo"
  },
  {
    id: 49,
    name: "Pizza & Wings Combo",
    price: 18.0,
    category: "Deals",
    description: "Medium pizza, chicken wings and 2 soft drinks.",
    image: "/images/pizza-wings.jpg",
    badge: "Deal"
  },
  {
    id: 50,
    name: "Starters Sharing Deal",
    price: 14.0,
    category: "Deals",
    description:
      "Garlic bread, fries, onion rings and 2 sauces – made for sharing.",
    image: "/images/starters-deal.jpg",
    badge: "Deal"
  },

  // ---------- DESSERTS (LAST COURSES) ----------
  {
    id: 27,
    name: "Pancakes with Syrup",
    price: 5.0,
    category: "Dessert",
    description: "Fluffy pancakes with maple syrup.",
    image: "/images/pancakes.jpg"
  },
  {
    id: 28,
    name: "Chocolate Brownie",
    price: 4.0,
    category: "Dessert",
    description: "Warm chocolate brownie slice.",
    image: "/images/brownie.jpg"
  },
  {
    id: 29,
    name: "Cheesecake Slice",
    price: 4.5,
    category: "Dessert",
    description: "Creamy baked cheesecake.",
    image: "/images/cheesecake.jpg"
  },
  {
    id: 30,
    name: "Ice Cream Cup",
    price: 3.5,
    category: "Dessert",
    description: "Vanilla ice cream with chocolate sauce.",
    image: "/images/ice-cream.jpg"
  },
  {
    id: 51,
    name: "Molten Lava Cake",
    price: 5.5,
    category: "Dessert",
    description: "Warm chocolate cake with a melted chocolate center.",
    image: "/images/lava-cake.jpg",
    badge: "New"
  },

  // ---------- DRINKS (AFTER / WITH MEAL) ----------
  {
    id: 31,
    name: "Cola Drink",
    price: 2.0,
    category: "Drink",
    description: "Cold fizzy cola.",
    image: "/images/cola.jpg"
  },
  {
    id: 32,
    name: "Orange Juice",
    price: 2.5,
    category: "Drink",
    description: "Fresh orange juice.",
    image: "/images/orange-juice.jpg"
  },
  {
    id: 33,
    name: "Lemonade",
    price: 2.5,
    category: "Drink",
    description: "Cold homemade lemonade.",
    image: "/images/lemonade.jpg"
  },
  {
    id: 34,
    name: "Iced Coffee",
    price: 3.0,
    category: "Drink",
    description: "Coffee served with ice and milk.",
    image: "/images/iced-coffee.jpg"
  },
  {
    id: 35,
    name: "Sparkling Water",
    price: 1.8,
    category: "Drink",
    description: "Chilled sparkling mineral water.",
    image: "/images/sparkling-water.jpg"
  },
  {
    id: 52,
    name: "Strawberry Milkshake",
    price: 4.0,
    category: "Drink",
    description: "Strawberry ice cream blended with milk and whipped cream.",
    image: "/images/strawberry-milkshake.jpg",
    badge: "New"
  }
];

export default menuItems;
