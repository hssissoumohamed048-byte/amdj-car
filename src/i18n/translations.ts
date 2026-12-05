import type { Language } from '../types/rental';

export interface TranslationDictionary {
  nav: {
    fleet: string;
    branches: string;
    termsFaq: string;
    contact: string;
    bookNow: string;
  };
  hero: {
    kicker: string;
    primaryCta: string;
    secondaryCta: string;
    quickTitle: string;
    quickBranch: string;
    quickPickup: string;
    quickReturn: string;
    quickSubmit: string;
    proofItems: [string, string, string, string];
  };
  fleet: {
    sectionTitle: string;
    sectionSubtitle: string;
    startingFrom: string;
    perDay: string;
    currency: string;
    filterAll: string;
    filterEconomy: string;
    filterSuv: string;
    filterSedan: string;
    filterCompact: string;
    seatsLabel: string;
    acLabel: string;
    manual: string;
    automatic: string;
    diesel: string;
    petrol: string;
    hybrid: string;
    bookThisCar: string;
    available: string;
    unavailable: string;
    photoCount: string;
    emptyState: string;
  };
  branches: {
    sectionTitle: string;
    sectionSubtitle: string;
    aboutLabel: string;
    commitments: [
      { num: string; title: string; desc: string },
      { num: string; title: string; desc: string },
      { num: string; title: string; desc: string },
      { num: string; title: string; desc: string },
    ];
  };
  termsFaq: {
    sectionTitle: string;
    sectionSubtitle: string;
    termsHeading: string;
    faqHeading: string;
  };
  booking: {
    sectionTitle: string;
    sectionSubtitle: string;
    privacyNote: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    branchLabel: string;
    carLabel: string;
    pickupLabel: string;
    returnLabel: string;
    notesLabel: string;
    notesPlaceholder: string;
    daysLabel: string;
    estimatedTotalLabel: string;
    submitBtn: string;
    submittingBtn: string;
    branchOptions: {
      ouarzazate: string;
      'ouarzazate-airport': string;
      'marrakech-airport': string;
      'agadir-airport': string;
      'all-morocco': string;
    };
    validation: {
      nameRequired: string;
      phoneRequired: string;
      carRequired: string;
      datesInvalid: string;
    };
    confirmation: {
      title: string;
      subtitle: string;
      refLabel: string;
      whatsappBtn: string;
      copyBtn: string;
      copiedBtn: string;
      newRequestBtn: string;
    };
  };
  contact: {
    sectionTitle: string;
    sectionSubtitle: string;
    callBtn: string;
    whatsappBtn: string;
    line1Label: string;
    line2Label: string;
    emailLabel: string;
    instagramLabel: string;
    instagramBtn: string;
  };
  footer: {
    rights: string;
    ownerPortal: string;
    cities: string;
  };
  admin: {
    portalTitle: string;
    close: string;
    claimTitle: string;
    claimSubtitle: string;
    claimPasswordLabel: string;
    claimConfirmLabel: string;
    claimSubmit: string;
    loginTitle: string;
    loginSubtitle: string;
    passwordLabel: string;
    loginSubmit: string;
    logout: string;
    tabs: {
      fleet: string;
      contact: string;
      terms: string;
      faqs: string;
      requests: string;
      security: string;
    };
  };
}

export const TRANSLATIONS: Record<Language, TranslationDictionary> = {
  ar: {
    nav: {
      fleet: 'السيارات',
      branches: 'المقر والتوصيل',
      termsFaq: 'الشروط والأسئلة',
      contact: 'التواصل',
      bookNow: 'احجز الآن',
    },
    hero: {
      kicker: 'ورزازات (حي تكمي الجديد) · توصيل للمطارات وكل المغرب',
      primaryCta: 'احجز سيارتك عبر واتساب',
      secondaryCta: 'تصفح الأسطول والأسعار',
      quickTitle: 'حجز سريع',
      quickBranch: 'مكان الاستلام / التوصيل',
      quickPickup: 'تاريخ الاستلام',
      quickReturn: 'تاريخ الإرجاع',
      quickSubmit: 'متابعة الحجز',
      proofItems: [
        'ابتداءً من 250 د.م / اليوم',
        'أسطول حديث 2025 – 2026',
        'مقرنا: ورزازات (حي تكمي الجديد)',
        'توصيل لمطار مراكش، أكادير وكل المغرب',
      ],
    },
    fleet: {
      sectionTitle: 'أسطولنا والأسعار الواضحة',
      sectionSubtitle: 'تصفح أسطول سيارات AMDJ CAR الحديث بأسعار يومية واضحة، واختر السيارة المناسبة لرحلتك للحجز المباشر.',
      startingFrom: 'ابتداءً من',
      perDay: 'اليوم',
      currency: 'درهم',
      filterAll: 'الكل',
      filterEconomy: 'اقتصادية',
      filterSuv: 'SUV وعائلية',
      filterSedan: 'سيدان',
      filterCompact: 'مدمجة',
      seatsLabel: 'مقاعد',
      acLabel: 'مكيفة',
      manual: 'يدوي',
      automatic: 'أوتوماتيك',
      diesel: 'ديزل',
      petrol: 'بنزين',
      hybrid: 'هجين',
      bookThisCar: 'احجز هذه السيارة',
      available: 'متوفرة',
      unavailable: 'محجوزة حالياً',
      photoCount: 'صور',
      emptyState: 'لا توجد سيارات في هذه الفئة حالياً.',
    },
    branches: {
      sectionTitle: 'مقر الوكالة في ورزازات وخدمة التوصيل',
      sectionSubtitle: 'نستقبلكم في مقرنا بحي تكمي الجديد قرب محطة أفريقيا بورزازات، مع خدمة توصيل مرنة لمطار مراكش ومطار أكادير وجميع مدن المغرب.',
      aboutLabel: 'من نحن وخدماتنا',
      commitments: [
        {
          num: '01',
          title: 'وضوح وشفافية في الأسعار',
          desc: 'أسعار يومية واضحة تبدأ من 250 درهم مع تأكيد التوفر وتحديد كافة التفاصيل مسبقاً دون أي رسوم مفاجئة.',
        },
        {
          num: '02',
          title: 'توصيل للمطارات وكل المغرب',
          desc: 'توصيل إلى مطار مراكش الدولي، مطار أكادير، مطار ورزازات، أو أي مدينة بالمغرب بالاتفاق.',
        },
        {
          num: '03',
          title: 'أسطول حديث وصيانة منتظمة',
          desc: 'سيارات موديل 2025 و2026 مفحوصة تقنياً قبل كل انطلاقة لضمان رحلة آمنة.',
        },
        {
          num: '04',
          title: 'دعم ومرافقة 24/7',
          desc: 'فريقنا متاح طوال أيام الأسبوع عبر الهاتف وواتساب لأي استفسار أو مساعدة على الطريق.',
        },
      ],
    },
    termsFaq: {
      sectionTitle: 'شروط الكراء والأسئلة الشائعة',
      sectionSubtitle: 'إجراءات واضحة وبسيطة لتسليم سريع ومريح للسيارة.',
      termsHeading: 'شروط الكراء الأساسية',
      faqHeading: 'الأسئلة الشائعة',
    },
    booking: {
      sectionTitle: 'استمارة الحجز السريع عبر واتساب',
      sectionSubtitle: 'أدخل بيانات رحلتك لتوليد رسالة حجز منظمة وإرسالها مباشرة إلى الوكالة.',
      privacyNote: 'بياناتك خاصة وسرية: لا يطلع على طلبك سوى إدارة الوكالة لتأكيد حجزك.',
      nameLabel: 'الاسم الكامل',
      namePlaceholder: 'مثال: كريم بنعلي',
      phoneLabel: 'رقم الهاتف / واتساب',
      phonePlaceholder: '+212 6 XX XX XX XX',
      branchLabel: 'مكان الاستلام / التوصيل',
      carLabel: 'اختيار السيارة',
      pickupLabel: 'تاريخ الاستلام',
      returnLabel: 'تاريخ الإرجاع',
      notesLabel: 'ملاحظات إضافية (اختياري)',
      notesPlaceholder: 'مثال: اسم المدينة للتوصيل أو وقت الوصول للمطار أو طلب مقعد أطفال',
      daysLabel: 'مدة الكراء',
      estimatedTotalLabel: 'التكلفة التقديرية',
      submitBtn: 'تأكيد الطلب وفتح واتساب',
      submittingBtn: 'جاري تجهيز الطلب...',
      branchOptions: {
        ouarzazate: 'ورزازات - مقر الوكالة (حي تكمي الجديد قرب محطة أفريقيا)',
        'ouarzazate-airport': 'مطار ورزازات الدولي (OZZ)',
        'marrakech-airport': 'توصيل لمطار مراكش الدولي (RAK) — بالاتفاق',
        'agadir-airport': 'توصيل لمطار أكادير المسيرة (AGA) — بالاتفاق',
        'all-morocco': 'توصيل لمدينة أخرى بالمغرب (بالاتفاق على مصاريف التوصيل)',
      },
      validation: {
        nameRequired: 'يرجى إدخال الاسم الكامل.',
        phoneRequired: 'يرجى إدخال رقم هاتف صحيح.',
        carRequired: 'يرجى اختيار السيارة.',
        datesInvalid: 'يجب أن يكون تاريخ الإرجاع مساوياً أو بعد تاريخ الاستلام.',
      },
      confirmation: {
        title: 'تم تسجيل طلب حجزك بنجاح',
        subtitle: 'هذا التأكيد خاص بطلبك فقط. اضغط الزر أدناه لإرسال التفاصيل فوراً عبر واتساب.',
        refLabel: 'رقم المرجع',
        whatsappBtn: 'إرسال الطلب عبر واتساب الآن',
        copyBtn: 'نسخ رسالة الحجز',
        copiedBtn: 'تم النسخ',
        newRequestBtn: 'إجراء حجز آخر',
      },
    },
    contact: {
      sectionTitle: 'تواصل معنا مباشرة',
      sectionSubtitle: 'فريق AMDJ CAR في ورزازات رهن إشارتكم للحجز والاستلام أو التنسيق للتوصيل إلى أي مطار ومدينة عبر الهاتف وواتساب.',
      callBtn: 'اتصال هاتفي',
      whatsappBtn: 'واتساب مباشر',
      line1Label: 'الخط الرئيسي — الحجوزات',
      line2Label: 'الخط الثاني — المتابعة والخدمة',
      emailLabel: 'البريد الإلكتروني',
      instagramLabel: 'إنستغرام الرسمي',
      instagramBtn: 'متابعة على إنستغرام',
    },
    footer: {
      rights: 'جميع الحقوق محفوظة لوكالة AMDJ CAR',
      ownerPortal: 'بوابة الإدارة',
      cities: 'ورزازات (حي تكمي الجديد قرب محطة أفريقيا) · توصيل للمطارات وكل المغرب',
    },
    admin: {
      portalTitle: 'لوحة إدارة AMDJ CAR',
      close: 'إغلاق',
      claimTitle: 'إعداد كلمة سر صاحب الوكالة (لأول مرة)',
      claimSubtitle: 'قم بتعيين كلمة سر خاصة لإدارة الأسطول، الأسعار، الصور، الشروط والطلبات.',
      claimPasswordLabel: 'كلمة السر الجديدة (6 أحرف على الأقل)',
      claimConfirmLabel: 'تأكيد كلمة السر',
      claimSubmit: 'تفعيل لوحة الإدارة',
      loginTitle: 'دخول صاحب الوكالة',
      loginSubtitle: 'أدخل كلمة السر للوصول إلى لوحة إدارة AMDJ CAR.',
      passwordLabel: 'كلمة السر',
      loginSubmit: 'دخول',
      logout: 'تسجيل الخروج',
      tabs: {
        fleet: 'السيارات والأسعار',
        contact: 'بيانات التواصل والفروع',
        terms: 'شروط الكراء',
        faqs: 'الأسئلة الشائعة',
        requests: 'طلبات الزبناء الخاصة',
        security: 'الأمان',
      },
    },
  },
  fr: {
    nav: {
      fleet: 'Véhicules',
      branches: 'Agence & Livraison',
      termsFaq: 'Conditions & FAQ',
      contact: 'Contact',
      bookNow: 'Réserver',
    },
    hero: {
      kicker: 'Ouarzazate (Tagmi Jdid) · Livraison Aéroports & Maroc',
      primaryCta: 'Réserver via WhatsApp',
      secondaryCta: 'Voir la flotte et tarifs',
      quickTitle: 'Réservation Rapide',
      quickBranch: 'Lieu de prise / livraison',
      quickPickup: 'Date de prise',
      quickReturn: 'Date de retour',
      quickSubmit: 'Continuer',
      proofItems: [
        'À partir de 250 MAD / jour',
        'Modèles récents 2025 – 2026',
        'Agence : Ouarzazate (Tagmi Jdid)',
        'Livraison Marrakech, Agadir & Maroc',
      ],
    },
    fleet: {
      sectionTitle: 'Notre Flotte & Tarifs Transparents',
      sectionSubtitle: 'Découvrez notre flotte récente AMDJ CAR avec tarifs journaliers clairs, et réservez votre véhicule directement.',
      startingFrom: 'À partir de',
      perDay: 'jour',
      currency: 'MAD',
      filterAll: 'Tous',
      filterEconomy: 'Économique',
      filterSuv: 'SUV & Familiale',
      filterSedan: 'Berline',
      filterCompact: 'Compacte',
      seatsLabel: 'places',
      acLabel: 'Climatisée',
      manual: 'Manuelle',
      automatic: 'Automatique',
      diesel: 'Diesel',
      petrol: 'Essence',
      hybrid: 'Hybride',
      bookThisCar: 'Réserver ce véhicule',
      available: 'Disponible',
      unavailable: 'Indisponible',
      photoCount: 'photos',
      emptyState: 'Aucun véhicule dans cette catégorie pour le moment.',
    },
    branches: {
      sectionTitle: 'Notre Agence à Ouarzazate & Service de Livraison',
      sectionSubtitle: 'Accueil à notre agence de Ouarzazate (Tagmi Jdid, près de la station Afriquia) et livraison sur accord aux aéroports de Marrakech, Agadir et partout au Maroc.',
      aboutLabel: 'À propos & Services',
      commitments: [
        {
          num: '01',
          title: 'Tarifs clairs et transparence',
          desc: 'Des tarifs journaliers clairs dès 250 MAD, avec confirmation rapide de disponibilité et conditions précises.',
        },
        {
          num: '02',
          title: 'Livraison Aéroports & Tout le Maroc',
          desc: 'Livraison à l’aéroport de Marrakech (RAK), Agadir (AGA), Ouarzazate (OZZ) ou toute ville sur accord.',
        },
        {
          num: '03',
          title: 'Flotte récente et révisée',
          desc: 'Véhicules 2025–2026 contrôlés avant chaque départ pour votre sécurité.',
        },
        {
          num: '04',
          title: 'Assistance 24/7 à votre écoute',
          desc: 'Équipe joignable 7j/7 par téléphone et WhatsApp tout au long de votre location.',
        },
      ],
    },
    termsFaq: {
      sectionTitle: 'Conditions de Location & FAQ',
      sectionSubtitle: 'Des formalités simples et rapides pour prendre la route l’esprit tranquille.',
      termsHeading: 'Conditions de location',
      faqHeading: 'Questions fréquentes',
    },
    booking: {
      sectionTitle: 'Formulaire de Réservation WhatsApp',
      sectionSubtitle: 'Complétez vos dates et coordonnées pour générer automatiquement votre message de réservation.',
      privacyNote: 'Confidentialité garantie : votre demande est privée et transmise uniquement à notre agence.',
      nameLabel: 'Nom complet',
      namePlaceholder: 'Ex : Karim Benali',
      phoneLabel: 'Téléphone / WhatsApp',
      phonePlaceholder: '+212 6 XX XX XX XX',
      branchLabel: 'Lieu de prise / livraison',
      carLabel: 'Véhicule choisi',
      pickupLabel: 'Date de prise',
      returnLabel: 'Date de retour',
      notesLabel: 'Remarques (optionnel)',
      notesPlaceholder: 'Ex : Ville de livraison souhaitée, numéro de vol ou siège bébé',
      daysLabel: 'Durée',
      estimatedTotalLabel: 'Total estimé',
      submitBtn: 'Valider et ouvrir WhatsApp',
      submittingBtn: 'Préparation...',
      branchOptions: {
        ouarzazate: 'Ouarzazate - Agence (Tagmi Jdid, près station Afriquia)',
        'ouarzazate-airport': 'Aéroport de Ouarzazate (OZZ)',
        'marrakech-airport': 'Livraison Aéroport de Marrakech (RAK) — sur accord',
        'agadir-airport': 'Livraison Aéroport d’Agadir (AGA) — sur accord',
        'all-morocco': 'Livraison dans une autre ville au Maroc (frais selon accord)',
      },
      validation: {
        nameRequired: 'Veuillez saisir votre nom complet.',
        phoneRequired: 'Veuillez saisir un numéro de téléphone valide.',
        carRequired: 'Veuillez sélectionner un véhicule.',
        datesInvalid: 'La date de retour doit être égale ou postérieure à la date de prise.',
      },
      confirmation: {
        title: 'Votre demande de réservation est prête',
        subtitle: 'Ce récapitulatif est strictement personnel. Cliquez ci-dessous pour l’envoyer directement sur WhatsApp.',
        refLabel: 'Référence',
        whatsappBtn: 'Envoyer sur WhatsApp maintenant',
        copyBtn: 'Copier le message',
        copiedBtn: 'Message copié',
        newRequestBtn: 'Nouvelle demande',
      },
    },
    contact: {
      sectionTitle: 'Contactez AMDJ CAR',
      sectionSubtitle: 'Notre équipe basée à Ouarzazate répond immédiatement par appel ou WhatsApp pour toute réservation ou livraison partout au Maroc.',
      callBtn: 'Appeler',
      whatsappBtn: 'WhatsApp',
      line1Label: 'Ligne Principale — Réservations',
      line2Label: 'Ligne Secondaire — Support',
      emailLabel: 'E-mail',
      instagramLabel: 'Instagram Officiel',
      instagramBtn: 'Voir sur Instagram',
    },
    footer: {
      rights: 'Tous droits réservés — AMDJ CAR',
      ownerPortal: 'Espace Gérant',
      cities: 'Ouarzazate (Tagmi Jdid, près station Afriquia) · Livraison Aéroports & Maroc',
    },
    admin: {
      portalTitle: 'Administration AMDJ CAR',
      close: 'Fermer',
      claimTitle: 'Configuration initiale du mot de passe gérant',
      claimSubtitle: 'Définissez votre mot de passe privé pour gérer véhicules, tarifs, photos et conditions.',
      claimPasswordLabel: 'Nouveau mot de passe (6 caractères min.)',
      claimConfirmLabel: 'Confirmer le mot de passe',
      claimSubmit: 'Activer l’espace gérant',
      loginTitle: 'Connexion Gérant',
      loginSubtitle: 'Entrez votre mot de passe pour gérer l’agence AMDJ CAR.',
      passwordLabel: 'Mot de passe',
      loginSubmit: 'Se connecter',
      logout: 'Déconnexion',
      tabs: {
        fleet: 'Flotte & Tarifs',
        contact: 'Contact & Agences',
        terms: 'Conditions',
        faqs: 'FAQ',
        requests: 'Demandes Privées',
        security: 'Sécurité',
      },
    },
  },
  en: {
    nav: {
      fleet: 'Fleet',
      branches: 'Agency & Delivery',
      termsFaq: 'Terms & FAQ',
      contact: 'Contact',
      bookNow: 'Book Now',
    },
    hero: {
      kicker: 'Ouarzazate (Tagmi Jdid) · Airport & Morocco Delivery',
      primaryCta: 'Reserve via WhatsApp',
      secondaryCta: 'Explore Fleet & Rates',
      quickTitle: 'Quick Booking',
      quickBranch: 'Pickup / Delivery Location',
      quickPickup: 'Pickup Date',
      quickReturn: 'Return Date',
      quickSubmit: 'Continue',
      proofItems: [
        'Starting from 250 MAD / day',
        '2025 – 2026 Late Models',
        'HQ: Ouarzazate (Tagmi Jdid)',
        'Marrakech, Agadir & All Morocco',
      ],
    },
    fleet: {
      sectionTitle: 'Our Fleet & Transparent Pricing',
      sectionSubtitle: 'Browse AMDJ CAR’s modern vehicle fleet with clear daily rates and reserve directly in seconds.',
      startingFrom: 'Starting from',
      perDay: 'day',
      currency: 'MAD',
      filterAll: 'All',
      filterEconomy: 'Economy',
      filterSuv: 'SUV & Family',
      filterSedan: 'Sedan',
      filterCompact: 'Compact',
      seatsLabel: 'seats',
      acLabel: 'A/C',
      manual: 'Manual',
      automatic: 'Automatic',
      diesel: 'Diesel',
      petrol: 'Petrol',
      hybrid: 'Hybrid',
      bookThisCar: 'Book This Car',
      available: 'Available',
      unavailable: 'Currently Booked',
      photoCount: 'photos',
      emptyState: 'No vehicles found in this category.',
    },
    branches: {
      sectionTitle: 'Ouarzazate Agency & Nationwide Delivery',
      sectionSubtitle: 'Located in Ouarzazate (Tagmi Jdid, near Afriquia Station), with flexible delivery to Marrakech Airport, Agadir Airport, and all Moroccan cities by agreement.',
      aboutLabel: 'About Us & Services',
      commitments: [
        {
          num: '01',
          title: 'Clear & Transparent Rates',
          desc: 'Straightforward daily rates starting at 250 MAD with upfront availability and zero hidden surprises.',
        },
        {
          num: '02',
          title: 'Airport & Nationwide Delivery',
          desc: 'Delivery to Marrakech (RAK), Agadir (AGA), Ouarzazate (OZZ) airports, or any Moroccan city by arrangement.',
        },
        {
          num: '03',
          title: 'Inspected 2025–2026 Fleet',
          desc: 'All vehicles undergo thorough mechanical checks before every handover.',
        },
        {
          num: '04',
          title: '24/7 Local Support',
          desc: 'Our team is reachable 7 days a week by phone and WhatsApp throughout your trip.',
        },
      ],
    },
    termsFaq: {
      sectionTitle: 'Rental Terms & FAQ',
      sectionSubtitle: 'Straightforward requirements for fast pickup and worry-free travel.',
      termsHeading: 'Essential Rental Terms',
      faqHeading: 'Frequently Asked Questions',
    },
    booking: {
      sectionTitle: 'Fast WhatsApp Reservation',
      sectionSubtitle: 'Enter your trip dates and vehicle choice to generate a structured WhatsApp booking message.',
      privacyNote: 'Complete privacy: your request is private and never displayed publicly to other visitors.',
      nameLabel: 'Full Name',
      namePlaceholder: 'e.g. Karim Benali',
      phoneLabel: 'Phone / WhatsApp Number',
      phonePlaceholder: '+212 6 XX XX XX XX',
      branchLabel: 'Pickup / Delivery Location',
      carLabel: 'Select Vehicle',
      pickupLabel: 'Pickup Date',
      returnLabel: 'Return Date',
      notesLabel: 'Additional Notes (optional)',
      notesPlaceholder: 'e.g. Delivery city, flight arrival time, or child seat request',
      daysLabel: 'Duration',
      estimatedTotalLabel: 'Estimated Total',
      submitBtn: 'Confirm & Open WhatsApp',
      submittingBtn: 'Preparing...',
      branchOptions: {
        ouarzazate: 'Ouarzazate - Agency (Tagmi Jdid, near Afriquia Station)',
        'ouarzazate-airport': 'Ouarzazate Airport (OZZ)',
        'marrakech-airport': 'Marrakech Airport Delivery (RAK) — by arrangement',
        'agadir-airport': 'Agadir Airport Delivery (AGA) — by arrangement',
        'all-morocco': 'Delivery to another city in Morocco (delivery fee agreed)',
      },
      validation: {
        nameRequired: 'Please enter your full name.',
        phoneRequired: 'Please enter a valid phone number.',
        carRequired: 'Please select a vehicle.',
        datesInvalid: 'Return date must be on or after pickup date.',
      },
      confirmation: {
        title: 'Your Booking Request Is Ready',
        subtitle: 'This confirmation is private to your request. Tap below to send the formatted message directly on WhatsApp.',
        refLabel: 'Reference',
        whatsappBtn: 'Send via WhatsApp Now',
        copyBtn: 'Copy Booking Message',
        copiedBtn: 'Copied',
        newRequestBtn: 'Make Another Booking',
      },
    },
    contact: {
      sectionTitle: 'Direct Contact & WhatsApp',
      sectionSubtitle: 'Reach our Ouarzazate team directly by phone or WhatsApp for agency pickup or Morocco-wide delivery.',
      callBtn: 'Call Now',
      whatsappBtn: 'WhatsApp',
      line1Label: 'Primary Line — Bookings',
      line2Label: 'Secondary Line — Assistance',
      emailLabel: 'Email',
      instagramLabel: 'Official Instagram',
      instagramBtn: 'Follow on Instagram',
    },
    footer: {
      rights: 'All rights reserved — AMDJ CAR',
      ownerPortal: 'Owner Portal',
      cities: 'Ouarzazate (Tagmi Jdid, near Afriquia Station) · Airport & Morocco Delivery',
    },
    admin: {
      portalTitle: 'AMDJ CAR Owner Dashboard',
      close: 'Close',
      claimTitle: 'First-Run Owner Password Setup',
      claimSubtitle: 'Set your private password to manage vehicles, pricing, photos, FAQs, and rental terms.',
      claimPasswordLabel: 'New Password (min 6 characters)',
      claimConfirmLabel: 'Confirm Password',
      claimSubmit: 'Activate Owner Dashboard',
      loginTitle: 'Owner Sign-In',
      loginSubtitle: 'Enter your password to access AMDJ CAR management controls.',
      passwordLabel: 'Password',
      loginSubmit: 'Sign In',
      logout: 'Sign Out',
      tabs: {
        fleet: 'Fleet & Pricing',
        contact: 'Contact & Branches',
        terms: 'Rental Terms',
        faqs: 'FAQs',
        requests: 'Private Requests',
        security: 'Security',
      },
    },
  },
};
