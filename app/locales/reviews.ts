import type { LangCode } from '~/lib/products.data'

export interface ReviewsUiText {
  title: string
  eyebrow: string
  lead: string
  sourceNote: string
  featuredTitle: string
  productTitle: string
  homeEyebrow: string
  homeTitle: string
  homeText: string
  homeLink: string
  detailTitle: string
  detailLink: string
  marketplace: string
  selected: string
  noCheckout: string
  byProduct: string
  viewProduct: string
  sourcePrefix: string
  original: string
  verified: string
}

export const REVIEWS_UI: Record<LangCode, ReviewsUiText> = {
  en: {
    title: 'What customers say after ordering',
    eyebrow: 'Customer notes',
    lead: 'A small selection of marketplace feedback from buyers who ordered through our official retail channels.',
    sourceNote: 'These selected reviews come from marketplace buyers.',
    featuredTitle: 'Short notes worth keeping',
    productTitle: 'Notes by product',
    homeEyebrow: 'From marketplace buyers',
    homeTitle: 'A few words from people who already tried it.',
    homeText: 'See what buyers say about taste, packaging, delivery and ordering again.',
    homeLink: 'Read customer notes',
    detailTitle: 'Marketplace notes',
    detailLink: 'Read more notes',
    marketplace: 'Marketplace review',
    selected: 'Selected written notes',
    noCheckout: 'Official marketplace checkout',
    byProduct: 'Grouped by product',
    viewProduct: 'View product',
    sourcePrefix: 'Source',
    original: 'Original',
    verified: '5-star marketplace note'
  },
  zh: {
    title: '顾客下单后的真实反馈',
    eyebrow: '顾客记录',
    lead: '我们从电商平台精选出买家的反馈，让大家在购买前更快判断产品的口味、包装与配送体验。',
    sourceNote: '这里汇集了电商平台买家的精选评价。',
    featuredTitle: '值得保留的短评',
    productTitle: '按产品查看反馈',
    homeEyebrow: '来自平台买家',
    homeTitle: '已经尝试过的顾客，留下了这些重点。',
    homeText: '看看买家对味道、包装、配送和回购的评价。',
    homeLink: '查看顾客反馈',
    detailTitle: '平台买家反馈',
    detailLink: '查看更多反馈',
    marketplace: '平台评价',
    selected: '精选文字反馈',
    noCheckout: '官方平台下单',
    byProduct: '按产品整理',
    viewProduct: '查看产品',
    sourcePrefix: '来源',
    original: '原文',
    verified: '5 星平台反馈'
  },
  bm: {
    title: 'Apa kata pelanggan selepas membuat pesanan',
    eyebrow: 'Nota pelanggan',
    lead: 'Pilihan kecil maklum balas marketplace daripada pembeli yang membuat pesanan melalui saluran rasmi kami.',
    sourceNote: 'Ulasan pilihan ini datang daripada pembeli di platform e-dagang.',
    featuredTitle: 'Nota ringkas yang berguna',
    productTitle: 'Nota mengikut produk',
    homeEyebrow: 'Daripada pembeli marketplace',
    homeTitle: 'Beberapa kata daripada pelanggan yang sudah mencuba.',
    homeText: 'Ketahui pendapat pembeli tentang rasa, pembungkusan, penghantaran dan pembelian semula.',
    homeLink: 'Baca nota pelanggan',
    detailTitle: 'Nota marketplace',
    detailLink: 'Baca nota lain',
    marketplace: 'Ulasan marketplace',
    selected: 'Nota bertulis terpilih',
    noCheckout: 'Checkout marketplace rasmi',
    byProduct: 'Disusun mengikut produk',
    viewProduct: 'Lihat produk',
    sourcePrefix: 'Sumber',
    original: 'Teks asal',
    verified: 'Nota marketplace 5 bintang'
  }
}
