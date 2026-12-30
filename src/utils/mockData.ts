/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Order, Announcement, User } from '../types';
import wholesaleAutoPartsImg from '../assets/images/wholesale_auto_parts_1798639907586.jpg';
import miniExcavatorImg from '../assets/images/machinery_mini_excavator_1798639906434.jpg';
import plateCompactorImg from '../assets/images/plate_compactor_machinery_1798640198496.jpg';
import budgetHatchbackImg from '../assets/images/budget_compact_hatchback_1798640198825.jpg';
import japaneseSedanImg from '../assets/images/vehicle_japanese_sedan_1798639907172.jpg';
import pickupTruckImg from '../assets/images/vehicle_pickup_truck_1798639906306.jpg';
import dubaiSuvImg from '../assets/images/vehicle_dubai_suv_1798639907765.jpg';

export const USD_TO_ETB_RATE = 162.13;

export const ORDER_RECHARGE_RANGES: Record<number, { min: number; max: number }> = {
  1: { min: 200, max: 350 },
  3: { min: 900, max: 1150 },
  6: { min: 2800, max: 3100 },
  9: { min: 9500, max: 11000 },
  10: { min: 25000, max: 29500 },
};

export interface MarketProductItem {
  productName: string;
  productImage: string;
  marketplace: string;
  purchaseUrl: string;
  exactPriceUsd?: number;
  targetCostEtb?: number;
}

export function buildMarketplacePurchaseUrl(productName: string, marketplace: string = 'Amazon'): string {
  const q = encodeURIComponent((productName || 'product').trim());
  const market = (marketplace || 'Amazon').trim().toLowerCase();
  switch (market) {
    case 'walmart':
      return `https://www.walmart.com/search?q=${q}`;
    case 'alibaba':
      return `https://www.alibaba.com/trade/search?SearchText=${q}`;
    case 'made-in-china':
      return `https://www.made-in-china.com/products/search?word=${q}`;
    case 'be forward':
      return `https://www.beforward.jp/stocklib/price_to/1500`;
    case 'car from japan':
      return `https://carfromjapan.com/cheap-used-cars-for-sale`;
    case 'dubizzle':
      return `https://www.dubizzle.com/motors/used-cars/?price__lte=5000`;
    case 'aliexpress':
      return `https://www.aliexpress.com/wholesale?SearchText=${q}`;
    case 'ebay':
      return `https://www.ebay.com/sch/i.html?_nkw=${q}`;
    case 'temu':
      return `https://www.temu.com/search_result.html?search_key=${q}`;
    case 'shopify':
      return `https://shop.app/search/results?query=${q}`;
    case 'amazon':
    default:
      return `https://www.amazon.com/s?k=${q}`;
  }
}

export const ORDER_DEFAULT_MARKETPLACES: Record<number, string> = {
  1: 'Amazon',
  2: 'Amazon',
  3: 'Walmart',
  4: 'Alibaba',
  5: 'Shopify',
  6: 'eBay',
  7: 'AliExpress',
  8: 'Alibaba',
  9: 'Made-in-China',
  10: 'BE FORWARD',
  11: 'Alibaba',
  12: 'Made-in-China',
  13: 'Car From Japan',
  14: 'Dubizzle',
  15: 'BE FORWARD',
};

const mp = (
  productName: string,
  productImage: string,
  marketplace: string,
  explicitUrl?: string,
  exactPriceUsd?: number
): MarketProductItem => ({
  productName,
  productImage,
  marketplace,
  purchaseUrl: explicitUrl || buildMarketplacePurchaseUrl(productName, marketplace),
  exactPriceUsd,
  targetCostEtb: exactPriceUsd ? Math.round(exactPriceUsd * USD_TO_ETB_RATE) : undefined,
});

export const INITIAL_PRODUCTS_RAW = [
  {
    id: 1,
    productName: "Minimalist Leather Zip Card Pouch",
    productImage: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&auto=format&fit=crop&q=60",
    marketplace: "Amazon",
    purchaseUrl: buildMarketplacePurchaseUrl("leather zip card pouch wallet", "Amazon"),
    baseCost: 1750, // ~$10.79 USD @ 162.13 ETB (1,500 bonus + 250 recharge)
    rewardMultiplier: 0.35, // 35% reward
  },
  {
    id: 2,
    productName: "Sony MDR-ZX110 Wired On-Ear Headphones",
    productImage: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&auto=format&fit=crop&q=60",
    marketplace: "Amazon",
    purchaseUrl: buildMarketplacePurchaseUrl("Sony MDR-ZX110 wired headphones", "Amazon"),
    baseCost: 2700, // ~$16.65 USD @ 162.13 ETB (exact balance)
    rewardMultiplier: 0.85, // 85% reward
  },
  {
    id: 3,
    productName: "Casio Classic A168WA Digital Steel Watch",
    productImage: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&auto=format&fit=crop&q=60",
    marketplace: "Walmart",
    purchaseUrl: buildMarketplacePurchaseUrl("Casio A168WA digital watch", "Walmart"),
    baseCost: 6150, // ~$37.93 USD @ 162.13 ETB (5,100 + 1,050 recharge)
    rewardMultiplier: 0.95, // 95% reward
  },
  {
    id: 4,
    productName: "Wholesale Mid-Back Mesh Office Chair",
    productImage: "https://images.unsplash.com/photo-1580481072645-022f9a6dbf27?w=400&auto=format&fit=crop&q=60",
    marketplace: "Alibaba",
    purchaseUrl: buildMarketplacePurchaseUrl("mid back mesh ergonomic office chair", "Alibaba"),
    baseCost: 10300, // ~$63.53 USD @ 162.13 ETB (exact balance)
    rewardMultiplier: 0.70, // 70% reward
  },
  {
    id: 5,
    productName: "Amazon Fire HD 10 Tablet (32GB)",
    productImage: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&auto=format&fit=crop&q=60",
    marketplace: "Shopify",
    purchaseUrl: buildMarketplacePurchaseUrl("Amazon Fire HD 10 tablet 32GB", "Shopify"),
    baseCost: 18800, // ~$115.96 USD @ 162.13 ETB (exact balance)
    rewardMultiplier: 0.70, // 70% reward
  },
  {
    id: 6,
    productName: "Dell P2422H 24-inch FHD IPS Monitor",
    productImage: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&auto=format&fit=crop&q=60",
    marketplace: "eBay",
    purchaseUrl: buildMarketplacePurchaseUrl("Dell P2422H 24 inch FHD IPS monitor", "eBay"),
    baseCost: 34547, // ~$213.08 USD @ 162.13 ETB (31,600 + 2,947 recharge)
    rewardMultiplier: 0.65, // 65% reward
  },
  {
    id: 7,
    productName: "Audio-Technica AT-LP120XUSB Turntable",
    productImage: "https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?w=400&auto=format&fit=crop&q=60",
    marketplace: "Amazon",
    purchaseUrl: buildMarketplacePurchaseUrl("Audio-Technica AT-LP120XUSB turntable", "Amazon"),
    baseCost: 51100, // ~$315.18 USD @ 162.13 ETB (exact balance)
    rewardMultiplier: 0.60, // 60% reward
  },
  {
    id: 8,
    productName: "Complete Aftermarket Turbocharger Kit (1 Set)",
    productImage: wholesaleAutoPartsImg,
    marketplace: "Alibaba",
    purchaseUrl: "https://www.alibaba.com/trade/search?SearchText=complete+aftermarket+turbocharger+kit",
    baseCost: 78700, // ~$485.41 USD FOB @ 162.13 ETB (exact balance)
    rewardMultiplier: 0.50, // 50% reward
  },
  {
    id: 9,
    productName: "Gasoline Vibratory Plate Compactor 90kg (FOB)",
    productImage: plateCompactorImg,
    marketplace: "Made-in-China",
    purchaseUrl: "https://www.made-in-china.com/products/search?word=gasoline+vibratory+plate+compactor+90kg",
    baseCost: 128200, // ~$790.72 USD FOB @ 162.13 ETB (117,600 + 10,600 recharge)
    rewardMultiplier: 0.45, // 45% reward
  },
  {
    id: 10,
    productName: "Nissan March 1.2L Hatchback (Used Japan, Under $1,500 FOB)",
    productImage: budgetHatchbackImg,
    marketplace: "BE FORWARD",
    purchaseUrl: "https://www.beforward.jp/stocklib/price_to/1500",
    baseCost: 199723, // ~$1,231.87 USD FOB @ 162.13 ETB (170,000 + 29,723 recharge)
    rewardMultiplier: 0.43, // ~85,000 ETB reward
  }
];

export const ALTERNATIVE_PRODUCTS_POOLS: { [key: number]: MarketProductItem[] } = {
  1: [
    // Recharge range 200–350 ETB (walletBefore 1,500 -> cost 1,700–1,850 ETB)
    mp("Minimalist Leather Zip Card Pouch", "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&auto=format&fit=crop&q=60", "Amazon", undefined, 10.79),       // ~1,749 ETB (+249)
    mp("Everyday Drawstring Gym Sack Pack", "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&auto=format&fit=crop&q=60", "Amazon", undefined, 10.99),       // ~1,782 ETB (+282)
    mp("Lightweight Canvas Daily Tote Bag", "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=400&auto=format&fit=crop&q=60", "Walmart", undefined, 11.29),     // ~1,830 ETB (+330)
  ],
  2: [
    // Non-recharge (exact balance 2,700 ETB -> ~$16.65 USD)
    mp("Sony MDR-ZX110 Wired On-Ear Headphones", "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&auto=format&fit=crop&q=60", "Amazon", undefined, 16.65),
    mp("Compact Wired Mini Office Keyboard", "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&auto=format&fit=crop&q=60", "Shopify", undefined, 16.65),
    mp("JBL Tune 110 Wired In-Ear Headphones", "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&auto=format&fit=crop&q=60", "Amazon", undefined, 16.65),
  ],
  3: [
    // Recharge range 900–1,150 ETB (walletBefore 5,100 -> cost 6,000–6,250 ETB)
    mp("Casio Classic A168WA Digital Steel Watch", "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&auto=format&fit=crop&q=60", "Walmart", undefined, 37.50),  // ~6,080 ETB (+980)
    mp("Timex Easy Reader Classic Quartz Watch", "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=400&auto=format&fit=crop&q=60", "eBay", undefined, 37.99),         // ~6,159 ETB (+1,059)
    mp("Casio MTP-V002 Leather Strap Watch", "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=400&auto=format&fit=crop&q=60", "Amazon", undefined, 38.49),          // ~6,240 ETB (+1,140)
  ],
  4: [
    // Non-recharge (exact balance 10,300 ETB -> ~$63.53 USD)
    mp("Wholesale Mid-Back Mesh Office Chair", "https://images.unsplash.com/photo-1580481072645-022f9a6dbf27?w=400&auto=format&fit=crop&q=60", "Alibaba", undefined, 63.53),
    mp("Adjustable Standing Desk Laptop Riser", "https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?w=400&auto=format&fit=crop&q=60", "Amazon", undefined, 63.53),
    mp("Modern Upholstered Accent Side Chair", "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&auto=format&fit=crop&q=60", "eBay", undefined, 63.53),
  ],
  5: [
    // Non-recharge (exact balance 18,800 ETB -> ~$115.96 USD)
    mp("Amazon Fire HD 10 Tablet (32GB)", "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&auto=format&fit=crop&q=60", "Shopify", undefined, 115.96),
    mp("Samsung Galaxy Tab A9 8.7-inch (64GB)", "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&auto=format&fit=crop&q=60", "Amazon", undefined, 115.96),
    mp("15.6-inch FHD USB-C Portable Monitor", "https://images.unsplash.com/photo-1585241938091-140774b22c54?w=400&auto=format&fit=crop&q=60", "AliExpress", undefined, 115.96),
  ],
  6: [
    // Recharge range 2,800–3,100 ETB (walletBefore 31,600 -> cost 34,400–34,700 ETB)
    mp("Dell P2422H 24-inch FHD IPS Monitor", "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&auto=format&fit=crop&q=60", "eBay", undefined, 212.50),         // ~34,453 ETB (+2,853)
    mp("LG 29-inch UltraWide FHD IPS Monitor", "https://images.unsplash.com/photo-1551645121-d1034da75057?w=400&auto=format&fit=crop&q=60", "Amazon", undefined, 213.00),       // ~34,534 ETB (+2,934)
    mp("BenQ GW2790 27-inch IPS Office Monitor", "https://images.unsplash.com/photo-1547082299-de196ea013d6?w=400&auto=format&fit=crop&q=60", "Walmart", undefined, 213.90),    // ~34,680 ETB (+3,080)
  ],
  7: [
    // Non-recharge (exact balance 51,100 ETB -> ~$315.18 USD)
    mp("Audio-Technica AT-LP120XUSB Turntable", "https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?w=400&auto=format&fit=crop&q=60", "Amazon", undefined, 315.18),
    mp("Solid Oak Executive Computer Desk", "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=400&auto=format&fit=crop&q=60", "AliExpress", undefined, 315.18),
    mp("Marshall Acton III Bluetooth Speaker", "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=400&auto=format&fit=crop&q=60", "Shopify", undefined, 315.18),
  ],
  8: [
    // Non-recharge (exact balance 78,700 ETB -> ~$485.41 USD FOB)
    mp("Complete Aftermarket Turbocharger Kit (1 Set)", wholesaleAutoPartsImg, "Alibaba", "https://www.alibaba.com/trade/search?SearchText=complete+aftermarket+turbocharger+kit", 485.41),
    mp("Front & Rear Drilled Brake Rotor & Caliper Kit", wholesaleAutoPartsImg, "Alibaba", "https://www.alibaba.com/trade/search?SearchText=performance+drilled+brake+rotor+caliper+kit", 485.41),
    mp("Wholesale Car Suspension & Wheel Hub Kit", wholesaleAutoPartsImg, "Alibaba", "https://www.alibaba.com/trade/search?SearchText=wholesale+car+brake+suspension+hub+kit", 485.41),
  ],
  9: [
    // Recharge range 9,500–11,000 ETB (walletBefore 117,600 -> cost 127,100–128,600 ETB)
    mp("Gasoline Vibratory Plate Compactor 90kg (FOB)", plateCompactorImg, "Made-in-China", "https://www.made-in-china.com/products/search?word=gasoline+vibratory+plate+compactor+90kg", 785.00), // ~127,272 ETB (+9,672)
    mp("Mobile Hydraulic Scissor Lift Table 500kg (FOB)", plateCompactorImg, "Made-in-China", "https://www.made-in-china.com/products/search?word=hydraulic+scissor+lift+table+500kg", 789.00),     // ~127,921 ETB (+10,321)
    mp("Heavy-Duty Tamping Rammer Compactor (FOB)", plateCompactorImg, "Made-in-China", "https://www.made-in-china.com/products/search?word=tamping+rammer+compactor+machine", 792.00),           // ~128,407 ETB (+10,807)
  ],
  10: [
    // Recharge range 25,000–29,500 ETB (walletBefore 170,000 -> cost 195,000–199,500 ETB)
    mp("Nissan March 1.2L Hatchback (Used Japan, Under $1,500 FOB)", budgetHatchbackImg, "BE FORWARD", "https://www.beforward.jp/stocklib/price_to/1500", 1205.00),           // ~195,367 ETB (+25,367)
    mp("Toyota Vitz 1.0L Compact Car (Used Japan, ~$1,250 FOB)", budgetHatchbackImg, "Car From Japan", "https://carfromjapan.com/cheap-used-cars-for-sale", 1218.00),         // ~197,474 ETB (+27,474)
    mp("Nissan Sunny 1.5L Sedan (Dubai, ~4,500 AED)", japaneseSedanImg, "Dubizzle", "https://www.dubizzle.com/motors/used-cars/?price__lte=5000", 1228.00),                     // ~199,096 ETB (+29,096)
  ],
  11: [
    mp("Wholesale Diesel Engine Spare Parts Crate", wholesaleAutoPartsImg, "Alibaba"),
    mp("Performance Suspension & Brake Bulk Lot", wholesaleAutoPartsImg, "Alibaba"),
    mp("Heavy Equipment Hydraulic Parts Assortment", wholesaleAutoPartsImg, "Alibaba"),
  ],
  12: [
    mp("XCMG Compact Hydraulic Mini Excavator 1.8T", miniExcavatorImg, "Made-in-China"),
    mp("Hydraulic Mini Crawler Excavator 2.5T", miniExcavatorImg, "Made-in-China"),
    mp("Compact Diesel Earthmoving Loader Machine", miniExcavatorImg, "Made-in-China"),
  ],
  13: [
    mp("Toyota Corolla Axio 1.5L Sedan (Japan Export)", japaneseSedanImg, "Car From Japan"),
    mp("Toyota Corolla Fielder Hybrid Sedan (Japan)", japaneseSedanImg, "Car From Japan"),
    mp("Toyota Vitz 1.3L Compact Car (Japan Export)", budgetHatchbackImg, "Car From Japan"),
  ],
  14: [
    mp("Toyota Land Cruiser Prado SUV (Dubai Market)", dubaiSuvImg, "Dubizzle"),
    mp("Toyota Corolla GLi Automatic Sedan (Dubai)", japaneseSedanImg, "Dubizzle"),
    mp("Toyota Hilux SR5 4x4 Pickup (Dubai)", pickupTruckImg, "Dubizzle"),
  ],
  15: [
    mp("Toyota Hilux Double Cab 4WD Pickup (Japan)", pickupTruckImg, "BE FORWARD"),
    mp("Toyota Land Cruiser Prado TX SUV (Japan)", dubaiSuvImg, "BE FORWARD"),
    mp("Toyota Corolla Axio 1.5L Sedan (Japan Export)", japaneseSedanImg, "BE FORWARD"),
  ],
};

// Target market price (in ETB) for each catalog pool tier (1-10 match standard cycle balances; 11-15 cover higher balances / Cycle #2+)
export const MARKET_TIER_COSTS_ETB: Record<number, number> = {
  1: 1750,
  2: 2700,
  3: 6150,
  4: 10300,
  5: 18800,
  6: 34547,
  7: 51100,
  8: 78700,
  9: 128200,
  10: 199723,
  11: 350000,
  12: 650000,
  13: 1200000,
  14: 2100000,
  15: 3500000,
};

/**
 * Ensures the product shown for an order matches its actual materialCost ETB tier.
 * When the order cost is within ±35% of the default slot price (normal Cycle #1),
 * the assigned product stays as-is. If the user's starting balance puts the cost
 * in a different price bracket (e.g. extra bonuses or Cycle #2+), picks the closest
 * matching real-market product tier while avoiding duplicate images.
 */
export function findMarketProductForCost(
  costEtb: number,
  orderId: number,
  currentItem: MarketProductItem,
  usedImages: Set<string>,
  seed: number = 0
): MarketProductItem {
  if (!Number.isFinite(costEtb) || costEtb <= 0) return currentItem;
  const defaultTierCost = MARKET_TIER_COSTS_ETB[orderId];
  if (defaultTierCost && costEtb >= defaultTierCost * 0.65 && costEtb <= defaultTierCost * 1.35) {
    return currentItem;
  }

  let bestTierId = orderId;
  let bestRatio = Infinity;
  for (const [idStr, tierCost] of Object.entries(MARKET_TIER_COSTS_ETB)) {
    const ratio = Math.max(costEtb / tierCost, tierCost / costEtb);
    if (ratio < bestRatio) {
      bestRatio = ratio;
      bestTierId = Number(idStr);
    }
  }

  const pool = ALTERNATIVE_PRODUCTS_POOLS[bestTierId];
  if (!pool || pool.length === 0) return currentItem;

  const unused = pool.filter(p => p.productImage && !usedImages.has(p.productImage));
  const candidates = unused.length > 0 ? unused : pool;
  return candidates[Math.abs(seed + orderId + bestTierId) % candidates.length] || currentItem;
}

/**
 * Computes the exact required recharge (ETB) for a given order based on the
 * assigned real-market product's exact USD price (@ 1 USD = 162.13 ETB),
 * strictly clamped inside the allowed recharge window for that order stage.
 * Returns 0 for non-recharge orders (#2, #4, #5, #7, #8).
 */
export function computeOrderRechargeForProduct(
  orderId: number,
  walletBefore: number,
  assignedProduct?: { productName?: string } | null,
  seed: number = 0
): number {
  const range = ORDER_RECHARGE_RANGES[orderId];
  if (!range) return 0;

  const pool = ALTERNATIVE_PRODUCTS_POOLS[orderId] || [];
  let matched = assignedProduct?.productName
    ? pool.find(item => item.productName === assignedProduct.productName)
    : undefined;

  if (!matched && pool.length > 0) {
    matched = pool[Math.abs(seed + orderId) % pool.length];
  }

  if (matched?.exactPriceUsd && Number.isFinite(matched.exactPriceUsd)) {
    const marketCostEtb = Math.round(matched.exactPriceUsd * USD_TO_ETB_RATE);
    const derivedRecharge = Math.round(marketCostEtb - walletBefore);
    if (derivedRecharge >= range.min && derivedRecharge <= range.max) {
      return derivedRecharge;
    }
    return Math.min(range.max, Math.max(range.min, derivedRecharge));
  }

  // Deterministic fallback inside the exact allowed recharge range
  const span = range.max - range.min;
  return range.min + (Math.abs(seed * 31 + orderId * 97) % (span + 1));
}

export const INITIAL_ANNOUNCEMENTS: Announcement[] = [
  {
    id: "ann-1",
    title: "✨ Welcome to GOM!",
    content: "We are excited to introduce our global e-commerce optimization and smart marketing platform. Join GOM today and receive an instant $3 Welcome Reward after successful registration.\n\nComplete available marketing tasks, support merchant product promotion, and earn rewards through our intelligent task system. Start your journey with GOM and participate in digital commerce opportunities across supported countries worldwide.",
    createdAt: new Date().toISOString()
  },
  {
    id: "ann-2",
    title: "🏦 Supported Payment Methods",
    content: "GOM provides secure deposit and withdrawal options through trusted payment partners available in each supported country and region. Processing times and available payment methods may vary depending on local financial systems and regulations.\n\nUsers can complete transactions through supported local banks, digital payment services, and other approved payment channels available in their country. All payment records and transaction confirmations are handled through secure verification processes to ensure a reliable experience for the global GOM community.",
    createdAt: new Date(Date.now() - 86400000).toISOString()
  }
];

// Default accounts
export const DEFAULT_ADMIN_PASS_HASH = "f8f9725132be290e73481fe48708437e40ef7a5c59b7d718fdffb11ab081f8d7"; // SHA-256 for '19392020'
export const DEFAULT_USER_PASS_HASH = "5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8"; // SHA-256 for 'Password123'

export const INITIAL_USERS: User[] = [
  {
    id: "GOM-ADMIN",
    userCode: "83GA3",
    phoneNumber: "0926193920",
    passwordHash: DEFAULT_ADMIN_PASS_HASH,
    walletBalance: 1500,
    welcomeBonus: 1500,
    totalEarnings: 0,
    role: "admin",
    createdAt: new Date().toISOString(),
    currentOrderIndex: 0,
    completedOrderIds: []
  }
];
