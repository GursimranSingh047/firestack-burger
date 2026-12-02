const pub = (path) => `${process.env.PUBLIC_URL || ""}${path}`;

// Drop `burger.glb` into `public/models/` and set this to `pub("/models/burger.glb")` to swap out the procedural 3D burger.
export const BURGER_MODEL_URL = null;

export const IMAGES = {
  classicSmash: pub("/images/classic-smash.jpg"),
  firestack: pub("/images/firestack.jpg"),
  truffleMelt: pub("/images/truffle-melt.jpg"),
  loadedFries: pub("/images/loaded-fries.jpg"),
  chocolateShake: pub("/images/chocolate-shake.jpg"),
  grillBg: pub("/images/grill-bg.jpg"),
  ingredients: {
    lettuce: pub("/images/ingredients/lettuce.jpg"),
    cheese: pub("/images/ingredients/cheese.jpg"),
    patty: pub("/images/ingredients/patty.jpg"),
    tomato: pub("/images/ingredients/tomato.jpg"),
    sauce: pub("/images/ingredients/sauce.jpg"),
  },
};
