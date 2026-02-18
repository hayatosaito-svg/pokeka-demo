export interface Store {
  id: string;
  name: string;
  location: string;
  url: string;
  badge?: string; // "最高値" | "即日対応" | "送料無料" etc
  rating: number; // 1-5
  features: string[];
}

export interface CardPrice {
  storeId: string;
  price: number; // 買取価格（円）
  condition: 'S' | 'A' | 'B'; // S=傷なし A=軽度 B=使用感
  updatedAt: string; // ISO date
  inStock: boolean; // 買取受付中か
}

export interface Card {
  id: string;
  name: string;
  set: string; // 拡張パック名
  rarity: string; // ex, SR, UR, etc
  imageUrl: string; // placeholder emoji or url
  category: 'pokemon' | 'trainer' | 'energy';
  prices: CardPrice[];
}

export const STORES: Store[] = [
  {
    id: 'torecolo',
    name: 'トレコロ',
    location: '東京・秋葉原',
    url: 'https://torecolo.jp',
    badge: '最高値',
    rating: 4.8,
    features: ['送料無料', '即日振込', 'LINE査定'],
  },
  {
    id: 'magi',
    name: 'magi',
    location: '東京・渋谷',
    url: 'https://magi.com',
    badge: '即日対応',
    rating: 4.6,
    features: ['C2C併設', '高額買取', '予約不要'],
  },
  {
    id: 'cardmarket',
    name: 'カードマーケット秋葉原',
    location: '東京・秋葉原',
    url: '#',
    rating: 4.5,
    features: ['現金払い', '店頭買取', '予約不要'],
  },
  {
    id: 'bigmagic',
    name: 'BigMagic',
    location: '東京・秋葉原',
    url: 'https://bigmagic.net',
    badge: '送料無料',
    rating: 4.4,
    features: ['宅配買取', '送料無料', '翌日振込'],
  },
  {
    id: 'yellowsubmarine',
    name: 'イエローサブマリン',
    location: '東京・秋葉原',
    url: 'https://www.yellowsubmarine.co.jp',
    rating: 4.3,
    features: ['全国5店舗', '現金払い', '即日対応'],
  },
  {
    id: 'cardbox',
    name: 'カードボックス',
    location: '大阪・日本橋',
    url: '#',
    rating: 4.2,
    features: ['関西最大級', '高額買取', '宅配OK'],
  },
  {
    id: 'surugaya',
    name: 'suruga-ya',
    location: '東京・秋葉原',
    url: 'https://www.suruga-ya.jp',
    badge: '大手安心',
    rating: 4.1,
    features: ['全国展開', '安定価格', '宅配買取'],
  },
  {
    id: 'cardrush',
    name: 'カードラッシュ',
    location: '東京・池袋',
    url: '#',
    rating: 4.0,
    features: ['査定スピード', '現金払い', '即日対応'],
  },
  {
    id: 'mintjam',
    name: 'MintJam',
    location: '東京・秋葉原',
    url: '#',
    rating: 3.9,
    features: ['丁寧な査定', 'PSA対応', 'グレード品'],
  },
  {
    id: 'dragonstar',
    name: 'ドラゴンスター',
    location: '名古屋・大須',
    url: '#',
    rating: 3.8,
    features: ['東海最大', '現金払い', '宅配OK'],
  },
];

// ダミー価格生成（実際はスクレイピングデータに差し替え）
function randomPrice(base: number, spread: number): number {
  return Math.round((base + (Math.random() - 0.5) * spread) / 100) * 100;
}

function daysAgo(n: number): string {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString().split('T')[0];
}

export const CARDS: Card[] = [
  {
    id: 'charizard-ex',
    name: 'リザードンex',
    set: 'スカーレット&バイオレット',
    rarity: 'SR',
    imageUrl: '🦖',
    category: 'pokemon',
    prices: STORES.map((s, i) => ({
      storeId: s.id,
      price: randomPrice(28000, 8000),
      condition: i % 3 === 0 ? 'S' : i % 3 === 1 ? 'A' : 'B',
      updatedAt: daysAgo(i % 3),
      inStock: Math.random() > 0.2,
    })),
  },
  {
    id: 'pikachu-illust',
    name: 'ピカチュウ（イラストレア）',
    set: 'スカーレット&バイオレット151',
    rarity: 'IR',
    imageUrl: '⚡',
    category: 'pokemon',
    prices: STORES.map((s, i) => ({
      storeId: s.id,
      price: randomPrice(9000, 3000),
      condition: i % 3 === 0 ? 'S' : i % 3 === 1 ? 'A' : 'B',
      updatedAt: daysAgo(i % 2),
      inStock: Math.random() > 0.15,
    })),
  },
  {
    id: 'mewtwo-ur',
    name: 'ミュウツーex UR',
    set: 'スカーレット&バイオレット151',
    rarity: 'UR',
    imageUrl: '🌀',
    category: 'pokemon',
    prices: STORES.map((s, i) => ({
      storeId: s.id,
      price: randomPrice(42000, 12000),
      condition: i % 3 === 0 ? 'S' : 'A',
      updatedAt: daysAgo(i % 3),
      inStock: Math.random() > 0.3,
    })),
  },
  {
    id: 'eevee-heroes-sr',
    name: 'イーブイ SR',
    set: 'イーブイヒーローズ',
    rarity: 'SR',
    imageUrl: '🦊',
    category: 'pokemon',
    prices: STORES.map((s, i) => ({
      storeId: s.id,
      price: randomPrice(5500, 2000),
      condition: 'A',
      updatedAt: daysAgo(i % 4),
      inStock: Math.random() > 0.1,
    })),
  },
  {
    id: 'arceus-vstar',
    name: 'アルセウスVSTAR UR',
    set: 'スターバース',
    rarity: 'UR',
    imageUrl: '✨',
    category: 'pokemon',
    prices: STORES.map((s, i) => ({
      storeId: s.id,
      price: randomPrice(18000, 6000),
      condition: i % 3 === 0 ? 'S' : 'A',
      updatedAt: daysAgo(i % 2),
      inStock: Math.random() > 0.25,
    })),
  },
  {
    id: 'umbreon-vmax',
    name: 'ブラッキーVMAX SA',
    set: 'イーブイヒーローズ',
    rarity: 'SA',
    imageUrl: '🌙',
    category: 'pokemon',
    prices: STORES.map((s, i) => ({
      storeId: s.id,
      price: randomPrice(55000, 15000),
      condition: i % 3 === 0 ? 'S' : 'A',
      updatedAt: daysAgo(i % 3),
      inStock: Math.random() > 0.35,
    })),
  },
  {
    id: 'lugia-vstar-ur',
    name: 'ルギアVSTAR UR',
    set: 'ロストアビス',
    rarity: 'UR',
    imageUrl: '🌊',
    category: 'pokemon',
    prices: STORES.map((s, i) => ({
      storeId: s.id,
      price: randomPrice(12000, 4000),
      condition: 'A',
      updatedAt: daysAgo(i % 2),
      inStock: Math.random() > 0.2,
    })),
  },
  {
    id: 'gardevoir-ex-sr',
    name: 'サーナイトex SR',
    set: 'スカーレット&バイオレット',
    rarity: 'SR',
    imageUrl: '💚',
    category: 'pokemon',
    prices: STORES.map((s, i) => ({
      storeId: s.id,
      price: randomPrice(7500, 2500),
      condition: i % 3 === 0 ? 'S' : 'A',
      updatedAt: daysAgo(i % 3),
      inStock: Math.random() > 0.15,
    })),
  },
  {
    id: 'dialga-origin-ur',
    name: 'オリジンディアルガVSTAR UR',
    set: 'タイムゲイザー',
    rarity: 'UR',
    imageUrl: '⏱',
    category: 'pokemon',
    prices: STORES.map((s, i) => ({
      storeId: s.id,
      price: randomPrice(8000, 3000),
      condition: 'A',
      updatedAt: daysAgo(i % 4),
      inStock: Math.random() > 0.1,
    })),
  },
  {
    id: 'rayquaza-vmax-sa',
    name: 'レックウザVMAX SA',
    set: 'エボルビングスカイ',
    rarity: 'SA',
    imageUrl: '🐲',
    category: 'pokemon',
    prices: STORES.map((s, i) => ({
      storeId: s.id,
      price: randomPrice(38000, 10000),
      condition: i % 3 === 0 ? 'S' : 'A',
      updatedAt: daysAgo(i % 2),
      inStock: Math.random() > 0.3,
    })),
  },
];
