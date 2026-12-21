import { Product } from '../types';

export const HERO_IMAGE = './assets/images/hero_botanical_ritual_1794039353733.jpg';
export const CATEGORY_TISANE_IMAGE = './assets/images/category_tisane_flowers_1794039354124.jpg';
export const CATEGORY_TEA_IMAGE = './assets/images/category_tea_blends_1794039354851.jpg';
export const CATEGORY_FRUITS_IMAGE = './assets/images/category_dried_fruits_1794039356072.jpg';
export const EDITORIAL_BLEND_IMAGE = './assets/images/editorial_signature_blends_1794039355212.jpg';

// Strict botanical macro images
export const PINK_ROSEBUDS_IMAGE = './assets/images/pink_rosebuds_macro_1794040622315.jpg';
export const LEMONGRASS_STALKS_IMAGE = './assets/images/chopped_dried_lemongrass_1797849318035.jpg';
export const LAVENDER_BUDS_IMAGE = './assets/images/dried_lavender_buds_1794040624746.jpg';
export const BUTTERFLY_PEA_IMAGE = './assets/images/butterfly_pea_telang_1794040626418.jpg';
export const MARIGOLD_CHAMOMILE_IMAGE = './assets/images/dried_marigold_chamomile_1794040628022.jpg';
export const BLACK_TEA_IMAGE = './assets/images/crushed_black_tea_leaves_1797849319911.jpg';
export const DEHYDRATED_LEMON_IMAGE = './assets/images/pure_yellow_lemon_slices_1797849320853.jpg';
export const CITRUS_GLOW_TEA_IMAGE = './assets/images/citrus_glow_brewed_tea_1797849321143.jpg';
export const QRIS_BARCODE_IMAGE = './assets/images/qris_makassar_barcode_1797848573249.jpg';

export const PRODUCTS_DATA: Product[] = [
  // 1 & 2: Tisane Bunga Telang (15g & 30g)
  {
    id: 'TSN-BFP-015',
    name: 'Tisane Bunga Telang',
    category: 'tisane',
    categoryLabel: 'Tisane Bunga',
    weightGrams: 15,
    weightLabel: '15 g',
    price: 18000,
    formattedPrice: 'Rp18.000',
    image: BUTTERFLY_PEA_IMAGE,
    description: 'Bunga telang (Clitoria ternatea) pilihan yang dikeringkan secara alami tanpa bahan pengawet. Menghasilkan seduhan biru safir alami yang kaya akan antioksidan flavonoid dan antosianin. Berubah menjadi ungu elegan saat diberi perasan lemon.',
    tastingNotes: ['Earthly subtle', 'Light woody', 'Naturally vibrant'],
    ingredients: ['100% Bunga Telang Kering Utuh (Butterfly Pea)'],
    inStock: true,
    rating: 4.9,
    reviewCount: 42,
    isBestSeller: true,
    variants: [
      { weightGrams: 15, weightLabel: '15 g', sku: 'TSN-BFP-015', price: 18000, inStock: true },
      { weightGrams: 30, weightLabel: '30 g', sku: 'TSN-BFP-030', price: 32000, inStock: true },
    ],
  },
  {
    id: 'TSN-BFP-030',
    name: 'Tisane Bunga Telang',
    category: 'tisane',
    categoryLabel: 'Tisane Bunga',
    weightGrams: 30,
    weightLabel: '30 g',
    price: 32000,
    formattedPrice: 'Rp32.000',
    image: BUTTERFLY_PEA_IMAGE,
    description: 'Ukuran refill ekonomis 30 gram bunga telang kering murni. Sangat cocok untuk ritual harian relaksasi atau minuman kreasi botanical artisan.',
    tastingNotes: ['Earthly subtle', 'Light woody', 'Naturally vibrant'],
    ingredients: ['100% Bunga Telang Kering Utuh (Butterfly Pea)'],
    inStock: true,
    rating: 4.9,
    reviewCount: 28,
    variants: [
      { weightGrams: 15, weightLabel: '15 g', sku: 'TSN-BFP-015', price: 18000, inStock: true },
      { weightGrams: 30, weightLabel: '30 g', sku: 'TSN-BFP-030', price: 32000, inStock: true },
    ],
  },

  // 3: Tisane Bunga Marigold (15 g)
  {
    id: 'TSN-MRG-015',
    name: 'Tisane Bunga Marigold',
    category: 'tisane',
    categoryLabel: 'Tisane Bunga',
    weightGrams: 15,
    weightLabel: '15 g',
    price: 20000,
    formattedPrice: 'Rp20.000',
    image: MARIGOLD_CHAMOMILE_IMAGE,
    description: 'Kelopak bunga marigold (Calendula) emas keemasan yang dipetik segar dan dikeringkan perlahan. Dikenal membantu menenangkan pencernaan, menyegarkan tubuh, dan kaya karotenoid alami.',
    tastingNotes: ['Mellow honeyed', 'Warm floral', 'Gentle vegetal finish'],
    ingredients: ['100% Kelopak Bunga Marigold Kering (Calendula officinalis)'],
    inStock: true,
    rating: 4.8,
    reviewCount: 31,
  },

  // 4: Tisane Bunga Lavender (15 g)
  {
    id: 'TSN-LAV-015',
    name: 'Tisane Bunga Lavender',
    category: 'tisane',
    categoryLabel: 'Tisane Bunga',
    weightGrams: 15,
    weightLabel: '15 g',
    price: 25000,
    formattedPrice: 'Rp25.000',
    image: LAVENDER_BUDS_IMAGE,
    description: 'Kuntum lavender organik dengan aroma harum menenangkan. Teman terbaik ritual istirahat malam untuk meredakan ketegangan pikiran setelah seharian beraktivitas.',
    tastingNotes: ['Herbaceous aromatic', 'Sweet soothing notes', 'Calming finish'],
    ingredients: ['100% Kuntum Bunga Lavender Perancis Kering (Lavandula angustifolia)'],
    inStock: true,
    rating: 4.9,
    reviewCount: 54,
    isBestSeller: true,
  },

  // 5 & 6: Pink Rosebud (15 g & 30 g) - Macro dried pink rosebuds only
  {
    id: 'TSN-ROS-015',
    name: 'Pink Rosebud',
    category: 'tisane',
    categoryLabel: 'Tisane Bunga',
    weightGrams: 15,
    weightLabel: '15 g',
    price: 22000,
    formattedPrice: 'Rp22.000',
    image: PINK_ROSEBUDS_IMAGE,
    description: 'Kuncup bunga mawar merah muda (Rosa damascena) utuh pilihan dengan wangi floral lembut yang elegan. Menghasilkan seduhan bening keemasan kaya antioksidan dan vitamin C alami yang baik untuk kesehatan kulit.',
    tastingNotes: ['Delicate sweet rose', 'Subtle fruitiness', 'Refined silky mouthfeel'],
    ingredients: ['100% Kuncup Mawar Merah Muda Kering Utuh (Pink Rosebuds)'],
    inStock: true,
    rating: 4.9,
    reviewCount: 68,
    isBestSeller: true,
    variants: [
      { weightGrams: 15, weightLabel: '15 g', sku: 'TSN-ROS-015', price: 22000, inStock: true },
      { weightGrams: 30, weightLabel: '30 g', sku: 'TSN-ROS-030', price: 40000, inStock: true },
    ],
  },
  {
    id: 'TSN-ROS-030',
    name: 'Pink Rosebud',
    category: 'tisane',
    categoryLabel: 'Tisane Bunga',
    weightGrams: 30,
    weightLabel: '30 g',
    price: 40000,
    formattedPrice: 'Rp40.000',
    image: PINK_ROSEBUDS_IMAGE,
    description: 'Pouch kemasan 30 gram Pink Rosebud utuh. Kemasan refill ramah lingkungan untuk ritual seduh elegan sehari-hari.',
    tastingNotes: ['Delicate sweet rose', 'Subtle fruitiness', 'Refined silky mouthfeel'],
    ingredients: ['100% Kuncup Mawar Merah Muda Kering Utuh (Pink Rosebuds)'],
    inStock: true,
    rating: 4.9,
    reviewCount: 39,
    variants: [
      { weightGrams: 15, weightLabel: '15 g', sku: 'TSN-ROS-015', price: 22000, inStock: true },
      { weightGrams: 30, weightLabel: '30 g', sku: 'TSN-ROS-030', price: 40000, inStock: true },
    ],
  },

  // 7: Dried Lemongrass (25 g) - Cut dried lemongrass stalks only
  {
    id: 'TSN-LMG-025',
    name: 'Dried Lemongrass',
    category: 'tisane',
    categoryLabel: 'Tisane Herbal',
    weightGrams: 25,
    weightLabel: '25 g',
    price: 15000,
    formattedPrice: 'Rp15.000',
    image: LEMONGRASS_STALKS_IMAGE,
    description: 'Batang serai wangi lokal yang dicacah dan dikeringkan higienis. Memberikan aroma sitrus segar alami yang menghangatkan tubuh dan melegakan pernapasan.',
    tastingNotes: ['Crisp citrusy', 'Warm herbaceous', 'Invigorating finish'],
    ingredients: ['100% Batang Serai Wangi Kering Pilihan (Cymbopogon citratus)'],
    inStock: true,
    rating: 4.7,
    reviewCount: 22,
  },

  // 8: Artisanal Jasmine Green Tea (50 g)
  {
    id: 'TEA-GRN-050',
    name: 'Artisanal Jasmine Green Tea',
    category: 'tea',
    categoryLabel: 'Tea & Blends',
    weightGrams: 50,
    weightLabel: '50 g',
    price: 28000,
    formattedPrice: 'Rp28.000',
    image: CATEGORY_TEA_IMAGE,
    description: 'Daun teh hijau single origin yang disangrai bersama bunga melati segar malam hari hingga aroma harum meresap ke dalam serat daun. Menyegarkan dan kaya polifenol.',
    tastingNotes: ['Fresh sweet jasmine', 'Light grassy body', 'Subtle astringency'],
    ingredients: ['Daun Teh Hijau Pilihan (Camellia sinensis)', 'Kuntum Melati Alami'],
    inStock: true,
    rating: 4.9,
    reviewCount: 57,
    isBestSeller: true,
  },

  // 9: Loose Leaf Black Tea (50 g)
  {
    id: 'TEA-BLC-050',
    name: 'Loose Leaf Black Tea',
    category: 'tea',
    categoryLabel: 'Tea & Blends',
    weightGrams: 50,
    weightLabel: '50 g',
    price: 25000,
    formattedPrice: 'Rp25.000',
    image: BLACK_TEA_IMAGE,
    description: 'Teh hitam daun utuh (orthodox grade) dengan profil rasa malt pekat dan aroma kayu manis alami. Sangat cocok dinikmati murni maupun dengan perasan lemon.',
    tastingNotes: ['Robust malty', 'Dark honey aroma', 'Rich lingering aftertaste'],
    ingredients: ['100% Daun Teh Hitam Utuh (Camellia sinensis)'],
    inStock: true,
    rating: 4.8,
    reviewCount: 35,
  },

  // 10: Calming Night Signature Blend (30 g)
  {
    id: 'TEA-CLM-030',
    name: 'Calming Night Signature Blend',
    category: 'tea',
    categoryLabel: 'Signature Blend',
    weightGrams: 30,
    weightLabel: '30 g',
    price: 38000,
    formattedPrice: 'Rp38.000',
    image: EDITORIAL_BLEND_IMAGE,
    description: 'Racikan signature istimewa Artani yang memadukan bunga chamomile utuh, lavender Perancis, dan kuncup mawar merah muda lembut. Dirancang khusus untuk mengantarkan tidur nyenyak bebas kafein.',
    tastingNotes: ['Smooth chamomile sweetness', 'Aromatic lavender', 'Delicate floral rose'],
    ingredients: ['Chamomile', 'Lavender', 'Pink Rosebud'],
    ingredientThumbnails: [
      {
        name: 'Chamomile',
        role: 'Bunga Utuh Penenang',
        image: MARIGOLD_CHAMOMILE_IMAGE,
      },
      {
        name: 'Lavender',
        role: 'Aromaterapi Relaksasi',
        image: LAVENDER_BUDS_IMAGE,
      },
      {
        name: 'Rose',
        role: 'Pink Rosebud Lembut',
        image: PINK_ROSEBUDS_IMAGE,
      },
    ],
    inStock: true,
    rating: 5.0,
    reviewCount: 84,
    isSignature: true,
  },

  // 11: Citrus Glow Signature Blend (30 g)
  {
    id: 'TEA-GLW-030',
    name: 'Citrus Glow Signature Blend',
    category: 'tea',
    categoryLabel: 'Signature Blend',
    weightGrams: 30,
    weightLabel: '30 g',
    price: 35000,
    formattedPrice: 'Rp35.000',
    image: CITRUS_GLOW_TEA_IMAGE,
    description: 'Harmoni menyegarkan antara irisan jeruk blood orange kering, batang serai aromatik, dan kelopak marigold emas. Ritual revitalisasi tubuh di pagi hari.',
    tastingNotes: ['Bright zesty citrus', 'Warm herbaceous lemongrass', 'Floral marigold glow'],
    ingredients: ['Dried Citrus', 'Lemongrass', 'Marigold Petals'],
    ingredientThumbnails: [
      {
        name: 'Dried Citrus',
        role: 'Vitamin C Alami',
        image: CATEGORY_FRUITS_IMAGE,
      },
      {
        name: 'Lemongrass',
        role: 'Batang Serai Segar',
        image: LEMONGRASS_STALKS_IMAGE,
      },
      {
        name: 'Marigold',
        role: 'Kelopak Calendula',
        image: MARIGOLD_CHAMOMILE_IMAGE,
      },
    ],
    inStock: true,
    rating: 4.9,
    reviewCount: 46,
    isSignature: true,
  },

  // 12: Dry Citrus Slices (25 g)
  {
    id: 'FRT-CTR-025',
    name: 'Dry Citrus Slices',
    category: 'fruits',
    categoryLabel: 'Dried Fruits',
    weightGrams: 25,
    weightLabel: '25 g',
    price: 20000,
    formattedPrice: 'Rp20.000',
    image: CATEGORY_FRUITS_IMAGE,
    description: 'Irisan jeruk manis segar yang didehidrasi pada temperatur rendah untuk menjaga keaslian vitamin, warna cerah, dan minyak atsiri alami kulit jeruk. Sempurna sebagai garnish seduhan teh.',
    tastingNotes: ['Tangy sweet', 'Vibrant citrus oil', 'Aromatic crunch'],
    ingredients: ['100% Jeruk Citrus Segar Kering Tanpa Tambahan Gula'],
    inStock: true,
    rating: 4.8,
    reviewCount: 29,
    variants: [
      { weightGrams: 25, weightLabel: '25 g', sku: 'FRT-CTR-025', price: 20000, inStock: true },
      { weightGrams: 50, weightLabel: '50 g', sku: 'FRT-CTR-050', price: 35000, inStock: false },
    ],
  },

  // 13: Dry Citrus Slices (50 g) - OUT OF STOCK
  {
    id: 'FRT-CTR-050',
    name: 'Dry Citrus Slices',
    category: 'fruits',
    categoryLabel: 'Dried Fruits',
    weightGrams: 50,
    weightLabel: '50 g',
    price: 35000,
    formattedPrice: 'Rp35.000',
    image: CATEGORY_FRUITS_IMAGE,
    description: 'Kemasan hemat 50 gram irisan citrus kering alami. Sedang dalam proses pengeringan batch panen berikutnya.',
    tastingNotes: ['Tangy sweet', 'Vibrant citrus oil', 'Aromatic crunch'],
    ingredients: ['100% Jeruk Citrus Segar Kering Tanpa Tambahan Gula'],
    inStock: false, // OUT OF STOCK
    rating: 4.8,
    reviewCount: 18,
    variants: [
      { weightGrams: 25, weightLabel: '25 g', sku: 'FRT-CTR-025', price: 20000, inStock: true },
      { weightGrams: 50, weightLabel: '50 g', sku: 'FRT-CTR-050', price: 35000, inStock: false },
    ],
  },

  // 14: Dehydrated Lemon Slices (25 g)
  {
    id: 'FRT-LMM-025',
    name: 'Dehydrated Lemon Slices',
    category: 'fruits',
    categoryLabel: 'Dried Fruits',
    weightGrams: 25,
    weightLabel: '25 g',
    price: 22000,
    formattedPrice: 'Rp22.000',
    image: DEHYDRATED_LEMON_IMAGE,
    description: 'Irisan lemon kuning California pilihan yang dikeringkan perlahan. Menghasilkan rasa asam segar murni dan harum citrus tajam yang menyegarkan setiap cangkir teh telang atau air hangat.',
    tastingNotes: ['Sharp zesty lemon', 'Clean tangy acidity', 'Refreshing aroma'],
    ingredients: ['100% Lemon Segar Kering Murni'],
    inStock: true,
    rating: 4.9,
    reviewCount: 37,
  },
];
