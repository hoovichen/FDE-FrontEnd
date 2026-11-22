export type LangCode = 'zh' | 'en' | 'bm'

export interface StockistsUiText {
    title: string
    desc: string
    searchPlaceholder: string
    pinPending: string
    openMaps: string
    emptyTitle: string
    emptyDesc: string
    backToList: string
    groupLabel: string
    allStates: string
    allCities: string
    clear: string
    storesLabel: string
    regionsLabel: string
    citiesLabel: string
    viewDetails: string
    address: string
    contact: string
    call: string
    filters: string
    nearMe: string
    nearest: string
    locationStatus: Record<'pending' | 'denied' | 'unavailable', string>
    distance: (km: number) => string
    hours: string
    addressUnavailable: string
    cityName: (name: string) => string
    cityTitle: (name: string) => string
    cityDesc: (name: string) => string
}

export const STOCKISTS_UI: Record<LangCode, StockistsUiText> = {
    zh: {
        title: '线下合作店',
        desc: '想在附近买到 Fire Dragon？这里是我们目前的合作店列表（持续更新）。',
        searchPlaceholder: '搜索店名 / 城市 / 州 / 电话…',
        openMaps: '打开地图',
        pinPending: '门店定位待确认',
        emptyTitle: '暂时找不到匹配的店',
        emptyDesc: '换个关键词试试，例如城市名或店名。',
        backToList: '返回所有店铺',
        groupLabel: '按州 / 城市分组',
        allStates: '所有州',
        allCities: '所有城市',
        clear: '清除',
        storesLabel: '合作店',
        regionsLabel: '州属',
        citiesLabel: '城市',
        viewDetails: '查看详情',
        address: '地址',
        contact: '联络',
        call: '拨打',
        filters: '筛选门店',
        nearMe: '离我最近',
        nearest: '按距离排列',
        locationStatus: {
            pending: '正在查找您的位置…',
            denied: '无法使用定位权限。您可以选择州属或城市查找门店。',
            unavailable: '暂时无法取得您的位置。您可以选择州属或城市查找门店。',
        },
        distance: km => `直线距离约 ${km.toFixed(1)} 公里`,
        hours: '营业时间',
        addressUnavailable: '暂无门店地址',
        cityName: name => name === 'Ipoh' ? '怡保' : name,
        cityTitle: name => `${name}哪里买火龙辣椒酱`,
        cityDesc: name => `查看 ${name} 的火龙辣椒酱销售门店、地址和 Google 地图。`
    },
    en: {
        title: 'Stockists',
        desc: 'Find Fire Dragon at our partnered stores (list will be updated).',
        searchPlaceholder: 'Search name / city / state / phone…',
        openMaps: 'Open Maps',
        pinPending: 'Store pin pending confirmation',
        emptyTitle: 'No matching stockist',
        emptyDesc: 'Try a different keyword — city or store name.',
        backToList: 'Back to stockist list',
        groupLabel: 'Grouped by state / city',
        allStates: 'All states',
        allCities: 'All cities',
        clear: 'Clear',
        storesLabel: 'Stores',
        regionsLabel: 'Regions',
        citiesLabel: 'Cities',
        viewDetails: 'View details',
        address: 'Address',
        contact: 'Contact',
        call: 'Call',
        filters: 'Stockist filters',
        nearMe: 'Nearest to me',
        nearest: 'Sorted by distance',
        locationStatus: {
            pending: 'Finding your location…',
            denied: 'Location permission is unavailable. Choose a state or city to find a store.',
            unavailable: 'Your location is unavailable. Choose a state or city to find a store.',
        },
        distance: km => `About ${km.toFixed(1)} km in a straight line`,
        hours: 'Opening hours',
        addressUnavailable: 'Store address unavailable',
        cityName: name => name,
        cityTitle: name => `Where to buy Fire Dragon chilli sauce in ${name}`,
        cityDesc: name => `Find Fire Dragon chilli sauce stockists in ${name}, with store addresses and Google Maps directions.`
    },
    bm: {
        title: 'Stockists',
        desc: 'Cari Fire Dragon di kedai rakan niaga kami (akan dikemas kini).',
        searchPlaceholder: 'Cari nama / bandar / negeri / telefon…',
        openMaps: 'Buka Peta',
        pinPending: 'Lokasi kedai belum disahkan',
        emptyTitle: 'Tiada padanan',
        emptyDesc: 'Cuba kata kunci lain — bandar atau nama kedai.',
        backToList: 'Kembali ke senarai kedai',
        groupLabel: 'Mengikut negeri / bandar',
        allStates: 'Semua negeri',
        allCities: 'Semua bandar',
        clear: 'Kosongkan',
        storesLabel: 'Kedai',
        regionsLabel: 'Negeri',
        citiesLabel: 'Bandar',
        viewDetails: 'Lihat butiran',
        address: 'Alamat',
        contact: 'Hubungi',
        call: 'Telefon',
        filters: 'Penapis kedai',
        nearMe: 'Paling dekat dengan saya',
        nearest: 'Disusun mengikut jarak',
        locationStatus: {
            pending: 'Sedang mencari lokasi anda…',
            denied: 'Akses lokasi tidak dibenarkan. Pilih negeri atau bandar untuk mencari kedai.',
            unavailable: 'Lokasi anda tidak dapat dikenal pasti. Pilih negeri atau bandar untuk mencari kedai.',
        },
        distance: km => `Kira-kira ${km.toFixed(1)} km dalam garis lurus`,
        hours: 'Waktu operasi',
        addressUnavailable: 'Alamat kedai belum tersedia',
        cityName: name => name,
        cityTitle: name => `Tempat membeli sos cili Fire Dragon di ${name}`,
        cityDesc: name => `Cari kedai yang menjual sos cili Fire Dragon di ${name}, dengan alamat dan pautan Google Maps.`
    }
}
