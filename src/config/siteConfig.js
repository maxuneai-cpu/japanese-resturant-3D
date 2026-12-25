export const BRAND_CONFIG = {
  title: '樱花寿司',
  subtitle: 'SAKURA KAITEN-ZUSHI · TOKYO NIGHT DIORAMA',
};

// Configurable social links for the bottom-left overlay icons
export const SOCIAL_LINKS = {
  instagram: {
    label: 'Instagram',
    href: 'https://instagram.com/',
  },
  twitter: {
    label: 'Twitter / X',
    href: 'https://x.com/',
  },
};

export const MODEL_PATH = '/models/restaurant.glb';
export const DRACO_PATH = '/draco/';

/**
 * Scroll-driven story chapters in exact narrative sequence:
 * 0. Hero (Exterior opening establishing shot)
 * 1. Restaurant Entrance
 * 2. Master Chef
 * 3-7. Five individual Kaiten-Zushi dishes (one per scroll section)
 * 8. Customers & Reviews
 * 9. Home (Smooth return to exterior night view)
 */
export const STORY_SECTIONS = [
  {
    id: 'hero',
    navLabel: 'Night Exterior',
    jp: '外観',
    eyebrow: 'TOKYO AFTER HOURS · 夜桜通り',
    title: 'A Lantern-Lit Corner of Edo Craft',
    description:
      'Perched atop an obsidian island wrapped in drifting twilight haze, Sakura Kaiten-Zushi pairs Showa-era timber architecture with warm kaiten-zushi hospitality.',
    camera: {
      position: [-10.2, 7.6, 13.8],
      target: [1.8, 2.2, -1.4],
      leftOffset: 0.0,
      fov: 38,
    },
    showRightOverlay: false,
  },
  {
    id: 'entrance',
    navLabel: 'Restaurant Entrance',
    jp: '暖簾入口',
    eyebrow: '01 · THE THRESHOLD · 入口',
    title: 'Step Beneath the Mustard Awning',
    headingCn: '樱花寿司 · 夜の扉',
    description:
      'Glowing cedar calligraphy pillars and hand-fitted shoji sliding doors welcome midnight diners in from the wet slate pavement. Warm lantern spill illuminates the Ukiyo-e wave mural above while oak counters wait inside.',
    highlights: [
      { label: 'Architecture', value: 'Two-Story Timber & Stone Corner' },
      { label: 'Atmosphere', value: 'Neon Calligraphy & Shoji Warmth' },
    ],
    camera: {
      position: [5.4, 2.05, 5.1],
      subject: [1.95, 1.48, -0.25],
      leftOffset: 0.27,
      fov: 36,
    },
    showRightOverlay: true,
  },
  {
    id: 'chef',
    navLabel: 'Master Chef',
    jp: '板前職人',
    eyebrow: '02 · THE ITAMAE · 職人',
    title: 'Master Chef Kenji Sato',
    headingCn: '二十八年の包丁技',
    description:
      'Standing behind the hinoki prep block at the heart of the counter, Chef Sato shapes each neta by hand—balancing aged red-vinegar shari with Toyosu dawn catch, razor-clean yanagiba cuts, and calm precision.',
    highlights: [
      { label: 'Specialty', value: 'Edomae Knife Craft & Akazu Shari' },
      { label: 'Station', value: 'Hinoki Counter Center' },
    ],
    camera: {
      position: [2.62, 1.66, -1.02],
      subject: [1.60, 1.38, -2.07],
      leftOffset: 0.26,
      fov: 35,
    },
    showRightOverlay: true,
  },
  {
    id: 'food-sashimi',
    navLabel: '01 · Sashimi Platter',
    jp: '特選刺身',
    eyebrow: '03 · CONVEYOR SELECTION · 一皿目',
    title: 'Chef’s Sashimi Platter',
    headingCn: '特選刺身盛合せ',
    description:
      'Silky Norwegian salmon and aged bluefin maguro draped over fragrant green shiso leaves, chilled for clean fat melt and pure oceanic sweetness.',
    speciality: 'Five-day dry-aged chutoro & hand-cut Atlantic salmon',
    highlights: [
      { label: 'Cut', value: 'Hon-Maguro & King Salmon' },
      { label: 'Plate', value: 'Crimson Lacquer Rim' },
    ],
    trackDishName: 'Conveyor_Plate_01_Sashimi',
    trackDishTime: 3.71,
    fallbackSubject: [2.215, 1.28, -1.601],
    camera: {
      position: [2.48, 1.62, -0.75],
      leftOffset: 0.24,
      fov: 32,
    },
    showRightOverlay: true,
  },
  {
    id: 'food-fugu',
    navLabel: '02 · Fugu Tesseki',
    jp: 'ふぐ薄造り',
    eyebrow: '03 · CONVEYOR SELECTION · 二皿目',
    title: 'Artisan Fugu Tesseki',
    headingCn: 'とらふぐ薄造り',
    description:
      'Paper-thin translucent tiger puffer sashimi fanned like a winter chrysanthemum on indigo Arita porcelain, paired with grated maple-chili daikon and aged citrus ponzu.',
    speciality: 'Licensed translucent tessa petals with house ponzu',
    highlights: [
      { label: 'Pairing', value: 'Momiji Oroshi & Sudachi Ponzu' },
      { label: 'Plate', value: 'Indigo Kiln Porcelain' },
    ],
    trackDishName: 'Conveyor_Plate_02_Fugu',
    trackDishTime: 2.12,
    fallbackSubject: [2.215, 1.28, -1.601],
    camera: {
      position: [2.72, 1.56, -0.88],
      leftOffset: 0.24,
      fov: 31,
    },
    showRightOverlay: true,
  },
  {
    id: 'food-yosenabe',
    navLabel: '03 · Seafood Yosenabe',
    jp: '海鮮寄せ鍋',
    eyebrow: '03 · CONVEYOR SELECTION · 三皿目',
    title: 'Claypot Seafood Yosenabe',
    headingCn: '特製海鮮寄せ鍋',
    description:
      'Handcrafted stoneware donabe cradling golden kelp-and-bonito dashi, silken Kyoto tofu, thick forest shiitake caps, and tender napa cabbage leaves.',
    speciality: 'Slow-steeped Rishiri kombu & dashi umami broth',
    highlights: [
      { label: 'Broth', value: 'Amber Kombu-Dashi Infusion' },
      { label: 'Vessel', value: 'Glazed Earth Donabe' },
    ],
    trackDishName: 'Conveyor_Plate_03_Yosenabe',
    trackDishTime: 0.54,
    fallbackSubject: [2.215, 1.28, -1.601],
    camera: {
      position: [2.38, 1.68, -0.74],
      leftOffset: 0.24,
      fov: 33,
    },
    showRightOverlay: true,
  },
  {
    id: 'food-yakizakana',
    navLabel: '04 · Grilled Yakizakana',
    jp: '炭火焼魚',
    eyebrow: '03 · CONVEYOR SELECTION · 四皿目',
    title: 'Binchotan Grilled Fish',
    headingCn: '備長炭焼魚',
    description:
      'Blistered over white Kishu binchotan charcoal until the skin crackles amber-crisp, served alongside cool grated daikon and bright tart lime.',
    speciality: 'White-charcoal blistered skin with sea-salt crust',
    highlights: [
      { label: 'Fire', value: 'Kishu Binchotan Sear' },
      { label: 'Finish', value: 'Daikon Oroshi & Fresh Lime' },
    ],
    trackDishName: 'Conveyor_Plate_04_Yakizakana',
    trackDishTime: 8.96,
    fallbackSubject: [2.215, 1.28, -1.601],
    camera: {
      position: [2.78, 1.58, -0.96],
      leftOffset: 0.24,
      fov: 31,
    },
    showRightOverlay: true,
  },
  {
    id: 'food-kaisendon',
    navLabel: '05 · Signature Kaisendon',
    jp: '極上海鮮丼',
    eyebrow: '03 · CONVEYOR SELECTION · 五皿目',
    title: 'Signature Kaisendon',
    headingCn: '極上海鮮丼',
    description:
      'Steamed sushi rice glazed in vermilion lacquerware and crowned with ruby salmon roe, layered sashimi ribbons, golden sweet tamagoyaki, and crisp shiso.',
    speciality: 'House-marinated Hokkaido ikura & akazu shari',
    highlights: [
      { label: 'Toppings', value: 'Ikura, Maguro, Salmon & Tamago' },
      { label: 'Vessel', value: 'Vermilion Rim Donburi' },
    ],
    trackDishName: 'Conveyor_Plate_05_Kaisendon',
    trackDishTime: 7.38,
    fallbackSubject: [2.215, 1.28, -1.601],
    camera: {
      position: [2.42, 1.64, -0.78],
      leftOffset: 0.24,
      fov: 32,
    },
    showRightOverlay: true,
  },
  {
    id: 'customers',
    navLabel: 'Guests & Reviews',
    jp: 'お客様の声',
    eyebrow: '04 · AT THE OAK COUNTER · 評判',
    title: 'Stories Around the Belt',
    headingCn: '深夜の小さな特等席',
    description:
      'Beneath the maneki-neko noren banners and warm under-counter glow, regulars gather shoulder to shoulder along the oak stools for late-night plates and quiet conversation.',
    reviews: [
      {
        quote: '“The toro and fugu melt effortlessly—watching every dish pass under those warm lanterns feels like another Tokyo altogether.”',
        author: 'Haruka M. · Regular Diner',
      },
      {
        quote: '“Best binchotan yakizakana and kombu dashi past midnight. Intimate seats, zero rush, unforgettable craft.”',
        author: 'Daniel K. · Culinary Traveler',
      },
    ],
    camera: {
      position: [3.55, 1.56, -0.58],
      subject: [1.72, 1.18, -1.42],
      leftOffset: 0.27,
      fov: 38,
    },
    showRightOverlay: true,
  },
  {
    id: 'home',
    navLabel: 'Home · Exterior',
    jp: '全景へ戻る',
    eyebrow: '05 · FINALE · 夜明け前',
    title: 'Until Tomorrow Night',
    headingCn: 'またのお越しを',
    description:
      'Stepping back into the purple mist, Sakura Kaiten-Zushi glows like a quiet beacon against the endless night—always turning, always open for one more plate.',
    highlights: [
      { label: 'Hours', value: '17:30 – 02:00 Nightly' },
      { label: 'Seats', value: '9 Counter Stools · Kaiten-Zushi' },
    ],
    camera: {
      position: [-9.8, 7.2, 13.4],
      subject: [1.8, 2.2, -1.4],
      leftOffset: 0.19,
      fov: 38,
    },
    showRightOverlay: true,
    isFinale: true,
  },
];
