export interface EnergyTip {
  id: string;
  number: string;
  category: string;
  title: string;
  summary: string;
  actionStep: string;
  savingsPercent: number;
  savingsLabel: string;
  monthlyNote: string;
  iconKey: 'plug' | 'thermometer' | 'sun' | 'award' | 'lightbulb' | 'clock';
}

export interface RenewableOption {
  id: 'solar' | 'wind';
  name: string;
  subtitle: string;
  tagline: string;
  idealFor: string;
  howItWorks: {
    step: string;
    title: string;
    detail: string;
  }[];
  longTermBenefits: {
    title: string;
    detail: string;
  }[];
  metrics: {
    label: string;
    value: string;
    barPercent: number;
    unitContext: string;
  }[];
  co2ReductionKgPerYear: number;
  lifespanYears: string;
  paybackYears: string;
  avgEfficiency: string;
}

export interface EcoProduct {
  id: string;
  name: string;
  category: string;
  highlightBadge: string;
  badgeTone: 'amber' | 'emerald';
  shortDescription: string;
  fullDescription: string;
  price: number;
  originalPrice: number;
  savingsPerMonthRp: number;
  powerRating: string;
  warranty: string;
  image: string;
  imageAlt: string;
  specs: { label: string; value: string }[];
  inTheBox: string[];
}

export const HERO_IMAGE = '/src/assets/images/hero_smart_solar_home_1796119634691.jpg';
export const RENEWABLE_IMAGE = '/src/assets/images/renewable_solar_wind_1796119634125.jpg';

export const HERO_IMPACT_METRICS = [
  {
    value: '35% – 70%',
    label: 'Potensi Penurunan Tagihan',
    detail: 'Kombinasi perangkat pintar & PLTS atap',
  },
  {
    value: '4,8 kWh/m²',
    label: 'Rata-rata Radiasi Surya RI',
    detail: 'Sinar matahari stabil sepanjang tahun',
  },
  {
    value: '1,4 Ton',
    label: 'Reduksi CO₂ per Rumah',
    detail: 'Estimasi pengurangan emisi tiap tahun',
  },
  {
    value: '25 Tahun',
    label: 'Usia Pakai Panel Surya',
    detail: 'Garansi performa output daya ≥ 80%',
  },
];

export const ENERGY_TIPS: EnergyTip[] = [
  {
    id: 'standby-power',
    number: '01.',
    category: 'Kebiasaan Harian',
    title: 'Cabut Perangkat dalam Mode Standby',
    summary:
      'Televisi, pengisi daya ponsel, dan konsol yang tetap tertancap menyedot "vampire power" secara diam-diam sepanjang hari.',
    actionStep: 'Gunakan stop kontak bersaklar atau Smart Wi-Fi Plug untuk memutus arus otomatis saat malam.',
    savingsPercent: 10,
    savingsLabel: 'Hingga 10%',
    monthlyNote: 'Dari total tagihan rumah tangga',
    iconKey: 'plug',
  },
  {
    id: 'ac-temperature',
    number: '02.',
    category: 'Pendingin Ruangan',
    title: 'Atur Suhu AC Ideal di 25°C – 26°C',
    summary:
      'Setiap penurunan 1°C di bawah 25°C memaksa kompresor AC bekerja lebih keras dan meningkatkan konsumsi daya sekitar 6%.',
    actionStep: 'Aktifkan mode Eco/Sleep sebelum tidur dan bersihkan filter udara AC setiap 2 bulan sekali.',
    savingsPercent: 18,
    savingsLabel: 'Hingga 18%',
    monthlyNote: 'Pada beban listrik pendingin',
    iconKey: 'thermometer',
  },
  {
    id: 'natural-lighting',
    number: '03.',
    category: 'Tata Ruang & Cahaya',
    title: 'Maksimalkan Pencahayaan & Ventilasi Alami',
    summary:
      'Bukaan jendela silang dan tirai berwarna terang mengurangi kebutuhan menyalakan lampu dan kipas pada pukul 07.00–16.00.',
    actionStep: 'Atur meja kerja menghadap jendela dan gunakan cat dinding bernuansa terang pemantul cahaya.',
    savingsPercent: 12,
    savingsLabel: 'Hingga 12%',
    monthlyNote: 'Penghematan konsumsi siang hari',
    iconKey: 'sun',
  },
  {
    id: 'energy-label',
    number: '04.',
    category: 'Elektronik Efisien',
    title: 'Pilih Elektronik Berlabel Hemat Energi',
    summary:
      'Kulkas, mesin cuci, dan AC berteknologi inverter dengan Tanda Hemat Energi (SKEM) bintang 4–5 jauh lebih stabil menyerap watt.',
    actionStep: 'Periksa label bintang efisiensi ESDM sebelum membeli perangkat rumah tangga berdaya besar.',
    savingsPercent: 25,
    savingsLabel: 'Hingga 25%',
    monthlyNote: 'Konsumsi daya per perangkat',
    iconKey: 'award',
  },
  {
    id: 'led-lighting',
    number: '05.',
    category: 'Pencahayaan Pintar',
    title: 'Ganti Seluruh Lampu Pijar ke LED',
    summary:
      'Lampu LED 9–12 Watt menghasilkan tingkat kecerahan setara lampu pijar 60–75 Watt dengan panas buangan minimal dan umur hingga 15.000 jam.',
    actionStep: 'Mulai penggantian dari ruang keluarga, dapur, dan lampu teras yang menyala paling lama.',
    savingsPercent: 15,
    savingsLabel: 'Hingga 80% daya lampu',
    monthlyNote: 'Setara ~12–15% total tagihan',
    iconKey: 'lightbulb',
  },
  {
    id: 'off-peak',
    number: '06.',
    category: 'Manajemen Beban',
    title: 'Atur Jadwal Perangkat Berdaya Besar',
    summary:
      'Menyalakan mesin cuci, setrika, dan pompa air secara bersamaan memicu lonjakan beban puncak yang mengurangi efisiensi instalasi rumah.',
    actionStep: 'Gunakan fitur timer pada mesin cuci dan jadwalkan pemanasan air di luar jam 17.00–22.00.',
    savingsPercent: 9,
    savingsLabel: 'Hingga 9%',
    monthlyNote: 'Efisiensi stabilitas beban harian',
    iconKey: 'clock',
  },
];

export const RENEWABLE_SYSTEMS: Record<'solar' | 'wind', RenewableOption> = {
  solar: {
    id: 'solar',
    name: 'Energi Surya (Panel Surya Atap)',
    subtitle: 'Pembangkit Listrik Tenaga Surya — PLTS Residensial',
    tagline:
      'Memanfaatkan cahaya matahari tropis Indonesia sepanjang tahun langsung dari atap rumah tanpa suara dan minim perawatan.',
    idealFor: 'Rumah tapak perkotaan, perumahan padat, ruko, dan bangunan dengan atap menghadap utara/selatan.',
    howItWorks: [
      {
        step: '01',
        title: 'Penangkapan Foton Cahaya',
        detail: 'Sel fotovoltaik monokristalin di atap menyerap radiasi matahari dan menghasilkan arus listrik searah (DC).',
      },
      {
        step: '02',
        title: 'Konversi Inverter Pintar',
        detail: 'Inverter mengubah arus DC menjadi arus bolak-balik (AC 220V) yang sinkron dengan perangkat elektronik rumah.',
      },
      {
        step: '03',
        title: 'Distribusi & Penyimpanan',
        detail: 'Listrik langsung memasok beban siang hari (AC, kulkas, WFH), dan kelebihannya disimpan di baterai atau jaringan.',
      },
    ],
    longTermBenefits: [
      {
        title: 'Pengurangan Jejak Karbon Signifikan',
        detail: 'Sistem 2 kWp menekan emisi sekitar 2.150 kg CO₂ per tahun, setara menanam 98 pohon dewasa tiap tahun.',
      },
      {
        title: 'Kemandirian & Proteksi Kenaikan Tarif',
        detail: 'Mengunci biaya listrik siang hari hingga 25 tahun ke depan sekaligus meningkatkan nilai properti rumah Anda.',
      },
      {
        title: 'Operasi Senyap & Perawatan Rendah',
        detail: 'Tanpa komponen bergerak; cukup bilas permukaan kaca panel 2–3 kali setahun untuk menjaga efisiensi puncak.',
      },
    ],
    metrics: [
      {
        label: 'Ketersediaan Sumber di Indonesia',
        value: '4,8 kWh/m²/hari',
        barPercent: 92,
        unitContext: 'Stabil di hampir seluruh wilayah khatulistiwa',
      },
      {
        label: 'Efisiensi Konversi Modul Modern',
        value: '21,5% – 23%',
        barPercent: 84,
        unitContext: 'Teknologi sel N-Type & PERC Monokristalin',
      },
      {
        label: 'Potensi Pangkas Tagihan Siang',
        value: 'Hingga 55%',
        barPercent: 78,
        unitContext: 'Untuk rumah tangga beraktivitas aktif siang hari',
      },
    ],
    co2ReductionKgPerYear: 1450,
    lifespanYears: '25 Tahun',
    paybackYears: '4,5 – 6 Tahun',
    avgEfficiency: '22,4%',
  },
  wind: {
    id: 'wind',
    name: 'Energi Angin (Turbin Angin Mikro)',
    subtitle: 'Sistem Turbin Angin Skala Rumah & Komunitas (400W – 3kW)',
    tagline:
      'Menangkap energi kinetik angin pesisir dan dataran tinggi untuk memasok listrik 24 jam — termasuk malam hari dan musim hujan.',
    idealFor: 'Hunian pesisir pantai, perbukitan, villa dataran tinggi, serta sistem hibrida pendamping panel surya.',
    howItWorks: [
      {
        step: '01',
        title: 'Rotasi Bilah Aerodinamis',
        detail: 'Hembusan angin mulai kecepatan 2,5 m/s memutar rotor turbin tipe horizontal atau vertikal (VAWT) yang senyap.',
      },
      {
        step: '02',
        title: 'Generator Magnet Permanen',
        detail: 'Putaran poros rotor menggerakkan generator bebas sikat untuk memproduksi energi listrik secara kontinu.',
      },
      {
        step: '03',
        title: 'Kontroler & Baterai Hibrida',
        detail: 'Charge controller menstabilkan tegangan agar aman mengisi baterai rumah atau digabung bersama panel surya.',
      },
    ],
    longTermBenefits: [
      {
        title: 'Pasokan Energi Siang & Malam',
        detail: 'Tetap menghasilkan listrik saat cuaca mendung atau malam hari ketika panel surya berhenti berproduksi.',
      },
      {
        title: 'Reduksi Emisi Berkelanjutan',
        detail: 'Satu unit turbin mikro 1 kW di area berangin kencang menghemat hingga 1.180 kg CO₂ per tahun secara bersih.',
      },
      {
        title: 'Ideal untuk Sistem Hibrida Mandiri',
        detail: 'Dipadukan dengan solar panel, menciptakan kemandirian energi penuh di daerah dengan pasokan jaringan terbatas.',
      },
    ],
    metrics: [
      {
        label: 'Kecepatan Angin Optimal (Pesisir/Bukit)',
        value: '4,5 – 7 m/s',
        barPercent: 74,
        unitContext: 'Paling efektif di pesisir selatan Jawa, NTB, NTT, Sulawesi',
      },
      {
        label: 'Efisiensi Generator Magnet Permanen',
        value: '35% – 42%',
        barPercent: 88,
        unitContext: 'Efisiensi konversi mekanik ke listrik yang tinggi',
      },
      {
        label: 'Kontinuitas Produksi 24 Jam',
        value: 'Siang & Malam',
        barPercent: 80,
        unitContext: 'Melengkapi celah produksi panel surya saat malam',
      },
    ],
    co2ReductionKgPerYear: 1180,
    lifespanYears: '15 – 20 Tahun',
    paybackYears: '5,5 – 7,5 Tahun',
    avgEfficiency: '38,0%',
  },
};

export const PRODUCTS: EcoProduct[] = [
  {
    id: 'smart-led-bulb',
    name: 'EcoVolt Smart LED Bulb 12W',
    category: 'Pencahayaan Pintar',
    highlightBadge: 'Diskon 25% · Hemat 85% Daya',
    badgeTone: 'amber',
    shortDescription:
      'Lampu LED Wi-Fi dengan jadwal nyala otomatis, peredupan presisi 1%–100%, dan suhu warna adaptif sesuai ritme cahaya matahari.',
    fullDescription:
      'Dirancang untuk menggantikan lampu pijar 80W dengan konsumsi hanya 12W. Dilengkapi sensor jadwal matahari terbenam/terbit otomatis melalui aplikasi EcoVolt Home, sehingga tidak ada lagi lampu teras atau ruang keluarga yang lupa dimatikan.',
    price: 89000,
    originalPrice: 119000,
    savingsPerMonthRp: 24000,
    powerRating: '12 Watt (1.150 Lumen)',
    warranty: 'Garansi Resmi 3 Tahun',
    image: '/src/assets/images/product_smart_led_1796119635364.jpg',
    imageAlt: 'EcoVolt Smart LED Bulb 12W dengan heatsink aluminium presisi',
    specs: [
      { label: 'Daya Listrik', value: '12W (Setara Pijar 80W)' },
      { label: 'Fluks Cahaya', value: '1.150 Lumen (CRI > 90)' },
      { label: 'Suhu Warna', value: '2700K Warm – 6500K Daylight' },
      { label: 'Konektivitas', value: 'Wi-Fi 2.4GHz & Matter Ready' },
      { label: 'Usia Pakai', value: '25.000 Jam (~15 Tahun)' },
    ],
    inTheBox: [
      '1x EcoVolt Smart LED Bulb 12W (Fitting E27)',
      'Panduan cepat pemasangan & koneksi aplikasi',
      'Kartu garansi resmi EcoVolt Indonesia',
    ],
  },
  {
    id: 'smart-wifi-plug',
    name: 'EcoVolt Smart Wi-Fi Plug Pro',
    category: 'Kontrol Daya Pintar',
    highlightBadge: 'Hemat 20% · Monitor Watt Live',
    badgeTone: 'emerald',
    shortDescription:
      'Stop kontak pintar standar Indonesia (Tipe F) dengan pemantau konsumsi kWh real-time dan pemutus otomatis daya standby.',
    fullDescription:
      'Hilangkan kebocoran listrik "vampire power" dari dispenser, set-top box, TV, dan charger. Smart Wi-Fi Plug Pro mencatat riwayat penggunaan kWh harian secara akurat dalam Rupiah dan memutus aliran listrik otomatis begitu perangkat terdeteksi idle.',
    price: 165000,
    originalPrice: 205000,
    savingsPerMonthRp: 48000,
    powerRating: 'Maks. 3.680W (16A)',
    warranty: 'Garansi Resmi 2 Tahun',
    image: '/src/assets/images/product_smart_plug_1796119636239.jpg',
    imageAlt: 'EcoVolt Smart Wi-Fi Plug Pro tipe F berwarna putih matte',
    specs: [
      { label: 'Beban Maksimal', value: '16A / 3.680W (220–240V)' },
      { label: 'Tipe Soket', value: 'Tipe F (Standar SNI / EU Grounded)' },
      { label: 'Fitur Keamanan', value: 'Proteksi Beban Lebih & Material Tahan Api V0' },
      { label: 'Monitoring Energi', value: 'Real-time Watt, Ampere & Estimasi Rupiah' },
      { label: 'Jadwal & Timer', value: 'Hingga 30 jadwal otomatis + Cut-off Standby' },
    ],
    inTheBox: [
      '1x EcoVolt Smart Wi-Fi Plug Pro 16A',
      'Buku panduan & stiker QR aktivasi cepat',
      'Kartu garansi resmi 2 tahun',
    ],
  },
  {
    id: 'solar-starter-kit',
    name: 'Solar Panel Starter Kit 1.000 Wp',
    category: 'Energi Terbarukan',
    highlightBadge: 'Promo Subsidi Hijau · Garansi 25 Thn',
    badgeTone: 'emerald',
    shortDescription:
      'Paket PLTS atap siap pasang berteknologi monokristalin efisiensi 22,4% lengkap dengan micro-inverter pintar dan mounting anti-karat.',
    fullDescription:
      'Langkah pertama menuju kemandirian energi rumah tangga. Paket 1.000 Wp menghasilkan rata-rata 4,2–4,8 kWh listrik bersih setiap hari—cukup untuk menopang beban kulkas, lampu, perangkat kerja WFH, dan 1 unit AC inverter di siang hari.',
    price: 12450000,
    originalPrice: 14200000,
    savingsPerMonthRp: 245000,
    powerRating: '1.000 Wp (2x Panel 500Wp)',
    warranty: 'Garansi Output 25 Tahun',
    image: '/src/assets/images/product_solar_kit_1796119638086.jpg',
    imageAlt: 'Solar Panel Starter Kit 1.000 Wp dengan panel monokristalin dan inverter pintar',
    specs: [
      { label: 'Kapasitas Total', value: '1.000 Wp (2x 500Wp N-Type Mono)' },
      { label: 'Efisiensi Sel', value: '22,4% (Performa optimal saat cuaca mendung)' },
      { label: 'Inverter', value: 'Smart Hybrid Grid-Tie Inverter 1.2kW Wi-Fi' },
      { label: 'Estimasi Produksi', value: '130 – 145 kWh per bulan' },
      { label: 'Sertifikasi', value: 'IEC 61215, IEC 61730 & TKDN Standar Nasional' },
    ],
    inTheBox: [
      '2x Modul Surya Monokristalin 500Wp (Frame Aluminium Anodized)',
      '1x EcoVolt Smart Hybrid Inverter 1.2kW + Dongle Wi-Fi',
      'Set lengkap rel mounting atap, kabel surya PV 20m & proteksi DC/AC',
      'Gratis survei teknis & konsultasi instalasi Jabodetabek/Jawa-Bali',
    ],
  },
  {
    id: 'smart-thermostat',
    name: 'EcoSense Smart AC Thermostat',
    category: 'Pendingin Cerdas',
    highlightBadge: 'Diskon 15% · Kontrol Suhu Adaptif',
    badgeTone: 'amber',
    shortDescription:
      'Pengendali suhu AC pintar berbasis sensor kelembapan & kehadiran yang menjaga kenyamanan 25°C sekaligus memangkas beban kompresor.',
    fullDescription:
      'Kompatibel dengan 98% merek AC split di Indonesia melalui pemancar inframerah 360° dan Wi-Fi. EcoSense membaca suhu serta kelembapan aktual ruangan untuk menaikkan setelan AC secara halus saat malam agar tidur tetap nyenyak tanpa boros daya.',
    price: 549000,
    originalPrice: 645000,
    savingsPerMonthRp: 115000,
    powerRating: 'USB-C 5V / Daya < 1,5W',
    warranty: 'Garansi Resmi 2 Tahun',
    image: '/src/assets/images/product_smart_thermostat_1796119640749.jpg',
    imageAlt: 'EcoSense Smart AC Thermostat bundar dengan layar 25 derajat celcius',
    specs: [
      { label: 'Kompatibilitas', value: 'Semua AC Split dengan Remote IR (Daikin, Panasonic, LG, dll)' },
      { label: 'Sensor Terintegrasi', value: 'Suhu (±0,2°C), Kelembapan & Kehadiran Ruangan' },
      { label: 'Mode Hemat', value: 'Auto-Eco 25°C, Geofencing & Sleep Curve' },
      { label: 'Layar', value: 'Kaca Tempered Anti-Silau dengan Kecerahan Adaptif' },
      { label: 'Integrasi Suara', value: 'Google Home, Apple Home & Alexa' },
    ],
    inTheBox: [
      '1x EcoSense Smart AC Thermostat',
      'Braket dinding magnetik & dudukan meja minimalis',
      'Kabel USB-C braided 2m + Adaptor daya hemat energi',
    ],
  },
];

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}
