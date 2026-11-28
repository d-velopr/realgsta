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
  titleName: "G$TA", // brand shown first in browser-tab titles: "G$TA | Shop all"
  url: "https://realgsta.com",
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

const HOODIE_DETAILS = [
  "Pullover hoodie with kangaroo pocket",
  "G-star graphic on the front, G$ graphic across the back",
];

const PUFFER_DETAILS = [
  "Quilted puffer with attached hood",
  "Full-length front zip",
  "Plaid G-star front graphic, plaid G$ back graphic",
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
    id: "gstar-hoodie-black-white",
    name: "G$tar hoodie, black and white",
    color: "Black / white",
    category: "hoodies",
    price: 65, // PLACEHOLDER: set the real price (and match it in Stripe)
    oneOfOne: false,
    images: ["hoodie-black-white-front", "hoodie-black-white-back"],
    summary: "Black pullover hoodie. White G-star on the front, white G$ across the back.",
    details: HOODIE_DETAILS,
    // One Payment Link per size. Set soldOut: true on a size when it runs out.
    sizes: {
      S: { link: "[STRIPE_LINK_HOODIE_BLACK_WHITE_S]", soldOut: false },
      M: { link: "[STRIPE_LINK_HOODIE_BLACK_WHITE_M]", soldOut: false },
      L: { link: "[STRIPE_LINK_HOODIE_BLACK_WHITE_L]", soldOut: false },
      XL: { link: "[STRIPE_LINK_HOODIE_BLACK_WHITE_XL]", soldOut: false },
      XXL: { link: "[STRIPE_LINK_HOODIE_BLACK_WHITE_XXL]", soldOut: false },
    },
  },
  {
    id: "gstar-hoodie-black-blue",
    name: "G$tar hoodie, black and blue",
    color: "Black / light blue",
    category: "hoodies",
    price: 65,
    oneOfOne: false,
    images: ["hoodie-black-blue-front", "hoodie-black-blue-back"],
    summary: "Black pullover hoodie. Light blue G-star on the front, light blue G$ across the back.",
    details: HOODIE_DETAILS,
    // One Payment Link per size. Set soldOut: true on a size when it runs out.
    sizes: {
      S: { link: "[STRIPE_LINK_HOODIE_BLACK_BLUE_S]", soldOut: false },
      M: { link: "[STRIPE_LINK_HOODIE_BLACK_BLUE_M]", soldOut: false },
      L: { link: "[STRIPE_LINK_HOODIE_BLACK_BLUE_L]", soldOut: false },
      XL: { link: "[STRIPE_LINK_HOODIE_BLACK_BLUE_XL]", soldOut: false },
      XXL: { link: "[STRIPE_LINK_HOODIE_BLACK_BLUE_XXL]", soldOut: false },
    },
  },
  {
    id: "gstar-hoodie-red",
    name: "G$tar hoodie, red",
    color: "Red",
    category: "hoodies",
    price: 65,
    oneOfOne: false,
    images: ["hoodie-red-front", "hoodie-red-back"],
    summary: "Red pullover hoodie with a tonal red G-star on the front and G$ across the back.",
    details: HOODIE_DETAILS,
    // One Payment Link per size. Set soldOut: true on a size when it runs out.
    sizes: {
      S: { link: "[STRIPE_LINK_HOODIE_RED_S]", soldOut: false },
      M: { link: "[STRIPE_LINK_HOODIE_RED_M]", soldOut: false },
      L: { link: "[STRIPE_LINK_HOODIE_RED_L]", soldOut: false },
      XL: { link: "[STRIPE_LINK_HOODIE_RED_XL]", soldOut: false },
      XXL: { link: "[STRIPE_LINK_HOODIE_RED_XXL]", soldOut: false },
    },
  },
  {
    id: "gstar-hoodie-grey",
    name: "G$tar hoodie, grey",
    color: "Heather grey",
    category: "hoodies",
    price: 65,
    oneOfOne: false,
    images: ["hoodie-grey-front", "hoodie-grey-back"],
    summary: "Heather grey pullover hoodie. Black G-star on the front, black G$ across the back.",
    details: HOODIE_DETAILS,
    // One Payment Link per size. Set soldOut: true on a size when it runs out.
    sizes: {
      S: { link: "[STRIPE_LINK_HOODIE_GREY_S]", soldOut: false },
      M: { link: "[STRIPE_LINK_HOODIE_GREY_M]", soldOut: false },
      L: { link: "[STRIPE_LINK_HOODIE_GREY_L]", soldOut: false },
      XL: { link: "[STRIPE_LINK_HOODIE_GREY_XL]", soldOut: false },
      XXL: { link: "[STRIPE_LINK_HOODIE_GREY_XXL]", soldOut: false },
    },
  },
  {
    id: "gstar-hoodie-navy",
    name: "G$tar hoodie, navy",
    color: "Navy / light blue",
    category: "hoodies",
    price: 65,
    oneOfOne: false,
    images: ["hoodie-navy-front", "hoodie-navy-back"],
    summary: "Navy pullover hoodie. Light blue G-star on the front, light blue G$ across the back.",
    details: HOODIE_DETAILS,
    // One Payment Link per size. Set soldOut: true on a size when it runs out.
    sizes: {
      S: { link: "[STRIPE_LINK_HOODIE_NAVY_S]", soldOut: false },
      M: { link: "[STRIPE_LINK_HOODIE_NAVY_M]", soldOut: false },
      L: { link: "[STRIPE_LINK_HOODIE_NAVY_L]", soldOut: false },
      XL: { link: "[STRIPE_LINK_HOODIE_NAVY_XL]", soldOut: false },
      XXL: { link: "[STRIPE_LINK_HOODIE_NAVY_XXL]", soldOut: false },
    },
  },
  // id kept as "gstar-puffer" so existing links to the puffer keep working
  {
    id: "gstar-puffer",
    name: "G$tar puffer, cream plaid",
    color: "Black / cream plaid",
    category: "outerwear",
    price: 160, // PLACEHOLDER: set the real price (and match it in Stripe)
    oneOfOne: false,
    images: ["puffer-cream-flat-front", "puffer-cream-flat-back", "puffer-front", "puffer-back"],
    summary: "Black quilted puffer with hood. Cream plaid G-star on the front, cream plaid G$ across the back.",
    details: PUFFER_DETAILS,
    // One Payment Link per size. Set soldOut: true on a size when it runs out.
    sizes: {
      S: { link: "[STRIPE_LINK_PUFFER_CREAM_S]", soldOut: false },
      M: { link: "[STRIPE_LINK_PUFFER_CREAM_M]", soldOut: false },
      L: { link: "[STRIPE_LINK_PUFFER_CREAM_L]", soldOut: false },
      XL: { link: "[STRIPE_LINK_PUFFER_CREAM_XL]", soldOut: false },
      XXL: { link: "[STRIPE_LINK_PUFFER_CREAM_XXL]", soldOut: false },
    },
  },
  {
    id: "gstar-puffer-tan",
    name: "G$tar puffer, tan plaid",
    color: "Black / tan plaid",
    category: "outerwear",
    price: 160,
    oneOfOne: false,
    images: ["puffer-tan-flat-front", "puffer-tan-flat-back", "puffer-front-2"],
    summary: "Black quilted puffer with hood. Tan plaid G-star on the front, tan plaid G$ across the back.",
    details: PUFFER_DETAILS,
    // One Payment Link per size. Set soldOut: true on a size when it runs out.
    sizes: {
      S: { link: "[STRIPE_LINK_PUFFER_TAN_S]", soldOut: false },
      M: { link: "[STRIPE_LINK_PUFFER_TAN_M]", soldOut: false },
      L: { link: "[STRIPE_LINK_PUFFER_TAN_L]", soldOut: false },
      XL: { link: "[STRIPE_LINK_PUFFER_TAN_XL]", soldOut: false },
      XXL: { link: "[STRIPE_LINK_PUFFER_TAN_XXL]", soldOut: false },
    },
  },
  {
    id: "gstar-puffer-navy",
    name: "G$tar puffer, navy plaid",
    color: "Black / navy plaid",
    category: "outerwear",
    price: 160,
    oneOfOne: false,
    images: ["puffer-navy-flat-front"],
    summary: "Black quilted puffer with hood. Navy plaid G-star on the front, navy plaid G$ across the back.",
    details: PUFFER_DETAILS,
    // One Payment Link per size. Set soldOut: true on a size when it runs out.
    sizes: {
      S: { link: "[STRIPE_LINK_PUFFER_NAVY_S]", soldOut: false },
      M: { link: "[STRIPE_LINK_PUFFER_NAVY_M]", soldOut: false },
      L: { link: "[STRIPE_LINK_PUFFER_NAVY_L]", soldOut: false },
      XL: { link: "[STRIPE_LINK_PUFFER_NAVY_XL]", soldOut: false },
      XXL: { link: "[STRIPE_LINK_PUFFER_NAVY_XXL]", soldOut: false },
    },
  },
  {
    id: "gstar-puffer-red",
    name: "G$tar puffer, red plaid",
    color: "Black / red plaid",
    category: "outerwear",
    price: 160,
    oneOfOne: false,
    images: ["puffer-red-flat-front", "puffer-red-flat-back"],
    summary: "Black quilted puffer with hood. Red plaid G-star on the front, red plaid G$ across the back.",
    details: PUFFER_DETAILS,
    // One Payment Link per size. Set soldOut: true on a size when it runs out.
    sizes: {
      S: { link: "[STRIPE_LINK_PUFFER_RED_S]", soldOut: false },
      M: { link: "[STRIPE_LINK_PUFFER_RED_M]", soldOut: false },
      L: { link: "[STRIPE_LINK_PUFFER_RED_L]", soldOut: false },
      XL: { link: "[STRIPE_LINK_PUFFER_RED_XL]", soldOut: false },
      XXL: { link: "[STRIPE_LINK_PUFFER_RED_XXL]", soldOut: false },
    },
  },
  {
    id: "gstar-puffer-green",
    name: "G$tar puffer, green plaid",
    color: "Black / green plaid",
    category: "outerwear",
    price: 160,
    oneOfOne: false,
    images: ["puffer-green-flat-front", "puffer-green-flat-back"],
    summary: "Black quilted puffer with hood. Green plaid G-star on the front, green plaid G$ across the back.",
    details: PUFFER_DETAILS,
    // One Payment Link per size. Set soldOut: true on a size when it runs out.
    sizes: {
      S: { link: "[STRIPE_LINK_PUFFER_GREEN_S]", soldOut: false },
      M: { link: "[STRIPE_LINK_PUFFER_GREEN_M]", soldOut: false },
      L: { link: "[STRIPE_LINK_PUFFER_GREEN_L]", soldOut: false },
      XL: { link: "[STRIPE_LINK_PUFFER_GREEN_XL]", soldOut: false },
      XXL: { link: "[STRIPE_LINK_PUFFER_GREEN_XXL]", soldOut: false },
    },
  },
];
