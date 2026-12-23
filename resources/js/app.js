    const menuItems = [
    {
        id: 'nasi-goreng',
        name: 'Nasi Goreng',
        seller: 'Dapur Bu Rini',
        category: 'Makanan',
        price: 15000,
        stock: 10,
        eta: 12,
        description: 'Nasi goreng dengan telur mata sapi dan acar.',
        image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=85',
        imageAlt: 'Nasi goreng hangat dengan telur mata sapi',
        reviewName: 'Dina',
        review: 'Porsinya pas, telurnya enak, dan cepat siap.',
        rating: 5,
        chili: true,
        customization: {
            label: 'Level pedas',
            options: ['Tidak pedas', 'Sedang', 'Pedas'],
            default: 'Tidak pedas',
        },
    },
    {
        id: 'mie-ayam',
        name: 'Mie Ayam',
        seller: 'Bakmi Pak Dedi',
        category: 'Makanan',
        price: 13000,
        stock: 5,
        eta: 12,
        description: 'Mi dengan ayam berbumbu dan sawi.',
        image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=85',
        imageAlt: 'Semangkuk mie dengan ayam dan sayuran',
        reviewName: 'Raka',
        review: 'Ayamnya gurih dan porsinya pas.',
        rating: 4,
        customization: {
            label: 'Level pedas',
            options: ['Tanpa sambal', 'Sedang', 'Pedas', 'Extra pedas'],
            default: 'Tanpa sambal',
            extraPrices: {
                'Extra pedas': 1000,
            },
        },
    },
    {
        id: 'es-teh',
        name: 'Es Teh',
        seller: 'Kedai Segar',
        category: 'Minuman',
        price: 5000,
        stock: 2,
        eta: 5,
        description: 'Teh manis dingin dengan es batu.',
        image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=800&q=85',
        imageAlt: 'Segelas es teh segar',
        reviewName: 'Raka',
        review: 'Segar, manisnya pas.',
        rating: 4,
        customization: {
            label: 'Pilihan es',
            options: ['Pakai es', 'Tanpa es'],
            default: 'Pakai es',
        },
    },
    {
        id: 'ayam-geprek',
        name: 'Ayam Geprek',
        seller: 'Dapur Bu Rini',
        category: 'Makanan',
        price: 17000,
        stock: 0,
        eta: 12,
        description: 'Ayam goreng renyah dengan sambal geprek.',
        image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=800&q=85',
        imageAlt: 'Ayam goreng renyah',
        reviewName: 'Naya',
        review: 'Kulitnya renyah, isiannya lembut.',
        rating: 5,
        customization: {
            label: 'Level pedas',
            options: ['Tidak pedas', 'Sedang', 'Pedas', 'Extra pedas'],
            default: 'Sedang',
            extraPrices: {
                'Extra pedas': 1000,
            },
        },
    },
    {
        id: 'risol-mayo',
        name: 'Risol Mayo',
        seller: 'Warung Camilan',
        category: 'Snack',
        price: 8000,
        stock: 8,
        eta: 5,
        description: 'Risol renyah isi mayo, telur, dan daging asap.',
        image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=85',
        imageAlt: 'Camilan goreng renyah',
        reviewName: 'Naya',
        review: 'Kulitnya renyah, isiannya lembut.',
        rating: 5,
        customization: {
            label: 'Pilihan saus',
            options: ['Saus normal', 'Saus terpisah', 'Mayo ekstra'],
            default: 'Saus normal',
            extraPrices: {
                'Mayo ekstra': 1500,
            },
        },
    },
    {
        id: 'nasi-ayam-bakar',
        name: 'Nasi Ayam Bakar',
        seller: 'Dapur Bu Rini',
        category: 'Makanan',
        price: 18000,
        stock: 9,
        eta: 15,
        description: 'Ayam bakar berbumbu manis gurih dengan nasi hangat dan lalapan.',
        image: 'https://images.unsplash.com/photo-1604908177453-7462950a6a3b?auto=format&fit=crop&w=800&q=85',
        imageAlt: 'Ayam bakar dengan nasi dan lalapan',
        reviewName: 'Putri',
        review: 'Bumbunya meresap dan porsinya mengenyangkan.',
        rating: 5,
        customization: {
            label: 'Pilihan sambal',
            options: ['Tanpa sambal', 'Sambal sedang', 'Sambal', 'Extra sambal'],
            default: 'Sambal',
            extraPrices: {
                'Extra sambal': 1000,
            },
        },
    },
    {
        id: 'nasi-telur-balado',
        name: 'Nasi Telur Balado',
        seller: 'Dapur Bu Rini',
        category: 'Makanan',
        price: 12000,
        stock: 14,
        eta: 10,
        description: 'Telur balado rumahan, nasi pulen, dan tumis sayur.',
        image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=85',
        imageAlt: 'Hidangan nasi dengan telur dan lauk',
        reviewName: 'Fajar',
        review: 'Menu sederhana yang rasanya selalu pas.',
        rating: 4,
        customization: {
            label: 'Level sambal',
            options: ['Tidak pedas', 'Sedang', 'Pedas', 'Extra pedas'],
            default: 'Sedang',
            extraPrices: {
                'Extra pedas': 1000,
            },
        },
    },
    {
        id: 'ayam-penyet',
        name: 'Ayam Penyet',
        seller: 'Dapur Bu Rini',
        category: 'Makanan',
        price: 17000,
        stock: 7,
        eta: 14,
        description: 'Ayam goreng penyet dengan sambal, tahu, tempe, dan lalapan.',
        image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=85',
        imageAlt: 'Ayam goreng dengan sambal dan lalapan',
        reviewName: 'Nadia',
        review: 'Sambalnya segar dan ayamnya empuk.',
        rating: 5,
        customization: {
            label: 'Level sambal',
            options: ['Tidak pedas', 'Sedang', 'Pedas', 'Extra pedas'],
            default: 'Sedang',
            extraPrices: {
                'Extra pedas': 1000,
            },
        },
    },
    {
        id: 'mie-yamin',
        name: 'Mie Yamin Manis',
        seller: 'Bakmi Pak Dedi',
        category: 'Makanan',
        price: 15000,
        stock: 11,
        eta: 13,
        description: 'Mie kenyal dengan ayam cincang, pangsit, dan kuah kaldu.',
        image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=85',
        imageAlt: 'Semangkuk mie ayam dengan pangsit',
        reviewName: 'Adit',
        review: 'Mienya kenyal dan kuahnya gurih.',
        rating: 5,
        customization: {
            label: 'Level pedas',
            options: ['Tanpa sambal', 'Sedang', 'Pedas', 'Extra pedas'],
            default: 'Sedang',
            extraPrices: {
                'Extra pedas': 1000,
            },
        },
    },
    {
        id: 'bakso-sapi',
        name: 'Bakso Sapi Komplit',
        seller: 'Bakmi Pak Dedi',
        category: 'Makanan',
        price: 16000,
        stock: 8,
        eta: 12,
        description: 'Bakso sapi, mie, bihun, tahu, dan kuah kaldu hangat.',
        image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=85',
        imageAlt: 'Semangkuk sup hangat dengan sayuran',
        reviewName: 'Rani',
        review: 'Kuah kaldunya hangat dan baksonya terasa daging.',
        rating: 5,
        customization: {
            label: 'Level pedas',
            options: ['Tanpa sambal', 'Sedang', 'Pedas', 'Extra pedas'],
            default: 'Tanpa sambal',
            extraPrices: {
                'Extra pedas': 1000,
            },
        },
    },
    {
        id: 'mie-goreng-jawa',
        name: 'Mie Goreng Jawa',
        seller: 'Bakmi Pak Dedi',
        category: 'Makanan',
        price: 14000,
        stock: 10,
        eta: 12,
        description: 'Mie goreng berbumbu Jawa dengan telur dan sayuran.',
        image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=85',
        imageAlt: 'Mie goreng dengan telur dan sayuran',
        reviewName: 'Dimas',
        review: 'Bumbunya wangi dan porsinya pas untuk makan siang.',
        rating: 4,
        customization: {
            label: 'Level pedas',
            options: ['Tidak pedas', 'Sedang', 'Pedas', 'Extra pedas'],
            default: 'Sedang',
            extraPrices: {
                'Extra pedas': 1000,
            },
        },
    },
    {
        id: 'es-jeruk',
        name: 'Es Jeruk Peras',
        seller: 'Kedai Segar',
        category: 'Minuman',
        price: 6000,
        stock: 18,
        eta: 4,
        description: 'Jeruk peras segar dengan rasa manis dan asam yang seimbang.',
        image: 'https://images.unsplash.com/photo-1513558161293-cdaf765edfd7?auto=format&fit=crop&w=800&q=85',
        imageAlt: 'Minuman jeruk segar dengan es',
        reviewName: 'Salsa',
        review: 'Segar banget diminum setelah makan pedas.',
        rating: 5,
        customization: {
            label: 'Pilihan gula',
            options: ['Sedikit gula', 'Normal', 'Tanpa gula'],
            default: 'Normal',
        },
    },
    {
        id: 'kopi-susu-aren',
        name: 'Kopi Susu Gula Aren',
        seller: 'Kedai Segar',
        category: 'Minuman',
        price: 12000,
        stock: 12,
        eta: 5,
        description: 'Espresso, susu segar, dan gula aren dalam satu gelas.',
        image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=85',
        imageAlt: 'Segelas kopi susu dingin',
        reviewName: 'Rizky',
        review: 'Kopinya terasa dan manisnya tidak berlebihan.',
        rating: 5,
        customization: {
            label: 'Pilihan es',
            options: ['Es normal', 'Less ice', 'Tanpa es'],
            default: 'Es normal',
        },
    },
    {
        id: 'lemon-tea',
        name: 'Lemon Tea',
        seller: 'Kedai Segar',
        category: 'Minuman',
        price: 7000,
        stock: 16,
        eta: 4,
        description: 'Teh dingin dengan perasan lemon yang menyegarkan.',
        image: 'https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?auto=format&fit=crop&w=800&q=85',
        imageAlt: 'Teh lemon dingin',
        reviewName: 'Alya',
        review: 'Rasa lemonnya segar dan cocok untuk siang hari.',
        rating: 4,
        customization: {
            label: 'Pilihan gula',
            options: ['Sedikit gula', 'Normal', 'Tanpa gula'],
            default: 'Normal',
        },
    },
    {
        id: 'matcha-latte',
        name: 'Matcha Latte',
        seller: 'Kedai Segar',
        category: 'Minuman',
        price: 14000,
        stock: 8,
        eta: 6,
        description: 'Matcha lembut dicampur susu segar, disajikan dingin.',
        image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=800&q=85',
        imageAlt: 'Minuman matcha dengan susu',
        reviewName: 'Nisa',
        review: 'Matchanya creamy dan tidak terlalu manis.',
        rating: 5,
        customization: {
            label: 'Pilihan gula',
            options: ['Less sugar', 'Normal', 'Tanpa gula'],
            default: 'Less sugar',
        },
    },
    {
        id: 'pisang-cokelat',
        name: 'Pisang Cokelat',
        seller: 'Warung Camilan',
        category: 'Snack',
        price: 8000,
        stock: 20,
        eta: 6,
        description: 'Pisang manis berbalut kulit renyah dengan cokelat leleh.',
        image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=800&q=85',
        imageAlt: 'Camilan manis dengan cokelat',
        reviewName: 'Tia',
        review: 'Cokelatnya lumer dan paling enak dimakan hangat.',
        rating: 5,
        customization: {
            label: 'Topping',
            options: ['Cokelat', 'Cokelat keju', 'Cokelat kacang'],
            default: 'Cokelat',
            extraPrices: {
                'Cokelat keju': 1500,
                'Cokelat kacang': 1000,
            },
        },
    },
    {
        id: 'tahu-crispy',
        name: 'Tahu Crispy',
        seller: 'Warung Camilan',
        category: 'Snack',
        price: 7000,
        stock: 15,
        eta: 5,
        description: 'Tahu goreng renyah dengan bumbu tabur pilihan.',
        image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=85',
        imageAlt: 'Camilan goreng renyah',
        reviewName: 'Dewi',
        review: 'Tetap renyah dan bumbu taburnya terasa.',
        rating: 4,
        customization: {
            label: 'Bumbu tabur',
            options: ['Balado', 'Keju', 'Barbeque'],
            default: 'Balado',
        },
    },
    {
        id: 'cireng-rujak',
        name: 'Cireng Bumbu Rujak',
        seller: 'Warung Camilan',
        category: 'Snack',
        price: 9000,
        stock: 13,
        eta: 7,
        description: 'Cireng garing di luar dan kenyal di dalam dengan bumbu rujak.',
        image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=85',
        imageAlt: 'Camilan dengan saus dan pelengkap',
        reviewName: 'Fina',
        review: 'Bumbu rujaknya enak, pedas manisnya pas.',
        rating: 5,
        customization: {
            label: 'Level pedas',
            options: ['Tidak pedas', 'Sedang', 'Pedas', 'Extra pedas'],
            default: 'Sedang',
            extraPrices: {
                'Extra pedas': 1000,
            },
        },
    },
    {
        id: 'donat-gula',
        name: 'Donat Gula',
        seller: 'Warung Camilan',
        category: 'Snack',
        price: 5000,
        stock: 17,
        eta: 4,
        description: 'Donat empuk dengan taburan gula halus.',
        image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=800&q=85',
        imageAlt: 'Donat manis dengan taburan gula',
        reviewName: 'Mira',
        review: 'Donatnya empuk dan cocok jadi teman belajar.',
        rating: 4,
    },
    {
        id: 'soto-ayam',
        name: 'Soto Ayam',
        seller: 'Dapur Nusantara',
        category: 'Makanan',
        price: 15000,
        stock: 10,
        eta: 13,
        description: 'Soto ayam kuning dengan suwiran ayam, telur, dan nasi.',
        image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=85',
        imageAlt: 'Semangkuk soto ayam hangat',
        reviewName: 'Fauzan',
        review: 'Kuahnya gurih dan cocok untuk makan siang.',
        rating: 5,
        customization: {
            label: 'Pelengkap',
            options: ['Tanpa telur', 'Pakai telur', 'Nasi dipisah'],
            default: 'Pakai telur',
        },
    },
    {
        id: 'nasi-pecel',
        name: 'Nasi Pecel',
        seller: 'Dapur Nusantara',
        category: 'Makanan',
        price: 13000,
        stock: 12,
        eta: 10,
        description: 'Sayuran segar dengan sambal kacang, rempeyek, dan nasi.',
        image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=800&q=85',
        imageAlt: 'Hidangan sayur dengan nasi dan pelengkap',
        reviewName: 'Lala',
        review: 'Sayurnya segar dan sambal kacangnya mantap.',
        rating: 5,
        customization: {
            label: 'Pilihan sambal kacang',
            options: ['Tanpa sambal kacang', 'Sambal kacang sedang', 'Sambal kacang', 'Extra sambal kacang'],
            default: 'Sambal kacang',
            extraPrices: {
                'Extra sambal kacang': 1000,
            },
        },
    },
    {
        id: 'nasi-uduk',
        name: 'Nasi Uduk Komplit',
        seller: 'Dapur Nusantara',
        category: 'Makanan',
        price: 16000,
        stock: 9,
        eta: 12,
        description: 'Nasi uduk gurih dengan ayam, bihun, tempe, dan sambal.',
        image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=85',
        imageAlt: 'Nasi uduk dengan aneka lauk',
        reviewName: 'Bayu',
        review: 'Lauknya lengkap dan nasi uduknya harum.',
        rating: 4,
        customization: {
            label: 'Pilihan sambal',
            options: ['Tanpa sambal', 'Sambal sedang', 'Sambal', 'Extra sambal'],
            default: 'Sambal',
            extraPrices: {
                'Extra sambal': 1000,
            },
        },
    },
    {
        id: 'ayam-sambal-matah',
        name: 'Nasi Ayam Sambal Matah',
        seller: 'Dapur Nusantara',
        category: 'Makanan',
        price: 19000,
        stock: 7,
        eta: 15,
        description: 'Ayam crispy dengan sambal matah segar dan nasi hangat.',
        image: 'https://images.unsplash.com/photo-1604908177453-7462950a6a3b?auto=format&fit=crop&w=800&q=85',
        imageAlt: 'Ayam crispy dengan nasi dan sambal',
        reviewName: 'Intan',
        review: 'Sambal matahnya segar dan ayamnya renyah.',
        rating: 5,
        customization: {
            label: 'Pilihan sambal matah',
            options: ['Tanpa sambal matah', 'Sambal matah sedang', 'Sambal matah', 'Extra sambal matah'],
            default: 'Sambal matah',
            extraPrices: {
                'Extra sambal matah': 1500,
            },
        },
    },
    {
        id: 'chicken-katsu-rice',
        name: 'Chicken Katsu Rice',
        seller: 'Rice Bowl Kampus',
        category: 'Makanan',
        price: 20000,
        stock: 11,
        eta: 15,
        description: 'Ayam katsu renyah dengan nasi dan saus khas.',
        image: 'https://images.unsplash.com/photo-1604908177453-7462950a6a3b?auto=format&fit=crop&w=800&q=85',
        imageAlt: 'Chicken katsu renyah dengan nasi',
        reviewName: 'Rafi',
        review: 'Katsunya renyah dan sausnya gurih.',
        rating: 5,
        customization: {
            label: 'Pilihan saus',
            options: ['Saus teriyaki', 'Saus kari', 'Saus sambal'],
            default: 'Saus teriyaki',
        },
    },
    {
        id: 'beef-teriyaki-rice',
        name: 'Beef Teriyaki Rice',
        seller: 'Rice Bowl Kampus',
        category: 'Makanan',
        price: 23000,
        stock: 6,
        eta: 17,
        description: 'Irisan daging sapi saus teriyaki dengan nasi dan sayuran.',
        image: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=800&q=85',
        imageAlt: 'Daging sapi teriyaki dengan nasi',
        reviewName: 'Naufal',
        review: 'Dagingnya empuk dan porsinya pas.',
        rating: 5,
        customization: {
            label: 'Pilihan sayur',
            options: ['Sayur lengkap', 'Tanpa sayur', 'Sayur dipisah'],
            default: 'Sayur lengkap',
        },
    },
    {
        id: 'chicken-karage-bowl',
        name: 'Chicken Karage Bowl',
        seller: 'Rice Bowl Kampus',
        category: 'Makanan',
        price: 19000,
        stock: 8,
        eta: 14,
        description: 'Ayam karage juicy dengan nasi, salad, dan saus gurih.',
        image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=85',
        imageAlt: 'Rice bowl dengan ayam dan sayuran',
        reviewName: 'Sinta',
        review: 'Ayamnya juicy dan saladnya segar.',
        rating: 4,
        customization: {
            label: 'Pilihan saus',
            options: ['Saus original', 'Saus pedas', 'Saus mayo'],
            default: 'Saus original',
        },
    },
    {
        id: 'chicken-mentai',
        name: 'Chicken Mentai Rice',
        seller: 'Rice Bowl Kampus',
        category: 'Makanan',
        price: 22000,
        stock: 5,
        eta: 18,
        description: 'Nasi hangat dengan ayam dan saus mentai creamy.',
        image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=85',
        imageAlt: 'Hidangan nasi dengan saus creamy',
        reviewName: 'Aisyah',
        review: 'Saus mentainya creamy dan rasanya gurih.',
        rating: 5,
        customization: {
            label: 'Level saus',
            options: ['Saus normal', 'Saus ekstra', 'Saus dipisah'],
            default: 'Saus normal',
            extraPrices: {
                'Saus ekstra': 2000,
            },
        },
    },
];

const categories = ['Semua', 'Makanan', 'Minuman', 'Snack'];
const fulfilmentOptions = ['Makan di tempat', 'Take away'];
const defaultFulfilment = 'Makan di tempat';
const chiliPricing = {
    max: 15,
    free: 5,
    firstPaidCount: 6,
    firstPaidPrice: 1000,
    additionalPrice: 500,
};
const heroSlides = [
    {
        itemId: 'nasi-goreng',
        eyebrow: 'PILIHAN HARI INI',
        title: 'Bekal semangat kuliah hari ini.',
        description: 'Cari hidangan favorit dari warung kampus.',
    },
    {
        itemId: 'mie-ayam',
        eyebrow: 'JEDA KULIAH',
        title: 'Menu favorit, tinggal pilih.',
        description: 'Lihat pilihan makanan dan pesan dengan mudah.',
    },
    {
        itemId: 'risol-mayo',
        eyebrow: 'TEMAN BELAJAR',
        title: 'Isi energi di sela kegiatan.',
        description: 'Temukan makanan dan camilan dari kantin kampus.',
    },
];
const storageKeys = {
    cart: 'kanten-app-cart-v2',
    cartNotes: 'kanten-app-cart-notes-v2',
    cartOptions: 'kanten-app-cart-options-v1',
    cartFulfilments: 'kanten-app-cart-fulfilments-v1',
    legacyCartSpice: 'kanten-app-cart-spice-v1',
    stock: 'kanten-app-menu-stock-v1',
    orders: 'kanten-app-orders-v2',
    profile: 'kanten-app-profile-v2',
    favorites: 'kanten-app-favorites-v1',
};
const root = document.querySelector('#app-root');
const toastRegion = document.querySelector('#toast-region');
let csrfToken = document.querySelector('meta[name="csrf-token"]')?.content ?? '';

function updateCsrfToken(token) {
    csrfToken = token;
    document.querySelector('meta[name="csrf-token"]').content = token;
}

function readStorage(key, fallback) {
    try {
        const value = localStorage.getItem(key);
        return value === null ? fallback : JSON.parse(value);
    } catch (error) {
        console.error(`KanTen could not read local storage key "${key}".`, error);
        return fallback;
    }
}

function writeStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
    } catch (error) {
        console.error(`KanTen could not save local storage key "${key}".`, error);
        showToast('Penyimpanan browser tidak tersedia. Perubahan hanya tersimpan sementara.');
        return false;
    }
}

function restoreMenuStock() {
    const storedStock = readStorage(storageKeys.stock, {});
    if (!storedStock || typeof storedStock !== 'object' || Array.isArray(storedStock)) {
        return;
    }

    menuItems.forEach((item) => {
        const stock = storedStock[item.id];
        if (Number.isInteger(stock) && stock >= 0 && stock <= item.stock) {
            item.stock = stock;
        }
    });
}

function persistMenuStock() {
    writeStorage(
        storageKeys.stock,
        Object.fromEntries(menuItems.map((item) => [item.id, item.stock])),
    );
}

restoreMenuStock();

function validCart(value) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) {
        return {};
    }

    return Object.fromEntries(
        Object.entries(value).filter(([id, quantity]) => (
            menuItems.some((item) => item.id === cartProductId(id))
            && Number.isInteger(quantity)
            && quantity > 0
            && quantity <= 99
        )),
    );
}

function validCartOptions(value) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) {
        return {};
    }

    return Object.fromEntries(
        Object.entries(value).filter(([id, option]) => {
            const item = getMenuItem(cartProductId(id));
            return item && (
                (item.chili && validChiliCount(option))
                || item.customization?.options.includes(option)
            );
        }),
    );
}

function validCartFulfilments(value, cart) {
    const fulfilments = value && typeof value === 'object' && !Array.isArray(value)
        ? value
        : {};

    return Object.fromEntries(
        Object.keys(cart).flatMap((lineId) => {
            const item = getMenuItem(cartProductId(lineId));
            if (!item) {
                return [];
            }

            const fulfilment = fulfilmentOptions.includes(fulfilments[lineId])
                ? fulfilments[lineId]
                : fulfilmentOptions.includes(fulfilments[item.seller])
                    ? fulfilments[item.seller]
                    : defaultFulfilment;

            return [[lineId, fulfilment]];
        }),
    );
}

function validFavorites(value) {
    if (!Array.isArray(value)) {
        return [];
    }

    return [...new Set(value.filter((id) => menuItems.some((item) => item.id === id)))];
}

function validOrder(order) {
    return Boolean(
        order
        && typeof order === 'object'
        && typeof order.id === 'string'
        && Array.isArray(order.items)
        && order.items.length > 0
        && order.items.every((item) => (
            item
            && typeof item === 'object'
            && menuItems.some((menuItem) => menuItem.id === item.id)
            && Number.isInteger(item.quantity)
            && item.quantity > 0
            && (item.fulfilment === undefined || fulfilmentOptions.includes(item.fulfilment))
            && (item.chiliCount === undefined || validChiliCount(item.chiliCount))
        ))
        && (order.fulfilment === undefined || fulfilmentOptions.includes(order.fulfilment))
        && (order.review === undefined || (
            order.review
            && typeof order.review === 'object'
            && Number.isInteger(order.review.rating)
            && order.review.rating >= 1
            && order.review.rating <= 5
            && typeof order.review.comment === 'string'
            && (order.review.itemId === undefined || menuItems.some((item) => item.id === order.review.itemId))
            && (order.review.name === undefined || typeof order.review.name === 'string')
        ))
        && ['Diproses', 'Selesai'].includes(order.status)
        && typeof order.store === 'string',
    );
}

function normalizeOrderStatus(order) {
    return order?.status === 'Siap diambil'
        ? { ...order, status: 'Diproses' }
        : order;
}

const storedProfile = readStorage(storageKeys.profile, {});
const state = {
    view: root.dataset.authenticated === 'true' ? 'home' : 'login',
    activeTab: 'Beranda',
    category: 'Semua',
    search: '',
    selectedStore: null,
    heroSlide: 0,
    selectedItem: null,
    selectedChilies: 0,
    selectedCustomization: '',
    selectedNote: '',
    selectedQuantity: 1,
    detailReturnView: 'store',
    menuDrafts: {},
    cartFulfilments: {},
    paymentState: 'pending',
    pendingGroups: [],
    pendingPayment: 0,
    orders: readStorage(storageKeys.orders, []).map(normalizeOrderStatus).filter(validOrder),
    cart: validCart(readStorage(storageKeys.cart, {})),
    favorites: validFavorites(readStorage(storageKeys.favorites, [])),
    profile: {
        name: root.dataset.authenticated === 'true'
            ? root.dataset.userName
            : typeof storedProfile?.name === 'string' ? storedProfile.name.slice(0, 70) : 'Alya Pratama',
        nim: root.dataset.authenticated === 'true'
            ? root.dataset.userNim
            : typeof storedProfile?.nim === 'string' ? storedProfile.nim.slice(0, 24) : '',
        phone: typeof storedProfile?.phone === 'string' ? storedProfile.phone.slice(0, 24) : '',
    },
    filterStatus: 'Semua',
    selectedOrderId: null,
    reviewOrderId: null,
    reviewRating: 0,
    reviewComment: '',
    loginError: '',
    loginAttempted: false,
    loginPending: false,
    loginNim: typeof storedProfile?.nim === 'string' ? storedProfile.nim : '',
    loginPassword: '',
    passwordVisible: false,
    searchDraft: '',
    returnView: 'home',
    returnTab: 'Beranda',
    modal: null,
};

function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;',
    })[character]);
}

function rupiah(value) {
    return `Rp${new Intl.NumberFormat('id-ID', { maximumFractionDigits: 0 }).format(value)}`;
}

function getMenuItem(id) {
    return menuItems.find((item) => item.id === id) ?? null;
}

function hasMenuCustomization(item) {
    return Boolean(item?.chili || item?.customization?.options?.length);
}

function validChiliCount(value) {
    return Number.isInteger(value) && value >= 0 && value <= chiliPricing.max;
}

function chiliSurcharge(count) {
    if (count <= chiliPricing.free) {
        return 0;
    }

    return chiliPricing.firstPaidPrice
        + (count - chiliPricing.firstPaidCount) * chiliPricing.additionalPrice;
}

function chiliSummary(count) {
    const surcharge = chiliSurcharge(count);
    return `${count} cabai${surcharge > 0 ? ` · tambahan ${rupiah(surcharge)}` : ''}`;
}

function customizationSurcharge(item, option) {
    const menuItem = getMenuItem(item.id) ?? item;

    return menuItem.customization?.extraPrices?.[option] ?? 0;
}

function chiliOption(count) {
    const label = count === 0 ? 'Tanpa cabai' : `${count} cabai`;

    return `
        <label class="chili-option">
            <input type="radio" name="chili-level" value="${count}" data-chili-level="${count}" ${state.selectedChilies === count ? 'checked' : ''}>
            <span><strong>${label}</strong><small>${rupiah(chiliSurcharge(count))}</small></span>
        </label>
    `;
}

function itemUnitPrice(item) {
    const menuItem = getMenuItem(item.id) ?? item;
    const customization = typeof item.customization === 'string'
        ? item.customization
        : menuItem.customization?.default;

    return menuItem.price + (menuItem.chili
        ? chiliSurcharge(item.chiliCount ?? 0)
        : customizationSurcharge(menuItem, customization));
}

function cartProductId(lineId) {
    return lineId.split('::', 1)[0];
}

function cartLineId(itemId, customization, note) {
    return `${itemId}::${encodeURIComponent(customization)}::${encodeURIComponent(note)}`;
}

function itemCartQuantity(itemId) {
    return Object.entries(state.cart).reduce((sum, [lineId, quantity]) => (
        cartProductId(lineId) === itemId ? sum + quantity : sum
    ), 0);
}

function itemRemainingStock(item) {
    return Math.max(0, item.stock - itemCartQuantity(item.id));
}

function cartCount() {
    return Object.values(state.cart).reduce((sum, quantity) => sum + quantity, 0);
}

function cartSubtotal() {
    return cartItems().reduce((sum, item) => sum + itemUnitPrice(item) * item.quantity, 0);
}

function cartItems() {
    return Object.entries(state.cart)
        .map(([lineId, quantity]) => {
            const id = cartProductId(lineId);
            const item = getMenuItem(id);
            const customization = state.cartOptions?.[lineId] ?? item?.customization?.default ?? '';
            const chiliCount = item?.chili && validChiliCount(customization) ? customization : 0;
            return item ? {
                ...item,
                lineId,
                quantity,
                customization: item.chili ? '' : customization,
                chiliCount,
                note: state.cartNotes?.[lineId] ?? '',
                fulfilment: state.cartFulfilments?.[lineId] ?? defaultFulfilment,
            } : null;
        })
        .filter(Boolean);
}

function groupedCart() {
    return cartItems().reduce((groups, item) => {
        const group = groups.find((entry) => entry.store === item.seller);
        if (group) {
            group.items.push(item);
        } else {
            groups.push({
                store: item.seller,
                eta: item.eta,
                items: [item],
            });
        }
        return groups;
    }, []);
}

function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    toastRegion.append(toast);
    window.setTimeout(() => toast.remove(), 2800);
}

function menuReviews(item) {
    const savedReviews = state.orders
        .filter((order) => order.review && (order.review.itemId ?? order.items[0]?.id) === item.id)
        .map((order) => ({
            name: order.review.name || 'Pembeli KanTen',
            rating: order.review.rating,
            comment: order.review.comment,
            reviewedAt: order.review.reviewedAt ?? order.createdAt ?? '',
            verified: true,
        }))
        .sort((first, second) => (
            (Date.parse(second.reviewedAt) || 0) - (Date.parse(first.reviewedAt) || 0)
        ));

    return [
        ...savedReviews,
        { name: item.reviewName, rating: item.rating, comment: item.review, verified: false },
    ];
}

function menuRating(item) {
    const reviews = menuReviews(item);
    const average = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;

    return { count: reviews.length, average: average.toFixed(1), reviews };
}

function getRestaurants() {
    const sellers = [...new Set(menuItems.map((item) => item.seller))];

    return sellers.map((name) => {
        const items = menuItems.filter((item) => item.seller === name);
        const reviews = items.flatMap((item) => menuRating(item).reviews);
        const ratingTotal = reviews.reduce((sum, review) => sum + review.rating, 0);

        return {
            name,
            items,
            image: items[0].image,
            imageAlt: items[0].imageAlt,
            categories: [...new Set(items.map((item) => item.category))],
            average: (ratingTotal / reviews.length).toFixed(1),
            reviewCount: reviews.length,
            eta: Math.min(...items.map((item) => item.eta)),
            startingPrice: Math.min(...items.map((item) => item.price)),
            availableCount: items.filter((item) => item.stock > 0).length,
        };
    });
}

function ratingSummary(item) {
    const rating = menuRating(item);
    const stars = '★'.repeat(Math.round(Number(rating.average))) + '☆'.repeat(5 - Math.round(Number(rating.average)));

    return `<span class="food-rating-stars" aria-label="Rating ${rating.average} dari 5">${stars}</span><span>${rating.average}</span><span>(${rating.count} ulasan)</span>`;
}

function icon(name) {
    const paths = {
        home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V10Z"/>',
        orders: '<path d="M5 4h14v16H5z"/><path d="M8 8h8M8 12h8M8 16h5"/>',
        profile: '<circle cx="12" cy="8" r="3.5"/><path d="M5 21a7 7 0 0 1 14 0"/>',
        cart: '<path d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h8.5a2 2 0 0 0 1.9-1.4L21 9H7"/><circle cx="10" cy="20" r="1"/><circle cx="18" cy="20" r="1"/>',
        search: '<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.2 4.2"/>',
        heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/>',
    };

    return `<svg viewBox="0 0 24 24" aria-hidden="true">${paths[name] ?? ''}</svg>`;
}

function topbar(title, options = {}) {
    if (options.hidden) {
        return '';
    }

    const back = options.back
        ? `<button class="back-button" type="button" data-action="back" aria-label="Kembali">‹</button>`
        : '';
    const right = options.cart
        ? `<button class="cart-shortcut" type="button" data-action="open-cart" aria-label="Buka keranjang, ${cartCount()} item">${icon('cart')}<span class="cart-shortcut-count">${cartCount()}</span></button>`
        : '';
    const brand = options.brand ? '<span class="brand-text">KanTen</span>' : '';

    return `<header class="app-topbar">${back}<div class="topbar-title">${brand}${escapeHtml(title)}</div><div class="topbar-actions">${right}</div></header>`;
}

function bottomNav(activeTab) {
    if (!['home', 'store', 'favorites', 'orders', 'profile'].includes(state.view)) {
        return '';
    }

    const items = [
        ['Beranda', 'home'],
        ['Favorit', 'heart'],
        ['Pesanan', 'orders'],
        ['Profil', 'profile'],
    ];

    return `<nav class="bottom-nav" aria-label="Navigasi utama">${items.map(([label, iconName]) => `
        <button class="bottom-nav-button${activeTab === label ? ' is-active' : ''}" type="button" data-tab="${label}" aria-current="${activeTab === label ? 'page' : 'false'}">
            ${icon(iconName)}<small>${label}</small>
        </button>
    `).join('')}</nav>`;
}

function storeMenuCard(item) {
    const quantity = itemCartQuantity(item.id);
    const remainingStock = itemRemainingStock(item);
    const isFavorite = state.favorites.includes(item.id);

    return `
        <article class="store-menu-card">
            <button class="store-menu-open" type="button" data-item="${item.id}" aria-label="Lihat detail menu ${escapeHtml(item.name)}">
                <span class="store-menu-image">
                    <img src="${item.image}" alt="" loading="lazy">
                </span>
                <span class="store-menu-copy">
                    <strong>${escapeHtml(item.name)}</strong>
                    <span class="store-menu-description">${escapeHtml(item.description)}</span>
                    <span class="store-menu-meta">
                        <strong>${rupiah(item.price)}</strong>
                        <span class="store-menu-stock${remainingStock === 0 ? ' is-sold-out' : ''}">${remainingStock > 0 ? 'Tersedia' : 'Habis'}</span>
                    </span>
                    <span class="store-menu-remaining" aria-live="polite">${remainingStock > 0 ? `Sisa stok: ${remainingStock} porsi` : 'Stok habis'}</span>
                </span>
            </button>
            <div class="store-menu-quantity" role="group" aria-label="Jumlah ${escapeHtml(item.name)} di keranjang">
                <button class="menu-favorite-toggle${isFavorite ? ' is-favorite' : ''}" type="button" data-favorite-toggle="${item.id}" aria-label="${isFavorite ? 'Hapus' : 'Tambah'} ${escapeHtml(item.name)} ${isFavorite ? 'dari' : 'ke'} favorit" aria-pressed="${isFavorite}">
                    ${icon('heart')}
                </button>
                ${quantity === 0
                    ? `<button class="store-menu-add" type="button" data-store-quantity="1" data-id="${item.id}" aria-label="Tambah ${escapeHtml(item.name)}" ${remainingStock === 0 ? 'disabled' : ''}>+</button>`
                    : `<div class="store-menu-stepper">
                        <button class="store-menu-minus" type="button" data-store-quantity="-1" data-id="${item.id}" aria-label="Kurangi ${escapeHtml(item.name)}">−</button>
                        <span aria-live="polite">${quantity}</span>
                        <button class="store-menu-plus" type="button" data-store-quantity="1" data-id="${item.id}" aria-label="Tambah ${escapeHtml(item.name)}" ${remainingStock === 0 || quantity >= 99 ? 'disabled' : ''}>+</button>
                    </div>`}
            </div>
        </article>
    `;
}

function restaurantCard(restaurant) {
    const stars = '★'.repeat(Math.round(Number(restaurant.average)))
        + '☆'.repeat(5 - Math.round(Number(restaurant.average)));

    return `
        <button class="restaurant-card" type="button" data-store="${escapeHtml(restaurant.name)}" aria-label="Lihat menu ${escapeHtml(restaurant.name)}">
            <span class="restaurant-card-image">
                <img src="${restaurant.image}" alt="${escapeHtml(restaurant.imageAlt)}" loading="lazy">
                <span class="restaurant-card-menu-count">${restaurant.items.length} menu</span>
            </span>
            <span class="restaurant-card-content">
                <span class="restaurant-card-name">${escapeHtml(restaurant.name)}</span>
                <span class="restaurant-card-categories">${restaurant.categories.map(escapeHtml).join(' · ')}</span>
                <span class="restaurant-card-rating"><span class="food-rating-stars" aria-hidden="true">${stars}</span><span>${restaurant.average}</span><span>(${restaurant.reviewCount} ulasan)</span></span>
                <span class="restaurant-card-details"><span>Siap ± ${restaurant.eta} menit</span><span>Mulai ${rupiah(restaurant.startingPrice)}</span></span>
                <span class="restaurant-card-link">Lihat menu <span aria-hidden="true">→</span></span>
            </span>
        </button>
    `;
}

function renderHeroSlide(slide, index) {
    const item = getMenuItem(slide.itemId);
    const isActive = state.heroSlide === index;

    return `
        <img class="home-hero-image${isActive ? ' is-active' : ''}" src="${item.image}" alt="" aria-hidden="true" ${isActive ? 'fetchpriority="high"' : 'loading="lazy"'}>
        <div class="home-hero-content${isActive ? ' is-active' : ''}" aria-hidden="${!isActive}"${isActive ? '' : ' inert'}>
            <span class="home-hero-eyebrow">${slide.eyebrow}</span>
            <h1>${slide.title}</h1>
            <p>${slide.description}</p>
            <button class="home-hero-button" type="button" data-action="scroll-restaurants">Lihat warung <span aria-hidden="true">→</span></button>
        </div>
    `;
}

function renderHome() {
    const query = state.search.toLocaleLowerCase('id-ID');
    const allRestaurants = getRestaurants();
    const visibleRestaurants = allRestaurants.filter((restaurant) => {
        const matchesCategory = state.category === 'Semua'
            || restaurant.items.some((item) => item.category === state.category);
        const matchesSearch = `${restaurant.name} ${restaurant.items.map((item) => item.name).join(' ')}`
            .toLocaleLowerCase('id-ID')
            .includes(query);
        return matchesCategory && matchesSearch;
    });

    return `
        ${topbar('', { brand: true, cart: true })}
        <section class="screen screen-home">
            <div class="welcome-row">
                <div class="welcome-copy"><small>Selamat datang kembali,</small><strong>${escapeHtml(state.profile.name || 'Alya Pratama')}</strong></div>
                <button class="profile-avatar" type="button" data-tab="Profil" aria-label="Buka profil">${escapeHtml((state.profile.name || 'A').charAt(0).toUpperCase())}</button>
            </div>
            <section class="home-hero" aria-label="Rekomendasi menu kampus">
                ${heroSlides.map(renderHeroSlide).join('')}
                <div class="home-hero-dots" role="group" aria-label="Pilih banner">
                    ${heroSlides.map((slide, index) => `
                        <button class="home-hero-dot${state.heroSlide === index ? ' is-active' : ''}" type="button" data-slide="${index}" aria-label="Banner ${index + 1}" aria-current="${state.heroSlide === index ? 'true' : 'false'}"></button>
                    `).join('')}
                </div>
            </section>
            <label class="search-field">${icon('search')}<input type="search" data-search placeholder="Cari restoran atau makanan" value="${escapeHtml(state.search)}" aria-label="Cari restoran atau makanan"></label>
            <span class="field-label">Jelajahi kategori</span>
            <div class="category-row">${categories.map((category) => `
                <button class="category-chip${state.category === category ? ' is-active' : ''}" type="button" data-category="${category}">${category}</button>
            `).join('')}</div>
            <div class="catalogue-heading" id="restaurant-catalogue">
                <div><h2 class="catalogue-title">Warung & restoran</h2><p>Pilih tempat makan untuk melihat menu yang tersedia.</p></div>
                <span>${visibleRestaurants.length} tempat</span>
            </div>
            <div class="restaurant-grid">${visibleRestaurants.length ? visibleRestaurants.map(restaurantCard).join('') : '<p class="empty-list">Restoran tidak ditemukan.</p>'}</div>
        </section>
        ${bottomNav('Beranda')}
    `;
}

function renderStore() {
    const restaurant = getRestaurants().find((entry) => entry.name === state.selectedStore);
    if (!restaurant) {
        state.selectedStore = null;
        state.view = 'home';
        return renderHome();
    }

    return `
        ${topbar('', { back: true, brand: true, cart: true })}
        <section class="screen screen-store${cartCount() > 0 ? ' has-cart' : ''}">
            <section class="store-banner" aria-label="${escapeHtml(restaurant.name)}">
                <img src="${restaurant.image}" alt="${escapeHtml(restaurant.imageAlt)}" fetchpriority="high">
                <div class="store-banner-copy">
                    <small>WARUNG KANTIN KAMPUS</small>
                    <h1>${escapeHtml(restaurant.name)}</h1>
                </div>
            </section>
            <div class="store-summary">
                <div class="store-categories">${restaurant.categories.map(escapeHtml).join(' · ')}</div>
                <div class="store-facts">
                    <span><span class="food-rating-stars" aria-hidden="true">★</span> ${restaurant.average} (${restaurant.reviewCount} ulasan)</span>
                    <span>Siap ± ${restaurant.eta} menit</span>
                </div>
            </div>
            <div class="store-menu-heading">
                <div><h2>Menu</h2><p>Pilih makanan yang ingin kamu pesan.</p></div>
                <span>${restaurant.items.length} menu</span>
            </div>
            <div class="store-menu-list">${restaurant.items.map(storeMenuCard).join('')}</div>
        </section>
        ${cartCount() > 0 ? `
            <div class="store-cart-bar">
                <div><small>${cartCount()} item di keranjang</small><strong>${rupiah(cartSubtotal())}</strong></div>
                <button class="primary-button" type="button" data-action="open-cart">Checkout</button>
            </div>
        ` : ''}
        ${bottomNav('Beranda')}
    `;
}

function renderFavorites() {
    const favoriteItems = menuItems.filter((item) => state.favorites.includes(item.id));

    return `
        ${topbar('Menu favorit', { cart: true })}
        <section class="screen screen-favorites">
            <div class="store-menu-heading">
                <div><h2>Menu favorit</h2><p>Menu yang kamu simpan dengan ikon hati.</p></div>
                <span>${favoriteItems.length} menu</span>
            </div>
            ${favoriteItems.length
                ? `<div class="store-menu-list">${favoriteItems.map(storeMenuCard).join('')}</div>`
                : `<div class="empty-orders"><span class="empty-icon">♡</span><strong>Belum ada menu favorit</strong><p>Tekan ikon hati pada menu untuk menyimpannya di sini.</p><button class="secondary-button" type="button" data-tab="Beranda">Jelajahi menu</button></div>`}
        </section>
        ${bottomNav('Favorit')}
    `;
}

function setHeroSlide(index) {
    state.heroSlide = (index + heroSlides.length) % heroSlides.length;
    root.querySelectorAll('.home-hero-image').forEach((image, imageIndex) => {
        image.classList.toggle('is-active', imageIndex === state.heroSlide);
    });
    root.querySelectorAll('.home-hero-content').forEach((content, contentIndex) => {
        const isActive = contentIndex === state.heroSlide;
        content.classList.toggle('is-active', isActive);
        content.setAttribute('aria-hidden', String(!isActive));
        content.toggleAttribute('inert', !isActive);
    });
    root.querySelectorAll('.home-hero-dot').forEach((dot, dotIndex) => {
        const isActive = dotIndex === state.heroSlide;
        dot.classList.toggle('is-active', isActive);
        dot.setAttribute('aria-current', String(isActive));
    });
}

function advanceHeroSlide() {
    if (document.hidden || !root.querySelector('.home-hero') || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
    }

    setHeroSlide(state.heroSlide + 1);
}

function renderDetail() {
    const item = getMenuItem(state.selectedItem);
    if (!item) {
        state.view = 'home';
        return renderHome();
    }

    const chiliCount = item.chili ? state.selectedChilies : 0;
    const chiliExtra = item.chili ? chiliSurcharge(chiliCount) : 0;
    const customizationExtra = item.chili ? 0 : customizationSurcharge(item, state.selectedCustomization);
    const unitPrice = item.price + chiliExtra + customizationExtra;
    const remainingStock = itemRemainingStock(item);
    const customizationOptions = !item.chili ? item.customization?.options ?? [] : [];

    return `
        ${topbar(`Detail Menu${item.name === 'Nasi Goreng' ? '' : ` — ${item.name}`}`, { back: true })}
        <section class="screen">
            <img class="detail-image" src="${item.image}" alt="${escapeHtml(item.imageAlt)}">
            <div class="detail-heading-row"><div><h1>${escapeHtml(item.name)}</h1><div class="detail-rating">${ratingSummary(item)}</div></div><span class="detail-price">${rupiah(unitPrice)}</span></div>
            <p class="detail-description">${escapeHtml(item.seller)} · ${remainingStock > 0 ? `sisa stok ${remainingStock} porsi` : 'stok habis'}<br>${escapeHtml(item.description)}</p>
            <p class="detail-meta">${remainingStock > 0 ? `Tersedia ${remainingStock} porsi · siap ± ${item.eta} menit` : 'Menu sedang habis'}</p>
            ${item.chili ? `
                <section class="chili-selector" aria-label="Pilih jumlah cabai">
                    <div class="chili-selector-heading">
                        <div><strong>Level pedas (Pilih 1)</strong><small>5 cabai pertama gratis</small></div>
                        <span>${chiliCount} cabai</span>
                    </div>
                    <div class="chili-options" role="radiogroup" aria-label="Pilih tingkat cabai">
                        ${Array.from({ length: chiliPricing.max + 1 }, (_, count) => chiliOption(count)).join('')}
                    </div>
                    <p>Cabai ke-6 ${rupiah(chiliPricing.firstPaidPrice)}, lalu +${rupiah(chiliPricing.additionalPrice)} per cabai. Maksimal ${chiliPricing.max} cabai.</p>
                    <div class="chili-extra">Biaya tambahan cabai <strong>${rupiah(chiliExtra)}</strong></div>
                </section>
            ` : ''}
            ${customizationOptions.length > 0 ? `
                <section class="chili-selector" aria-label="Pilih ${escapeHtml(item.customization.label)}">
                    <div class="chili-selector-heading">
                        <div><strong>${escapeHtml(item.customization.label)} (Pilih 1)</strong><small>Pilih sesuai keinginanmu</small></div>
                    </div>
                    <div class="chili-options" role="radiogroup" aria-label="${escapeHtml(item.customization.label)}">
                        ${customizationOptions.map((option) => {
                            const surcharge = customizationSurcharge(item, option);

                            return `
                                <label class="chili-option">
                                    <input type="radio" name="item-customization" value="${escapeHtml(option)}" data-item-customization="${escapeHtml(option)}" ${state.selectedCustomization === option ? 'checked' : ''}>
                                    <span><strong>${escapeHtml(option)}</strong>${surcharge > 0 ? `<small>+${rupiah(surcharge)}</small>` : ''}</span>
                                </label>
                            `;
                        }).join('')}
                    </div>
                </section>
            ` : ''}
            <label class="section-label" for="item-note">Catatan untuk kantin (opsional)</label>
            <textarea class="form-textarea" id="item-note" data-item-note maxlength="120" placeholder="Contoh: tidak pakai sayur">${escapeHtml(state.selectedNote)}</textarea>
            <p class="menu-detail-hint">Tentukan pilihan dan jumlah porsi, lalu simpan ke keranjang.</p>
        </section>
        <div class="sticky-bottom-action menu-detail-actions">
            <div class="menu-detail-quantity">
                <strong>Jumlah porsi</strong>
                <div class="quantity-stepper" role="group" aria-label="Jumlah porsi ${escapeHtml(item.name)}">
                    <button type="button" data-detail-quantity="-1" aria-label="Kurangi jumlah porsi" ${state.selectedQuantity <= 1 ? 'disabled' : ''}>−</button>
                    <span aria-live="polite">${state.selectedQuantity}</span>
                    <button type="button" data-detail-quantity="1" aria-label="Tambah jumlah porsi" ${state.selectedQuantity >= remainingStock ? 'disabled' : ''}>+</button>
                </div>
            </div>
            <button class="primary-button full-width menu-detail-save" type="button" data-action="save-menu-detail" ${remainingStock === 0 ? 'disabled' : ''}>Simpan ${state.selectedQuantity} porsi · ${rupiah(unitPrice * state.selectedQuantity)}</button>
        </div>
    `;
}

function openMenuDetail(item, {
    chiliCount,
    customization,
    note,
    returnView = 'store',
} = {}) {
    state.selectedItem = item.id;
    const draft = state.menuDrafts[item.id] ?? {};
    state.selectedChilies = item.chili
        ? validChiliCount(chiliCount) ? chiliCount : validChiliCount(draft.chiliCount) ? draft.chiliCount : 0
        : 0;
    state.selectedCustomization = !item.chili && item.customization?.options?.includes(customization)
        ? customization
        : !item.chili && item.customization?.options?.includes(draft.customization)
            ? draft.customization
            : item.customization?.default ?? '';
    state.selectedNote = note ?? draft.note ?? '';
    state.selectedQuantity = 1;
    state.detailReturnView = returnView;
    navigate('detail');
}

function cartItemMarkup(item) {
    const options = [
        item.chili ? chiliSummary(item.chiliCount) : item.customization,
        item.note,
    ].filter(Boolean).join(' · ');
    const unitPrice = itemUnitPrice(item);

    return `
        <div class="cart-item">
            <img class="cart-item-image" src="${item.image}" alt="">
            <div class="cart-item-copy">
                <strong>${escapeHtml(item.name)}</strong>
                <small>${rupiah(unitPrice)} / porsi</small>
                ${options ? `<small class="cart-item-customization">${escapeHtml(options)}</small>` : ''}
            </div>
            <span class="cart-item-price">${rupiah(unitPrice * item.quantity)}</span>
        </div>
        <div class="cart-item-fulfilment">
            <span class="fulfilment-label">Cara menikmati</span>
            <div class="fulfilment-options" role="group" aria-label="Cara menikmati ${escapeHtml(item.name)}">
                ${fulfilmentOptions.map((fulfilment) => `
                    <button class="fulfilment-option${item.fulfilment === fulfilment ? ' is-selected' : ''}" type="button" data-cart-fulfilment="${escapeHtml(item.lineId)}" data-fulfilment="${escapeHtml(fulfilment)}" aria-pressed="${item.fulfilment === fulfilment}">${escapeHtml(fulfilment)}</button>
                `).join('')}
            </div>
        </div>
        <div class="cart-item-actions-row">
            ${hasMenuCustomization(item) ? `<button class="cart-add-variant" type="button" data-cart-add-variant="${escapeHtml(item.lineId)}">${item.chili ? '＋ Level cabai lain' : '＋ Pilihan lain'}</button>` : ''}
            <div class="cart-item-actions">
                <button class="cart-delete" type="button" data-remove="${item.lineId}">Hapus</button>
                <div class="quantity-stepper">
                    <button type="button" data-quantity="-1" data-id="${item.lineId}" aria-label="Kurangi">−</button>
                    <span>${item.quantity}</span>
                    <button type="button" data-quantity="1" data-id="${item.lineId}" aria-label="Tambah">＋</button>
                </div>
            </div>
        </div>
    `;
}

function renderCart() {
    const groups = groupedCart();
    const subtotal = cartSubtotal();
    const subtotalLabel = groups.map((group) => {
        const amount = group.items.reduce((sum, item) => sum + itemUnitPrice(item) * item.quantity, 0);
        return `<div class="summary-row"><span>Subtotal ${escapeHtml(group.store)}</span><strong>${rupiah(amount)}</strong></div>`;
    }).join('');

    if (groups.length === 0) {
        return `
            ${topbar('Keranjang', { back: true })}
            <section class="screen cart-empty-state">
                <span class="empty-icon">${icon('cart')}</span>
                <h2>Keranjangmu masih kosong</h2>
                <p>Setelah memilih menu, daftar pesananmu akan muncul di sini.</p>
                <button class="primary-button" type="button" data-action="go-home">Jelajahi menu</button>
            </section>
        `;
    }

    return `
        ${topbar('Keranjang', { back: true })}
        <section class="screen">
            ${groups.map((group) => `
                <article class="seller-group">
                    <div class="seller-heading">
                        <div><strong>${escapeHtml(group.store)}</strong><small>${group.items.reduce((sum, item) => sum + item.quantity, 0)} antrean · ± ${group.eta} mnt</small></div>
                        <span class="seller-eta">${group.eta <= 5 ? 'Siap' : 'Segera'}</span>
                    </div>
                    ${group.items.map(cartItemMarkup).join('')}
                </article>
            `).join('')}
            <div class="cart-summary">
                ${subtotalLabel}
                <div class="summary-row total"><span>Total bayar</span><strong>${rupiah(subtotal)}</strong></div>
            </div>
            <p class="cart-note">Satu pembayaran QRIS untuk semua warung.</p>
            <button class="primary-button full-width" type="button" data-action="checkout">Bayar dengan QRIS</button>
        </section>
    `;
}

function qrMarkup() {
    const cells = [];

    for (let row = 0; row < 21; row += 1) {
        for (let column = 0; column < 21; column += 1) {
            const inFinder = (startRow, startColumn) => (
                row >= startRow && row < startRow + 7 && column >= startColumn && column < startColumn + 7
            );
            const finder = inFinder(0, 0) || inFinder(0, 14) || inFinder(14, 0);
            let dark = ((row * 13 + column * 7 + row * column * 3) % 11) < 5;

            if (finder) {
                const rowStart = row < 7 ? 0 : 14;
                const columnStart = column < 7 ? 0 : 14;
                const localRow = row - rowStart;
                const localColumn = column - columnStart;
                dark = localRow === 0 || localRow === 6 || localColumn === 0 || localColumn === 6
                    || (localRow >= 2 && localRow <= 4 && localColumn >= 2 && localColumn <= 4);
            }

            cells.push(`<span class="${dark ? 'is-dark' : ''}"></span>`);
        }
    }

    return `<div class="demo-qr" role="img" aria-label="Ilustrasi kode QR simulasi">${cells.join('')}</div>`;
}

function renderPayment() {
    const expired = state.paymentState === 'expired';
    const cancelled = state.paymentState === 'cancelled';
    const statusClass = expired ? ' is-warning' : cancelled ? ' is-error' : '';
    const status = expired ? 'Kode QR kedaluwarsa' : cancelled ? 'Pembayaran dibatalkan' : 'Menunggu pembayaran';

    return `
        ${topbar('Pembayaran', { back: true })}
        <section class="screen">
            <div class="payment-total"><small>Total bayar</small><strong>${rupiah(state.pendingPayment)}</strong></div>
            <div class="payment-card">
                <h2>${cancelled ? 'Pembayaran dibatalkan' : expired ? 'QR kedaluwarsa' : 'Pindai kode QRIS'}</h2>
                <p>${cancelled ? 'Pesananmu masih tersimpan di keranjang.' : expired ? 'Buat kode baru untuk melanjutkan pembayaran.' : 'Gunakan aplikasi bank atau dompet digital.'}</p>
                ${!cancelled ? qrMarkup() : ''}
                ${!cancelled ? '<span class="demo-qr-label">SIMULASI · BUKAN KODE QR PEMBAYARAN</span>' : ''}
            </div>
            <div class="payment-status${statusClass}"><span>◷</span>${status}</div>
            <p class="payment-help">QR berlaku 5 menit · status diperbarui otomatis<br>Simulasi prototipe, tidak ada transaksi nyata.</p>
            ${!cancelled ? `<button class="payment-cancel" type="button" data-action="${expired ? 'retry-payment' : 'cancel-payment'}">${expired ? 'Buat kode QR baru' : 'Batalkan pembayaran'}</button>` : '<button class="secondary-button full-width" type="button" data-action="back-to-cart">Kembali ke keranjang</button>'}
            <div class="prototype-panel">
                <strong>Simulasi prototipe</strong>
                <p>Tidak ada transaksi nyata. Gunakan tombol ini untuk melihat kondisi pembayaran.</p>
                <div class="prototype-actions">
                    <button class="outline-button" type="button" data-action="payment-success">Berhasil</button>
                    <button class="outline-button" type="button" data-action="payment-expired">Kedaluwarsa</button>
                </div>
            </div>
        </section>
    `;
}

function renderSuccess() {
    const orders = state.pendingGroups;
    return `
        ${topbar('Pembayaran Berhasil', { hidden: true })}
        <section class="screen">
            <span class="success-mark">✓</span>
            <h1 class="success-copy">Pembayaran Berhasil</h1>
            <p class="success-description">Pesananmu diteruskan ke warung</p>
            ${orders.map((order) => `
                <article class="order-success-item">
                    <strong>${escapeHtml(order.store)}</strong>
                    <small>${order.items.map((item) => `${item.quantity} ${escapeHtml(item.name)}`).join(', ')} · Siap ± ${order.eta} menit</small>
                    <span class="order-number">#${escapeHtml(order.id)}</span>
                </article>
            `).join('')}
            <div class="success-actions">
                <button class="primary-button full-width" type="button" data-action="go-orders">Lihat Pesanan</button>
                <button class="secondary-button" type="button" data-action="go-home">Kembali ke Beranda</button>
            </div>
        </section>
    `;
}

function orderProgress(status) {
    const steps = ['Diproses', 'Selesai'];
    const activeIndex = steps.indexOf(status);

    return `<div class="progress-track">${steps.map((step, index) => `
        <div class="progress-segment${index <= activeIndex ? ' is-done' : ''}">${step}</div>
    `).join('')}</div>`;
}

function firstOrderItem(order) {
    return getMenuItem(order.items[0]?.id) ?? menuItems[0];
}

function orderTotal(order) {
    return order.total ?? order.items.reduce((sum, entry) => {
        const item = getMenuItem(entry.id);
        return sum + (item ? itemUnitPrice({
            ...item,
            chiliCount: entry.chiliCount ?? 0,
            customization: entry.customization ?? entry.spice ?? item.customization?.default,
        }) * entry.quantity : 0);
    }, 0);
}

function reviewStatusMarkup(order, fullWidth = false) {
    const stars = `${'★'.repeat(order.review.rating)}${'☆'.repeat(5 - order.review.rating)}`;

    return `<span class="review-status${fullWidth ? ' is-full-width' : ''}" role="status" aria-label="Rating sudah diberikan: ${order.review.rating} dari 5 bintang">✓ Rating <span class="food-rating-stars" aria-hidden="true">${stars}</span></span>`;
}

function orderDateLabel(order) {
    if (!order.createdAt) {
        return 'Waktu pemesanan tidak tersedia';
    }

    const date = new Date(order.createdAt);
    if (Number.isNaN(date.getTime())) {
        return 'Waktu pemesanan tidak tersedia';
    }

    return new Intl.DateTimeFormat('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    }).format(date);
}

function renderOrderCard(order) {
    const item = firstOrderItem(order);
    const quantity = order.items.reduce((sum, entry) => sum + entry.quantity, 0);
    const names = order.items.slice(0, 2).map((entry) => entry.name).join(', ');
    const additionalItems = order.items.length > 2 ? ` +${order.items.length - 2} menu` : '';
    const fulfilmentSummary = [...new Set(order.items.map((entry) => (
        fulfilmentOptions.includes(entry.fulfilment)
            ? entry.fulfilment
            : fulfilmentOptions.includes(order.fulfilment) ? order.fulfilment : defaultFulfilment
    )))].join(' / ');
    const statusClass = {
        Diproses: 'is-processing',
        Selesai: 'is-complete',
    }[order.status] ?? '';
    const reviewAction = order.status !== 'Selesai'
        ? ''
        : order.review
            ? reviewStatusMarkup(order)
            : `<button class="mini-button" type="button" data-review="${escapeHtml(order.id)}">Beri ulasan</button>`;

    return `
        <article class="order-card">
            <div class="order-card-meta">
                <span>${escapeHtml(orderDateLabel(order))}</span>
                <span>No. pesanan <strong>#${escapeHtml(order.id)}</strong></span>
            </div>
            <div class="order-card-heading">
                <img src="${item.image}" alt="">
                <div class="order-card-copy">
                    <h3>${escapeHtml(names)}${escapeHtml(additionalItems)}</h3>
                    <p>${escapeHtml(order.store)}</p>
                    <p>${quantity} item · ${escapeHtml(fulfilmentSummary)}</p>
                </div>
                <span class="order-status-badge ${statusClass}">${escapeHtml(order.status)}</span>
            </div>
            <div class="order-card-summary">
                <span>${order.status === 'Selesai' ? 'Pesanan selesai' : `Estimasi siap ± ${order.eta} menit`}</span>
                <strong>${rupiah(orderTotal(order))}</strong>
            </div>
            ${orderProgress(order.status)}
            <div class="order-card-footer">
                ${order.status === 'Selesai' ? `<button class="secondary-button" type="button" data-reorder="${escapeHtml(order.id)}">Pesan lagi</button>` : ''}
                ${reviewAction}
                <button class="primary-button order-detail-button" type="button" data-order-detail="${escapeHtml(order.id)}">Lihat detail</button>
            </div>
        </article>
    `;
}

function renderOrders() {
    const visibleOrders = state.orders.filter((order) => {
        if (state.filterStatus === 'Semua') {
            return true;
        }

        return order.status === state.filterStatus;
    });
    const filters = [
        ['Semua', state.orders.length],
        ['Diproses', state.orders.filter((order) => order.status === 'Diproses').length],
        ['Selesai', state.orders.filter((order) => order.status === 'Selesai').length],
    ];

    return `
        ${topbar('Pesanan', { back: true })}
        <section class="screen orders-screen">
            <div class="orders-overview-header">
                <div class="orders-heading">
                    <div><h1>Pesanan saya</h1><p>Pantau pesanan dan temukan kembali menu favoritmu.</p></div>
                    <span class="orders-heading-count">${state.orders.length} pesanan</span>
                </div>
            </div>
            <div class="order-list-heading"><h2>Riwayat pesanan</h2><span>${visibleOrders.length} ditampilkan</span></div>
            <div class="order-filter-row" aria-label="Filter status pesanan">${filters.map(([status, count]) => `
                <button class="status-chip${state.filterStatus === status ? ' is-active' : ''}" type="button" data-order-filter="${status}" aria-pressed="${state.filterStatus === status}">${status}<span>${count}</span></button>
            `).join('')}</div>
            ${visibleOrders.length
                ? `<div class="orders-list">${visibleOrders.map(renderOrderCard).join('')}</div>`
                : `<div class="empty-orders"><span class="empty-icon">▤</span><strong>${state.orders.length ? 'Belum ada pesanan di status ini' : 'Belum ada pesanan'}</strong><p>${state.orders.length ? 'Coba pilih status lain untuk melihat riwayat pesananmu.' : 'Setelah kamu memesan, status dan nomor antreanmu muncul di sini.'}</p>${state.orders.length ? '<button class="secondary-button" type="button" data-order-filter="Semua">Lihat semua pesanan</button>' : '<button class="primary-button" type="button" data-action="go-home">Jelajahi menu</button>'}</div>`}
        </section>
        ${bottomNav('Pesanan')}
    `;
}

function renderOrderDetail() {
    const order = state.orders.find((entry) => entry.id === state.selectedOrderId);
    if (!order) {
        state.view = 'orders';
        return renderOrders();
    }

    const statusIndex = ['Diproses', 'Selesai'].indexOf(order.status);

    return `
        ${topbar('Detail Pesanan', { back: true })}
        <section class="screen">
            <div class="tracking-banner">
                <small>Nomor antrean</small>
                <strong>#${escapeHtml(order.id)}</strong>
                <p>${order.status === 'Selesai' ? 'Pesanan sudah selesai.' : `Pesanan sedang diproses oleh ${escapeHtml(order.store)}.`}</p>
                <div class="timeline">${['Diproses', 'Selesai'].map((step, index) => `
                    <span class="timeline-step${index <= statusIndex ? ' is-done' : ''}">${step}</span>
                `).join('')}</div>
            </div>
            <div class="detail-section-card">
                <h2>Ringkasan pesanan</h2>
                ${order.items.map((entry) => {
                    const item = getMenuItem(entry.id);
                    const options = [
                        item?.chili
                            ? chiliSummary(validChiliCount(entry.chiliCount) ? entry.chiliCount : 0)
                            : entry.customization ?? entry.spice,
                        entry.note,
                    ].filter(Boolean).map(escapeHtml).join(' · ');
                    const unitPrice = item ? itemUnitPrice({
                        ...item,
                        chiliCount: entry.chiliCount ?? 0,
                        customization: entry.customization ?? entry.spice ?? item.customization?.default,
                    }) : 0;
                    const fulfilment = fulfilmentOptions.includes(entry.fulfilment)
                        ? entry.fulfilment
                        : fulfilmentOptions.includes(order.fulfilment) ? order.fulfilment : defaultFulfilment;
                    return item ? `<div class="detail-order-line"><img src="${item.image}" alt=""><div><strong>${entry.quantity} × ${escapeHtml(item.name)}</strong><small>${escapeHtml(order.store)} · ${escapeHtml(fulfilment)}${options ? ` · ${options}` : ''}</small></div><span>${rupiah(unitPrice * entry.quantity)}</span></div>` : '';
                }).join('')}
                <div class="detail-info-row"><span>Pembayaran</span><strong>QRIS · Simulasi</strong></div>
                <div class="detail-info-row"><span>Total pesanan</span><strong>${rupiah(order.total)}</strong></div>
            </div>
        </section>
        <div class="sticky-bottom-action">
            ${order.status === 'Selesai'
                ? order.review
                    ? reviewStatusMarkup(order, true)
                    : `<button class="primary-button full-width" type="button" data-review="${escapeHtml(order.id)}">Beri ulasan</button>`
                : `<button class="primary-button full-width" type="button" data-action="complete-order" data-id="${escapeHtml(order.id)}">Simulasikan pesanan selesai</button>`}
        </div>
    `;
}

function renderReview() {
    const order = state.orders.find((entry) => entry.id === state.reviewOrderId);
    const item = order ? firstOrderItem(order) : menuItems[0];

    return `
        ${topbar('Beri Ulasan', { back: true })}
        <section class="screen">
            <div class="review-food"><img src="${item.image}" alt=""><div><strong>${escapeHtml(item.name)}</strong><small>${escapeHtml(order?.store ?? item.seller)} · ${escapeHtml(order?.id ?? '')}</small></div></div>
            <div class="detail-section-card">
                <h2>Bagaimana pesananmu?</h2>
                <p class="page-subtitle">Pilih 1–5 bintang.</p>
                <div class="rating-buttons">${[1, 2, 3, 4, 5].map((rating) => `
                    <button class="rating-button${rating <= state.reviewRating ? ' is-selected' : ''}" type="button" data-rating="${rating}" aria-label="${rating} bintang">★</button>
                `).join('')}</div>
            </div>
            <div class="detail-section-card">
                <label class="section-label" for="review-comment">Ceritakan pengalamanmu</label>
                <textarea class="form-textarea" id="review-comment" data-review-comment maxlength="300" placeholder="Ulasan tertulis (opsional)">${escapeHtml(state.reviewComment)}</textarea>
            </div>
        </section>
        <div class="sticky-bottom-action"><button class="primary-button full-width${state.reviewRating ? '' : ' light-disabled'}" type="button" data-action="submit-review" ${state.reviewRating ? '' : 'disabled'}>Kirim ulasan</button></div>
    `;
}

function renderReviewSuccess() {
    return `
        ${topbar('Ulasan Terkirim')}
        <section class="screen empty-orders">
            <span class="success-mark">✓</span>
            <strong>Terima kasih!</strong>
            <p>Ulasanmu untuk ${escapeHtml(state.reviewProductName ?? 'menu KanTen')} sudah terkirim.</p>
            <button class="primary-button full-width" type="button" data-action="go-orders">Kembali ke pesanan</button>
        </section>
    `;
}

function renderProfile() {
    return `
        ${topbar('Profil Saya', { back: true })}
        <section class="screen profile-screen">
            <h1 class="page-title">Profil Saya</h1>
            <div class="profile-top">
                <span class="profile-avatar large">${escapeHtml((state.profile.name || 'A').charAt(0).toUpperCase())}</span>
                <strong>${escapeHtml(state.profile.name)}</strong>
                ${state.profile.nim ? `<small>NIM / NIP · ${escapeHtml(state.profile.nim)}</small>` : ''}
            </div>
            <div class="profile-menu">
                <button class="profile-menu-button" type="button" data-action="edit-profile"><span>Edit Profil</span><span>›</span></button>
                <button class="profile-menu-button" type="button" data-action="help"><span>Bantuan</span><span>›</span></button>
            </div>
            <button class="logout-button" type="button" data-action="logout-confirm">Keluar</button>
        </section>
        ${bottomNav('Profil')}
    `;
}

function renderEditProfile() {
    return `
        ${topbar('Edit Profil', { back: true })}
        <section class="screen">
            <h1 class="page-title">Edit Profil</h1>
            <form id="profile-form">
                <label class="section-label" for="profile-name">Nama lengkap</label>
                <input class="form-input" id="profile-name" name="name" value="${escapeHtml(state.profile.name)}" maxlength="70" required>
                <label class="section-label" for="profile-phone">Nomor telepon</label>
                <input class="form-input" id="profile-phone" name="phone" type="tel" value="${escapeHtml(state.profile.phone)}" maxlength="24" placeholder="08xxxxxxxxxx">
                <div class="sticky-bottom-action"><button class="primary-button full-width" type="submit">Simpan perubahan</button></div>
            </form>
        </section>
    `;
}

function renderLogin() {
    const errorMarkup = state.loginError ? `<p class="login-error">${escapeHtml(state.loginError)}</p>` : '';

    return `
        <section class="login-screen">
            <p class="login-brand">KanTen</p>
            <div class="login-body">
                <h1>Masuk</h1>
                <form id="login-form" novalidate>
                    <div class="login-field">
                        <label for="login-nim">NIM / NIP</label>
                        <input class="form-input${state.loginAttempted && !state.loginNim.trim() ? ' is-invalid' : ''}" id="login-nim" name="nim" autocomplete="username" maxlength="24" placeholder="Masukkan NIM atau NIP" value="${escapeHtml(state.loginNim)}">
                        ${state.loginAttempted && !state.loginNim.trim() ? '<p class="login-error">NIM/NIP wajib diisi.</p>' : ''}
                    </div>
                    <div class="login-field">
                        <label for="login-password">Password</label>
                        <div class="login-input-wrap">
                            <input class="form-input${state.loginAttempted && !state.loginPassword ? ' is-invalid' : ''}" id="login-password" name="password" type="${state.passwordVisible ? 'text' : 'password'}" autocomplete="current-password" placeholder="Masukkan password" value="${escapeHtml(state.loginPassword)}">
                            <button class="password-toggle" type="button" data-action="toggle-password">${state.passwordVisible ? 'Sembunyi' : 'Lihat'}</button>
                        </div>
                        ${state.loginAttempted && !state.loginPassword ? '<p class="login-error">Password wajib diisi.</p>' : ''}
                        ${errorMarkup}
                    </div>
                    <button class="forgot-link" type="button" data-action="forgot-password">Lupa password?</button>
                    <button class="primary-button full-width login-primary" type="submit" ${state.loginPending ? 'disabled' : ''}>${state.loginPending ? 'Memeriksa...' : 'Masuk'}</button>
                </form>
                <p class="demo-login-note">Masuk dengan akun KanTen yang telah diberikan.</p>
            </div>
        </section>
    `;
}

function renderModal() {
    if (!state.modal) {
        return '';
    }

    const content = {
        cancel: {
            eyebrow: 'SIMULASI PROTOTIPE',
            title: 'Batalkan pembayaran?',
            message: 'Kode QR tidak akan berlaku lagi. Isi keranjang tetap tersimpan.',
            confirm: 'Ya, batalkan',
            cancel: 'Lanjut bayar',
        },
        logout: {
            eyebrow: 'PROFIL SAYA',
            title: 'Keluar dari KanTen?',
            message: 'Kamu bisa masuk kembali kapan saja. Data pesanan demo tetap tersimpan.',
            confirm: 'Ya, keluar',
            cancel: 'Batal',
        },
        forgot: {
            eyebrow: 'BANTUAN AKUN',
            title: 'Lupa password?',
            message: 'Fitur reset akun belum terhubung. Untuk prototipe, kembali ke halaman masuk dan isi data demo.',
            confirm: 'Mengerti',
            cancel: 'Kembali',
        },
    }[state.modal];

    if (!content) {
        return '';
    }

    return `
        <div class="modal-backdrop" data-action="modal-backdrop">
            <section class="modal-card" role="dialog" aria-modal="true" aria-labelledby="modal-title">
                <small>${content.eyebrow}</small>
                <h2 id="modal-title">${content.title}</h2>
                <p>${content.message}</p>
                <div class="modal-actions">
                    <button class="outline-button" type="button" data-action="modal-cancel">${content.cancel}</button>
                    <button class="${state.modal === 'cancel' || state.modal === 'logout' ? 'danger-button' : 'outline-button'}" type="button" data-action="modal-confirm">${content.confirm}</button>
                </div>
            </section>
        </div>
    `;
}

function render() {
    document.body.style.overflow = state.modal ? 'hidden' : '';

    const screen = {
        login: renderLogin,
        home: renderHome,
        store: renderStore,
        detail: renderDetail,
        cart: renderCart,
        payment: renderPayment,
        success: renderSuccess,
        favorites: renderFavorites,
        orders: renderOrders,
        orderDetail: renderOrderDetail,
        review: renderReview,
        reviewSuccess: renderReviewSuccess,
        profile: renderProfile,
        editProfile: renderEditProfile,
    }[state.view] ?? renderHome;

    root.classList.toggle('is-auth', state.view === 'login');
    root.innerHTML = `${screen()}${renderModal()}`;
}

function navigate(view) {
    state.view = view;
    state.modal = null;
    render();
    window.scrollTo({ top: 0, behavior: 'instant' });
}

async function submitLogin(nim, password) {
    state.loginPending = true;
    state.loginError = '';
    render();

    try {
        const response = await fetch('/demo-login', {
            method: 'POST',
            credentials: 'same-origin',
            headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json',
                'X-CSRF-TOKEN': csrfToken,
            },
            body: JSON.stringify({ nim, password }),
        });
        const payload = await response.json();

        if (!response.ok) {
            state.loginPending = false;
            state.loginAttempted = true;
            state.loginPassword = '';
            state.loginError = response.status === 429
                ? 'Terlalu banyak percobaan. Tunggu sebentar, lalu coba lagi.'
                : payload.errors?.credentials?.[0]
                    ?? payload.errors?.nim?.[0]
                    ?? payload.errors?.password?.[0]
                    ?? payload.message
                    ?? 'NIM/NIP atau kata sandi tidak cocok.';
            render();
            return;
        }

        updateCsrfToken(payload.csrfToken);
        state.loginPending = false;
        state.loginAttempted = false;
        state.loginPassword = '';
        state.loginError = '';
        state.profile.nim = payload.user.nim;
        state.profile.name = payload.user.name;
        writeStorage(storageKeys.profile, state.profile);
        state.activeTab = 'Beranda';
        navigate('home');
    } catch (error) {
        console.error('KanTen login request failed.', error);
        state.loginPending = false;
        state.loginAttempted = true;
        state.loginPassword = '';
        state.loginError = 'Tidak dapat terhubung ke server. Pastikan server Laravel sedang berjalan.';
        render();
    }
}

async function logoutFromServer() {
    try {
        const response = await fetch('/demo-logout', {
            method: 'POST',
            credentials: 'same-origin',
            headers: {
                Accept: 'application/json',
                'X-CSRF-TOKEN': csrfToken,
            },
        });

        if (!response.ok) {
            showToast('Tidak dapat keluar dari akun. Coba lagi.');
            return;
        }

        const payload = await response.json();
        updateCsrfToken(payload.csrfToken);
        state.profile = { name: 'Alya Pratama', nim: '', phone: '' };
        state.loginNim = '';
        state.loginPassword = '';
        state.loginError = '';
        writeStorage(storageKeys.profile, state.profile);
        navigate('login');
    } catch (error) {
        console.error('KanTen logout request failed.', error);
        showToast('Tidak dapat terhubung ke server. Coba lagi.');
    }
}

function updateCart(itemId, amount) {
    const item = getMenuItem(cartProductId(itemId));
    if (!item) {
        return;
    }

    const nextQuantity = (state.cart[itemId] ?? 0) + amount;
    if (nextQuantity <= 0) {
        delete state.cart[itemId];
        if (state.cartNotes) {
            delete state.cartNotes[itemId];
            writeStorage(storageKeys.cartNotes, state.cartNotes);
        }
        delete state.cartOptions[itemId];
        writeStorage(storageKeys.cartOptions, state.cartOptions);
        delete state.cartFulfilments[itemId];
        writeStorage(storageKeys.cartFulfilments, state.cartFulfilments);
    } else if (itemCartQuantity(item.id) + amount > item.stock) {
        showToast(`Stok ${item.name} hanya tersisa ${item.stock}.`);
        return;
    } else {
        state.cart[itemId] = nextQuantity;
    }

    writeStorage(storageKeys.cart, state.cart);
    render();
}

function updateStoreMenuQuantity(itemId, amount) {
    const item = getMenuItem(itemId);
    if (!item) {
        return false;
    }

    const draft = state.menuDrafts[item.id] ?? {};
    const customization = item.chili
        ? validChiliCount(draft.chiliCount) ? draft.chiliCount : 0
        : item.customization?.options?.includes(draft.customization)
            ? draft.customization
            : item.customization?.default ?? '';
    const note = draft.note ?? '';
    let lineId = cartLineId(item.id, customization, note);

    if (amount < 0 && !state.cart[lineId]) {
        lineId = Object.keys(state.cart).find((candidate) => cartProductId(candidate) === item.id) ?? lineId;
    }

    if (amount > 0) {
        if (itemCartQuantity(item.id) + amount > item.stock) {
            showToast(`Stok ${item.name} hanya tersisa ${itemRemainingStock(item)} porsi.`);
            return false;
        }

        if (item.customization || item.chili) {
            state.cartOptions[lineId] = customization;
            writeStorage(storageKeys.cartOptions, state.cartOptions);
        }
        state.cartNotes[lineId] = note;
        writeStorage(storageKeys.cartNotes, state.cartNotes);
        state.cartFulfilments[lineId] = state.cartFulfilments[lineId] ?? defaultFulfilment;
        writeStorage(storageKeys.cartFulfilments, state.cartFulfilments);
    }

    updateCart(lineId, amount);
    return true;
}

function startCheckout() {
    if (cartCount() === 0) {
        showToast('Keranjang masih kosong.');
        return;
    }

    const unavailableItem = menuItems.find((item) => itemCartQuantity(item.id) > item.stock);
    if (unavailableItem) {
        showToast(`Stok ${unavailableItem.name} tidak cukup. Kurangi jumlahnya di keranjang.`);
        return;
    }

    state.pendingGroups = groupedCart().map((group, index) => ({
        ...group,
        id: `${String.fromCharCode(65 + index)}-${String(24 + state.orders.length).padStart(3, '0')}`,
        total: group.items.reduce((sum, item) => sum + itemUnitPrice(item) * item.quantity, 0),
        status: 'Diproses',
        createdAt: new Date().toISOString(),
    }));
    state.pendingPayment = cartSubtotal();
    state.paymentState = 'pending';
    navigate('payment');
}

function confirmPayment() {
    if (state.paymentState === 'expired') {
        showToast('QR sudah kedaluwarsa. Buat kode pembayaran baru.');
        return;
    }
    if (state.paymentState === 'cancelled') {
        showToast('Pembayaran dibatalkan. Kembali ke keranjang untuk mencoba lagi.');
        return;
    }
    if (state.paymentState === 'completed') {
        return;
    }

    state.paymentState = 'completed';
    state.pendingGroups.forEach((group) => {
        group.items.forEach((entry) => {
            const item = getMenuItem(entry.id);
            if (item) {
                item.stock = Math.max(0, item.stock - entry.quantity);
            }
        });
    });
    persistMenuStock();
    state.orders = [...state.pendingGroups, ...state.orders];
    state.cart = {};
    state.cartNotes = {};
    state.cartOptions = {};
    state.cartFulfilments = {};
    writeStorage(storageKeys.orders, state.orders);
    writeStorage(storageKeys.cart, state.cart);
    writeStorage(storageKeys.cartNotes, state.cartNotes);
    writeStorage(storageKeys.cartOptions, state.cartOptions);
    writeStorage(storageKeys.cartFulfilments, state.cartFulfilments);
    navigate('success');
}

function back() {
    if (state.view === 'store') {
        state.selectedStore = null;
        state.category = 'Semua';
        navigate('home');
        return;
    }

    const previous = state.view === 'review' ? state.returnView : {
        detail: state.detailReturnView,
        cart: state.returnView === 'payment'
            ? 'payment'
            : ['store', 'favorites'].includes(state.returnView) ? state.returnView : 'home',
        payment: 'cart',
        orders: 'home',
        orderDetail: 'orders',
        review: 'orderDetail',
        editProfile: 'profile',
        reviewSuccess: 'orders',
    }[state.view] ?? 'home';

    if (state.view === 'cart' && state.returnView === 'payment') {
        state.returnView = 'home';
    }
    navigate(previous);
}

root.addEventListener('click', (event) => {
    const target = event.target instanceof Element ? event.target.closest('button, [data-action], [data-item]') : null;
    if (!target) {
        return;
    }

    if (target.matches('[data-tab]')) {
        const tab = target.dataset.tab;
        state.activeTab = tab;
        state.filterStatus = 'Semua';
        if (tab === 'Beranda' || tab === 'Favorit') {
            state.selectedStore = null;
            if (tab === 'Beranda') {
                state.category = 'Semua';
            }
        }
        navigate({
            Beranda: 'home',
            Favorit: 'favorites',
            Pesanan: 'orders',
            Profil: 'profile',
        }[tab] ?? 'home');
        return;
    }

    if (target.matches('[data-favorite-toggle]')) {
        const item = getMenuItem(target.dataset.favoriteToggle);
        if (!item) {
            showToast('Menu tidak ditemukan.');
            return;
        }

        const isFavorite = state.favorites.includes(item.id);
        state.favorites = isFavorite
            ? state.favorites.filter((id) => id !== item.id)
            : [...state.favorites, item.id];
        writeStorage(storageKeys.favorites, state.favorites);
        showToast(isFavorite ? 'Menu dihapus dari favorit.' : 'Menu ditambahkan ke favorit.');
        render();
        return;
    }

    if (target.matches('[data-category]')) {
        state.category = target.dataset.category;
        render();
        return;
    }

    if (target.matches('[data-slide]')) {
        setHeroSlide(Number(target.dataset.slide));
        return;
    }

    if (target.matches('[data-detail-quantity]')) {
        const item = getMenuItem(state.selectedItem);
        const nextQuantity = state.selectedQuantity + Number(target.dataset.detailQuantity);
        if (!item || nextQuantity < 1 || nextQuantity > itemRemainingStock(item)) {
            return;
        }

        state.selectedQuantity = nextQuantity;
        render();
        return;
    }

    if (target.matches('[data-store-quantity]')) {
        const item = getMenuItem(target.dataset.id);
        const amount = Number(target.dataset.storeQuantity);
        if (amount > 0 && hasMenuCustomization(item)) {
            openMenuDetail(item, { returnView: state.view === 'favorites' ? 'favorites' : 'store' });
        } else {
            updateStoreMenuQuantity(target.dataset.id, amount);
        }
        return;
    }

    if (target.matches('[data-store]')) {
        state.selectedStore = target.dataset.store;
        state.category = 'Semua';
        navigate('store');
        return;
    }

    if (target.matches('[data-item]')) {
        const item = getMenuItem(target.dataset.item);
        if (!item) {
            return;
        }
        openMenuDetail(item, { returnView: state.view === 'favorites' ? 'favorites' : 'store' });
        return;
    }

    if (target.matches('[data-cart-add-variant]')) {
        const lineId = target.dataset.cartAddVariant;
        const item = getMenuItem(cartProductId(lineId));
        if (!hasMenuCustomization(item) || !state.cart[lineId]) {
            return;
        }

        openMenuDetail(item, {
            chiliCount: state.cartOptions[lineId],
            customization: state.cartOptions[lineId],
            note: state.cartNotes[lineId] ?? '',
            returnView: 'cart',
        });
        return;
    }

    if (target.matches('[data-cart-fulfilment]')) {
        const lineId = target.dataset.cartFulfilment;
        const fulfilment = target.dataset.fulfilment;
        if (!state.cart[lineId] || !fulfilmentOptions.includes(fulfilment)) {
            return;
        }

        state.cartFulfilments[lineId] = fulfilment;
        writeStorage(storageKeys.cartFulfilments, state.cartFulfilments);
        render();
        return;
    }

    if (target.matches('[data-quantity]')) {
        updateCart(target.dataset.id, Number(target.dataset.quantity));
        return;
    }

    if (target.matches('[data-remove]')) {
        delete state.cart[target.dataset.remove];
        if (state.cartNotes) {
            delete state.cartNotes[target.dataset.remove];
            writeStorage(storageKeys.cartNotes, state.cartNotes);
        }
        delete state.cartOptions[target.dataset.remove];
        writeStorage(storageKeys.cartOptions, state.cartOptions);
        delete state.cartFulfilments[target.dataset.remove];
        writeStorage(storageKeys.cartFulfilments, state.cartFulfilments);
        writeStorage(storageKeys.cart, state.cart);
        render();
        return;
    }

    if (target.matches('[data-order-filter]')) {
        state.filterStatus = target.dataset.orderFilter;
        render();
        return;
    }

    if (target.matches('[data-order-detail]')) {
        state.selectedOrderId = target.dataset.orderDetail;
        state.returnView = 'orders';
        navigate('orderDetail');
        return;
    }

    if (target.matches('[data-review]')) {
        const order = state.orders.find((entry) => entry.id === target.dataset.review);
        if (!order) {
            showToast('Pesanan tidak ditemukan.');
            return;
        }
        state.reviewOrderId = order.id;
        state.reviewRating = 0;
        state.reviewComment = '';
        state.returnView = state.view;
        navigate('review');
        return;
    }

    if (target.matches('[data-rating]')) {
        state.reviewRating = Number(target.dataset.rating);
        render();
        return;
    }

    if (target.matches('[data-reorder]')) {
        const order = state.orders.find((entry) => entry.id === target.dataset.reorder);
        if (order) {
            order.items.forEach((entry) => {
                const item = getMenuItem(entry.id);
                if (item && item.stock > 0) {
                    const customization = item.customization
                        ? entry.customization ?? entry.spice ?? item.customization.default
                        : '';
                    const cartCustomization = item.chili
                        ? validChiliCount(entry.chiliCount) ? entry.chiliCount : 0
                        : customization;
                    const note = entry.note ?? '';
                    const lineId = cartLineId(item.id, cartCustomization, note);
                    const availableStock = Math.max(0, item.stock - itemCartQuantity(item.id));
                    const quantity = Math.min(availableStock, entry.quantity);
                    if (quantity > 0) {
                        if (!state.cart[lineId]) {
                            state.cartFulfilments[lineId] = fulfilmentOptions.includes(entry.fulfilment)
                                ? entry.fulfilment
                                : fulfilmentOptions.includes(order.fulfilment) ? order.fulfilment : defaultFulfilment;
                        }
                        state.cart[lineId] = (state.cart[lineId] ?? 0) + quantity;
                        if (item.customization || item.chili) {
                            state.cartOptions[lineId] = cartCustomization;
                        }
                        state.cartNotes[lineId] = note;
                    }
                }
            });
            writeStorage(storageKeys.cart, state.cart);
            writeStorage(storageKeys.cartOptions, state.cartOptions);
            writeStorage(storageKeys.cartNotes, state.cartNotes);
            writeStorage(storageKeys.cartFulfilments, state.cartFulfilments);
            state.returnView = 'home';
            navigate('cart');
        }
        return;
    }

    if (target.matches('[data-action]')) {
        const action = target.dataset.action;

        if (action === 'back') {
            back();
        } else if (action === 'save-menu-detail') {
            const item = getMenuItem(state.selectedItem);
            if (!item) {
                return;
            }

            state.menuDrafts[item.id] = {
                chiliCount: item.chili && validChiliCount(state.selectedChilies) ? state.selectedChilies : 0,
                customization: state.selectedCustomization,
                note: state.selectedNote,
            };
            const quantity = state.selectedQuantity;
            if (updateStoreMenuQuantity(item.id, quantity)) {
                navigate(state.detailReturnView);
                showToast(`${quantity} porsi ${item.name} ditambahkan ke keranjang.`);
            }
        } else if (action === 'open-cart') {
            state.returnView = ['store', 'favorites'].includes(state.view) ? state.view : 'home';
            navigate('cart');
        } else if (action === 'go-home') {
            state.activeTab = 'Beranda';
            state.selectedStore = null;
            navigate('home');
        } else if (action === 'scroll-restaurants') {
            document.querySelector('#restaurant-catalogue')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else if (action === 'go-orders') {
            state.activeTab = 'Pesanan';
            state.filterStatus = 'Semua';
            navigate('orders');
        } else if (action === 'checkout') {
            startCheckout();
        } else if (action === 'cancel-payment') {
            state.modal = 'cancel';
            render();
        } else if (action === 'payment-success') {
            confirmPayment();
        } else if (action === 'payment-expired') {
            state.paymentState = 'expired';
            render();
        } else if (action === 'retry-payment') {
            state.paymentState = 'pending';
            render();
        } else if (action === 'back-to-cart') {
            navigate('cart');
        } else if (action === 'modal-cancel') {
            state.modal = null;
            render();
        } else if (action === 'modal-confirm') {
            if (state.modal === 'cancel') {
                state.paymentState = 'cancelled';
                state.modal = null;
                render();
            } else if (state.modal === 'logout') {
                state.modal = null;
                logoutFromServer();
            } else {
                state.modal = null;
                render();
            }
        } else if (action === 'complete-order') {
            const order = state.orders.find((entry) => entry.id === target.dataset.id);
            if (order) {
                order.status = 'Selesai';
                writeStorage(storageKeys.orders, state.orders);
                showToast('Status demo diubah menjadi selesai.');
                render();
            }
        } else if (action === 'submit-review') {
            submitReview();
        } else if (action === 'edit-profile') {
            navigate('editProfile');
        } else if (action === 'logout-confirm') {
            state.modal = 'logout';
            render();
        } else if (action === 'help') {
            state.modal = 'forgot';
            render();
        } else if (action === 'forgot-password') {
            state.modal = 'forgot';
            render();
        } else if (action === 'toggle-password') {
            state.passwordVisible = !state.passwordVisible;
            const password = document.querySelector('#login-password');
            const selectionStart = password?.selectionStart;
            const selectionEnd = password?.selectionEnd;
            render();
            const nextPassword = document.querySelector('#login-password');
            nextPassword?.focus();
            if (nextPassword && selectionStart !== null && selectionEnd !== null) {
                nextPassword.setSelectionRange(selectionStart, selectionEnd);
            }
        } else if (action === 'modal-backdrop' && target === event.target) {
            state.modal = null;
            render();
        }
    }
});

function submitReview() {
    if (state.reviewRating < 1) {
        showToast('Pilih rating bintang terlebih dahulu.');
        return;
    }

    const order = state.orders.find((entry) => entry.id === state.reviewOrderId);
    if (!order) {
        showToast('Pesanan tidak ditemukan.');
        return;
    }

    const item = firstOrderItem(order);
    order.review = {
        rating: state.reviewRating,
        comment: state.reviewComment.trim(),
        itemId: item.id,
        name: state.profile.name,
        reviewedAt: new Date().toISOString(),
    };
    state.reviewProductName = item.name;
    writeStorage(storageKeys.orders, state.orders);
    navigate('reviewSuccess');
}

root.addEventListener('input', (event) => {
    if (event.target.matches('[data-search]')) {
        const cursor = event.target.selectionStart;
        state.search = event.target.value;
        render();
        const input = document.querySelector('[data-search]');
        input?.focus();
        input?.setSelectionRange(cursor, cursor);
    } else if (event.target.matches('[data-review-comment]')) {
        state.reviewComment = event.target.value;
    } else if (event.target.matches('[data-item-note]')) {
        state.selectedNote = event.target.value;
        state.menuDrafts[state.selectedItem] = {
            chiliCount: state.selectedChilies,
            customization: state.selectedCustomization,
            note: state.selectedNote,
        };
    } else if (event.target.matches('#login-nim')) {
        state.loginNim = event.target.value;
    } else if (event.target.matches('#login-password')) {
        state.loginPassword = event.target.value;
    }
});

root.addEventListener('change', (event) => {
    if (event.target.matches('[data-chili-level]')) {
        const item = getMenuItem(state.selectedItem);
        const selectedChilies = Number(event.target.value);
        if (!item?.chili || !validChiliCount(selectedChilies)) {
            return;
        }

        state.selectedChilies = selectedChilies;
        state.menuDrafts[state.selectedItem] = {
            chiliCount: state.selectedChilies,
            customization: state.selectedCustomization,
            note: state.selectedNote,
        };
        render();
    } else if (event.target.matches('[data-item-customization]')) {
        const item = getMenuItem(state.selectedItem);
        const customization = event.target.value;
        if (!item || !item.customization?.options?.includes(customization)) {
            return;
        }

        state.selectedCustomization = customization;
        state.menuDrafts[state.selectedItem] = {
            chiliCount: state.selectedChilies,
            customization: state.selectedCustomization,
            note: state.selectedNote,
        };
        render();
    }
});

root.addEventListener('submit', async (event) => {
    if (event.target.matches('#login-form')) {
        event.preventDefault();
        const formData = new FormData(event.target);
        const nim = String(formData.get('nim') ?? '').trim();
        const password = String(formData.get('password') ?? '');
        state.loginNim = nim;
        state.loginAttempted = true;
        state.loginPassword = password;

        if (!nim || !password) {
            state.loginError = '';
            render();
            return;
        }

        await submitLogin(nim, password);
    } else if (event.target.matches('#profile-form')) {
        event.preventDefault();
        const formData = new FormData(event.target);
        const name = String(formData.get('name') ?? '').trim();
        if (!name) {
            showToast('Nama lengkap wajib diisi.');
            return;
        }

        state.profile.name = name;
        state.profile.phone = String(formData.get('phone') ?? '').trim();
        writeStorage(storageKeys.profile, state.profile);
        showToast('Profil berhasil diperbarui.');
        navigate('profile');
    }
});

window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && state.modal) {
        state.modal = null;
        render();
    }
});

state.cartNotes = readStorage(storageKeys.cartNotes, {});
state.cartOptions = validCartOptions(readStorage(
    storageKeys.cartOptions,
    readStorage(storageKeys.legacyCartSpice, {}),
));
state.cartFulfilments = validCartFulfilments(readStorage(
    storageKeys.cartFulfilments,
    {},
), state.cart);
writeStorage(storageKeys.cartFulfilments, state.cartFulfilments);
render();
window.setInterval(advanceHeroSlide, 5000);
