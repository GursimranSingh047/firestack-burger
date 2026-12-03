import { IMAGES } from "@/config/assets";

export const ANATOMY_LAYERS = [
  { num: "01", name: "TOP BUN", detail: "Brown-butter brioche, glazed", key: "top" },
  { num: "02", name: "LETTUCE", detail: "Ice-cold butterhead", key: "lettuce" },
  { num: "03", name: "TOMATO", detail: "Thick-cut heirloom", key: "tomato" },
  { num: "04", name: "CHEESE", detail: "Aged cheddar, molten", key: "cheese" },
  { num: "05", name: "BEEF PATTY", detail: "Smashed chuck & brisket", key: "patty" },
  { num: "06", name: "SAUCE", detail: "Secret ember sauce", key: "sauce" },
  { num: "07", name: "BOTTOM BUN", detail: "Toasted on the flat\u00A0iron", key: "bottom" },
];

export const SIGNATURE_BURGERS = [
  {
    num: "01",
    title: "THE CLASSIC",
    price: "₹249",
    description: "Double smashed beef, aged cheddar, pickles, shallots, ember\u00A0relish.",
    image: IMAGES.classicSmash,
    featured: false,
  },
  {
    num: "02",
    title: "FIRESTACK",
    price: "₹299",
    description: "Habanero-glazed double patty, charred jalapeños, smoked gouda, chipotle\u00A0aioli.",
    image: IMAGES.firestack,
    featured: true,
  },
  {
    num: "03",
    title: "TRUFFLE MELT",
    price: "₹349",
    description: "Cast-iron Angus, wild mushrooms, truffle aioli, molten swiss on\u00A0brioche.",
    image: IMAGES.truffleMelt,
    featured: false,
  },
];

export const CRAFT_INGREDIENTS = [
  {
    num: "01",
    title: "FRESH LETTUCE",
    description: "Ice-cold butterhead, ruffled to cut through the richness of the\u00A0sear.",
    image: IMAGES.ingredients.lettuce,
  },
  {
    num: "02",
    title: "MELTED CHEESE",
    description: "18-month cheddar, melted under a cloche until it drapes, never\u00A0slides.",
    image: IMAGES.ingredients.cheese,
  },
  {
    num: "03",
    title: "FLAME-GRILLED BEEF",
    description: "Chuck, brisket and short rib, smashed thin for a deep Maillard\u00A0crust.",
    image: IMAGES.ingredients.patty,
  },
  {
    num: "04",
    title: "FRESH TOMATO",
    description: "Thick heirloom slices, sea salt and cracked Tellicherry\u00A0pepper.",
    image: IMAGES.ingredients.tomato,
  },
  {
    num: "05",
    title: "SIGNATURE SAUCE",
    description: "Fermented chilli, smoked garlic and charred leek. Recipe stays in the\u00A0vault.",
    image: IMAGES.ingredients.sauce,
  },
];

export const GRILL_STATS = [
  { value: "450°", label: "SEAR TEMPERATURE" },
  { value: "100%", label: "FRESH, NEVER FROZEN" },
  { value: "90s", label: "GRILL TO HAND" },
];

export const MENU_EDITIONS = [
  {
    num: "01",
    title: "CLASSIC SMASH",
    description: "Twin smash patties, cheddar, pickles, ember\u00A0relish.",
    price: "₹249",
    image: IMAGES.classicSmash,
  },
  {
    num: "02",
    title: "FIRESTACK",
    description: "Habanero glaze, jalapeños, smoked gouda, chipotle\u00A0aioli.",
    price: "₹299",
    image: IMAGES.firestack,
  },
  {
    num: "03",
    title: "TRUFFLE MELT",
    description: "Forest mushrooms, truffle aioli, swiss melt,\u00A0brioche.",
    price: "₹349",
    image: IMAGES.truffleMelt,
  },
  {
    num: "04",
    title: "LOADED FRIES",
    description: "Double-fried russets, molten cheese, jalapeños, spring\u00A0onion.",
    price: "₹179",
    image: IMAGES.loadedFries,
  },
  {
    num: "05",
    title: "CHOCOLATE SHAKE",
    description: "Rich dark chocolate shake, thick-spun and\u00A0chilled.",
    price: "₹199",
    image: IMAGES.chocolateShake,
  },
];
