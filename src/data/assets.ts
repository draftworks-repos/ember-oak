export type AssetKey =
  | 'hero_room'
  | 'headline_pair'
  | 'story_table'
  | 'signature_server'
  | 'env_window'
  | 'env_hall'
  | 'env_terrace'
  | 'env_private'
  | 'reviews_scene'
  | 'cat_starters'
  | 'cat_main'
  | 'cat_grill'
  | 'cat_desserts'
  | 'cat_drinks'
  | 'dish_paneer_tikka'
  | 'dish_soup'
  | 'dish_seekh_kebab'
  | 'dish_butter_chicken'
  | 'dish_grilled_chicken'
  | 'dish_dal'
  | 'dish_biryani'
  | 'dish_fish'
  | 'dish_pizza'
  | 'dish_pasta'
  | 'dish_burger'
  | 'dish_salad'
  | 'dish_gulab_jamun'
  | 'dish_brownie'
  | 'dish_mocktail'
  | 'dish_lassi';

export type GalleryCategory = 'Food' | 'Interior' | 'People';

export interface AssetMeta {
  url: string;
  alt: string;
  caption: string;
  category: GalleryCategory;
}

export const ASSETS: Record<AssetKey, string> = {
  hero_room:
    'https://images.pexels.com/photos/776538/pexels-photo-776538.jpeg?auto=compress&cs=tinysrgb&w=2000',
  headline_pair:
    'https://images.pexels.com/photos/6288696/pexels-photo-6288696.jpeg?auto=compress&cs=tinysrgb&w=1200',
  story_table:
    'https://images.pexels.com/photos/4921512/pexels-photo-4921512.jpeg?auto=compress&cs=tinysrgb&w=1200',
  signature_server:
    'https://images.pexels.com/photos/3801698/pexels-photo-3801698.jpeg?auto=compress&cs=tinysrgb&w=1200',
  env_window:
    'https://images.pexels.com/photos/27938793/pexels-photo-27938793.jpeg?auto=compress&cs=tinysrgb&w=1200',
  env_hall:
    'https://images.pexels.com/photos/34312942/pexels-photo-34312942.jpeg?auto=compress&cs=tinysrgb&w=1200',
  env_terrace:
    'https://images.pexels.com/photos/18823968/pexels-photo-18823968.jpeg?auto=compress&cs=tinysrgb&w=1200',
  env_private:
    'https://images.pexels.com/photos/15751627/pexels-photo-15751627.jpeg?auto=compress&cs=tinysrgb&w=1200',
  reviews_scene:
    'https://images.pexels.com/photos/25809277/pexels-photo-25809277.jpeg?auto=compress&cs=tinysrgb&w=2000',
  cat_starters:
    'https://images.pexels.com/photos/29186507/pexels-photo-29186507.jpeg?auto=compress&cs=tinysrgb&w=1200',
  cat_main:
    'https://images.pexels.com/photos/958546/pexels-photo-958546.jpeg?auto=compress&cs=tinysrgb&w=1200',
  cat_grill:
    'https://images.pexels.com/photos/8352805/pexels-photo-8352805.jpeg?auto=compress&cs=tinysrgb&w=1200',
  cat_desserts:
    'https://images.pexels.com/photos/37181431/pexels-photo-37181431.jpeg?auto=compress&cs=tinysrgb&w=1200',
  cat_drinks:
    'https://images.pexels.com/photos/8755167/pexels-photo-8755167.jpeg?auto=compress&cs=tinysrgb&w=1200',
  dish_paneer_tikka:
    'https://images.pexels.com/photos/3928854/pexels-photo-3928854.jpeg?auto=compress&cs=tinysrgb&w=1200',
  dish_soup:
    'https://images.pexels.com/photos/5175533/pexels-photo-5175533.jpeg?auto=compress&cs=tinysrgb&w=1200',
  dish_seekh_kebab:
    'https://images.pexels.com/photos/29173089/pexels-photo-29173089.jpeg?auto=compress&cs=tinysrgb&w=1200',
  dish_butter_chicken:
    'https://images.pexels.com/photos/35158690/pexels-photo-35158690.jpeg?auto=compress&cs=tinysrgb&w=1200',
  dish_grilled_chicken:
    'https://images.pexels.com/photos/32947063/pexels-photo-32947063.jpeg?auto=compress&cs=tinysrgb&w=1200',
  dish_dal:
    'https://images.pexels.com/photos/28674561/pexels-photo-28674561.jpeg?auto=compress&cs=tinysrgb&w=1200',
  dish_biryani:
    'https://images.pexels.com/photos/7353393/pexels-photo-7353393.jpeg?auto=compress&cs=tinysrgb&w=1200',
  dish_fish:
    'https://images.pexels.com/photos/8696559/pexels-photo-8696559.jpeg?auto=compress&cs=tinysrgb&w=1200',
  dish_pizza:
    'https://images.pexels.com/photos/34425642/pexels-photo-34425642.jpeg?auto=compress&cs=tinysrgb&w=1200',
  dish_pasta:
    'https://images.pexels.com/photos/10310664/pexels-photo-10310664.jpeg?auto=compress&cs=tinysrgb&w=1200',
  dish_burger:
    'https://images.pexels.com/photos/35813486/pexels-photo-35813486.jpeg?auto=compress&cs=tinysrgb&w=1200',
  dish_salad:
    'https://images.pexels.com/photos/12959342/pexels-photo-12959342.jpeg?auto=compress&cs=tinysrgb&w=1200',
  dish_gulab_jamun:
    'https://images.pexels.com/photos/37294501/pexels-photo-37294501.jpeg?auto=compress&cs=tinysrgb&w=1200',
  dish_brownie:
    'https://images.pexels.com/photos/25639472/pexels-photo-25639472.jpeg?auto=compress&cs=tinysrgb&w=1200',
  dish_mocktail:
    'https://images.pexels.com/photos/5946974/pexels-photo-5946974.jpeg?auto=compress&cs=tinysrgb&w=1200',
  dish_lassi:
    'https://images.pexels.com/photos/18142611/pexels-photo-18142611.jpeg?auto=compress&cs=tinysrgb&w=1200',
};

export interface GalleryItem {
  id: string;
  assetKey: AssetKey;
  title: string;
  caption: string;
  category: GalleryCategory;
  span: 'tall' | 'wide' | 'square' | 'featured';
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-hero-room',
    assetKey: 'hero_room',
    title: 'Main Dining Room',
    caption: 'Amber pendant light over oak tables during evening service.',
    category: 'Interior',
    span: 'featured',
  },
  {
    id: 'gal-butter-chicken',
    assetKey: 'dish_butter_chicken',
    title: 'Smoked Butter Chicken',
    caption: 'Charred tandoori chicken simmered in velvety tomato-kasuri gravy.',
    category: 'Food',
    span: 'square',
  },
  {
    id: 'gal-server',
    assetKey: 'signature_server',
    title: 'Tableside Hospitality',
    caption: 'Thoughtful service guided by our floor hosts every evening.',
    category: 'People',
    span: 'tall',
  },
  {
    id: 'gal-biryani',
    assetKey: 'dish_biryani',
    title: 'Dum Handi Biryani',
    caption: 'Long-grain saffron basmati sealed with spiced aromatics.',
    category: 'Food',
    span: 'square',
  },
  {
    id: 'gal-window',
    assetKey: 'env_window',
    title: 'Sunlit Window Alcove',
    caption: 'Quiet two-tops framed by natural timber and golden afternoon sun.',
    category: 'Interior',
    span: 'tall',
  },
  {
    id: 'gal-story-table',
    assetKey: 'story_table',
    title: 'Shared Plates & Stories',
    caption: 'Evenings unfold slowly around warm breads and fire-roasted platters.',
    category: 'People',
    span: 'wide',
  },
  {
    id: 'gal-pizza',
    assetKey: 'dish_pizza',
    title: 'Wood-Fire Burrata Flatbread',
    caption: 'Blistered at 450°C over white oak and topped with torn burrata and basil.',
    category: 'Food',
    span: 'square',
  },
  {
    id: 'gal-terrace',
    assetKey: 'env_terrace',
    title: 'Garden Terrace',
    caption: 'Open-air lanterns and breeze-lit seating under the evening sky.',
    category: 'Interior',
    span: 'square',
  },
  {
    id: 'gal-reviews-scene',
    assetKey: 'reviews_scene',
    title: 'Friday Dinner Rush',
    caption: 'Warm plates leaving the pass straight to lively tables.',
    category: 'People',
    span: 'wide',
  },
  {
    id: 'gal-grill',
    assetKey: 'cat_grill',
    title: 'Live Fire Grill',
    caption: 'Skewers kissed by oak smoke right before they hit your table.',
    category: 'Food',
    span: 'tall',
  },
  {
    id: 'gal-private',
    assetKey: 'env_private',
    title: 'The Oak Room',
    caption: 'Intimate private dining for celebrations, milestones, and chef tastings.',
    category: 'Interior',
    span: 'square',
  },
  {
    id: 'gal-gulab',
    assetKey: 'dish_gulab_jamun',
    title: 'Cardamom Gulab Jamun',
    caption: 'Warm khoya dumplings steeped in saffron rose syrup.',
    category: 'Food',
    span: 'square',
  },
  {
    id: 'gal-headline-pair',
    assetKey: 'headline_pair',
    title: 'First Toast',
    caption: 'Unrushed conversation over signature plates and spiced coolers.',
    category: 'People',
    span: 'square',
  },
  {
    id: 'gal-hall',
    assetKey: 'env_hall',
    title: 'Grand Dining Hall',
    caption: 'Layered acoustics, warm stone walls, and glowing oak booths.',
    category: 'Interior',
    span: 'wide',
  },
  {
    id: 'gal-mocktail',
    assetKey: 'dish_mocktail',
    title: 'Saffron Citrus Fizz',
    caption: 'House-pressed orange, charred rosemary, and sparkling botanicals.',
    category: 'Food',
    span: 'square',
  },
  {
    id: 'gal-kebab',
    assetKey: 'dish_seekh_kebab',
    title: 'Coal-Roasted Seekh Kebab',
    caption: 'Hand-minced spiced skewers served with mint-coriander chutney.',
    category: 'Food',
    span: 'square',
  },
];
