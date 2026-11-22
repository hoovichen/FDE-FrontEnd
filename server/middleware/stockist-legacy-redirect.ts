import { createHash } from 'node:crypto'

// Match only previously published slugs without serializing the old codes.
const legacyRoutes: Readonly<Record<string, string>> = {
  '9df63f2e9c66bfebe73c85d2b4614adbc70c1c33e39c9b6484ff2922a3e59d1a': 'pasar-mini-choong-keet',
  'ed5b637485275158048f6d02808be03f382bff2fd8a620385587b520f27405bd': 'sepetang-local-product-centre',
  '61f0a10845594d4de51ebef28b795a96d26612566ec41ac03aad39c74949a369': 'yan-chang-trading-sdn-bhd',
  '32d99b2b193e02e92410744007518a519b052af853fbabd8bdc9d98f162caa1e': 'pasar-mini-lima-puluh-sen',
  '41d01ea27e02e60c62be61071d7d022a3fdb87c7ca0755a4511f4816990773f6': 'sin-weng-heong-foodstuff-manufacturer',
  'fa68fd0e459904e27e1af1c6afbf459ef6d1794b586314a860c7000b0eaefafd': 'weng-keat-marketing',
  'cf9fba01ed6bfe5123ca692c17b1b234531ae66ce2ac4d2c78780bdfac94024e': 'yin-onn-trading',
  '48f65fbf8b523c7474bcedf7162561448d1cb21699c7f297d771f2706d9db313': 'joo-hong-chan',
  '2f8fee3f69843c76ac00da403348e46648abed809f87667dae0f3e802a2f77c1': 'chan-food-enterprise',
  '0f04bce8ae13b0aa4775f5fa9d25aa7928a66859679bdb8704cc5c5364c00420': 'pasaraya-chuan-kee-sdn-bhd',
  '950473d555ed44728a3699eae63ed062161828a4cc9ad42d58034f1f4216ab23': 'wong-sheng-mini-market',
  'f0331a06ab51a1e7cffbb22446b2c01ab53b08621406e53b4e8422ff099f407a': 'mun-hor-enterprise',
  'dde5f951c3ed7e6239dd8bba49481fe2f25233e3aedfbd3a418a2dfeb2654cd8': 'perniagaan-sin-ing-ang',
  '3dedfd68ce0da2228060b306aa5533029cd99122defcaf2eb8f3dcc26b6da9d7': 'pantai-leong-roasted-prok',
  '0db68771deef9add84335335dd5d348410b7c5eb53d1d820fe87aecbc077d61b': 'sun-yen-choon-chan-enterprise',
  '23ec5bbc1c8124865021dc2f1f2d9a9fc5c98f57a097981cc1dee1403889f89c': 'sin-loong-fatt-trading-sdn-bhd',
  'e5a67163790a61d96c2bbf0ccdfdce0a336e0a07ffd4288ddcba73f0e0c4fd26': 'yee-seet-fear',
  '16f1dd9cde6c606fbd870338e5f8989ab09878505a8f2f5d76cbd1d1dba480db': 'greenleaf-eco-life-venture',
  '946702bd4c196fd01b622d7e94d8f4b5de2a2856cdeba38ac5cbaf9dc0944590': 'zhing-liang-heng-trading',
  '88f4e39eb4fba345d16ed4972e46bbeba6aa06f9b1fc9c557a050e78615e6033': 'ayam-lt-mart-enterprise',
  'f5c325e1eacb6063c388f7e40bd3876d6b750773515d66f13d876a29402b5806': 'thye-chuan-chan-sdn-bhd',
  '5cabd4bbe9f0514726d8dc81786b829a2b6bcf61d426d8287213cfe7044ae102': 'yik-kun-mini-market',
  '564a70f4dd2b549803110fbfc4c87e9c9c7b68153768497d0b007beac9742bd2': 'tuck-soon',
  '542d3054d11245e2e4fb6e0febb255b5a645da6ab888b46c88adb857dc54c3d1': 'pasar-mini-low-teong-ghee',
  'b5c693184226f6f2d1f22f31369ae5021c57d1530d4b19a6a4e432531ec9e67b': 'i-one-mart',
  '4783707d1f9cda54780f52640ee8c8341831dd9940d2a5bd4c18458af3fe0f0d': 'cold-delight-m-sdn-bhd',
  'ba174417ebfc6677804c0725f6917d4d5ee87b8763c70f1e1da0cad56a115637': 'old-jetty-trading',
  '435688e521d326f850a08c1955ecc318a2b2dc973edd83a84aa3f362b77e1f81': 'bh-fresh-mart',
  '886bca894cd1bab409917000ad8555c07f80f12c2ce4971709b3e622010823c2': 'big-hia-mart-enterprise',
  '880e296d2c0b1ec985606e1a37aab5ca8de9f53e5d8a1fcfb62b9e31cea0079d': 'uni-sprit-sdn-bhd',
  'ec9c4b8e1d08ecb241034da7d80d0a980d83bba4d429e28028af5526805e3ee5': 'hup-lee-chan-sdn-bhd',
  'c105f540da3c144f0c806f4a4f1ecb1242dd0b04b76ae6e87387bbad5ca9be35': 'pasaraya-nam-teck',
  'b712a1ec33dbeab85280142a03aa331cfe557816cc5fc78284729170177395c5': 'satu-enam-lapan-lock-siew-moy-sdn-bhd',
  '2154fb7c6b0f447cd34cbf687a95fc6369a30f90f6f0fa0990a91831388ba6b0': 'lai-hin-enterprise',
  'd3f5262eb5fb46d4ebc8e3c3cef7e9e12e2b1c3a584f48f8384c335b59994dce': 'leseng-enterprise',
  '1bc5aee8db2d41a98f3645bd6e72280adf7cecef87b506f10f94f9ac7c105f68': 'pasar-mini-yukee',
  '4184b1643fe49dd2fc34250913eeafe0e61c097d439eaa577444ace795ccba8a': 'farmers-fresh-meat-retail-shop-sdn-bhd-hq',
}

export default defineEventHandler(event => {
  const path = getRequestURL(event).pathname
  const match = path.match(/^\/stockists\/([a-z0-9-]+)\/?$/i)
  if (!match) return

  const digest = createHash('sha256').update(match[1]!).digest('hex')
  const slug = legacyRoutes[digest]
  if (slug) return sendRedirect(event, `/stockists/${slug}`, 308)
})
