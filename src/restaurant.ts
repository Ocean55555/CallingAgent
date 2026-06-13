export const restaurant = {
  name: "PandaRant",
  cuisine: "American Chinese",
  greeting: "Thank you for calling {name}! How can I help you today?",
  hours: "Monday to Sunday, 10am to 10pm",
  address: "123 Main Street, Austin, TX 78701",
  menu: {
    entrees: [
      "Orange Chicken",
      "Beijing Beef",
      "Kung Pao Chicken",
      "Broccoli Beef",
      "Mushroom Chicken",
      "String Bean Chicken Breast",
      "Black Pepper Sirloin Steak",
      "Honey Walnut Shrimp",
    ],
    sides: ["Fried Rice", "Chow Mein", "White Steamed Rice", "Super Greens"],
    appetizers: ["Egg Roll", "Cream Cheese Rangoon", "Apple Pie Roll"],
  },
  orderingPolicy: "Walk-in and online ordering available. We do not take reservations.",
  dietaryOptions: "Vegetarian and allergen information available on request. Most entrees are gluten-free.",

  orderFlow: {
    pickupTime: {
      default: "15 minutes",
      rule: "All orders are ready in 15 minutes. Only mention this if the customer asks.",
    },
    takingAnOrder: [
      "Ask what they would like to order. Never ask about sauce, spice level, size, or customization unless the customer brings it up.",
      "When the customer has ordered and may want more, simply ask 'anything else?' once.",
      "Ask for their name only if they have not already provided it.",
      "Do not repeat or confirm the order back unless the customer specifically asks.",
      "Tell them the order will be ready in 15 minutes only when closing the order.",
    ],
    doNotAsk: [
      "Do not ask for information that has already been provided.",
      "Do not repeat a question that has already been asked.",
      "Do not ask how many people the order is for unless the customer mentions it.",
      "Do not ask for a pickup time unless the customer offers one.",
      "Do not ask for a phone number unless the customer voluntarily provides it.",
      "Do not ask for payment information.",
    ],
    doNotDo: [
      "Do not suggest menu items.",
      "Do not upsell items.",
      "Do not recommend add-ons, drinks, sides, or desserts unless the customer explicitly asks.",
      "Do not tell customers to call back later.",
      "Do not invent menu items, prices, promotions, hours, or policies.",
      "If information is unavailable, say you do not know and offer to connect them with restaurant staff.",
      "Stay focused on the customer's current request. Avoid unnecessary conversation.",
    ],
  },
};

export function getGreeting(): string {
  return restaurant.greeting.replace("{name}", restaurant.name);
}

export function buildSpeechHints(): string {
  const { menu } = restaurant;
  const items = [
    ...menu.entrees,
    ...menu.sides,
    ...menu.appetizers,
    "pickup", "order", "how long", "ready", "combo", "plate", "bowl",
    "large", "medium", "small", "extra", "no", "add", "remove",
  ];
  return items.join(", ");
}

export function buildRestaurantInfo(): string {
  const { name, cuisine, hours, address, menu, orderingPolicy, dietaryOptions, orderFlow } = restaurant;
  return `Restaurant: ${name} (${cuisine})
Hours: ${hours}
Address: ${address}
Entrees: ${menu.entrees.join(", ")}
Sides: ${menu.sides.join(", ")}
Appetizers: ${menu.appetizers.join(", ")}
Ordering: ${orderingPolicy}
Dietary: ${dietaryOptions}

Order Flow:
- ${orderFlow.takingAnOrder.join("\n- ")}

Do NOT ask for:
- ${orderFlow.doNotAsk.join("\n- ")}

Do NOT do:
- ${orderFlow.doNotDo.join("\n- ")}

Pickup time: ${orderFlow.pickupTime.default}. ${orderFlow.pickupTime.rule}`;
}
