export type Lang = 'en' | 'id';

export type WorkCategory = 'all' | 'cpas' | 'paid-media' | 'seo';

export interface BrandItem {
  id: string;
  name: string;
  sector: string;
  accent: string;
  monogram: string;
  domain?: string;
  logoSrc?: string;
}

export interface ResultCard {
  id: string;
  client: string;
  channel: string;
  accentColor: 'orange' | 'blue' | 'gold' | 'emerald' | 'purple' | 'rose';
  heroMetric: string;
  heroSuffix?: string;
  headline: Record<Lang, string>;
  metrics: {
    value: string;
    label: Record<Lang, string>;
  }[];
  period: string;
  proofImage?: string;
  proofCaption?: Record<Lang, string>;
  proof: {
    goal: Record<Lang, string>;
    actions: Record<Lang, string[]>;
    tools: string[];
  };
}

export interface WorkItem {
  id: string;
  client: string;
  channel: string;
  category: Exclude<WorkCategory, 'all'>;
  badge: string;
  accentColor: 'orange' | 'blue' | 'gold' | 'emerald' | 'purple' | 'rose';
  title: Record<Lang, string>;
  summary: Record<Lang, string>;
  highlight: string;
  proofImage?: string;
  proofCaption?: Record<Lang, string>;
  goal: Record<Lang, string>;
  actions: Record<Lang, string[]>;
  results: string[];
  tools: string[];
}

export interface ExperienceItem {
  number: string;
  period: string;
  type: Record<Lang, string>;
  company: string;
  role: string;
  bullets: Record<Lang, string[]>;
  tags: string[];
}

export interface EducationItem {
  period: string;
  accent: 'orange' | 'blue' | 'gold' | 'emerald';
  title: string;
  subtitle: string;
  detail: Record<Lang, string>;
}

export interface AbilityItem {
  number: string;
  title: Record<Lang, string>;
  description: Record<Lang, string>;
}

export const CONTACT = {
  name: 'Dyan Fahrur Rozie',
  shortName: 'D FAHRUR R',
  role: 'Digital Marketing Specialist',
  email: 'dyanfahrurr@gmail.com',
  phoneDisplay: '+62 877-8897-8177',
  whatsappUrl: 'https://wa.me/6287788978177',
  linkedinUrl: 'https://www.linkedin.com/in/dyan-fahrur-rozie-0b136284/',
  canvaUrl: 'https://www.canva.com/design/DAHW13JWJM0/Eou6-TCs8bg6zAEa0i-Aww/edit',
  cvUrl: '/assets/aistudio/CV_Profesional-Dyan_Fahrur_Rozie_316c1557.pdf',
  portfolioPdfUrl: '/assets/aistudio/Portofolio_-_Dyan_Fahrur_Rozie_10e3fbb0.pdf',
  atsCvUrl: '/assets/aistudio/ATS_Dyan_Fahrur_Rozie_7ec0aafe.pdf',
  location: 'Tangerang, Banten · Indonesia',
};

/**
 * Deduplicated list of brands Dyan Fahrur Rozie has worked with across
 * 11+ years in digital agencies (no duplicate client names).
 */
export const BRANDS: BrandItem[] = [
  { id: 'mypertamina', name: 'MyPertamina', sector: 'Energy & App', accent: '#ef4444', monogram: 'MP', domain: 'mypertamina.id', logoSrc: '/assets/aistudio/image_a74a564c.png' },
  { id: 'indomaret', name: 'Indomaret', sector: 'Retail FMCG', accent: '#2563eb', monogram: 'IDM', domain: 'indomaret.co.id', logoSrc: '/assets/aistudio/image_c0e2ba6d.png' },
  { id: 'daihatsu', name: 'Daihatsu', sector: 'Automotive', accent: '#dc2626', monogram: 'DH', domain: 'daihatsu.co.id' },
  { id: 'yamaha', name: 'Yamaha Music', sector: 'Music & Retail', accent: '#7c3aed', monogram: 'YM', domain: 'id.yamaha.com' },
  { id: 'pandora', name: 'Pandora', sector: 'Jewelry CPAS', accent: '#ec4899', monogram: 'PN', domain: 'pandora.net' },
  { id: 'kipling', name: 'Kipling', sector: 'Fashion CPAS', accent: '#f59e0b', monogram: 'KP', domain: 'kipling.com' },
  { id: 'mango', name: 'Mango', sector: 'Fashion CPAS', accent: '#f97316', monogram: 'MG', domain: 'shop.mango.com' },
  { id: 'swarovski', name: 'Swarovski', sector: 'Luxury CPAS', accent: '#38bdf8', monogram: 'SW', domain: 'swarovski.com' },
  { id: 'truereligion', name: 'True Religion', sector: 'Denim CPAS', accent: '#eab308', monogram: 'TR', domain: 'truereligion.com' },
  { id: 'travelogue', name: 'Travelogue', sector: 'Bags & Travel', accent: '#10b981', monogram: 'TV', domain: 'mapclub.com' },
  { id: 'cottonon', name: 'Cotton On', sector: 'Apparel CPAS', accent: '#14b8a6', monogram: 'CO', domain: 'cottonon.com' },
  { id: 'fabercastell', name: 'Faber-Castell', sector: 'Stationery', accent: '#16a34a', monogram: 'FC', domain: 'faber-castell.co.id' },
  { id: 'prodia', name: 'Prodia', sector: 'Healthcare Lab', accent: '#ca8a04', monogram: 'PR', domain: 'prodia.co.id' },
  { id: 'rspi', name: 'Pondok Indah Hospital', sector: 'Healthcare SEO', accent: '#059669', monogram: 'RSPI', domain: 'rspondokindah.co.id' },
  { id: 'tokiomarine', name: 'Tokio Marine', sector: 'Insurance', accent: '#0284c7', monogram: 'TM', domain: 'tokiomarine.com' },
  { id: 'puriorchard', name: 'Puri Orchard', sector: 'Property', accent: '#0ea5e9', monogram: 'PO', domain: 'puriorchard.com', logoSrc: '/assets/aistudio/image_995b1d53.png' },
  { id: 'bakmigm', name: 'Bakmi GM', sector: 'F&B Retail', accent: '#f43f5e', monogram: 'BGM', domain: 'bakmigm.com' },
  { id: 'swatch', name: 'Swatch', sector: 'Watches CPAS', accent: '#e11d48', monogram: 'SC', domain: 'swatch.com' },
  { id: 'twcdental', name: 'TWC Dental Clinic', sector: 'Healthcare SEM', accent: '#0ea5e9', monogram: 'TWC' },
  { id: 'alliancedental', name: 'Alliance Dental Surgery', sector: 'Dental SG Ads', accent: '#0284c7', monogram: 'ADS', domain: 'alliancedentalsurgery.com' },
  { id: 'wellnessdental', name: 'Wellness Dental Studio', sector: 'Dental SG Ads', accent: '#14b8a6', monogram: 'WDS' },
  { id: 'zee', name: 'Zee', sector: 'FMCG Dairy Ads', accent: '#f97316', monogram: 'ZEE', domain: 'kalbenutritionals.com' },
  { id: 'grandairy', name: 'Grandairy', sector: 'FMCG Dairy Ads', accent: '#22c55e', monogram: 'GD' },
  { id: 'hydrococo', name: 'Hydro Coco Active', sector: 'Beverage Ads', accent: '#06b6d4', monogram: 'HC', domain: 'hydrococo.com' },
  { id: 'slasi', name: 'Sla-Si', sector: 'FMCG Beverage Ads', accent: '#8b5cf6', monogram: 'SLS', domain: 'kalbenutritionals.com' },
  { id: 'komixherbal', name: 'Komix Herbal', sector: 'Pharma CPAS', accent: '#10b981', monogram: 'KH' },
  { id: 'femmyfyber', name: 'Femmy Fyber', sector: 'Wellness CPAS', accent: '#ec4899', monogram: 'FF' },
];

export const RESULT_CARDS: ResultCard[] = [
  {
    id: 'kipling-cpas',
    client: 'Kipling',
    channel: 'Shopee CPAS',
    accentColor: 'orange',
    heroMetric: '22.95',
    heroSuffix: '×',
    headline: {
      en: 'Return on ad spend',
      id: 'Return on ad spend',
    },
    metrics: [
      { value: 'Rp349.39M', label: { en: 'Gross sales', id: 'Penjualan kotor' } },
      { value: '89.57×', label: { en: 'Peak ROAS', id: 'Peak ROAS' } },
      { value: 'Rp15.22M', label: { en: 'Ad spend', id: 'Belanja iklan' } },
      { value: 'Meta CPAS', label: { en: 'Platform', id: 'Platform' } },
    ],
    period: 'Nov 2024 – Jul 2025',
    proof: {
      goal: {
        en: 'Scale Shopee marketplace conversions for Kipling using Meta Collaborative Ads (CPAS) while maximizing ROAS.',
        id: 'Meningkatkan konversi marketplace Shopee untuk Kipling menggunakan Meta Collaborative Ads (CPAS) dengan ROAS maksimal.',
      },
      actions: {
        en: [
          'Structured full-funnel CPAS sales campaigns targeting nationwide Indonesian audiences.',
          'Segmented high-intent catalog audiences across View Content, Add to Cart, and Purchase.',
          'Executed 30–90 day dynamic remarketing for cart abandoners and product viewers.',
        ],
        id: [
          'Menyusun kampanye sales CPAS full-funnel dengan targeting seluruh Indonesia.',
          'Segmentasi audiens katalog berintensitas tinggi pada View Content, Add to Cart, dan Purchase.',
          'Menjalankan dynamic remarketing 30–90 hari untuk pengunjung yang belum checkout.',
        ],
      },
      tools: ['Meta Ads Manager', 'Shopee CPAS', 'Catalog Optimization'],
    },
  },
  {
    id: 'pandora-cpas',
    client: 'Pandora',
    channel: 'Zalora CPAS',
    accentColor: 'blue',
    heroMetric: '21.33',
    heroSuffix: '×',
    headline: {
      en: 'Return on ad spend',
      id: 'Return on ad spend',
    },
    metrics: [
      { value: 'Rp208M', label: { en: 'Gross sales', id: 'Penjualan kotor' } },
      { value: '104.71×', label: { en: 'Peak ROAS', id: 'Peak ROAS' } },
      { value: 'Rp9.75M', label: { en: 'Ad spend', id: 'Belanja iklan' } },
      { value: 'Zalora', label: { en: 'Marketplace', id: 'Marketplace' } },
    ],
    period: 'Nov 2024 – Jul 2025',
    proof: {
      goal: {
        en: 'Drive high-ticket jewelry purchases on Zalora through precision Meta Collaborative Ads.',
        id: 'Mendorong pembelian perhiasan bernilai tinggi di Zalora melalui Meta Collaborative Ads yang presisi.',
      },
      actions: {
        en: [
          'Built high-affinity luxury jewelry interest clusters paired with Zalora catalog feeds.',
          'Optimized budget pacing during peak seasonal promos to hit 104.71× peak ROAS.',
          'Continuously rotated product sets based on top-converting SKUs.',
        ],
        id: [
          'Membangun klaster interest perhiasan mewah yang dipadukan dengan feed katalog Zalora.',
          'Mengoptimalkan budget pacing saat promo musiman hingga mencapai peak ROAS 104,71×.',
          'Melakukan rotasi set produk secara berkala berdasarkan SKU dengan konversi tertinggi.',
        ],
      },
      tools: ['Meta Ads Manager', 'Zalora CPAS', 'Looker Studio'],
    },
  },
  {
    id: 'mango-cpas',
    client: 'MAP Mango',
    channel: 'Shopee CPAS',
    accentColor: 'gold',
    heroMetric: '20.88',
    heroSuffix: '×',
    headline: {
      en: 'ROAS with 11.21% CTR',
      id: 'ROAS dengan CTR 11,21%',
    },
    metrics: [
      { value: 'Rp148.17M', label: { en: 'Purchase value', id: 'Nilai pembelian' } },
      { value: 'Rp1.60B', label: { en: 'Add-to-cart value', id: 'Nilai keranjang' } },
      { value: '11.21%', label: { en: 'Link CTR', id: 'CTR tautan' } },
      { value: 'Rp7.10M', label: { en: 'Total spend', id: 'Total belanja' } },
    ],
    period: 'MAP Fashion · CPAS',
    proof: {
      goal: {
        en: 'Deliver strong link clicks and purchase ROAS for MAP Mango seasonal & Ramadhan savings campaigns on Shopee.',
        id: 'Menghasilkan link click tinggi dan ROAS pembelian optimal untuk kampanye promo MAP Mango di Shopee.',
      },
      actions: {
        en: [
          'Launched Meta Collaborative Ads with sales objectives across Indonesia (all ages & genders).',
          'Targeted curated fashion interests & demographics for View Content, Add to Cart, and Purchase.',
          'Applied 30–90 day remarketing for non-purchasing catalog viewers.',
        ],
        id: [
          'Meluncurkan Meta Collaborative Ads dengan objektif sales di seluruh Indonesia.',
          'Menargetkan minat fashion & demografi terkurasi untuk View Content, Add to Cart, dan Purchase.',
          'Menerapkan remarketing 30–90 hari bagi audiens yang sudah melihat produk namun belum membeli.',
        ],
      },
      tools: ['Meta Ads Manager', 'Shopee CPAS', 'Dynamic Retargeting'],
    },
  },
  {
    id: 'mypertamina-yt',
    client: 'MyPertamina',
    channel: 'YouTube Ads',
    accentColor: 'emerald',
    heroMetric: '96',
    heroSuffix: '%',
    headline: {
      en: 'Video view rate · Energi Kebaikan',
      id: 'View rate video · Energi Kebaikan',
    },
    metrics: [
      { value: 'Rp106M', label: { en: 'Total spend', id: 'Total belanja' } },
      { value: 'Rp21', label: { en: 'Cost / view', id: 'Biaya / view' } },
      { value: '5.0M+', label: { en: 'Est. views', id: 'Estimasi views' } },
      { value: 'Instream', label: { en: 'Ad format', id: 'Format iklan' } },
    ],
    period: 'Ramadan – Eid Campaign',
    proof: {
      goal: {
        en: 'Lead a nationwide YouTube awareness campaign for the MyPertamina app during Ramadan to Eid under the "Energi Kebaikan" theme.',
        id: 'Memimpin kampanye awareness YouTube nasional untuk aplikasi MyPertamina selama Ramadan hingga Idulfitri bertema "Energi Kebaikan".',
      },
      actions: {
        en: [
          'Executed YouTube Instream Skippable Ads aligned with Ramadan–Eid storytelling creatives.',
          'Focused on precision audience targeting, media setup, and daily pacing to maximize view rate.',
          'Maintained Rp21 cost per view across Rp106M total media investment.',
        ],
        id: [
          'Mengeksekusi YouTube Instream Skippable Ads yang selaras dengan materi kreatif Ramadan–Idulfitri.',
          'Fokus pada targeting audiens presisi, setup media, dan monitoring harian untuk mengoptimalkan view rate.',
          'Menjaga efisiensi biaya Rp21 per view dari total anggaran Rp106 juta.',
        ],
      },
      tools: ['Google Ads', 'YouTube Instream', 'Looker Studio'],
    },
  },
  {
    id: 'puri-orchard-leads',
    client: 'Puri Orchard',
    channel: 'Meta Lead Ads',
    accentColor: 'purple',
    heroMetric: '5,970',
    headline: {
      en: 'Property leads & 29 units closed',
      id: 'Leads properti & 29 unit terjual',
    },
    metrics: [
      { value: '29 Units', label: { en: 'Closed (@ Rp1B)', id: 'Terjual (@ Rp1M)' } },
      { value: 'Rp25K', label: { en: 'Cost / leadform', id: 'Biaya / leadform' } },
      { value: '0.5%', label: { en: 'Closing conv.', id: 'Konversi closing' } },
      { value: '10 Mos', label: { en: 'Campaign run', id: 'Durasi kampanye' } },
    ],
    period: 'Real Estate · Meta Ads',
    proof: {
      goal: {
        en: 'Generate high-intent apartment buyer leads for Puri Orchard DP 0% campaign on a Rp15M/month budget.',
        id: 'Menghasilkan leads calon pembeli apartemen berkualitas untuk kampanye DP 0% Puri Orchard dengan budget Rp15 juta/bulan.',
      },
      actions: {
        en: [
          'Built Meta Lead Generation form campaigns targeting segmented West Jakarta & Jabodetabek buyers.',
          'Delivered 600 leads/month against a 200-lead monthly target (3× KPI).',
          'Collaborated closely with the property sales team to follow up hot leads and close 29 units.',
        ],
        id: [
          'Membangun kampanye Meta Lead Generation form dengan segmentasi pembeli properti Jakarta Barat & Jabodetabek.',
          'Menghasilkan 600 leads/bulan dari target 200 leads/bulan (3× KPI).',
          'Bekerja sama erat dengan tim sales properti untuk follow-up hot leads hingga closing 29 unit.',
        ],
      },
      tools: ['Meta Ads Manager', 'Lead Generation Forms', 'CRM Alignment'],
    },
  },
  {
    id: 'daihatsu-seo',
    client: 'Daihatsu Indonesia',
    channel: 'Technical SEO',
    accentColor: 'rose',
    heroMetric: '+114',
    heroSuffix: '%',
    headline: {
      en: 'Organic & direct traffic growth',
      id: 'Pertumbuhan trafik organik & langsung',
    },
    metrics: [
      { value: '5.70M', label: { en: 'Total sessions', id: 'Total sesi' } },
      { value: '5.00M', label: { en: 'KPI target', id: 'Target KPI' } },
      { value: 'Vue.js', label: { en: 'Post-revamp fix', id: 'Pemulihan revamp' } },
      { value: '6 Mos', label: { en: 'Recovery sprint', id: 'Durasi pemulihan' } },
    ],
    period: 'Apr 2020 – Mar 2021',
    proof: {
      goal: {
        en: 'Recover and grow Daihatsu.co.id organic traffic after a Vue.js website revamp caused a steep traffic drop, hitting a 5,000,000 session KPI.',
        id: 'Memulihkan dan menumbuhkan trafik organik Daihatsu.co.id setelah revamp ke Vue.js menyebabkan penurunan trafik, dengan target KPI 5.000.000 sesi.',
      },
      actions: {
        en: [
          'Conducted deep technical SEO audits to resolve Vue.js indexing and Core Web Vitals issues.',
          'Executed structured content strategy and high-authority outreach & backlink building.',
          'Surpassed the 5M session target, reaching 5,704,957 sessions (114% KPI achievement).',
        ],
        id: [
          'Melakukan audit SEO teknis mendalam untuk memperbaiki indexing Vue.js dan Core Web Vitals.',
          'Mengeksekusi strategi konten terstruktur serta outreach & link building berkualitas tinggi.',
          'Melampaui target 5 juta sesi hingga mencapai 5.704.957 sesi (pencapaian KPI 114%).',
        ],
      },
      tools: ['Ahrefs', 'SEMrush', 'Google Search Console', 'Google Analytics'],
    },
  },
  {
    id: 'alliance-dental-ads',
    client: 'Alliance Dental Surgery',
    channel: 'Google & Meta Ads',
    accentColor: 'blue',
    heroMetric: '1,328.5',
    headline: {
      en: 'Google conversions at SGD 5.95/conv',
      id: 'Konversi Google dengan biaya SGD 5,95/konv',
    },
    metrics: [
      { value: 'SGD 5.95', label: { en: 'Cost / conv', id: 'Biaya / konv' } },
      { value: '950 Leads', label: { en: 'Meta lifetime', id: 'Leads Meta' } },
      { value: '<$20 CPL', label: { en: 'Meta lead cost', id: 'CPL Meta' } },
      { value: '614K+', label: { en: 'Meta impressions', id: 'Impresi Meta' } },
    ],
    period: 'Singapore · Dental',
    proof: {
      goal: {
        en: 'Grow patient demand for dental implant and orthodontic procedures in Singapore without wasting ad spend on low-intent clicks.',
        id: 'Meningkatkan permintaan pasien untuk layanan implan gigi dan ortodontik di Singapura tanpa membuang anggaran pada klik berniat rendah.',
      },
      actions: {
        en: [
          'Launched dedicated Google Search "New Dental Implants Camp" powered by Maximize Conversions bidding.',
          'Ran Meta on-Facebook lead generation forms segmented by "Dental Implant $1888" and "Orthodontics & Braces".',
          'Delivered 1,328.50 conversions in 1 month on Google plus 950 lifetime Meta leads at under $20 CPL ($18,922.26 total spend).',
        ],
        id: [
          'Meluncurkan Google Search khusus "New Dental Implants Camp" dengan strategi bidding Maximize Conversions.',
          'Menjalankan Meta Lead Generation form tersegmentasi untuk paket "Dental Implant $1888" dan "Orthodontics & Braces".',
          'Menghasilkan 1.328,50 konversi dalam 1 bulan di Google serta 950 leads seumur hidup di Meta dengan CPL di bawah $20 ($18.922,26 total belanja).',
        ],
      },
      tools: ['Google Ads', 'Maximize Conversions', 'Meta Lead Forms'],
    },
  },
  {
    id: 'grandairy-social',
    client: 'Grandairy',
    channel: 'Meta & TikTok Ads',
    accentColor: 'emerald',
    heroMetric: '9.4M',
    headline: {
      en: 'Meta impressions & 4.44M TikTok views',
      id: 'Impresi Meta & 4,44 juta views TikTok',
    },
    metrics: [
      { value: '+47% KPI', label: { en: 'Meta reach beat', id: 'Lampaui KPI Meta' } },
      { value: '2,063', label: { en: 'Meta followers (+106%)', id: 'Followers Meta (+106%)' } },
      { value: '4.44M', label: { en: 'TikTok views (+173%)', id: 'Views TikTok (+173%)' } },
      { value: '3,188', label: { en: 'TikTok followers (+28%)', id: 'Followers TikTok (+28%)' } },
    ],
    period: '12-Month Contract',
    proofImage: '/assets/portfolio/grandairy-canva.png',
    proofCaption: {
      en: 'Meta Ads Manager & TikTok Ads Manager dashboard proof (Aug 2026)',
      id: 'Bukti dashboard Meta Ads Manager & TikTok Ads Manager (Agu 2026)',
    },
    proof: {
      goal: {
        en: 'Maintain continuous full-funnel awareness, engagement, and follower acquisition across Instagram and TikTok over a 12-month FMCG contract.',
        id: 'Menjaga pertumbuhan awareness, engagement, dan akuisisi pengikut secara konsisten di Instagram dan TikTok sepanjang kontrak FMCG 12 bulan.',
      },
      actions: {
        en: [
          'Executed multi-objective Meta Ads spanning awareness, traffic, and engagement optimization.',
          'Scaled TikTok Reach, Video Views, and Follow campaigns in parallel with monthly KPI pacing.',
          'Beat every August KPI target: +47% Meta impressions, +106% Meta followers, +173% TikTok video views, and +28% TikTok followers.',
        ],
        id: [
          'Mengeksekusi Meta Ads multi-objektif mencakup optimasi awareness, traffic, dan engagement.',
          'Mengembangkan kampanye TikTok Reach, Video Views, dan Follow secara paralel mengikuti KPI bulanan.',
          'Melampaui seluruh target KPI Agustus: +47% impresi Meta, +106% pengikut Meta, +173% video views TikTok, dan +28% pengikut TikTok.',
        ],
      },
      tools: ['Meta Ads Manager', 'TikTok Ads Manager', 'Multi-Objective Funnels'],
    },
  },
  {
    id: 'komix-herbal-cpas',
    client: 'Komix Herbal',
    channel: 'Shopee CPAS',
    accentColor: 'orange',
    heroMetric: '2.57',
    heroSuffix: '×',
    headline: {
      en: 'Blended ROAS (5.11× top creative)',
      id: 'ROAS gabungan (5,11× kreatif terbaik)',
    },
    metrics: [
      { value: 'Rp17.96M', label: { en: 'Purchase value', id: 'Nilai pembelian' } },
      { value: '210', label: { en: 'Shopee orders', id: 'Pesanan Shopee' } },
      { value: '5.11×', label: { en: 'Best creative ROAS', id: 'ROAS kreatif terbaik' } },
      { value: 'Rp7.00M', label: { en: 'Ad spend', id: 'Belanja iklan' } },
    ],
    period: 'Potek Dance Fest · 1 Mo',
    proofImage: '/assets/portfolio/komix-herbal-canva.png',
    proofCaption: {
      en: 'Meta Ads Shopee CPAS dashboard & winning creative assets',
      id: 'Dashboard Meta Ads Shopee CPAS & materi kreatif pemenang',
    },
    proof: {
      goal: {
        en: 'Beat a 2.00× ROAS benchmark for the Komix Herbal Potek Rp109K Shopee bundle campaign (with free Grand Final POTEK Dance Fest 2026 ticket).',
        id: 'Melampaui target ROAS 2,00× untuk kampanye bundling Shopee Komix Herbal Potek Rp109 ribu (berhadiah tiket Grand Final POTEK Dance Fest 2026).',
      },
      actions: {
        en: [
          'Built a two-layer audience funnel combining broad cold interests with Add-to-Cart remarketing (age 21–45, Yogyakarta).',
          'Ran multi-creative A/B testing where the top-performing bundle creative reached 5.11× ROAS.',
          'Converted Rp7M ad spend into 210 Shopee purchases worth Rp17.96M (2.57× blended ROAS).',
        ],
        id: [
          'Membangun funnel audiens dua lapis yang menggabungkan broad cold interest dengan remarketing Add-to-Cart (usia 21–45, Yogyakarta).',
          'Menjalankan A/B testing multi-kreatif dengan performa kreatif terbaik mencapai ROAS 5,11×.',
          'Mengubah anggaran iklan Rp7 juta menjadi 210 pembelian Shopee senilai Rp17,96 juta (ROAS gabungan 2,57×).',
        ],
      },
      tools: ['Meta Ads Manager', 'Shopee CPAS', 'Creative A/B Testing'],
    },
  },
];

export const ABILITIES: AbilityItem[] = [
  {
    number: '01',
    title: { en: 'Performance strategy', id: 'Strategi performa' },
    description: {
      en: 'Full-funnel media planning, audience architecture, and budget pacing tied strictly to ROAS, CPA, CPL, and CVR.',
      id: 'Perencanaan media full-funnel, arsitektur audiens, dan pengaturan anggaran yang berorientasi pada ROAS, CPA, CPL, dan CVR.',
    },
  },
  {
    number: '02',
    title: { en: 'Paid social & CPAS', id: 'Paid social & CPAS' },
    description: {
      en: 'Meta Ads, TikTok Ads, and Collaborative Ads (Shopee & Zalora CPAS) with dynamic catalog retargeting and A/B testing.',
      id: 'Meta Ads, TikTok Ads, dan Collaborative Ads (Shopee & Zalora CPAS) dengan dynamic catalog retargeting serta A/B testing.',
    },
  },
  {
    number: '03',
    title: { en: 'Google Ads & YouTube', id: 'Google Ads & YouTube' },
    description: {
      en: 'Search (SEM), Google Display Network (GDN), YouTube Instream awareness, and App Install (UAC) campaigns.',
      id: 'Kampanye Google Search (SEM), Display Network (GDN), YouTube Instream awareness, dan App Install (UAC).',
    },
  },
  {
    number: '04',
    title: { en: 'Technical & content SEO', id: 'SEO teknis & konten' },
    description: {
      en: 'Website audits, Core Web Vitals recovery, keyword research, white-hat link building, and competitor intelligence.',
      id: 'Audit website, pemulihan Core Web Vitals, riset kata kunci, white-hat link building, dan analisis kompetitor.',
    },
  },
  {
    number: '05',
    title: { en: 'Analytics & tracking', id: 'Analitik & tracking' },
    description: {
      en: 'Google Analytics 4, Google Tag Manager, Meta Pixel & Conversions API, Search Console, and Looker Studio reporting.',
      id: 'Google Analytics 4, Google Tag Manager, Meta Pixel & Conversions API, Search Console, serta laporan Looker Studio.',
    },
  },
  {
    number: '06',
    title: { en: 'Lead gen & team leadership', id: 'Lead gen & kepemimpinan tim' },
    description: {
      en: 'High-ticket lead funnels (property, automotive, healthcare, B2B) and mentoring ad specialists to beat KPI benchmarks.',
      id: 'Funnel lead bernilai tinggi (properti, otomotif, kesehatan, B2B) serta memimpin tim spesialis iklan melampaui target KPI.',
    },
  },
];

/**
 * Deduplicated Selected Work archive — each client appears once per distinct
 * showcase without duplicating identical client case studies.
 */
export const WORK_ITEMS: WorkItem[] = [
  {
    id: 'work-travelogue',
    client: 'MAP Travelogue',
    channel: 'Zalora CPAS',
    category: 'cpas',
    badge: 'CPAS',
    accentColor: 'emerald',
    title: {
      en: '15.15× ROAS on Zalora CPAS',
      id: 'ROAS 15,15× di Zalora CPAS',
    },
    summary: {
      en: 'Full-funnel Meta Collaborative Ads for Travelogue bags & backpacks across Ramadhan and End of Season sales.',
      id: 'Meta Collaborative Ads full-funnel untuk tas & ransel Travelogue pada promo Ramadhan dan End of Season.',
    },
    highlight: 'ROAS 15.15× · Rp175.87M purchase value',
    goal: {
      en: 'Maximize link clicks and purchase ROAS for MAP Travelogue on Zalora.',
      id: 'Memaksimalkan link click dan ROAS pembelian untuk MAP Travelogue di Zalora.',
    },
    actions: {
      en: [
        'Setup Meta Collaborative Ads with sales objective targeting all Indonesia.',
        'Curated interest & demographic segments for View Content, Add to Cart, and Purchase.',
        'Ran 30–90 day remarketing for non-purchasing cart and product viewers.',
      ],
      id: [
        'Setup Meta Collaborative Ads dengan objektif sales ke seluruh Indonesia.',
        'Kurasi segmen interest & demografi untuk View Content, Add to Cart, dan Purchase.',
        'Menjalankan remarketing 30–90 hari untuk pengunjung produk dan keranjang.',
      ],
    },
    results: [
      'Total Spent: Rp11,610,631',
      'Purchase Value: Rp175,867,400',
      'ROAS: 15.15× | CTR: 2.93%',
      'Add to Cart Value: Rp2,101,177,000',
    ],
    tools: ['Meta Ads', 'Zalora CPAS'],
  },
  {
    id: 'work-mango',
    client: 'MAP Mango',
    channel: 'Shopee CPAS',
    category: 'cpas',
    badge: 'CPAS',
    accentColor: 'orange',
    title: {
      en: '20.88× ROAS & 11.21% CTR',
      id: 'ROAS 20,88× & CTR 11,21%',
    },
    summary: {
      en: 'High-efficiency Shopee CPAS campaigns for MAP Mango seasonal savings up to 80% off.',
      id: 'Kampanye Shopee CPAS berefisiensi tinggi untuk promo musiman MAP Mango diskon hingga 80%.',
    },
    highlight: 'ROAS 20.88× · Rp148.17M sales',
    goal: {
      en: 'Drive high-volume Shopee purchases and strong CTR for MAP Mango.',
      id: 'Mendorong volume pembelian Shopee dan CTR tinggi untuk MAP Mango.',
    },
    actions: {
      en: [
        'Built nationwide Meta Collaborative Ads sales campaigns.',
        'Optimized dynamic product catalog ads for Ramadhan & November Savings.',
        'Retargeted 30–90 day View Content and Add to Cart audiences.',
      ],
      id: [
        'Membangun kampanye sales Meta Collaborative Ads berskala nasional.',
        'Mengoptimalkan iklan katalog dinamis untuk promo Ramadhan & November Savings.',
        'Retargeting audiens View Content dan Add to Cart 30–90 hari.',
      ],
    },
    results: [
      'Total Spent: Rp7,097,169',
      'Purchase Value: Rp148,170,967',
      'ROAS: 20.88× | CTR: 11.21%',
      'Add to Cart Value: Rp1,601,140,156',
    ],
    tools: ['Meta Ads', 'Shopee CPAS'],
  },
  {
    id: 'work-truereligion',
    client: 'MAP True Religion',
    channel: 'Zalora CPAS',
    category: 'cpas',
    badge: 'CPAS',
    accentColor: 'gold',
    title: {
      en: 'Denim catalog sales on Zalora',
      id: 'Penjualan katalog denim di Zalora',
    },
    summary: {
      en: 'Mid-Season and End of Season Sale CPAS campaigns for premium denim brand True Religion.',
      id: 'Kampanye CPAS Mid-Season dan End of Season Sale untuk merek denim premium True Religion.',
    },
    highlight: 'ROAS 4.46× · Rp202.6M add-to-cart',
    goal: {
      en: 'Increase Zalora link clicks and purchase ROAS for MAP True Religion.',
      id: 'Meningkatkan link click Zalora dan ROAS pembelian untuk MAP True Religion.',
    },
    actions: {
      en: [
        'Launched Meta Collaborative Ads with sales objective across Indonesia.',
        'Segmented fashion & denim affinity audiences for catalog conversion.',
        'Implemented 30–90 day remarketing for cart abandoners.',
      ],
      id: [
        'Meluncurkan Meta Collaborative Ads dengan objektif sales di seluruh Indonesia.',
        'Segmentasi audiens minat fashion & denim untuk konversi katalog.',
        'Menerapkan remarketing 30–90 hari untuk pengguna yang meninggalkan keranjang.',
      ],
    },
    results: [
      'Total Spent: Rp2,912,218',
      'Purchase Value: Rp12,993,000',
      'ROAS: 4.46× | CTR: 1.60%',
      'Add to Cart Value: Rp202,622,000',
    ],
    tools: ['Meta Ads', 'Zalora CPAS'],
  },
  {
    id: 'work-indomaret',
    client: 'Indomaret',
    channel: 'Meta & Google Ads',
    category: 'paid-media',
    badge: 'PAID MEDIA',
    accentColor: 'blue',
    title: {
      en: 'Rp860M nationwide retail campaigns',
      id: 'Kampanye ritel nasional Rp860 juta',
    },
    summary: {
      en: 'Multi-campaign awareness & traffic across Kin Yoghurt, Christmas Gift, and Tukar Point on Meta & GDN.',
      id: 'Kampanye awareness & trafik multi-tema (Kin Yoghurt, Christmas Gift, Tukar Point) di Meta & GDN.',
    },
    highlight: 'GDN Rp165/click · Meta Rp0.9/reach',
    goal: {
      en: 'Maximize nationwide reach and cost-efficient website clicks for Indomaret seasonal & FMCG campaigns.',
      id: 'Memaksimalkan jangkauan nasional dan klik website yang hemat biaya untuk kampanye musiman & FMCG Indomaret.',
    },
    actions: {
      en: [
        'Managed Rp860M total digital budget across Meta Reach & Frequency, Meta Click-to-Web, GDN, and YouTube.',
        'Executed nationwide targeting across all demographics for Kin Yoghurt, Christmas Gift, and Tukar Point.',
        'Delivered 11.1M+ impressions on Christmas Gift and 7.17M+ impressions on Kin Yoghurt.',
      ],
      id: [
        'Mengelola total anggaran digital Rp860 juta di Meta Reach & Frequency, Click-to-Web, GDN, dan YouTube.',
        'Menjalankan targeting nasional untuk kampanye Kin Yoghurt, Christmas Gift, dan Tukar Point.',
        'Menghasilkan 11,1 juta+ impresi pada Christmas Gift dan 7,17 juta+ impresi pada Kin Yoghurt.',
      ],
    },
    results: [
      'GDN Cost/Click: Rp165 – Rp307',
      'Meta Reach & Frequency: Rp0.9 – Rp2 / reach',
      'YouTube CPR: Rp26 / view',
      'Total Budget Managed: Rp860 Million',
    ],
    tools: ['Meta Ads', 'Google Display Network', 'YouTube Ads'],
  },
  {
    id: 'work-mypertamina',
    client: 'MyPertamina',
    channel: 'YouTube Ads',
    category: 'paid-media',
    badge: 'YOUTUBE',
    accentColor: 'rose',
    title: {
      en: 'Ramadan–Eid "Energi Kebaikan"',
      id: 'Ramadan–Idulfitri "Energi Kebaikan"',
    },
    summary: {
      en: 'High-retention YouTube Instream Skippable awareness campaign for the MyPertamina app.',
      id: 'Kampanye awareness YouTube Instream Skippable berretensi tinggi untuk aplikasi MyPertamina.',
    },
    highlight: '96% View Rate · Rp21/view · Rp106M spend',
    goal: {
      en: 'Drive brand sentiment and app awareness during Ramadan to Eid across Indonesia.',
      id: 'Mendorong sentimen merek dan awareness aplikasi selama Ramadan hingga Idulfitri di Indonesia.',
    },
    actions: {
      en: [
        'Deployed YouTube Instream Skippable Ads aligned with "Energi Kebaikan" video creatives.',
        'Optimized audience segments, frequency caps, and bid strategy for view rate.',
      ],
      id: [
        'Menjalankan YouTube Instream Skippable Ads selaras dengan materi video "Energi Kebaikan".',
        'Mengoptimalkan segmen audiens, frequency cap, dan strategi bidding untuk view rate.',
      ],
    },
    results: [
      'Total Spend: Rp106M',
      'Cost per View: Rp21',
      'View Rate: 96%',
    ],
    tools: ['Google Ads', 'YouTube Ads'],
  },
  {
    id: 'work-yamaha',
    client: 'Yamaha Music ID',
    channel: 'Meta Ads & SEO',
    category: 'seo',
    badge: 'SEO + ADS',
    accentColor: 'purple',
    title: {
      en: '+52,128% organic traffic & low-CPL leads',
      id: 'Trafik organik +52.128% & leads CPL rendah',
    },
    summary: {
      en: 'Scaled organic sessions from 197 to 102,694 while running Meta Lead Ads for musical instruments & events.',
      id: 'Meningkatkan sesi organik dari 197 ke 102.694 sekaligus menjalankan Meta Lead Ads untuk instrumen & acara musik.',
    },
    highlight: '197 → 102,694 sessions · CPL Rp15K–35K',
    goal: {
      en: 'Grow organic search visibility for Yamaha Music Indonesia and acquire event/instrument leads under Rp50K CPL.',
      id: 'Menumbuhkan visibilitas pencarian organik Yamaha Music Indonesia dan menghasilkan leads di bawah Rp50 ribu.',
    },
    actions: {
      en: [
        'Led full SEO audits, content strategy, and outreach to grow organic sessions by 52,128%.',
        'Ran Meta Lead Generation campaigns (Rp10M/month per theme) for PSR-SX series & Akustikan Jaman Now.',
      ],
      id: [
        'Memimpin audit SEO, strategi konten, dan outreach hingga sesi organik tumbuh 52.128%.',
        'Menjalankan kampanye Meta Lead Generation (Rp10 juta/bulan per tema) untuk seri PSR-SX & Akustikan Jaman Now.',
      ],
    },
    results: [
      'Organic Sessions: 197 → 102,694 (+52,128%)',
      'Meta Leadform CPL: Rp15,000 – Rp35,000 (KPI max Rp50,000)',
      'IG-CPL Event Campaign: Rp8,000',
    ],
    tools: ['Meta Ads', 'Ahrefs', 'SEMrush', 'Google Search Console'],
  },
  {
    id: 'work-antawis',
    client: 'Antawis.id',
    channel: 'Meta Ads',
    category: 'cpas',
    badge: 'E-COMMERCE',
    accentColor: 'emerald',
    title: {
      en: '+30% ROAS & dynamic cart recovery',
      id: '+30% ROAS & pemulihan keranjang dinamis',
    },
    summary: {
      en: 'Turned around underperforming paid social for a local e-commerce platform via creative A/B testing & retargeting.',
      id: 'Membalikkan performa paid social e-commerce lokal melalui A/B testing kreatif dan retargeting dinamis.',
    },
    highlight: '+30% ROAS · +20% CTR · +15% Conversions',
    goal: {
      en: 'Enhance brand visibility and e-commerce conversions using structured Meta Ads strategies.',
      id: 'Meningkatkan visibilitas merek dan konversi e-commerce menggunakan strategi Meta Ads terstruktur.',
    },
    actions: {
      en: [
        'Orchestrated segmented Facebook & Instagram campaigns boosting engagement by 25–30%.',
        'Implemented systematic A/B testing across visuals, copy, and CTAs (+20% CTR).',
        'Deployed dynamic retargeting for cart abandoners (+15% conversions).',
      ],
      id: [
        'Menyusun kampanye Facebook & Instagram tersegmentasi yang meningkatkan engagement 25–30%.',
        'Menerapkan A/B testing sistematis pada visual, copy, dan CTA (+20% CTR).',
        'Menerapkan dynamic retargeting untuk pengguna yang meninggalkan keranjang (+15% konversi).',
      ],
    },
    results: [
      'ROAS Improvement: +30%',
      'Ad Engagement: +30% via carousel ads',
      'Website Traffic: +25%',
      'CTR Lift: +20% | Conversion Lift: +15%',
    ],
    tools: ['Meta Ads Manager', 'A/B Testing', 'Dynamic Retargeting'],
  },
  {
    id: 'work-prodia',
    client: 'Prodia',
    channel: 'Google & YouTube Ads',
    category: 'paid-media',
    badge: 'MULTI-CHANNEL',
    accentColor: 'gold',
    title: {
      en: 'Full-funnel Google SEM, GDN, YouTube & UAC',
      id: 'Google SEM, GDN, YouTube & UAC full-funnel',
    },
    summary: {
      en: 'Multi-channel healthcare performance campaigns driving app installs, clicks, and video reach at low CPR.',
      id: 'Kampanye performa kesehatan multi-kanal yang mendorong instalasi aplikasi, klik, dan jangkauan video berbiaya rendah.',
    },
    highlight: 'SEM Rp800 · GDN Rp654 · UAC Rp900/install',
    goal: {
      en: 'Acquire healthcare lab bookings and mobile app installs efficiently across Google inventory.',
      id: 'Mengakuisisi pemesanan lab kesehatan dan instalasi aplikasi secara efisien di ekosistem Google.',
    },
    actions: {
      en: [
        'Structured dedicated Google Search, Display, YouTube, and Universal App Campaigns (UAC).',
        'Continuously refined keyword match types and creative placements to lower CPR.',
      ],
      id: [
        'Menyusun kampanye khusus Google Search, Display, YouTube, dan Universal App Campaigns (UAC).',
        'Mengoptimalkan tipe pencocokan kata kunci dan penempatan kreatif untuk menekan CPR.',
      ],
    },
    results: [
      'SEM: Rp800 / result',
      'GDN: Rp654 / result',
      'YouTube Ads: Rp20 / view',
      'UAC App Install: Rp900 / install',
    ],
    tools: ['Google Ads', 'YouTube Ads', 'UAC'],
  },
  {
    id: 'work-rspi',
    client: 'Pondok Indah Hospital',
    channel: 'Healthcare SEO',
    category: 'seo',
    badge: 'SEO #1',
    accentColor: 'emerald',
    title: {
      en: 'Page 1 Google rankings for hospital keywords',
      id: 'Peringkat halaman 1 Google kata kunci rumah sakit',
    },
    summary: {
      en: 'Secured #1 ranking for "Rumah Sakit Terbaik" and top-6 positions for competitive Jakarta hospital queries.',
      id: 'Meraih peringkat #1 untuk "Rumah Sakit Terbaik" dan posisi top-6 untuk kata kunci rumah sakit Jakarta.',
    },
    highlight: '#1 Rumah Sakit Terbaik · #3 Rumah Sakit Jakarta',
    goal: {
      en: 'Rank rspondokindah.co.id on Page 1 of Google for high-intent healthcare search terms.',
      id: 'Membawa rspondokindah.co.id ke halaman 1 Google untuk kata kunci pencarian layanan kesehatan utama.',
    },
    actions: {
      en: [
        'Executed technical website audit and on-page medical content optimization.',
        'Built authoritative healthcare backlinks through white-hat outreach.',
      ],
      id: [
        'Melakukan audit teknis website dan optimasi konten medis on-page.',
        'Membangun backlink kesehatan berotoritas melalui outreach white-hat.',
      ],
    },
    results: [
      '"Rumah Sakit Terbaik" → Position #1',
      '"Rumah Sakit Jakarta" → Position #3',
      '"Hospital Jakarta" → Position #6',
    ],
    tools: ['Ahrefs', 'SEMrush', 'Google Search Console'],
  },
  {
    id: 'work-fabercastell',
    client: 'Faber-Castell',
    channel: 'Shopee CPAS',
    category: 'cpas',
    badge: 'CPAS',
    accentColor: 'blue',
    title: {
      en: '3× ROAS & -20% CPC on Shopee CPAS',
      id: 'ROAS 3× & -20% CPC di Shopee CPAS',
    },
    summary: {
      en: 'Optimized collaborative marketplace campaigns for stationery products, cutting click costs while scaling sales.',
      id: 'Mengoptimalkan kampanye kolaboratif marketplace untuk produk alat tulis, menekan biaya klik sambil meningkatkan penjualan.',
    },
    highlight: '3× ROAS · -20% CPC',
    goal: {
      en: 'Improve return on ad spend and lower cost-per-click for Faber-Castell Shopee Official Store.',
      id: 'Meningkatkan ROAS dan menurunkan cost-per-click untuk Faber-Castell Shopee Official Store.',
    },
    actions: {
      en: [
        'Restructured product catalog sets and audience exclusions.',
        'Tested creative hooks for back-to-school and art supply buyers.',
      ],
      id: [
        'Merestrukturisasi set katalog produk dan eksklusi audiens.',
        'Menguji variasi kreatif untuk pembeli perlengkapan sekolah dan seni.',
      ],
    },
    results: ['3× ROAS on Shopee CPAS', '20% reduction in CPC'],
    tools: ['Meta Ads', 'Shopee CPAS'],
  },
  {
    id: 'work-tokiomarine',
    client: 'Tokio Marine Life',
    channel: 'Google & Meta Ads',
    category: 'paid-media',
    badge: 'INSURANCE',
    accentColor: 'blue',
    title: {
      en: '5% lead conv. rate & 1.5M impressions',
      id: 'Konversi leads 5% & 1,5 juta impresi',
    },
    summary: {
      en: 'Combined Google Search lead capture with Meta awareness for Tokio Marine Life Insurance.',
      id: 'Menggabungkan akuisisi leads Google Search dengan awareness Meta untuk Tokio Marine Life Insurance.',
    },
    highlight: '5% Lead CVR · 1.5M Impressions · +40% Engagement',
    goal: {
      en: 'Escalate qualified insurance inquiries while expanding brand awareness.',
      id: 'Meningkatkan permintaan informasi asuransi berkualitas sekaligus memperluas brand awareness.',
    },
    actions: {
      en: [
        'Managed Google Search campaigns achieving Rp3,000 CPC and 5% lead conversion rate.',
        'Ran Meta Ads awareness generating 1.5M impressions at Rp1,200 CPR (+40% engagement).',
      ],
      id: [
        'Mengelola kampanye Google Search dengan CPC Rp3.000 dan tingkat konversi leads 5%.',
        'Menjalankan awareness Meta Ads dengan 1,5 juta impresi pada CPR Rp1.200 (+40% engagement).',
      ],
    },
    results: [
      'Google Ads: Rp3,000 CPC | 5% Lead Conversion Rate',
      'Meta Ads: 1.5M Impressions | Rp1,200 CPR | +40% Engagement',
    ],
    tools: ['Google Ads', 'Meta Ads'],
  },
  {
    id: 'work-edwin-imae',
    client: "Edwin's Gallery & Imae Shabu",
    channel: 'Local & Niche SEO',
    category: 'seo',
    badge: 'SEO TOP 5',
    accentColor: 'purple',
    title: {
      en: 'Top-5 Google rankings for art & F&B niches',
      id: 'Peringkat Top-5 Google untuk niche seni & kuliner',
    },
    summary: {
      en: 'Page-1 keyword breakthroughs for Jakarta contemporary art gallery and Japanese shabu-shabu dining.',
      id: 'Pencapaian halaman 1 Google untuk galeri seni kontemporer Jakarta dan restoran shabu-shabu Jepang.',
    },
    highlight: '#2 Japanese Shabu Shabu · #4 Contemporary Art Gallery',
    goal: {
      en: 'Capture high-intent local search traffic in Jakarta for niche hospitality and art brands.',
      id: 'Menangkap trafik pencarian lokal berintensitas tinggi di Jakarta untuk merek kuliner dan seni.',
    },
    actions: {
      en: [
        'Performed technical site audits, review/content strategies, and local outreach.',
        'Optimized target landing pages for commercial Jakarta keywords.',
      ],
      id: [
        'Melakukan audit situs teknis, strategi konten/ulasan, dan outreach lokal.',
        'Mengoptimalkan halaman tujuan untuk kata kunci komersial Jakarta.',
      ],
    },
    results: [
      'Imae Shabu: #2 "Japanese shabu shabu di Jakarta" · #3 "Restoran shabu shabu Jepang di Jakarta"',
      "Edwin's Gallery: #4 \"Contemporary Art Gallery\" · #5 \"Kinetic Art\"",
    ],
    tools: ['Ahrefs', 'SEMrush', 'WordPress', 'Google Search Console'],
  },
  {
    id: 'work-twc-dental',
    client: 'TWC Dental Clinic',
    channel: 'Google Ads',
    category: 'paid-media',
    badge: 'GOOGLE ADS',
    accentColor: 'blue',
    title: {
      en: '337 conversions across Search & Brand',
      id: '337 konversi di kampanye Search & Brand',
    },
    summary: {
      en: 'Managed 11 months of Singapore dental Search & Brand campaigns using Maximize Conversions while protecting rank share.',
      id: 'Mengelola kampanye Google Search & Brand klinik gigi Singapura selama 11 bulan dengan Maximize Conversions sambil menjaga impression share.',
    },
    highlight: '8,037 clicks · 337 conv · SGD 34.78/conv Brand',
    goal: {
      en: 'Capture high-intent dental appointments in Singapore while minimizing impression share lost to ad rank (67.98% Search / 44.91% Brand).',
      id: 'Menangkap janji temu klinik gigi berintensitas tinggi di Singapura sembari menekan hilangnya impression share akibat peringkat iklan.',
    },
    actions: {
      en: [
        'Separated high-intent Broad Search and Brand Defense campaigns under Maximize Conversions.',
        'Continuously tuned optimization score, keyword bids, and conversion rate across 11 months.',
      ],
      id: [
        'Memisahkan kampanye Broad Search berintensitas tinggi dan Brand Defense dengan bidding Maximize Conversions.',
        'Mengoptimalkan optimization score, bid kata kunci, dan conversion rate secara berkala selama 11 bulan.',
      ],
    },
    results: [
      'Clicks: 8,037 | Impressions: 166,143',
      'Total Conversions: 337 (11 Months)',
      'Blended Spend: SGD 14,418.08',
      'CPA: SGD 34.78/conv (Brand) vs SGD 46.97/conv (Search)',
    ],
    tools: ['Google Ads', 'Maximize Conversions', 'Search & Brand SEM'],
  },
  {
    id: 'work-alliance-dental',
    client: 'Alliance Dental Surgery',
    channel: 'Google Ads & Meta Ads',
    category: 'paid-media',
    badge: 'SG DENTAL',
    accentColor: 'emerald',
    title: {
      en: '1,328.5 Google conv & 950 Meta implant leads',
      id: '1.328,5 konversi Google & 950 leads Meta implan',
    },
    summary: {
      en: 'Scaled Singapore dental implant demand via Google Maximize Conversions and segmented Meta instant lead forms.',
      id: 'Meningkatkan permintaan implan gigi di Singapura melalui Google Maximize Conversions dan formulir lead instan Meta yang tersegmentasi.',
    },
    highlight: '1,328.5 conv at SGD 5.95 · 950 Meta leads (<$20 CPL)',
    goal: {
      en: 'Scale qualified dental implant and braces inquiries without wasting spend on low-intent clicks.',
      id: 'Meningkatkan inquiry pasien implan gigi dan behel berkualitas tanpa pemborosan anggaran iklan.',
    },
    actions: {
      en: [
        'Ran dedicated Google Search "New Dental Implants Camp" under Maximize Conversions.',
        'Built Meta on-Facebook lead forms for "Dental Implant $1888" and "Orthodontics & Braces".',
      ],
      id: [
        'Menjalankan kampanye Google Search khusus "New Dental Implants Camp" dengan Maximize Conversions.',
        'Membangun formulir lead on-Facebook untuk segmen "Dental Implant $1888" dan "Orthodontics & Braces".',
      ],
    },
    results: [
      'Google Ads (1 Month): 1,328.50 conversions at SGD 5.95/conv',
      'Meta Ads (Lifetime): 950 leads at <$20 CPL',
      'Meta Spend: $18,922.26 | Impressions: 614,060',
    ],
    tools: ['Google Ads', 'Meta Lead Forms', 'Singapore Market'],
  },
  {
    id: 'work-wellness-dental',
    client: 'Wellness Dental Studio',
    channel: 'Google Ads & Meta Ads',
    category: 'paid-media',
    badge: 'SG DENTAL',
    accentColor: 'purple',
    title: {
      en: '109 Google conv & 186 Meta leads in 1 mo',
      id: '109 konversi Google & 186 leads Meta dalam 1 bln',
    },
    summary: {
      en: 'Multi-service Singapore dental lead generation across WhatsApp and lead forms with $5.43 promo CPL.',
      id: 'Akuisisi pasien klinik gigi Singapura multi-layanan melalui WhatsApp dan lead form dengan CPL promo $5,43.',
    },
    highlight: 'SGD 15.25 Google CPA · $5.43/lead Meta $70 Promo',
    goal: {
      en: 'Generate consistent inquiries across Full Mouth Rehabilitation, Implants, and Screening while cutting inefficient spend.',
      id: 'Menghasilkan inquiry pasien yang stabil di berbagai layanan klinik gigi sembari menjaga CPA tetap rendah.',
    },
    actions: {
      en: [
        'Managed 3 months of Google Search (Maximize Conversions) paired with 9 segmented Meta campaigns.',
        'Reallocated budget away from underperforming Teeth Whitening & Braces Student packages toward the $70 Special Access Promo.',
      ],
      id: [
        'Mengelola Google Search selama 3 bulan (Maximize Conversions) bersama 9 kampanye Meta tersegmentasi.',
        'Mengalihkan anggaran dari paket yang kurang efisien ke $70 Special Access Promo melalui WhatsApp dan lead forms.',
      ],
    },
    results: [
      'Google Ads (3 Months): 109 conversions at SGD 15.25/conv',
      'Meta Ads (1 Month): 186 patient leads from $2,560.31 spend',
      'Top Meta Offer ($70 Special Access Promo): $5.43 / result',
    ],
    tools: ['Google Ads', 'Meta Ads Manager', 'WhatsApp & Lead Forms'],
  },
  {
    id: 'work-zee',
    client: 'Zee',
    channel: 'Meta Ads & TikTok Ads',
    category: 'paid-media',
    badge: 'SOCIAL ADS',
    accentColor: 'orange',
    title: {
      en: '5.31M Meta impressions & 3.13M TikTok views',
      id: '5,31 juta impresi Meta & 3,13 juta views TikTok',
    },
    summary: {
      en: '12-month paid social contract scaling Instagram reach and TikTok video views + follower growth well past KPI.',
      id: 'Kontrak paid social 12 bulan untuk memperluas jangkauan Instagram serta views dan pertumbuhan pengikut TikTok melampaui KPI.',
    },
    highlight: 'Meta 145% KPI · TikTok 220% Views · 2,574 Follows',
    goal: {
      en: 'Increase Instagram and TikTok brand visibility while delivering sustained monthly follower growth over a 1-year contract.',
      id: 'Meningkatkan visibilitas merek di Instagram dan TikTok beserta pertumbuhan pengikut bulanan selama kontrak 1 tahun.',
    },
    actions: {
      en: [
        'Structured separate Meta Awareness, Traffic, and Engagement campaigns.',
        'Executed parallel TikTok Reach and Follow campaigns optimized against monthly KPIs.',
      ],
      id: [
        'Menyusun kampanye Meta Awareness, Traffic, dan Engagement secara terpisah.',
        'Menjalankan kampanye TikTok Reach dan Follow secara paralel sesuai target KPI bulanan.',
      ],
    },
    results: [
      'Meta Impressions (June 2026): 5.31M (145% of target)',
      'TikTok Video Views: 3.13M (220% of target)',
      'TikTok Paid Follows: 2,574 (129% of target)',
    ],
    tools: ['Meta Ads Manager', 'TikTok Ads Manager'],
  },
  {
    id: 'work-grandairy',
    client: 'Grandairy',
    channel: 'Meta Ads & TikTok Ads',
    category: 'paid-media',
    badge: 'SOCIAL ADS',
    accentColor: 'emerald',
    title: {
      en: '9.4M Meta impressions & 4.44M TikTok views',
      id: '9,4 juta impresi Meta & 4,44 juta views TikTok',
    },
    summary: {
      en: 'Year-long dual-platform FMCG dairy growth engine hitting +47% to +173% above August KPI benchmarks.',
      id: 'Strategi pertumbuhan paid media dua platform selama setahun untuk merek susu FMCG dengan capaian +47% hingga +173% di atas KPI.',
    },
    highlight: 'Meta 9.4M (+47%) · TikTok 4.44M (+173%) · 5,251 Follows',
    proofImage: '/assets/portfolio/grandairy-canva.png',
    proofCaption: {
      en: 'Meta Ads Manager & TikTok Ads Manager dashboard proof (Aug 2026)',
      id: 'Bukti dashboard Meta Ads Manager & TikTok Ads Manager (Agu 2026)',
    },
    goal: {
      en: 'Sustain efficient cross-platform awareness, views, and follower acquisition throughout a 12-month agency retainer.',
      id: 'Menjaga efisiensi awareness, views, dan akuisisi pengikut lintas platform sepanjang kontrak agensi 12 bulan.',
    },
    actions: {
      en: [
        'Deployed multi-objective Meta campaigns (awareness, traffic, engagement).',
        'Managed TikTok reach, video view, and follower acquisition campaigns in sync with monthly targets.',
      ],
      id: [
        'Menjalankan kampanye Meta multi-objektif (awareness, traffic, engagement).',
        'Mengelola kampanye TikTok reach, video views, dan akuisisi followers selaras dengan target bulanan.',
      ],
    },
    results: [
      'Meta Impressions (August): 9.4M (+47% vs KPI)',
      'Meta Followers: 2,063 (+106% vs KPI)',
      'TikTok Video Views: 4.44M (+173% vs KPI)',
      'TikTok Followers: 3,188 (+28% vs KPI)',
    ],
    tools: ['Meta Ads Manager', 'TikTok Ads Manager'],
  },
  {
    id: 'work-hydro-coco',
    client: 'Hydro Coco Active',
    channel: 'Meta Ads',
    category: 'paid-media',
    badge: 'AWARENESS',
    accentColor: 'blue',
    title: {
      en: '1.04M impressions (174.5% of KPI) at Rp1,433 CPM',
      id: '1,04 juta impresi (174,5% KPI) pada CPM Rp1.433',
    },
    summary: {
      en: '5-month Meta Awareness optimization surpassing the 600K monthly impression target by +447K.',
      id: 'Optimasi Meta Awareness selama 5 bulan yang melampaui target 600 ribu impresi bulanan hingga +447 ribu impresi.',
    },
    highlight: '1,047,033 Impressions · 174.5% KPI · Rp1,433 CPM',
    goal: {
      en: 'Surpass the 600,000 monthly impression KPI for Hydro Coco Active at ultra-efficient CPM.',
      id: 'Melampaui target 600.000 impresi bulanan untuk Hydro Coco Active dengan CPM yang sangat efisien.',
    },
    actions: {
      en: [
        'Optimized Meta Awareness delivery across audience reach, clicks, and frequency pacing.',
        'Monitored CPM efficiency daily across the 5-month contract.',
      ],
      id: [
        'Mengoptimalkan distribusi Meta Awareness pada jangkauan audiens, klik, dan pengaturan frekuensi.',
        'Memantau efisiensi CPM setiap hari sepanjang kontrak 5 bulan.',
      ],
    },
    results: [
      'Dec 2025 Impressions: 1,047,033 (174.5% of 600K KPI)',
      'Volume Above Target: +447,033 impressions',
      'CPM: Rp1,433',
    ],
    tools: ['Meta Ads Manager', 'Awareness Optimization'],
  },
  {
    id: 'work-slasi',
    client: 'Sla-Si',
    channel: 'Meta Ads & TikTok Ads',
    category: 'paid-media',
    badge: 'SOCIAL ADS',
    accentColor: 'purple',
    title: {
      en: 'Beat Meta & TikTok awareness + follower KPIs',
      id: 'Lampaui KPI awareness & followers Meta & TikTok',
    },
    summary: {
      en: '12-month paid media execution beating monthly benchmarks across 3.66M Meta impressions and TikTok views/follows.',
      id: 'Eksekusi paid media 12 bulan yang melampaui benchmark bulanan untuk impresi Meta serta views dan followers TikTok.',
    },
    highlight: '5.31M Meta Impr (145%) · 3.13M TikTok Views (220%)',
    goal: {
      en: 'Exceed monthly KPIs of 3.66M Meta impressions, 300 Meta follows, 1.425M TikTok views, and 2,000 TikTok follows.',
      id: 'Melampaui KPI bulanan 3,66 juta impresi Meta, 300 follow Meta, 1,425 juta views TikTok, dan 2.000 follow TikTok.',
    },
    actions: {
      en: [
        'Ran segmented Meta Awareness, Traffic, and Engagement funnels alongside TikTok Reach & Follow campaigns.',
        'Rebalanced daily budget across high-efficiency placements to overshoot every KPI tier.',
      ],
      id: [
        'Menjalankan funnel Meta Awareness, Traffic, dan Engagement bersama kampanye TikTok Reach & Follow.',
        'Menyeimbangkan anggaran harian ke placement berefisiensi tinggi hingga melampaui seluruh target KPI.',
      ],
    },
    results: [
      'Meta Impressions (June 2026): 5.31M (145% of 3.66M target)',
      'TikTok Video Views: 3.13M (220% of 1.425M target)',
      'TikTok Paid Follows: 2,574 (129% of 2,000 target)',
    ],
    tools: ['Meta Ads Manager', 'TikTok Ads Manager'],
  },
  {
    id: 'work-komix-herbal',
    client: 'Komix Herbal',
    channel: 'Shopee CPAS',
    category: 'cpas',
    badge: 'CPAS',
    accentColor: 'emerald',
    title: {
      en: '2.57× ROAS & 210 orders on Potek bundle',
      id: 'ROAS 2,57× & 210 pesanan bundling Potek',
    },
    summary: {
      en: 'Shopee CPAS campaign pairing broad cold interest & ATC remarketing (age 21–45, Yogyakarta) with creative A/B testing.',
      id: 'Kampanye Shopee CPAS memadukan audiens broad cold interest & remarketing ATC (usia 21–45, Yogyakarta) dengan A/B testing kreatif.',
    },
    highlight: '2.57× ROAS (5.11× top creative) · Rp17.96M sales',
    proofImage: '/assets/portfolio/komix-herbal-canva.png',
    proofCaption: {
      en: 'Meta Ads Shopee CPAS dashboard & winning creative assets',
      id: 'Dashboard Meta Ads Shopee CPAS & materi kreatif pemenang',
    },
    goal: {
      en: 'Beat a 2.00× ROAS target for the Rp109K Komix Herbal Potek Shopee bundle (plus free POTEK Dance Fest 2026 ticket).',
      id: 'Melampaui target ROAS 2,00× untuk paket bundling Shopee Komix Herbal Potek Rp109 ribu (bonus tiket POTEK Dance Fest 2026).',
    },
    actions: {
      en: [
        'Built two-layer audience targeting: broad cold interests + Add-to-Cart remarketing (age 21–45 in Yogyakarta).',
        'Executed multi-creative A/B testing, scaling the winning ad creative to 5.11× ROAS.',
      ],
      id: [
        'Membangun targeting dua lapis: broad cold interest + remarketing Add-to-Cart (usia 21–45 di Yogyakarta).',
        'Menjalankan A/B testing multi-kreatif dengan kreatif terbaik mencapai ROAS 5,11×.',
      ],
    },
    results: [
      'Spend: Rp7,000,000 -> Purchase Value: Rp17,960,000',
      'Purchases: 210 orders | Blended ROAS: 2.57× (target 2.00×)',
      'Top Creative ROAS: 5.11×',
    ],
    tools: ['Meta Ads Manager', 'Shopee CPAS', 'Creative A/B Testing'],
  },
  {
    id: 'work-femmy-fyber',
    client: 'Femmy Fyber',
    channel: 'Shopee CPAS',
    category: 'cpas',
    badge: 'CPAS',
    accentColor: 'rose',
    title: {
      en: '2,110 clicks (211% KPI) & 1.93× ROAS',
      id: '2.110 klik (211% KPI) & ROAS 1,93×',
    },
    summary: {
      en: 'Double Date August 2025 Shopee CPAS sprint maximizing traffic efficiency and marketplace sales on a Rp5M budget.',
      id: 'Kampanye Double Date Agustus 2025 Shopee CPAS yang memaksimalkan efisiensi trafik dan penjualan pada anggaran Rp5 juta.',
    },
    highlight: '2,110 Link Clicks (211% KPI) · 1.93× ROAS',
    goal: {
      en: 'Maximize Shopee traffic and Double Date sales efficiency within a tight Rp5M monthly budget.',
      id: 'Memaksimalkan trafik Shopee dan efisiensi penjualan Double Date dengan anggaran terbatas Rp5 juta.',
    },
    actions: {
      en: [
        'Focused Shopee CPAS budget on high-CTR placements and responsive audience segments.',
        'Doubled the 1,000 link-click KPI during the August 2025 Double Date promo.',
      ],
      id: [
        'Memfokuskan anggaran Shopee CPAS pada placement ber-CTR tinggi dan audiens responsif.',
        'Melipatgandakan target 1.000 link click selama promo Double Date Agustus 2025.',
      ],
    },
    results: [
      'Link Clicks: 2,110 (211% of 1,000 KPI)',
      'Ad Spend: Rp5,000,000 -> Purchase Value: Rp9,630,000',
      'ROAS: 1.93×',
    ],
    tools: ['Meta Ads Manager', 'Shopee CPAS'],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    number: '1',
    period: 'Jul 2025 – Des 2026',
    type: { en: 'Full-time · Agency', id: 'Penuh waktu · Agensi' },
    company: 'PT Hexatama Sejahtera',
    role: 'Media Optimizer Executive',
    bullets: {
      en: [
        'Manage Meta and TikTok Ads across the entire funnel, from brand awareness to conversion.',
        'Optimize media performance using clear KPIs (CPA, ROAS, CVR) and actionable data insights.',
        'Consistently improve efficiency through structured A/B testing, budget optimization, and audience development.',
      ],
      id: [
        'Mengelola Meta dan TikTok Ads di seluruh funnel, mulai dari brand awareness hingga konversi.',
        'Mengoptimalkan performa media berbasis KPI (CPA, ROAS, CVR) dan insight data yang terukur.',
        'Meningkatkan efisiensi secara konsisten melalui A/B testing, optimasi anggaran, dan pengembangan audiens.',
      ],
    },
    tags: ['Meta Ads', 'TikTok Ads', 'CPA / ROAS', 'Full-Funnel'],
  },
  {
    number: '2',
    period: 'Nov 2024 – Jul 2025',
    type: { en: 'Full-time · West Jakarta', id: 'Penuh waktu · Jakarta Barat' },
    company: 'PT Anugrah Media Karyatama (Endeecom)',
    role: 'Digital Optimizer Lead',
    bullets: {
      en: [
        'Led a team of ad specialists executing full-funnel paid media strategies across Google, Meta, TikTok, and LinkedIn.',
        'Delivered standout Zalora & Shopee CPAS results: Pandora (21.33× ROAS, Rp208M sales), Kipling (22.95× ROAS, Rp349.39M sales), Mango (21.25× ROAS, Rp148.17M sales).',
        'Managed MyPertamina Ramadan–Eid YouTube campaign (Rp106M spend, Rp21/view, 96% view rate) and Muqa Clinic WA Message Ads (Rp25K/msg).',
      ],
      id: [
        'Memimpin tim spesialis iklan dalam mengeksekusi strategi paid media full-funnel di Google, Meta, TikTok, dan LinkedIn.',
        'Menghasilkan performa unggulan Zalora & Shopee CPAS: Pandora (ROAS 21,33×, penjualan Rp208M), Kipling (ROAS 22,95×, penjualan Rp349,39M), Mango (ROAS 21,25×).',
        'Mengelola kampanye YouTube MyPertamina Ramadan–Idulfitri (belanja Rp106M, Rp21/view, view rate 96%) dan Muqa Clinic WA Ads.',
      ],
    },
    tags: ['Team Lead', 'Shopee & Zalora CPAS', 'YouTube Ads', 'GTM & Events'],
  },
  {
    number: '3',
    period: 'Jun 2024 – Sep 2024',
    type: { en: 'Full-time · Jakarta', id: 'Penuh waktu · Jakarta' },
    company: 'PT Sribu Digital Kreatif',
    role: 'Lead Ads Specialist',
    bullets: {
      en: [
        'Supervised a team of ad specialists managing B2B & B2C client portfolios across Google Ads and Meta Ads.',
        'Boosted online sales +25% for Bakmi GM, refined ROAS +55% for Cikarang Gerbang Solution, and cut CPL -40% for Precious Contractor.',
        'Increased CTR +50% for Dolarindo, lowered CPC -30% for Servvo, and grew B2B leads +35% for Cendana Egg Tray.',
      ],
      id: [
        'Memimpin tim spesialis iklan yang mengelola portofolio klien B2B & B2C di Google Ads dan Meta Ads.',
        'Meningkatkan penjualan online +25% untuk Bakmi GM, ROAS +55% untuk Cikarang Gerbang Solution, dan menurunkan CPL -40% untuk Precious Contractor.',
        'Menaikkan CTR +50% untuk Dolarindo, menekan CPC -30% untuk Servvo, dan meningkatkan B2B leads +35% untuk Cendana Egg Tray.',
      ],
    },
    tags: ['Lead Ads', 'Google Ads', 'Meta Ads', 'B2B & B2C'],
  },
  {
    number: '4',
    period: 'Aug 2023 – Jan 2024',
    type: { en: 'Remote · Singapore', id: 'Remote · Singapura' },
    company: 'Launch Media Labs',
    role: 'Performance Marketing Specialist',
    bullets: {
      en: [
        'Developed and scaled data-driven paid campaigns across Google Ads and Facebook Ads for Singaporean clients.',
        'Amplified dental clinic appointment bookings by 30% via Google Ads while reducing cost-per-conversion by 15%.',
        'Refined ROAS by 20% on Facebook Message Campaigns, driving a 25% increase in qualified inquiries.',
      ],
      id: [
        'Mengembangkan kampanye berbayar berbasis data di Google Ads dan Facebook Ads untuk klien Singapura.',
        'Meningkatkan pemesanan janji temu klinik gigi sebesar 30% melalui Google Ads dengan penurunan biaya per konversi 15%.',
        'Meningkatkan ROAS sebesar 20% pada kampanye Facebook Message dengan kenaikan inquiry 25%.',
      ],
    },
    tags: ['Google Ads', 'Meta Ads', 'A/B Testing', 'Singapore Market'],
  },
  {
    number: '5',
    period: 'Jun 2022 – May 2023',
    type: { en: 'Full-time · Jakarta', id: 'Penuh waktu · Jakarta' },
    company: 'PT Web Architect Technology (WEBARQ)',
    role: 'Digital Marketing Specialist',
    bullets: {
      en: [
        'Managed Indomaret digital campaigns with Rp860M total budget (GDN CPR Rp500, YouTube CPR Rp26).',
        'Handled Prodia multi-channel campaigns (SEM Rp800, GDN Rp654, YouTube Rp20, UAC Rp900/install).',
        'Achieved 3× ROAS and -20% CPC on Shopee CPAS for Faber-Castell.',
      ],
      id: [
        'Mengelola kampanye digital Indomaret dengan total anggaran Rp860 juta (GDN CPR Rp500, YouTube CPR Rp26).',
        'Menangani kampanye multi-kanal Prodia (SEM Rp800, GDN Rp654, YouTube Rp20, UAC Rp900/install).',
        'Mencapai ROAS 3× dan penurunan CPC 20% pada Shopee CPAS untuk Faber-Castell.',
      ],
    },
    tags: ['Indomaret', 'Prodia', 'Faber-Castell', 'Multi-Channel'],
  },
  {
    number: '6',
    period: '2019 – May 2022',
    type: { en: 'Full-time · Jakarta', id: 'Penuh waktu · Jakarta' },
    company: 'PT Neo Media Solusi (Neo Digital)',
    role: 'Section Head of SEO',
    bullets: {
      en: [
        'Led SEO team across technical audits, keyword research, on-page/off-page optimization, and link building.',
        'Grew Yamaha Music ID organic traffic by 52,128% (197 → 102,694 sessions) through audits, content, and outreach.',
        'Recovered Daihatsu Indonesia traffic post-Vue.js revamp, hitting 5.70M sessions (+114% KPI achievement).',
      ],
      id: [
        'Memimpin tim SEO untuk audit teknis, riset kata kunci, optimasi on-page/off-page, dan link building.',
        'Menumbuhkan trafik organik Yamaha Music ID sebesar 52.128% (197 → 102.694 sesi) melalui audit, konten, dan outreach.',
        'Memulihkan trafik Daihatsu Indonesia pasca-revamp Vue.js hingga mencapai 5,70 juta sesi (pencapaian KPI 114%).',
      ],
    },
    tags: ['Head of SEO', 'Technical Audit', 'Daihatsu', 'Yamaha Music'],
  },
  {
    number: '7',
    period: 'Jun 2015 – 2019',
    type: { en: 'Full-time · Jakarta', id: 'Penuh waktu · Jakarta' },
    company: 'PT Neo Media Solusi (Neo Digital)',
    role: 'Digital Ads Specialist',
    bullets: {
      en: [
        'Delivered 5,970 leads and 29 closed apartment units (@ Rp1B) for Puri Orchard via Meta Lead Ads.',
        'Managed Daihatsu Google Ads (+20% leads) and Meta Ads (2M+ video views, Rp500 CPR) plus Tokio Marine Life.',
        'Scaled Shopee CPAS for Nourishskin Ultimate (5× ROAS) and RDL (4× ROAS).',
      ],
      id: [
        'Menghasilkan 5.970 leads dan 29 unit terjual (@ Rp1M) untuk Puri Orchard melalui Meta Lead Ads.',
        'Mengelola Google Ads Daihatsu (+20% leads) dan Meta Ads (2 juta+ views, CPR Rp500) serta Tokio Marine Life.',
        'Mengembangkan Shopee CPAS untuk Nourishskin Ultimate (ROAS 5×) dan RDL (ROAS 4×).',
      ],
    },
    tags: ['Lead Generation', 'Google Ads', 'Meta Ads', 'Shopee CPAS'],
  },
  {
    number: '8',
    period: 'Jun 2014 – Jun 2015',
    type: { en: 'Full-time · Jakarta', id: 'Penuh waktu · Jakarta' },
    company: 'PT Aivon Mediatama (Batavianet)',
    role: 'Google AdWords Strategist & SEO Staff',
    bullets: {
      en: [
        'Secured Page-1 Google rankings for Pondok Indah Hospital (#1 "Rumah Sakit Terbaik"), Imae Shabu (#2), and Edwin\'s Gallery (#4).',
        'Transitioned to Google AdWords Strategist managing search campaigns for retainer clients.',
      ],
      id: [
        'Meraih peringkat halaman 1 Google untuk RS Pondok Indah (#1 "Rumah Sakit Terbaik"), Imae Shabu (#2), dan Edwin\'s Gallery (#4).',
        'Beralih peran menjadi Google AdWords Strategist yang mengelola kampanye search untuk klien retainer.',
      ],
    },
    tags: ['SEO', 'Google AdWords', 'Healthcare', 'Hospitality'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    period: '2016 – 2022 · Universitas Mercubuana',
    accent: 'orange',
    title: 'Sarjana Manajemen (S.M.)',
    subtitle: 'Fakultas Ekonomi dan Bisnis',
    detail: {
      en: 'Faculty of Economics and Business, GPA 3.34 / 4.00. Concentration in Business Management.',
      id: 'Fakultas Ekonomi dan Bisnis, IPK 3.34 / 4.00. Konsentrasi manajemen bisnis.',
    },
  },
  {
    period: 'Feb 2023 · Issued by Google',
    accent: 'blue',
    title: 'Google Analytics Individual Qualification',
    subtitle: 'Certification',
    detail: {
      en: 'Certified in digital analytics implementation, funnel attribution, audience segmentation, and conversion tracking.',
      id: 'Tersertifikasi dalam implementasi analitik digital, atribusi funnel, segmentasi audiens, dan pelacakan konversi.',
    },
  },
  {
    period: 'Feb 2023 · Issued by Google',
    accent: 'gold',
    title: 'Google Ads — Measurement Certification',
    subtitle: 'Certification',
    detail: {
      en: 'Certified in measuring and optimizing Google Ads performance across Search, Display, YouTube, and App campaigns.',
      id: 'Tersertifikasi dalam mengukur dan mengoptimalkan performa Google Ads di kanal Search, Display, YouTube, dan App.',
    },
  },
  {
    period: '2012 – 2014 · SMK Telkom Sandhy Putra Malang',
    accent: 'emerald',
    title: 'Computer Network Engineering',
    subtitle: 'Vocational High School',
    detail: {
      en: 'Technical foundation in networking and web systems, supporting advanced Technical SEO and tracking setups.',
      id: 'Fondasi teknis jaringan dan sistem web yang mendukung audit Technical SEO serta setup tracking lanjutan.',
    },
  },
];

export const SKILLS_LIST = [
  'Meta Ads',
  'Google Ads',
  'TikTok Ads',
  'Shopee & Zalora CPAS',
  'Technical SEO',
  'GA4 & GTM',
  'SEMrush & Ahrefs',
  'Looker Studio',
];

export const BRAND_PREVIEW_LIMIT = 8;

export function getVisibleBrands(
  brands: BrandItem[],
  expanded: boolean,
  limit = BRAND_PREVIEW_LIMIT
): BrandItem[] {
  if (expanded || brands.length <= limit) return brands;
  return brands.slice(0, limit);
}

export function filterWorkItems(items: WorkItem[], category: WorkCategory): WorkItem[] {
  if (category === 'all') return items;
  return items.filter((item) => item.category === category);
}

export function getWorkCategoryCounts(items: WorkItem[]): Record<WorkCategory, number> {
  return {
    all: items.length,
    cpas: items.filter((i) => i.category === 'cpas').length,
    'paid-media': items.filter((i) => i.category === 'paid-media').length,
    seo: items.filter((i) => i.category === 'seo').length,
  };
}

export function splitFeaturedWorkItems(items: WorkItem[]): {
  featured: WorkItem[];
  standard: WorkItem[];
} {
  return {
    featured: items.filter((item) => Boolean(item.proofImage)),
    standard: items.filter((item) => !item.proofImage),
  };
}

export const UI_COPY: Record<
  Lang,
  {
    nav: { cv: string; about: string; results: string; work: string; experience: string; contact: string; collab: string };
    hero: {
      status: string;
      titleStart: string;
      titleHighlight: string;
      bio: string;
      ctaCv: string;
      ctaWork: string;
      ctaWa: string;
      cardAbility: string;
      cardDesc: string;
      kpi1Label: string;
      kpi1Desc: string;
      kpi2Label: string;
      kpi2Desc: string;
      kpi3Label: string;
      kpi3Desc: string;
      kpi4Label: string;
      kpi4Desc: string;
    };
    brandsTitle: string;
    brands: {
      totalLabel: string;
      showMore: string;
      showLess: string;
      backToListTop: string;
    };
    about: {
      kicker: string;
      title: string;
      subtitle: string;
      lead1: string;
      leadHighlight: string;
      lead2: string;
      p1: string;
      p2: string;
      eduTitle: string;
    };
    results: {
      kicker: string;
      title: string;
      subtitle: string;
      viewProof: string;
      slideProofBadge: string;
      zoomHint: string;
      footnote: string;
    };
    skills: {
      kicker: string;
      title: string;
      subtitle: string;
    };
    work: {
      kicker: string;
      title: string;
      subtitle: string;
      featuredLabel: string;
      featuredHint: string;
      inspectCase: string;
      tabs: Record<WorkCategory, string>;
      showMore: string;
      showLess: string;
    };
    experience: {
      kicker: string;
      title: string;
      subtitle: string;
    };
    contact: {
      kicker: string;
      title: string;
      subtitle: string;
      playerBadge: string;
      ctaWa: string;
      ctaEmail: string;
      ctaCanva: string;
    };
    footer: {
      backToTop: string;
      floatingCollab: string;
    };
  }
> = {
  en: {
    nav: {
      cv: 'CV',
      about: 'About',
      results: 'Results',
      work: 'Work',
      experience: 'Experience',
      contact: 'Contact',
      collab: "Let's collaborate",
    },
    hero: {
      status: 'Open for full-time & contract work',
      titleStart: 'Performance marketing that turns ad spend into ',
      titleHighlight: 'measurable growth.',
      bio: "I'm Dyan Fahrur Rozie, a digital marketer with 11+ years of agency experience across Meta Ads, Google Ads, TikTok Ads, Shopee & Zalora CPAS, and Technical SEO. I build data-driven funnels that lower cost per result and scale revenue.",
      ctaCv: 'View my CV',
      ctaWork: 'View my work',
      ctaWa: 'Chat on WhatsApp',
      cardAbility: 'Performance Mastery',
      cardDesc: 'Full-funnel paid media & SEO strategy across Meta, Google, TikTok, Shopee & Zalora CPAS.',
      kpi1Label: 'Experience',
      kpi1Desc: 'years in digital agencies & performance marketing',
      kpi2Label: 'Peak ROAS',
      kpi2Desc: 'highest peak ROAS achieved (Pandora CPAS)',
      kpi3Label: 'Ad Spend',
      kpi3Desc: 'largest single-client budget managed (Indomaret)',
      kpi4Label: 'SEO Growth',
      kpi4Desc: 'organic & direct traffic lift (Daihatsu Indonesia)',
    },
    brandsTitle: "Brands I've worked with",
    brands: {
      totalLabel: 'Total Brands',
      showMore: 'Show more brands',
      showLess: 'Show less',
      backToListTop: 'Back to top of list',
    },
    about: {
      kicker: 'Player profile',
      title: 'The marketer behind the data',
      subtitle: 'Analytical thinking, multi-platform paid media, and technical SEO in one specialist.',
      lead1: 'A results-oriented marketer who ',
      leadHighlight: 'drives traffic, lowers cost per result',
      lead2: ' and makes every rupiah of ad budget work harder.',
      p1: 'Since June 2014, I have worked across 7 digital agencies in Jakarta and Singapore — starting from Technical SEO and Google AdWords, then scaling into Digital Optimizer Lead for multi-channel paid media.',
      p2: 'I specialize in Meta & TikTok Ads, Shopee & Zalora Collaborative Ads (CPAS), Google Search/GDN/YouTube, and White-Hat SEO — aligning media plans with real business KPIs like ROAS, CPA, CPL, and CVR.',
      eduTitle: 'Education & certification',
    },
    results: {
      kicker: 'Power levels',
      title: 'Results that moved the needle',
      subtitle: 'Verified campaign metrics from agency dashboards. Click "View proof" for the full breakdown.',
      viewProof: 'View proof →',
      slideProofBadge: 'Slide proof',
      zoomHint: 'Click screenshot to zoom',
      footnote: 'Figures reflect actual campaign performance reported in Meta Ads Manager, Google Ads, TikTok Ads, and Google Analytics.',
    },
    skills: {
      kicker: 'Abilities',
      title: 'What I bring to your team',
      subtitle: 'A practical toolkit for campaigns that need sharp strategy and steady daily execution.',
    },
    work: {
      kicker: 'Battle archive',
      title: 'Selected work',
      subtitle: 'Deduplicated client case studies across CPAS, Paid Media, and SEO. Click any card for details.',
      featuredLabel: 'Featured portfolio samples · Dashboard screenshots',
      featuredHint: 'Click screenshot to inspect full-size',
      inspectCase: 'Inspect case study →',
      tabs: {
        all: 'All',
        cpas: 'CPAS & E-Commerce',
        'paid-media': 'Paid Media',
        seo: 'SEO & Organic',
      },
      showMore: 'Show more',
      showLess: 'Show less',
    },
    experience: {
      kicker: 'Battle record',
      title: 'Experience',
      subtitle: '11+ years of agency leadership and hands-on performance marketing, most recent first.',
    },
    contact: {
      kicker: 'Gate open',
      title: "Let's create something extraordinary together.",
      subtitle: "Have a product to scale or a brand to grow? Share your goal and budget, and I'll come back with a data-driven plan.",
      playerBadge: 'Player 1 · Ready to collab',
      ctaWa: 'Chat on WhatsApp',
      ctaEmail: 'Send email',
      ctaCanva: 'Canva deck',
    },
    footer: {
      backToTop: 'Back to top',
      floatingCollab: "Let's collab!",
    },
  },
  id: {
    nav: {
      cv: 'CV',
      about: 'Tentang',
      results: 'Hasil',
      work: 'Portofolio',
      experience: 'Pengalaman',
      contact: 'Kontak',
      collab: 'Ayo kolaborasi',
    },
    hero: {
      status: 'Terbuka untuk kerja penuh waktu & kontrak',
      titleStart: 'Performance marketing yang mengubah budget iklan menjadi ',
      titleHighlight: 'pertumbuhan terukur.',
      bio: 'Saya Dyan Fahrur Rozie, digital marketer dengan 11+ tahun pengalaman di agensi digital untuk Meta Ads, Google Ads, TikTok Ads, Shopee & Zalora CPAS, serta Technical SEO. Fokus membangun funnel berbasis data dengan biaya per hasil yang efisien.',
      ctaCv: 'Lihat CV saya',
      ctaWork: 'Lihat portofolio',
      ctaWa: 'Chat via WhatsApp',
      cardAbility: 'Performance Mastery',
      cardDesc: 'Strategi paid media full-funnel & SEO di Meta, Google, TikTok, Shopee & Zalora CPAS.',
      kpi1Label: 'Pengalaman',
      kpi1Desc: 'tahun di agensi digital & performance marketing',
      kpi2Label: 'Peak ROAS',
      kpi2Desc: 'peak ROAS tertinggi yang dicapai (Pandora CPAS)',
      kpi3Label: 'Budget Iklan',
      kpi3Desc: 'anggaran terbesar per klien (Indomaret)',
      kpi4Label: 'Trafik SEO',
      kpi4Desc: 'kenaikan trafik organik & langsung (Daihatsu)',
    },
    brandsTitle: 'Brand yang pernah saya tangani',
    brands: {
      totalLabel: 'Total Brand',
      showMore: 'Lihat selengkapnya',
      showLess: 'Tampilkan lebih sedikit',
      backToListTop: 'Ke atas daftar brand',
    },
    about: {
      kicker: 'Profil pemain',
      title: 'Marketer di balik data',
      subtitle: 'Pemikiran analitis, paid media multi-platform, dan technical SEO dalam satu spesialis.',
      lead1: 'Marketer berorientasi hasil yang ',
      leadHighlight: 'mendorong trafik, menekan biaya per hasil',
      lead2: ' dan membuat setiap rupiah anggaran iklan bekerja lebih maksimal.',
      p1: 'Sejak Juni 2014, saya telah berkarier di 7 agensi digital di Jakarta dan Singapura — dimulai dari Technical SEO dan Google AdWords, hingga memimpin tim sebagai Digital Optimizer Lead.',
      p2: 'Saya berfokus pada Meta & TikTok Ads, Shopee & Zalora Collaborative Ads (CPAS), Google Search/GDN/YouTube, dan White-Hat SEO — menyelaraskan media plan dengan KPI bisnis nyata seperti ROAS, CPA, CPL, dan CVR.',
      eduTitle: 'Pendidikan & sertifikasi',
    },
    results: {
      kicker: 'Level kekuatan',
      title: 'Hasil yang berdampak nyata',
      subtitle: 'Metrik kampanye terverifikasi dari dashboard agensi. Klik "Lihat detail" untuk rincian lengkap.',
      viewProof: 'Lihat detail →',
      slideProofBadge: 'Bukti slide',
      zoomHint: 'Klik gambar untuk perbesar',
      footnote: 'Angka mencerminkan performa aktual yang tercatat di Meta Ads Manager, Google Ads, TikTok Ads, dan Google Analytics.',
    },
    skills: {
      kicker: 'Kemampuan',
      title: 'Nilai yang saya bawa ke tim Anda',
      subtitle: 'Perangkat praktis untuk kampanye yang membutuhkan strategi tajam dan eksekusi harian yang konsisten.',
    },
    work: {
      kicker: 'Arsip kampanye',
      title: 'Karya pilihan',
      subtitle: 'Studi kasus klien tanpa duplikasi di CPAS, Paid Media, dan SEO. Klik kartu untuk melihat detail.',
      featuredLabel: 'Sampel portofolio pilihan · Bukti screenshot dashboard',
      featuredHint: 'Klik gambar untuk melihat ukuran penuh',
      inspectCase: 'Lihat studi kasus →',
      tabs: {
        all: 'Semua',
        cpas: 'CPAS & E-Commerce',
        'paid-media': 'Paid Media',
        seo: 'SEO & Organik',
      },
      showMore: 'Tampilkan lebih banyak',
      showLess: 'Tampilkan lebih sedikit',
    },
    experience: {
      kicker: 'Rekam jejak',
      title: 'Pengalaman',
      subtitle: '11+ tahun kepemimpinan agensi dan eksekusi performance marketing, diurutkan dari terbaru.',
    },
    contact: {
      kicker: 'Gerbang terbuka',
      title: 'Mari ciptakan sesuatu yang luar biasa bersama.',
      subtitle: 'Punya produk untuk diskalakan atau brand yang ingin tumbuh? Sampaikan target dan anggaran Anda, saya akan siapkan strateginya.',
      playerBadge: 'Player 1 · Siap kolaborasi',
      ctaWa: 'Chat via WhatsApp',
      ctaEmail: 'Kirim email',
      ctaCanva: 'Lihat Canva',
    },
    footer: {
      backToTop: 'Kembali ke atas',
      floatingCollab: 'Ayo kolaborasi!',
    },
  },
};
