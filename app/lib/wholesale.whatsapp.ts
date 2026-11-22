import type { LangCode } from '~/lib/products.data'
import { CONTACT_SEO_BASE } from '~/lib/seo.contact'

export function wholesaleWhatsAppUrl(locale: LangCode, productName = '') {
  const messages = {
    en: `Hi, I'd like to enquire about wholesale: Product = ${productName}, Store name = , Area = `,
    zh: `您好，我想询问批发：产品＝${productName}，店名＝，地区＝`,
    bm: `Hai, saya ingin bertanya tentang pembelian borong: Produk = ${productName}, Nama kedai = , Kawasan = `
  }
  return `https://wa.me/${CONTACT_SEO_BASE.waNumber}?text=${encodeURIComponent(messages[locale])}`
}
