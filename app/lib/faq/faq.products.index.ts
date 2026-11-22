import { PRODUCTS_I18N } from '~/locales/products.i18n'
import type { LangCode } from '~/lib/faq/faq.types'

export interface ProductIndex {
  key: string
  name: Record<LangCode, string>
  aliases: string[]     // 三语别名（搜索用）
  heat?: 0|1|2|3|4|5
  tags: string[]        // 特性标签（shrimp, sambal, non-spicy, etc）
  url?: string
  url2?: string
  image?: string
}

export const PRODUCT_INDEX: ProductIndex[] = ([
  {
    key: 'green-cap',
    aliases: ['绿盖','青盖','green cap','green-cap','hijau','medium','sos hijau','风味辣椒酱','chilli sauce'],
    heat: 3,
    tags: ['sauce', 'spicy-3', 'brand-story'],
  },
  {
    key: 'red-cap',
    aliases: ['红盖','red cap','red-cap','merah','微辣','mild','kurang pedas'],
    heat: 1,
    tags: ['sauce', 'mild', 'spicy-1', 'brand-story'],
  },
  {
    key: 'yellow-cap',
    aliases: ['黄盖','yellow cap','yellow-cap','kuning','黄盖大辣','lebih pedas'],
    heat: 4,
    tags: ['sauce', 'spicy-4', 'brand-story'],
  },
  {
    key: 'sky-pepper',
    aliases: ['粉盖','pink','pink cap','指天椒','cili padi','bird eye','paling pedas','最辣'],
    heat: 5,
    tags: ['sauce', 'spicy-5', 'most-spicy'],
  },
  {
    key: 'ginger-garlic',
    aliases: ['生姜蒜蓉','姜蒜','ginger garlic','halia bawang putih','tak pedas','不辣'],
    heat: 0,
    tags: ['paste', 'non-spicy', 'marinade'],
  },
  {
    key: 'sambal-shrimp',
    aliases: ['sambal','虾酱','udang','sambal udang','不辣','non-spicy'],
    heat: 1,
    tags: ['sambal', 'shrimp', 'spicy-1'],
  },
  {
    key: 'cripy-anchovy',
    aliases: ['银鱼','银鱼仔','anchovy','ikan bilis','nasi lemak'],
    heat: 1,
    tags: ['crispy', 'fish', 'spicy-1', 'contains-msg', 'contains-sugar'],
  },
  {
    key: 'cripy-prawn',
    aliases: ['虾米辣','虾米','shrimp chili','shrimp chilli','udang','prawn','spicy shrimp'],
    heat: 3,
    tags: ['crispy', 'shrimp', 'spicy-3', 'contains-msg', 'contains-sugar'],
  },
] satisfies Omit<ProductIndex, 'name'>[]).map(product => ({
  ...product,
  name: {
    zh: PRODUCTS_I18N.zh[product.key]!.name,
    en: PRODUCTS_I18N.en[product.key]!.name,
    bm: PRODUCTS_I18N.bm[product.key]!.name
  }
}))
