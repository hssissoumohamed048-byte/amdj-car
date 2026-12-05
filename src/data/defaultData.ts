import type {
  AgencySettings,
  CarItem,
  FaqItem,
  GalleryImageOption,
  RentalTermItem,
} from '../types/rental';

export const OFFICIAL_LOGO_PATH =
  '/assets/aistudio/13573f22-626a-48ba-9d70-c6fa9e32e3f5_bd761365.jpg';

export const PROMO_BANNER_PATH =
  '/assets/aistudio/1df40f73-a7e9-4da2-aae8-add20a897c31_9aba63d1.jpg';

export const REAL_GALLERY_IMAGES: GalleryImageOption[] = [
  {
    url: '/assets/aistudio/Gemini_Generated_Image_gj7ymwgj7ymwgj7y_438db545.jpg',
    label: 'Renault Clio 2026 (White - Night Koutoubia)',
  },
  {
    url: '/assets/aistudio/Gemini_Generated_Image_9y61oj9y61oj9y61_1a1f4bae.jpg',
    label: 'Renault Clio 2026 (White - Evening Avenue)',
  },
  {
    url: '/assets/aistudio/Gemini_Generated_Image_ku174mku174mku17_b52a400d.jpg',
    label: 'Renault Clio 2026 (Metallic Grey - Night LED)',
  },
  {
    url: '/assets/aistudio/Renault_sous_les_lumi_res_du_d_sert_09d669c6.png',
    label: 'Renault Clio 2026 (Metallic Grey - Night Kasbah)',
  },
  {
    url: '/assets/aistudio/Gemini_Generated_Image_nk9qaank9qaank9q_cce63e27.jpg',
    label: 'Renault Clio 2026 (Metallic Grey - Twilight Palms)',
  },
  {
    url: '/assets/aistudio/Gemini_Generated_Image_e99k8pe99k8pe99k_63878b04.jpg',
    label: 'Renault Clio 2026 (Metallic Grey - Palm Avenue)',
  },
  {
    url: '/assets/aistudio/Dacia_Duster_devant_remparts_marocains_0a13f880.png',
    label: 'Dacia Duster 2026 (Metallic Grey - Ramparts)',
  },
  {
    url: '/assets/aistudio/Gemini_Generated_Image_y0quohy0quohy0qu_19f2e6c0.jpg',
    label: 'Kia Sportage (Black SUV - Night Koutoubia)',
  },
  {
    url: '/assets/aistudio/SUV_noir_sous_les_lumi_res_de_la_ville_f2eb476f.png',
    label: 'Dacia Jogger 7-Seater (Black - Night Square)',
  },
  {
    url: '/assets/aistudio/Gemini_Generated_Image_kjudf5kjudf5kjud_5901a3d1.jpg',
    label: 'Citroen C3 (Beige/Black - Night Koutoubia)',
  },
  {
    url: '/assets/aistudio/Gemini_Generated_Image_apgjlwapgjlwapgj_13af34d0.jpg',
    label: 'Peugeot 208 2026 (Silver - Night Koutoubia)',
  },
  {
    url: '/assets/aistudio/Berline_grise_sur_une_place_marocaine_nocturne_a7a64f4f.png',
    label: 'Dacia Sandero Streetway (Grey - Night Square)',
  },
  {
    url: '/assets/aistudio/Gemini_Generated_Image_huf2c0huf2c0huf2_254551cd.jpg',
    label: 'Dacia Sandero / Logan (Grey - Kasbah Dusk)',
  },
  {
    url: '/assets/aistudio/Gemini_Generated_Image_mj6odmmj6odmmj6o_196171dd.jpg',
    label: 'Dacia Logan (Black Front - Night Koutoubia)',
  },
  {
    url: '/assets/aistudio/Berline_noire_brillante_devant_un_kasbah_illumin__b76fdbde.png',
    label: 'Dacia Logan (Black Profile - Night Kasbah)',
  },
  {
    url: '/assets/aistudio/Berline_grise_dans_la_m_dina_illumin_e_809c9d16.png',
    label: 'Dacia Logan (Grey Profile - Night Kasbah)',
  },
  {
    url: '/assets/aistudio/Citadine_blanche_sous_les_palmiers_illumin_s_8388db4d.png',
    label: 'Kia Picanto (White - Night Palms)',
  },
  {
    url: PROMO_BANNER_PATH,
    label: 'AMDJ CAR Official Banner (Ouarzazate & Marrakech)',
  },
  {
    url: OFFICIAL_LOGO_PATH,
    label: 'AMDJ CAR Official Logo',
  },
];

export const DEFAULT_CARS: CarItem[] = [
  {
    id: 'renault-clio-2026-white',
    name: 'Renault Clio 5',
    modelYear: '2026',
    category: 'economy',
    pricePerDay: 300,
    transmission: 'manual',
    fuel: 'diesel',
    seats: 5,
    airConditioned: true,
    images: [
      '/assets/aistudio/Gemini_Generated_Image_gj7ymwgj7ymwgj7y_438db545.jpg',
    ],
    badge: {
      ar: 'موديل 2026',
      fr: 'Modèle 2026',
      en: '2026 Model',
    },
    description: {
      ar: 'سيارة اقتصادية أنيقة ومجهزة بالكامل، مثالية للتنقل في مراكش وورزازات والرحلات الطويلة.',
      fr: 'Citadine moderne, confortable et économique, idéale pour Marrakech, Ouarzazate et vos longs trajets.',
      en: 'Modern, fuel-efficient hatchback with crisp LED lighting, ideal for city driving and Atlas routes.',
    },
    available: true,
    featured: true,
  },
  {
    id: 'renault-clio-2026-grey',
    name: 'Renault Clio 5 (Gris Métallisé)',
    modelYear: '2026',
    category: 'economy',
    pricePerDay: 300,
    transmission: 'manual',
    fuel: 'diesel',
    seats: 5,
    airConditioned: true,
    images: [
      '/assets/aistudio/Gemini_Generated_Image_ku174mku174mku17_b52a400d.jpg',
    ],
    badge: {
      ar: 'الأكثر طلباً',
      fr: 'Plus demandée',
      en: 'Most Requested',
    },
    description: {
      ar: 'رينو كليو 2026 بلون رمادي معدني فاخر، جاهزة للتسليم الفوري في مقر الوكالة أو التوصيل للمطارات.',
      fr: 'Renault Clio 2026 gris métallisé, prête pour remise immédiate à l’agence ou livraison à l’aéroport.',
      en: 'Metallic grey Renault Clio 2026 ready for immediate pickup at our agency or airport delivery.',
    },
    available: true,
    featured: true,
  },
  {
    id: 'dacia-duster-2026',
    name: 'Dacia Duster',
    modelYear: '2026',
    category: 'suv',
    pricePerDay: 350,
    transmission: 'manual',
    fuel: 'diesel',
    seats: 5,
    airConditioned: true,
    images: [
      '/assets/aistudio/Dacia_Duster_devant_remparts_marocains_0a13f880.png',
    ],
    badge: {
      ar: 'SUV 2026',
      fr: 'SUV 2026',
      en: '2026 SUV',
    },
    description: {
      ar: 'داسيا داستر الجيل الجديد 2026 بارتفاع مثالي للطرق الجبلية، القصبات والرحلات العائلية.',
      fr: 'Nouveau Dacia Duster 2026 robuste et spacieux, parfait pour les routes de l’Atlas et les voyages.',
      en: 'New-generation 2026 Dacia Duster with generous ground clearance for mountain passes and family trips.',
    },
    available: true,
    featured: true,
  },
  {
    id: 'kia-sportage-suv',
    name: 'Kia Sportage',
    modelYear: '2025',
    category: 'suv',
    pricePerDay: 500,
    transmission: 'automatic',
    fuel: 'diesel',
    seats: 5,
    airConditioned: true,
    images: [
      '/assets/aistudio/Gemini_Generated_Image_y0quohy0quohy0qu_19f2e6c0.jpg',
    ],
    badge: {
      ar: 'فئة ممتازة أوتوماتيك',
      fr: 'SUV Automatique',
      en: 'Automatic SUV',
    },
    description: {
      ar: 'سيارة دفع رباعي فاخرة بناقل حركة أوتوماتيك وراحة استثنائية للمسافات الطويلة.',
      fr: 'SUV haut de gamme avec boîte automatique, finition soignée et confort supérieur.',
      en: 'Executive black SUV featuring automatic transmission and spacious cabin comfort.',
    },
    available: true,
    featured: false,
  },
  {
    id: 'dacia-jogger-black-7places',
    name: 'Dacia Jogger (7 Places)',
    modelYear: '2025',
    category: 'suv',
    pricePerDay: 250,
    transmission: 'manual',
    fuel: 'diesel',
    seats: 7,
    airConditioned: true,
    images: [
      '/assets/aistudio/SUV_noir_sous_les_lumi_res_de_la_ville_f2eb476f.png',
    ],
    badge: {
      ar: '7 مقاعد عائلية',
      fr: '7 Places',
      en: '7 Seater',
    },
    description: {
      ar: 'سيارة داسيا سوداء عائلية تتسع لـ 7 مقاعد (7 places) مع مساحة خلفية رحبة للأمتعة والرحلات الجماعية.',
      fr: 'Dacia noire familiale équipée de 7 vraies places avec grand espace arrière pour les groupes et familles.',
      en: 'Spacious black 7-seater Dacia family vehicle with extended rear cabin and generous luggage capacity.',
    },
    available: true,
    featured: true,
  },
  {
    id: 'citroen-c3',
    name: 'Citroën C3',
    modelYear: '2025',
    category: 'compact',
    pricePerDay: 300,
    transmission: 'manual',
    fuel: 'diesel',
    seats: 5,
    airConditioned: true,
    images: [
      '/assets/aistudio/Gemini_Generated_Image_kjudf5kjudf5kjud_5901a3d1.jpg',
    ],
    badge: {
      ar: 'راحة وأناقة',
      fr: 'Confort Urbain',
      en: 'City Comfort',
    },
    description: {
      ar: 'سيارة مريحة بتعليق سلس وتصميم عصري مثالية لوسط المدينة والرحلات السياحية.',
      fr: 'Confort de suspension reconnu et maniabilité idéale en milieu urbain et touristique.',
      en: 'Smooth suspension and agile dimensions suited for Marrakech streets and scenic drives.',
    },
    available: true,
    featured: false,
  },
  {
    id: 'peugeot-208-2026',
    name: 'Peugeot 208',
    modelYear: '2026',
    category: 'economy',
    pricePerDay: 300,
    transmission: 'manual',
    fuel: 'petrol',
    seats: 5,
    airConditioned: true,
    images: [
      '/assets/aistudio/Gemini_Generated_Image_apgjlwapgjlwapgj_13af34d0.jpg',
    ],
    badge: {
      ar: 'تصميم عصري',
      fr: 'Nouvelle Face',
      en: 'New Facelift',
    },
    description: {
      ar: 'بيجو 208 بتصميم عصري أنيق، قيادة سلسة وتجهيزات أمان حديثة.',
      fr: 'Peugeot 208 gris argent, agile en ville et très agréable sur route.',
      en: 'Sleek Peugeot 208 in metallic silver with responsive handling and modern cockpit.',
    },
    available: true,
    featured: false,
  },
  {
    id: 'dacia-sandero-streetway',
    name: 'Dacia Sandero Streetway',
    modelYear: '2025',
    category: 'economy',
    pricePerDay: 250,
    transmission: 'manual',
    fuel: 'diesel',
    seats: 5,
    airConditioned: true,
    images: [
      '/assets/aistudio/Gemini_Generated_Image_huf2c0huf2c0huf2_254551cd.jpg',
    ],
    badge: {
      ar: 'سعر اقتصادي',
      fr: 'Tarif Éco',
      en: 'Best Value',
    },
    description: {
      ar: 'خيار عملي واقتصادي بسعر 250 درهم في اليوم مع استهلاك منخفض للوقود.',
      fr: 'Solution fiable et économique à 250 MAD/jour avec faible consommation.',
      en: 'Reliable, economical daily driver at 250 MAD/day with low fuel consumption.',
    },
    available: true,
    featured: false,
  },
  {
    id: 'dacia-logan-sedan',
    name: 'Dacia Logan',
    modelYear: '2025',
    category: 'sedan',
    pricePerDay: 250,
    transmission: 'manual',
    fuel: 'diesel',
    seats: 5,
    airConditioned: true,
    images: [
      '/assets/aistudio/Gemini_Generated_Image_mj6odmmj6odmmj6o_196171dd.jpg',
    ],
    badge: {
      ar: '250 د.م / اليوم',
      fr: '250 MAD / jour',
      en: '250 MAD / day',
    },
    description: {
      ar: 'سيدان رحبة وصندوق خلفي كبير، عملية وموثوقة للرحلات اليومية والمهنية.',
      fr: 'Berline spacieuse avec grand coffre, robuste et économique au quotidien.',
      en: 'Spacious sedan with large trunk capacity, dependable for daily and business travel.',
    },
    available: true,
    featured: false,
  },
  {
    id: 'kia-picanto-white',
    name: 'Kia Picanto',
    modelYear: '2025',
    category: 'compact',
    pricePerDay: 250,
    transmission: 'manual',
    fuel: 'petrol',
    seats: 5,
    airConditioned: true,
    images: [
      '/assets/aistudio/Citadine_blanche_sous_les_palmiers_illumin_s_8388db4d.png',
    ],
    badge: {
      ar: 'سهلة الركن',
      fr: 'Compacte Ville',
      en: 'City Compact',
    },
    description: {
      ar: 'سيارة مدينة مدمجة وسهلة القيادة والركن، اقتصادية بسعر 250 درهم في اليوم.',
      fr: 'Compacte pratique, facile à garer et économique à 250 MAD/jour pour vos déplacements urbains.',
      en: 'Nimble white city compact at 250 MAD/day making parking effortless with low fuel cost.',
    },
    available: true,
    featured: false,
  },
];

export const DEFAULT_SETTINGS: AgencySettings = {
  brandName: 'AMDJ CAR',
  brandSubtitle: 'LOCATION DE VOITURE',
  logoUrl: OFFICIAL_LOGO_PATH,
  phonePrimary: '+212 6 00 51 71 50',
  phoneSecondary: '+212 6 61 92 86 65',
  whatsappPrimary: '212600517150',
  whatsappSecondary: '212661928665',
  email: 'elyahyaouihass@gmail.com',
  website: 'www.amdjcar.com',
  instagramHandle: 'amdj__car',
  instagramUrl:
    'https://www.instagram.com/amdj__car?knvt=MWRkaXZnZGVhY3dwag%3D%3D&utm_source=qr',
  promoBannerUrl: PROMO_BANNER_PATH,
  heroTitle: {
    ar: 'كراء السيارات في ورزازات مع خدمة التوصيل للمطارات وكل مدن المغرب',
    fr: 'Location de voitures à Ouarzazate avec livraison aéroports et partout au Maroc',
    en: 'Car Rental in Ouarzazate with Airport & Morocco-Wide Delivery',
  },
  heroSubtitle: {
    ar: 'مقرنا في ورزازات (حي تكمي الجديد قرب محطة أفريقيا). سيارات حديثة موديل 2025 و2026 ابتداءً من 250 درهم/اليوم مع توصيل لمطار ورزازات، مطار مراكش الدولي، مطار أكادير وجميع المدن بالاتفاق.',
    fr: 'Agence basée à Ouarzazate (Quartier Tagmi Jdid, près de la station Afriquia). Véhicules 2025–2026 dès 250 MAD/jour avec livraison aux aéroports de Ouarzazate, Marrakech, Agadir et partout au Maroc sur accord.',
    en: 'Based in Ouarzazate (Tagmi Jdid, near Afriquia Station). Late-model 2025–2026 cars from 250 MAD/day with delivery to Ouarzazate, Marrakech, and Agadir airports or anywhere in Morocco by agreement.',
  },
  aboutTitle: {
    ar: 'مقرنا في ورزازات وخدمتنا تصلكم أينما كنتم في المغرب',
    fr: 'Basés à Ouarzazate, nous livrons votre véhicule partout au Maroc',
    en: 'Based in Ouarzazate, Delivering Across Morocco',
  },
  aboutBody: {
    ar: 'تقع وكالة AMDJ CAR في مدينة ورزازات بحي تكمي الجديد قرب محطة أفريقيا، وتضع رهن إشارتكم أسطولاً حديثاً ومفحوصاً من السيارات الاقتصادية والعائلية (حتى 7 مقاعد). كما نوفر خدمة توصيل مرنة إلى مطار مراكش الدولي، مطار أكادير، مطار ورزازات، وإلى أي مدينة بالمغرب بالاتفاق المسبق على مصاريف التوصيل.',
    fr: 'AMDJ CAR est située à Ouarzazate au quartier Tagmi Jdid, près de la station Afriquia. Nous proposons une flotte récente de citadines et familiales jusqu’à 7 places, avec livraison sur accord vers les aéroports de Marrakech (RAK), Agadir (AGA), Ouarzazate (OZZ) et toute autre ville du Maroc.',
    en: 'AMDJ CAR operates from Ouarzazate in Tagmi Jdid near Afriquia Station, offering inspected late-model economy cars and 7-seater family vehicles—with flexible delivery to Marrakech (RAK), Agadir (AGA), and Ouarzazate (OZZ) airports or any Moroccan city by prior arrangement.',
  },
  termsNote: {
    ar: 'تخضع جميع الحجوزات لتوفر السيارة في التواريخ المطلوبة، ويتم الاتفاق مسبقاً مع الزبون على مصاريف التوصيل للمطارات أو المدن الأخرى خارج ورزازات.',
    fr: 'Toutes les réservations sont confirmées selon la disponibilité. Les frais de livraison hors Ouarzazate (aéroports ou autres villes) sont convenus à l’avance avec le client.',
    en: 'All reservations are subject to availability. Delivery fees for airports or cities outside Ouarzazate are agreed upon transparently in advance.',
  },
  branches: [
    {
      id: 'ouarzazate',
      city: {
        ar: 'مقر الوكالة — ورزازات',
        fr: 'Agence — Ouarzazate',
        en: 'Main Agency — Ouarzazate',
      },
      district: {
        ar: 'حي تكمي الجديد قرب محطة أفريقيا',
        fr: 'Quartier Tagmi Jdid · Près station Afriquia',
        en: 'Tagmi Jdid · Near Afriquia Station',
      },
      address: {
        ar: 'ورزازات — حي تكمي الجديد، قرب محطة أفريقيا (استلام مباشر من الوكالة أو مطار ورزازات OZZ)',
        fr: 'Ouarzazate — Quartier Tagmi Jdid, près de la station Afriquia (ou remise à l’Aéroport OZZ)',
        en: 'Ouarzazate — Tagmi Jdid District, near Afriquia Station (or Ouarzazate Airport OZZ pickup)',
      },
      airportCoverage: {
        ar: 'استقبال وتسليم سريع بمقر الوكالة في حي تكمي الجديد أو بمطار ورزازات الدولي',
        fr: 'Accueil rapide à notre agence à Tagmi Jdid ou directement à l’Aéroport de Ouarzazate',
        en: 'Fast handover at our Tagmi Jdid office or directly at Ouarzazate Airport',
      },
      hours: {
        ar: 'خدمة متواصلة 7/7 — تواصل مباشر عبر الهاتف وواتساب',
        fr: 'Ouvert 7j/7 — Réponse rapide par téléphone et WhatsApp',
        en: 'Open 7 days — Direct support via Phone & WhatsApp',
      },
      image:
        '/assets/aistudio/Gemini_Generated_Image_huf2c0huf2c0huf2_254551cd.jpg',
    },
    {
      id: 'delivery',
      city: {
        ar: 'التوصيل للمطارات وكل المغرب',
        fr: 'Livraison Aéroports & Tout le Maroc',
        en: 'Airport & Nationwide Delivery',
      },
      district: {
        ar: 'مطار مراكش · مطار أكادير · جميع المدن',
        fr: 'Aéroport Marrakech · Agadir · Tout le Maroc',
        en: 'Marrakech Airport · Agadir · All Morocco',
      },
      address: {
        ar: 'خدمة التوصيل المباشر إلى مطار مراكش الدولي (RAK)، مطار أكادير (AGA)، وأي مدينة في المغرب',
        fr: 'Livraison directe à l’Aéroport de Marrakech-Menara (RAK), Aéroport d’Agadir (AGA) et toute ville du Maroc',
        en: 'Direct vehicle delivery to Marrakech Airport (RAK), Agadir Airport (AGA), and any city across Morocco',
      },
      airportCoverage: {
        ar: 'لا يوجد مقر في مراكش — يتم توصيل السيارة إليكم في المطار أو المدينة بالاتفاق المسبق',
        fr: 'Pas de local à Marrakech : votre voiture est livrée sur place ou à l’aéroport sur accord préalable',
        en: 'No physical office in Marrakech — vehicles are delivered directly to your airport or city by arrangement',
      },
      hours: {
        ar: 'مصاريف التوصيل تُحدد بالاتفاق الواضح مع الزبون قبل تأكيد الحجز',
        fr: 'Frais de livraison convenus en toute transparence avec le client avant confirmation',
        en: 'Delivery fee agreed transparently with the customer prior to confirmation',
      },
      image:
        '/assets/aistudio/Gemini_Generated_Image_9y61oj9y61oj9y61_1a1f4bae.jpg',
    },
  ],
};

export const DEFAULT_TERMS: RentalTermItem[] = [
  {
    id: 'term-license',
    title: {
      ar: 'رخصة السياقة سارية المفعول',
      fr: 'Permis de conduire valide',
      en: 'Valid Driving License',
    },
    description: {
      ar: 'يشترط التوفر على رخصة سياقة أصلية وسارية المفعول مع احترام السن القانوني والأقدمية المطلوبة عند تسليم السيارة.',
      fr: 'Présentation obligatoire d’un permis de conduire original en cours de validité au nom du conducteur principal.',
      en: 'An original, valid driving license in the primary driver’s name is required at vehicle handover.',
    },
  },
  {
    id: 'term-identity',
    title: {
      ar: 'بطاقة التعريف الوطنية أو جواز السفر',
      fr: 'CIN ou Passeport en cours de validité',
      en: 'National ID or Passport',
    },
    description: {
      ar: 'يجب تقديم بطاقة التعريف الوطنية للمقيمين أو جواز السفر للزوار الدوليين لإتمام عقد الكراء القانوني.',
      fr: 'Une carte d’identité nationale (CIN) ou un passeport valide est requis pour établir le contrat de location.',
      en: 'A valid Moroccan National ID (CIN) or international passport is required to complete the rental agreement.',
    },
  },
  {
    id: 'term-schedule',
    title: {
      ar: 'الالتزام بمواعيد الاستلام والإرجاع',
      fr: 'Respect des horaires de prise et de retour',
      en: 'Punctual Pickup & Return',
    },
    description: {
      ar: 'يرجى احترام ساعة وتاريخ الإرجاع المتفق عليهما، أو إشعار الوكالة مسبقاً في حال الرغبة في تمديد مدة الكراء.',
      fr: 'Le véhicule doit être restitué à la date et à l’heure convenues. Toute prolongation doit être signalée à l’avance.',
      en: 'Vehicles must be returned at the agreed date and time. Please notify the agency in advance for any extension.',
    },
  },
  {
    id: 'term-care',
    title: {
      ar: 'الوقود، النظافة وشروط التأمين',
      fr: 'Carburant, état du véhicule et assurance',
      en: 'Fuel Policy & Vehicle Care',
    },
    description: {
      ar: 'تُسلم السيارة نظيفة ومفحوصة ويجب إرجاعها بنفس مستوى الوقود المتفق عليه، مع الالتزام بقانون السير.',
      fr: 'Le véhicule est remis propre et contrôlé ; il doit être restitué avec le même niveau de carburant et dans le respect du code de la route.',
      en: 'Vehicles are delivered clean and inspected and should be returned with the agreed fuel level under standard traffic laws.',
    },
  },
];

export const DEFAULT_FAQS: FaqItem[] = [
  {
    id: 'faq-location',
    question: {
      ar: 'أين يوجد مقر وكالة AMDJ CAR؟ وهل لديكم فرع في مراكش؟',
      fr: 'Où se trouve l’agence AMDJ CAR ? Avez-vous un local à Marrakech ?',
      en: 'Where is AMDJ CAR located? Do you have a branch in Marrakech?',
    },
    answer: {
      ar: 'مقر الوكالة الوحيد يوجد في مدينة ورزازات بحي تكمي الجديد قرب محطة أفريقيا. لا يوجد لدينا محل في مراكش، بل نوفر خدمة توصيل السيارات إلى مطار مراكش الدولي ومطار أكادير وجميع مدن المغرب بالاتفاق المسبق.',
      fr: 'Notre unique agence est située à Ouarzazate, quartier Tagmi Jdid près de la station Afriquia. Nous n’avons pas de local à Marrakech, mais nous assurons la livraison à l’aéroport de Marrakech, à l’aéroport d’Agadir et partout au Maroc sur accord.',
      en: 'Our sole physical office is in Ouarzazate at Tagmi Jdid near Afriquia Station. We do not operate a storefront in Marrakech—instead, we deliver cars directly to Marrakech Airport, Agadir Airport, and any city in Morocco by arrangement.',
    },
  },
  {
    id: 'faq-delivery',
    question: {
      ar: 'هل يمكن توصيل السيارة إلى مطار مراكش أو مطار أكادير أو مدن أخرى؟',
      fr: 'Livrez-vous à l’aéroport de Marrakech, d’Agadir ou dans d’autres villes ?',
      en: 'Can you deliver a car to Marrakech Airport, Agadir Airport, or other cities?',
    },
    answer: {
      ar: 'نعم، نوفر خدمة توصيل واستلام السيارات في مطار ورزازات (OZZ)، مطار مراكش الدولي (RAK)، مطار أكادير (AGA)، وفي أي مدينة بالمغرب بالاتفاق مع الزبون على مصاريف التوصيل.',
      fr: 'Oui, nous livrons à l’aéroport de Ouarzazate (OZZ), à l’aéroport de Marrakech (RAK), à l’aéroport d’Agadir (AGA) et dans n’importe quelle ville du Maroc selon les frais de livraison convenus ensemble.',
      en: 'Yes. We deliver to Ouarzazate Airport (OZZ), Marrakech Airport (RAK), Agadir Airport (AGA), and any city across Morocco with delivery fees agreed upon upfront.',
    },
  },
  {
    id: 'faq-fleet-rates',
    question: {
      ar: 'ما هي السيارات المتوفرة في الوكالة وما هي الأسعار اليومية؟',
      fr: 'Quels modèles sont disponibles et quels sont les tarifs ?',
      en: 'Which vehicles are available and what are the daily rates?',
    },
    answer: {
      ar: 'نوفر سيارات حديثة موديل 2025 و2026 تشمل السيارات الاقتصادية وذات 7 مقاعد (ابتداءً من 250 درهم/اليوم)، ورينو كليو وبيجو 208 وسيتروين C3 (300 درهم/اليوم)، وداسيا داستر (350 درهم/اليوم)، وكيا سبورتاج (500 درهم/اليوم)، مفحوصة ونظيفة قبل كل رحلة.',
      fr: 'Nous proposons des véhicules 2025–2026 dès 250 MAD/jour (citadines économiques et Dacia 7 places), 300 MAD/jour (Clio 5, Peugeot 208, C3), 350 MAD/jour (Duster) et 500 MAD/jour (Kia Sportage), contrôlés et propres avant chaque départ.',
      en: 'We offer 2025–2026 vehicles starting at 250 MAD/day (economy models and 7-seater Dacia), 300 MAD/day (Clio 5, Peugeot 208, C3), 350 MAD/day (Duster), and 500 MAD/day (Kia Sportage), inspected and cleaned before every trip.',
    },
  },
  {
    id: 'faq-booking',
    question: {
      ar: 'كيف يتم تأكيد الحجز بعد إرسال النموذج؟',
      fr: 'Comment la réservation est-elle confirmée après l’envoi du formulaire ?',
      en: 'How is my booking confirmed after submitting the form?',
    },
    answer: {
      ar: 'بمجرد ملء النموذج وإرسال رسالة واتساب المولدة تلقائياً، يتواصل معك صاحب الوكالة مباشرة لتأكيد التوفر والاتفاق على تفاصيل التسليم.',
      fr: 'Dès l’envoi de votre message WhatsApp généré automatiquement, le gérant vous répond directement pour confirmer la disponibilité et la remise.',
      en: 'Right after submitting the form and sending the pre-filled WhatsApp message, the agency owner confirms availability and delivery details directly.',
    },
  },
];
