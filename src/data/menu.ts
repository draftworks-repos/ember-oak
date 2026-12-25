import type { AssetKey } from './assets';

export type MenuCategoryId =
  | 'Starters'
  | 'Main Course'
  | 'Grill & Tandoor'
  | 'Desserts'
  | 'Drinks';

export type SpiceLevel = 'mild' | 'medium' | 'hot';

export interface CategoryMeta {
  id: MenuCategoryId;
  title: string;
  subtitle: string;
  assetKey: AssetKey;
}

export interface Dish {
  id: string;
  name: string;
  category: MenuCategoryId;
  price: number; // INR ₹
  isVeg: boolean;
  spice: SpiceLevel;
  ingredients: string;
  description: string;
  assetKey: AssetKey;
  isSignature?: boolean;
}

export const MENU_CATEGORIES: CategoryMeta[] = [
  {
    id: 'Starters',
    title: 'Starters',
    subtitle: 'Smoky small plates built to wake up the palate.',
    assetKey: 'cat_starters',
  },
  {
    id: 'Main Course',
    title: 'Main Course',
    subtitle: 'Slow-simmered gravies, aromatic rice, and comfort bowls.',
    assetKey: 'cat_main',
  },
  {
    id: 'Grill & Tandoor',
    title: 'Grill & Tandoor',
    subtitle: 'Flame-charred skewers and oak-fired flatbreads straight off the embers.',
    assetKey: 'cat_grill',
  },
  {
    id: 'Desserts',
    title: 'Desserts',
    subtitle: 'Warm cardamom sweets and rich dark chocolate finishes.',
    assetKey: 'cat_desserts',
  },
  {
    id: 'Drinks',
    title: 'Drinks',
    subtitle: 'Botanical coolers, saffron fizz, and cooling churned lassi.',
    assetKey: 'cat_drinks',
  },
];

export const DISHES: Dish[] = [
  {
    id: 'paneer-tikka',
    name: 'Charcoal Paneer Tikka',
    category: 'Starters',
    price: 380,
    isVeg: true,
    spice: 'medium',
    ingredients: 'House paneer · Hung curd · Bell peppers · Kashmiri chilli',
    description:
      'Thick slabs of cottage cheese marinated overnight in smoked mustard oil and blistered inside our clay tandoor.',
    assetKey: 'dish_paneer_tikka',
  },
  {
    id: 'roasted-tomato-soup',
    name: 'Ember Tomato & Basil Shorba',
    category: 'Starters',
    price: 260,
    isVeg: true,
    spice: 'mild',
    ingredients: 'Charred plum tomatoes · Garlic confit · Black pepper · Herb oil',
    description:
      'Silky slow-roasted tomato broth finished with warm ghee tempering and crisp sourdough soldiers.',
    assetKey: 'dish_soup',
  },
  {
    id: 'seekh-kebab',
    name: 'Old Delhi Seekh Kebab',
    category: 'Grill & Tandoor',
    price: 490,
    isVeg: false,
    spice: 'hot',
    ingredients: 'Spiced minced lamb · Fresh mint · Ginger · Charred onion',
    description:
      'Hand-pressed skewers dusted with roasted cumin and served sizzling alongside mint-coriander chutney.',
    assetKey: 'dish_seekh_kebab',
  },
  {
    id: 'butter-chicken',
    name: 'Smoked Butter Chicken',
    category: 'Main Course',
    price: 540,
    isVeg: false,
    spice: 'medium',
    ingredients: 'Tandoori chicken · Heirloom tomato · Fenugreek · Cultured butter',
    description:
      'Our house benchmark: bone-in charred chicken folded into a velvety, lightly smoky tomato-cashew sauce.',
    assetKey: 'dish_butter_chicken',
    isSignature: true,
  },
  {
    id: 'grilled-chicken',
    name: 'Oak-Grilled Peri Chicken',
    category: 'Grill & Tandoor',
    price: 520,
    isVeg: false,
    spice: 'hot',
    ingredients: 'Free-range half bird · Crushed red chilli · Garlic · Lemon char',
    description:
      'Basted over live oak embers until crisp-skinned and juicy, served with pickled shallots and herb dip.',
    assetKey: 'dish_grilled_chicken',
  },
  {
    id: 'dal-ember',
    name: '24-Hour Dal Ember',
    category: 'Main Course',
    price: 390,
    isVeg: true,
    spice: 'mild',
    ingredients: 'Black urad lentils · White butter · Smoke infusion · Fresh cream',
    description:
      'Simmered gently overnight on dying tandoor coals for deep richness, finished with a whisper of kasuri methi.',
    assetKey: 'dish_dal',
    isSignature: true,
  },
  {
    id: 'dum-biryani',
    name: 'Saffron Dum Biryani',
    category: 'Main Course',
    price: 580,
    isVeg: false,
    spice: 'medium',
    ingredients: 'Aged basmati · Caramelised onion · Saffron milk · Whole spices',
    description:
      'Sealed beneath pastry in a heavy brass handi and opened tableside with chilled cucumber raita.',
    assetKey: 'dish_biryani',
    isSignature: true,
  },
  {
    id: 'coastal-fish',
    name: 'Charred Coastal Sea Bass',
    category: 'Grill & Tandoor',
    price: 690,
    isVeg: false,
    spice: 'medium',
    ingredients: 'Line-caught fillet · Curry leaf butter · Kokum glaze · Citrus',
    description:
      'Flaky white fish seared with Malabar pepper, golden garlic, and bright coastal tang.',
    assetKey: 'dish_fish',
  },
  {
    id: 'woodfire-pizza',
    name: 'Wood-Fire Burrata Flatbread',
    category: 'Grill & Tandoor',
    price: 560,
    isVeg: true,
    spice: 'mild',
    ingredients: '48-hr sourdough · Creamy burrata · Fire tomatoes · Fresh basil',
    description:
      'Blistered at 450°C over white oak and topped post-bake with torn burrata and cold-pressed olive oil.',
    assetKey: 'dish_pizza',
  },
  {
    id: 'smoked-pasta',
    name: 'Chilli Garlic Rigatoni',
    category: 'Main Course',
    price: 460,
    isVeg: true,
    spice: 'hot',
    ingredients: 'Bronze-die pasta · Roasted red pepper · Chilli oil · Aged cheese',
    description:
      'Al dente rigatoni tossed in glossy smoked-tomato arrabbiata with crisp garlic crumbs and basil.',
    assetKey: 'dish_pasta',
  },
  {
    id: 'ember-burger',
    name: 'Chargrilled Smash Burger',
    category: 'Starters',
    price: 440,
    isVeg: false,
    spice: 'medium',
    ingredients: 'Double seared patty · Smoked cheddar · Onion jam · Brioche bun',
    description:
      'Flame-kissed patty layered with caramelised onions, house pickles, and roasted garlic aioli.',
    assetKey: 'dish_burger',
  },
  {
    id: 'harvest-salad',
    name: 'Heirloom Orchard Salad',
    category: 'Starters',
    price: 340,
    isVeg: true,
    spice: 'mild',
    ingredients: 'Crisp greens · Roasted squash · Toasted walnuts · Citrus dressing',
    description:
      'Bright seasonal produce tossed with shaved fennel, warm spiced nuts, and saffron-honey vinaigrette.',
    assetKey: 'dish_salad',
  },
  {
    id: 'gulab-jamun',
    name: 'Warm Saffron Gulab Jamun',
    category: 'Desserts',
    price: 290,
    isVeg: true,
    spice: 'mild',
    ingredients: 'Reduced khoya · Green cardamom · Rose syrup · Pistachio crumble',
    description:
      'Golden dumplings soaked gently in aromatic saffron syrup and crowned with roasted pistachios.',
    assetKey: 'dish_gulab_jamun',
    isSignature: true,
  },
  {
    id: 'ember-brownie',
    name: 'Skillet Dark Chocolate Brownie',
    category: 'Desserts',
    price: 340,
    isVeg: true,
    spice: 'mild',
    ingredients: '70% couverture · Salted caramel · Vanilla bean scoop · Sea salt',
    description:
      'Warm fudgy brownie served straight from a small cast-iron skillet with melting vanilla cream.',
    assetKey: 'dish_brownie',
  },
  {
    id: 'saffron-mocktail',
    name: 'Saffron Blood-Orange Fizz',
    category: 'Drinks',
    price: 260,
    isVeg: true,
    spice: 'mild',
    ingredients: 'Fresh orange · Saffron strand · Rosemary smoke · Sparkling tonic',
    description:
      'Crisp, bittersweet citrus refresher lightly perfumed with toasted rosemary and saffron nectar.',
    assetKey: 'dish_mocktail',
  },
  {
    id: 'mango-lassi',
    name: 'Alphonso Cardamom Lassi',
    category: 'Drinks',
    price: 220,
    isVeg: true,
    spice: 'mild',
    ingredients: 'House curd · Alphonso mango · Green cardamom · Pistachio',
    description:
      'Thick, chilled yoghurt smoothie whisked smooth with sun-ripened mango and crushed cardamom.',
    assetKey: 'dish_lassi',
  },
];

export const RIBBON_DISHES = [
  'Charcoal Paneer Tikka',
  'Smoked Butter Chicken',
  '24-Hour Dal Ember',
  'Saffron Dum Biryani',
  'Old Delhi Seekh Kebab',
  'Charred Coastal Sea Bass',
  'Wood-Fire Burrata Flatbread',
  'Warm Saffron Gulab Jamun',
];
