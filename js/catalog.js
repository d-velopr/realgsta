/*
  REALGSTA catalog — the only file you edit to run the store.

  Selling a 1-of-1 hat:
    1. Create a Stripe Payment Link for it, with "Limit the number of payments" set to 1.
    2. Paste the link into `checkout` below.
    3. When it sells, Stripe turns the link off by itself. Then set `soldOut: true` here
       so the site shows it as sold.

  Anything in [SQUARE_BRACKETS] is a placeholder. A product whose checkout link is still a
  placeholder shows "Checkout opens soon" instead of a buy button, so nothing half-set-up
  can take money.
*/

window.SITE = {
  name: "REALGSTA",
  url: "https://realgsta.com",
  announcement: "Every hat is airbrushed by hand. When one sells, it's gone.",
  currency: "USD",

  email: "[CONTACT_EMAIL]",
  instagram: "[INSTAGRAM_HANDLE]", // username only, no @
  formEndpoint: "[FORM_ENDPOINT_URL]", // POST endpoint for the contact form
  gaId: "[GA_MEASUREMENT_ID]", // Google Analytics 4 ID, e.g. G-XXXXXXXXXX. Leave as-is to disable.

  // Shown on every product page and in the FAQ. Write these once, here.
  shipping:
    "Orders ship from [SHIP_FROM_LOCATION] within [PROCESSING_DAYS] business days. You'll get a tracking number by email when it's on the way. Shipping cost is shown at checkout.",
  returns: "[RETURN_POLICY]",
};

const HAT_DETAILS = [
  "Foam-front trucker with mesh back",
  "Airbrushed by hand, so this exact hat is the only one",
  "Adjustable snap closure, one size",
];

window.PRODUCTS = [
  {
    id: "gstar-trucker-purple",
    name: "G$tar trucker, purple",
    color: "Purple",
    category: "hats",
    price: 45, // PLACEHOLDER: set the real price (and match it in Stripe)
    oneOfOne: true,
    soldOut: false,
    images: ["hat-purple", "hat-purple-full"],
    summary: "Purple fade with black G$tar script. Purple brim.",
    details: HAT_DETAILS,
    sizeNote: "One size, adjustable",
    checkout: "[STRIPE_LINK_HAT_PURPLE]",
  },
  {
    id: "gstar-trucker-yellow",
    name: "G$tar trucker, yellow",
    color: "Yellow",
    category: "hats",
    price: 45,
    oneOfOne: true,
    soldOut: false,
    images: ["hat-yellow", "hat-yellow-full"],
    summary: "Yellow burst with black G$tar script and star. Black brim.",
    details: HAT_DETAILS,
    sizeNote: "One size, adjustable",
    checkout: "[STRIPE_LINK_HAT_YELLOW]",
  },
  {
    id: "gstar-trucker-silver",
    name: "G$tar trucker, silver",
    color: "Silver",
    category: "hats",
    price: 45,
    oneOfOne: true,
    soldOut: false,
    images: ["hat-silver", "hat-silver-full"],
    summary: "Silver fade with black G$tar script and star. Black brim.",
    details: HAT_DETAILS,
    sizeNote: "One size, adjustable",
    checkout: "[STRIPE_LINK_HAT_SILVER]",
  },
  {
    id: "gstar-trucker-blue",
    name: "G$tar trucker, blue",
    color: "Blue",
    category: "hats",
    price: 45,
    oneOfOne: true,
    soldOut: false,
    images: ["hat-blue", "hat-blue-full"],
    summary: "Sky-blue fade with black G$tar script. Blue brim.",
    details: HAT_DETAILS,
    sizeNote: "One size, adjustable",
    checkout: "[STRIPE_LINK_HAT_BLUE]",
  },
  {
    id: "gstar-trucker-red",
    name: "G$tar trucker, red",
    color: "Red",
    category: "hats",
    price: 45,
    oneOfOne: true,
    soldOut: false,
    images: ["hat-red", "hat-red-full"],
    summary: "Red fade with black G$tar script and star. Black brim.",
    details: HAT_DETAILS,
    sizeNote: "One size, adjustable",
    checkout: "[STRIPE_LINK_HAT_RED]",
  },
  {
    id: "gstar-trucker-green-red",
    name: "G$tar trucker, green and red",
    color: "Green / red",
    category: "hats",
    price: 45,
    oneOfOne: true,
    soldOut: false,
    images: ["hat-green", "hat-green-full"],
    summary: "Green-to-red fade with black G$tar script. Black brim.",
    details: HAT_DETAILS,
    sizeNote: "One size, adjustable",
    checkout: "[STRIPE_LINK_HAT_GREEN_RED]",
  },
  {
    id: "gstar-puffer",
    name: "G$tar puffer jacket",
    color: "Black",
    category: "outerwear",
    price: 160, // PLACEHOLDER: set the real price (and match it in Stripe)
    oneOfOne: false,
    images: ["puffer-back", "puffer-front", "puffer-front-2"],
    summary: "Black quilted puffer with hood. Plaid G-star on the front, plaid G$ across the back.",
    details: [
      "Quilted puffer with attached hood",
      "Full-length front zip",
      "Plaid G-star front graphic, plaid G$ back graphic",
    ],
    // One Payment Link per size. Set soldOut: true on a size when it runs out.
    sizes: {
      S: { link: "[STRIPE_LINK_PUFFER_S]", soldOut: false },
      M: { link: "[STRIPE_LINK_PUFFER_M]", soldOut: false },
      L: { link: "[STRIPE_LINK_PUFFER_L]", soldOut: false },
      XL: { link: "[STRIPE_LINK_PUFFER_XL]", soldOut: false },
      XXL: { link: "[STRIPE_LINK_PUFFER_XXL]", soldOut: false },
    },
  },
];
