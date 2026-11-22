import type { LangCode } from '~/lib/products.data'

export interface ProductsUiText {
  pageTitle: string
  pageDesc?: string
  all: string
  sort: {
    default: string
    nameAsc: string
  }
  viewDetail?: string
  cta?: {
    onShopee: string
    onLazada: string
    wholesale: string
    backToList: string
    soldViaPartners: string   // 给 B2B 的措辞
  }
  oldPackage?: string
}

export const PRODUCTS_UI_TEXT: Record<LangCode, ProductsUiText> = {
  en: {
    pageTitle: 'Our Products',
    pageDesc: 'Explore our signature sauces.',
    all: 'All Products',
    sort: {
      default: 'Default',
      nameAsc: 'Name A → Z',
    },
    viewDetail: 'View Details',
    cta: {
      onShopee: 'Buy on Shopee',
      onLazada: 'Buy on Lazada',
      wholesale: 'Wholesale enquiries',
      backToList: 'Back to products',
      soldViaPartners: 'Available via official retail partners'
    },
    oldPackage: 'Old Packaging'
  },
  zh: {
    pageTitle: '我们的产品',
    pageDesc: '探索我们的招牌酱料。',
    all: '全部产品',
    sort: {
      default: '默认',
      nameAsc: '名称 A → Z',
    },
    viewDetail: '查看详情',
    cta: {
      onShopee: '在 Shopee 购买',
      onLazada: '在 Lazada 购买',
      wholesale: '批发询价',
      backToList: '返回产品列表',
      soldViaPartners: '由官方零售合作伙伴提供'
    },
    oldPackage: '旧包装'
  },
  bm: {
    pageTitle: 'Produk Kami',
    pageDesc: 'Terokai sos istimewa kami.',
    all: 'Semua Produk',
    sort: {
      default: 'Lalai',
      nameAsc: 'Nama A → Z',
    },
    viewDetail: 'Lihat Butiran',
    cta: {
      onShopee: 'Beli di Shopee',
      onLazada: 'Beli di Lazada',
      wholesale: 'Pertanyaan borong',
      backToList: 'Kembali ke produk',
      soldViaPartners: 'Dijual melalui rakan runcit rasmi',
    },
    oldPackage: 'Bungkusan Lama'
  }
}
