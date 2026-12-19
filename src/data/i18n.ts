export type Locale = 'en' | 'fr' | 'ar';

export type CategoryKey =
  | 'All'
  | 'Outerwear'
  | 'Footwear'
  | 'Tailoring'
  | 'Knitwear'
  | 'Shirts & Tees'
  | 'Dresses & Sets'
  | 'Accessories';

export type GenderFilterKey = 'All' | 'Men' | 'Women' | 'Unisex';
export type SeasonFilterKey = 'All' | 'Winter' | 'Summer' | 'All-Season';

export const FREE_DELIVERY_THRESHOLD_DZD = 75000;
export const STANDARD_DELIVERY_FEE_DZD = 1200;

export function formatDzd(amount: number, locale: Locale): string {
  const formatted = amount.toLocaleString('en-US');
  if (locale === 'ar') {
    return `${formatted} د.ج`;
  }
  return `${formatted} DZD`;
}

export function formatUrgency(remaining: number, locale: Locale): string {
  if (remaining <= 1) {
    if (locale === 'fr') return 'dernière pièce restante';
    if (locale === 'ar') return 'آخر قطعة متبقية';
    return 'last piece remaining';
  }
  if (locale === 'fr') return `plus que ${remaining} restantes`;
  if (locale === 'ar') return `متبقي ${remaining} فقط`;
  return `only ${remaining} remaining`;
}

export interface TranslationStrings {
  nav: {
    shop: string;
    vision: string;
    magazine: string;
    search: string;
    close: string;
    bag: string;
    backToStore: string;
    archiveIndex: string;
    searchPlaceholder: string;
    noSearchMatches: string;
  };
  contact: {
    customerService: string;
    callUs: string;
    orderSupport: string;
    whatsapp: string;
    codSupportPrompt: string;
  };
  genders: Record<GenderFilterKey, string>;
  seasons: Record<SeasonFilterKey, string>;
  categories: Record<CategoryKey, string>;
  store: {
    heading: string;
    subheading: string;
    finishSingular: string;
    finishPlural: string;
    pieceCount: string;
    genderLabel: string;
    seasonLabel: string;
    categoryLabel: string;
    emptyFilter: string;
    resetFilters: string;
  };
  pdp: {
    finish: string;
    size: string;
    sizeGuide: string;
    addToBag: string;
    addedToBag: string;
    viewBag: string;
    inspect: string;
    view: string;
    codNote: string;
    sizeGuideTitle: string;
    sizeGuideFootnote: string;
    sizeCol: string;
    chestCol: string;
    shoulderCol: string;
    lengthCol: string;
  };
  bag: {
    title: string;
    emptyTitle: string;
    emptyBody: string;
    remove: string;
    subtotal: string;
    delivery: string;
    free: string;
    freeThresholdHint: string;
    total: string;
    codBadge: string;
    proceedToCod: string;
    codTitle: string;
    fullName: string;
    phone: string;
    wilayaAddress: string;
    postalCode: string;
    confirmCodOrder: string;
    backToBag: string;
    orderConfirmed: string;
    dispatchTitle: string;
    dispatchBody: string;
    paymentMethodLabel: string;
    paymentMethodValue: string;
    returnToStore: string;
    validationError: string;
  };
  vision: {
    kicker: string;
    heading: string;
    p1: string;
    p2: string;
    pillars: { label: string; value: string }[];
    cta: string;
  };
  magazine: {
    kicker: string;
    heading: string;
    cta: string;
  };
  footer: {
    rights: string;
  };
}

export const TRANSLATIONS: Record<Locale, TranslationStrings> = {
  en: {
    nav: {
      shop: 'SHOP',
      vision: 'VISION',
      magazine: 'MAGAZINE',
      search: 'SEARCH',
      close: 'CLOSE',
      bag: 'BAG',
      backToStore: 'BACK TO STORE',
      archiveIndex: 'ARCHIVE INDEX · MEN & WOMEN · WINTER / SUMMER',
      searchPlaceholder:
        'Search men, women, winter, summer, linen, puffer, or codes (e.g. IT-014)...',
      noSearchMatches: 'No pieces match your search.',
    },
    contact: {
      customerService: 'CUSTOMER SERVICE',
      callUs: 'CALL US',
      orderSupport: 'ORDER SUPPORT',
      whatsapp: 'WHATSAPP',
      codSupportPrompt: 'Questions on sizing or delivery across 58 Wilayas?',
    },
    genders: {
      All: 'ALL',
      Men: 'MEN',
      Women: 'WOMEN',
      Unisex: 'UNISEX',
    },
    seasons: {
      All: 'ALL SEASONS',
      Winter: 'WINTER',
      Summer: 'SUMMER',
      'All-Season': 'ALL-SEASON',
    },
    categories: {
      All: 'ALL',
      Outerwear: 'OUTERWEAR',
      Footwear: 'FOOTWEAR',
      Tailoring: 'TAILORING',
      Knitwear: 'KNITWEAR',
      'Shirts & Tees': 'SHIRTS & TEES',
      'Dresses & Sets': 'DRESSES & SETS',
      Accessories: 'ACCESSORIES',
    },
    store: {
      heading: 'SEASONAL ARCHIVE — STORE',
      subheading:
        'Architectural Menswear and Womenswear across Winter and Summer capsules — engineered in matte technical nylon, virgin wool, organic linen, and calfskin.',
      finishSingular: 'finish',
      finishPlural: 'finishes',
      pieceCount: 'PIECES',
      genderLabel: 'COLLECTION',
      seasonLabel: 'SEASON',
      categoryLabel: 'CATEGORY',
      emptyFilter: 'No pieces match the selected filters.',
      resetFilters: 'RESET FILTERS',
    },
    pdp: {
      finish: 'FINISH',
      size: 'SIZE',
      sizeGuide: 'SIZE GUIDE',
      addToBag: 'ADD TO BAG',
      addedToBag: 'ADDED TO BAG',
      viewBag: 'VIEW SHOPPING BAG',
      inspect: 'INSPECT',
      view: 'VIEW',
      codNote:
        'Cash on Delivery available across 58 Wilayas · Free delivery over 75,000 DZD',
      sizeGuideTitle: 'GARMENT MEASUREMENTS (CM)',
      sizeGuideFootnote:
        'Measured flat across the garment exterior. Allow a 1–2 cm tolerance across seasonal weaves.',
      sizeCol: 'Size',
      chestCol: 'Chest',
      shoulderCol: 'Shoulder',
      lengthCol: 'Length',
    },
    bag: {
      title: 'SHOPPING BAG',
      emptyTitle: 'YOUR BAG IS EMPTY',
      emptyBody: 'Select a finish and size on any piece to add it to your bag.',
      remove: 'REMOVE',
      subtotal: 'SUBTOTAL',
      delivery: 'DELIVERY (58 WILAYAS)',
      free: 'FREE',
      freeThresholdHint:
        'Free courier delivery unlocked on orders over 75,000 DZD.',
      total: 'TOTAL DUE',
      codBadge: 'CASH ON DELIVERY · ALGERIA',
      proceedToCod: 'CHECKOUT (CASH ON DELIVERY)',
      codTitle: 'DELIVERY VERIFICATION',
      fullName: 'Full Name',
      phone: 'Phone (+213)',
      wilayaAddress: 'Wilaya & Street Address',
      postalCode: 'Postal Code',
      confirmCodOrder: 'CONFIRM COD ORDER',
      backToBag: 'BACK TO BAG',
      orderConfirmed: 'ORDER CONFIRMED',
      dispatchTitle: 'PREPARING SHIPMENT',
      dispatchBody:
        'Your numbered edition pieces are reserved. Our courier partner will call to schedule handoff across your Wilaya.',
      paymentMethodLabel: 'Payment Terms',
      paymentMethodValue: 'Cash on Delivery (DZD)',
      returnToStore: 'RETURN TO STORE',
      validationError:
        'Please complete your name, phone number, address, and postal code.',
    },
    vision: {
      kicker: 'MANIFESTO · ALGIERS / BERLIN',
      heading: 'FORM REDUCED TO LOAD-BEARING SILENCE',
      p1: 'IRON THEORY develops unornamented technical garments anchored in brutalist proportion and dual-climate permanence. From heavyweight winter shells and felted wool coats to breathable organic linen summer silhouettes, every cut rejects excess.',
      p2: 'Produced in numbered batches across specialist workshops, each piece balances protective utility with strict architectural poise.',
      pillars: [
        {
          label: '01. Material',
          value: 'High-density 3L nylon, virgin wool, merino & breathable organic linen',
        },
        {
          label: '02. Hardware',
          value: 'Matte anodized closures & storm-welted vulcanized soles',
        },
        {
          label: '03. Batching',
          value: 'Small-batch serial runs across Men, Women & Unisex editions',
        },
      ],
      cta: 'VIEW FEATURED SHELL',
    },
    magazine: {
      kicker: 'EDITORIAL ARCHIVE',
      heading: 'IRON THEORY MAGAZINE',
      cta: 'EXPLORE RELATED PIECE',
    },
    footer: {
      rights: '© 2026 IRON THEORY. ALL RIGHTS RESERVED.',
    },
  },
  fr: {
    nav: {
      shop: 'BOUTIQUE',
      vision: 'VISION',
      magazine: 'MAGAZINE',
      search: 'RECHERCHER',
      close: 'FERMER',
      bag: 'PANIER',
      backToStore: 'RETOUR À LA BOUTIQUE',
      archiveIndex: 'INDEX ARCHIVE · HOMME & FEMME · HIVER / ÉTÉ',
      searchPlaceholder:
        'Rechercher homme, femme, hiver, été, lin, doudoune ou code (ex. IT-014)...',
      noSearchMatches: 'Aucune pièce ne correspond à votre recherche.',
    },
    contact: {
      customerService: 'SERVICE CLIENT',
      callUs: 'APPELEZ-NOUS',
      orderSupport: 'SUPPORT COMMANDE',
      whatsapp: 'WHATSAPP',
      codSupportPrompt: 'Questions sur les tailles ou la livraison dans les 58 Wilayas ?',
    },
    genders: {
      All: 'TOUT',
      Men: 'HOMME',
      Women: 'FEMME',
      Unisex: 'UNISEXE',
    },
    seasons: {
      All: 'TOUTES SAISONS',
      Winter: 'HIVER',
      Summer: 'ÉTÉ',
      'All-Season': 'MI-SAISON',
    },
    categories: {
      All: 'TOUT',
      Outerwear: 'MANTEAUX',
      Footwear: 'CHAUSSURES',
      Tailoring: 'COUTURE',
      Knitwear: 'MAILLES',
      'Shirts & Tees': 'CHEMISES & TEES',
      'Dresses & Sets': 'ROBES & ENSEMBLES',
      Accessories: 'ACCESSOIRES',
    },
    store: {
      heading: 'ARCHIVE SAISONNIÈRE — BOUTIQUE',
      subheading:
        'Collections architecturales Homme et Femme pour l’Hiver et l’Été — conçues en nylon technique mat, laine vierge, lin biologique et cuir pleine fleur.',
      finishSingular: 'finition',
      finishPlural: 'finitions',
      pieceCount: 'PIÈCES',
      genderLabel: 'COLLECTION',
      seasonLabel: 'SAISON',
      categoryLabel: 'CATÉGORIE',
      emptyFilter: 'Aucune pièce ne correspond aux filtres sélectionnés.',
      resetFilters: 'RÉINITIALISER',
    },
    pdp: {
      finish: 'FINITION',
      size: 'TAILLE',
      sizeGuide: 'GUIDE DES TAILLES',
      addToBag: 'AJOUTER AU PANIER',
      addedToBag: 'AJOUTÉ AU PANIER',
      viewBag: 'VOIR LE PANIER',
      inspect: 'AGRANDIR',
      view: 'VUE',
      codNote:
        'Paiement à la livraison dans les 58 Wilayas · Livraison offerte dès 75,000 DZD',
      sizeGuideTitle: 'MESURES DU VÊTEMENT (CM)',
      sizeGuideFootnote:
        'Mesuré à plat sur l’extérieur du vêtement. Tolérance de 1 à 2 cm selon les matières.',
      sizeCol: 'Taille',
      chestCol: 'Poitrine',
      shoulderCol: 'Épaule',
      lengthCol: 'Longueur',
    },
    bag: {
      title: 'PANIER',
      emptyTitle: 'VOTRE PANIER EST VIDE',
      emptyBody:
        'Sélectionnez une finition et une taille sur une pièce pour l’ajouter.',
      remove: 'RETIRER',
      subtotal: 'SOUS-TOTAL',
      delivery: 'LIVRAISON (58 WILAYAS)',
      free: 'GRATUITE',
      freeThresholdHint:
        'Livraison express offerte pour toute commande supérieure à 75,000 DZD.',
      total: 'TOTAL À PAYER',
      codBadge: 'PAIEMENT À LA LIVRAISON · ALGÉRIE',
      proceedToCod: 'COMMANDER (PAIEMENT À LA LIVRAISON)',
      codTitle: 'VÉRIFICATION DE LIVRAISON',
      fullName: 'Nom complet',
      phone: 'Téléphone (+213)',
      wilayaAddress: 'Wilaya et adresse',
      postalCode: 'Code postal',
      confirmCodOrder: 'CONFIRMER LA COMMANDE',
      backToBag: 'RETOUR AU PANIER',
      orderConfirmed: 'COMMANDE CONFIRMÉE',
      dispatchTitle: 'PRÉPARATION EN COURS',
      dispatchBody:
        'Vos pièces numérotées sont réservées. Notre transporteur vous contactera pour planifier la remise dans votre Wilaya.',
      paymentMethodLabel: 'Mode de règlement',
      paymentMethodValue: 'Paiement à la livraison (DZD)',
      returnToStore: 'RETOUR À LA BOUTIQUE',
      validationError:
        'Veuillez renseigner votre nom, téléphone, adresse et code postal.',
    },
    vision: {
      kicker: 'MANIFESTE · ALGER / BERLIN',
      heading: 'LA FORME RÉDUITE AU SILENCE STRUCTUREL',
      p1: 'IRON THEORY développe des pièces techniques sans ornement, ancrées dans les proportions brutalistes pour l’hiver rigoureux comme pour l’été. Des manteaux en laine feutrée aux coupes légères en lin biologique, chaque ligne rejette le superflu.',
      p2: 'Produite en séries numérotées dans des ateliers spécialisés, chaque pièce allie protection fonctionnelle et tenue architecturale.',
      pillars: [
        {
          label: '01. Matière',
          value: 'Nylon 3L haute densité, laine vierge, mérinos et lin biologique',
        },
        {
          label: '02. Quincaillerie',
          value: 'Fermetures anodisées mates et semelles vulcanisées crantées',
        },
        {
          label: '03. Séries',
          value: 'Éditions limitées numérotées Homme, Femme & Unisexe',
        },
      ],
      cta: 'VOIR LA VESTE VEDETTE',
    },
    magazine: {
      kicker: 'ARCHIVES ÉDITORIALES',
      heading: 'IRON THEORY MAGAZINE',
      cta: 'VOIR LA PIÈCE ASSOCIÉE',
    },
    footer: {
      rights: '© 2026 IRON THEORY. TOUS DROITS RÉSERVÉS.',
    },
  },
  ar: {
    nav: {
      shop: 'المتجر',
      vision: 'الرؤية',
      magazine: 'المجلة',
      search: 'بحث',
      close: 'إغلاق',
      bag: 'الحقيبة',
      backToStore: 'العودة إلى المتجر',
      archiveIndex: 'فهرس الأرشيف · رجال ونساء · شتاء / صيف',
      searchPlaceholder:
        'ابحث عن رجال، نساء، شتاء، صيف، كتان، معطف أو رمز (مثال: IT-014)...',
      noSearchMatches: 'لا توجد قطع مطابقة لبحثك.',
    },
    contact: {
      customerService: 'خدمة العملاء',
      callUs: 'اتصل بنا',
      orderSupport: 'دعم الطلبات',
      whatsapp: 'واتساب',
      codSupportPrompt: 'هل لديك استفسار حول المقاس أو التوصيل لـ 58 ولاية؟',
    },
    genders: {
      All: 'الكل',
      Men: 'رجال',
      Women: 'نساء',
      Unisex: 'للجنسين',
    },
    seasons: {
      All: 'كل المواسم',
      Winter: 'شتاء',
      Summer: 'صيف',
      'All-Season': 'طوال العام',
    },
    categories: {
      All: 'الكل',
      Outerwear: 'المعاطف',
      Footwear: 'الأحذية',
      Tailoring: 'التفصيل',
      Knitwear: 'التريكو',
      'Shirts & Tees': 'قمصان وتيشيرت',
      'Dresses & Sets': 'فساتين وأطقم',
      Accessories: 'الإكسسوارات',
    },
    store: {
      heading: 'الأرشيف الموسمي — المتجر',
      subheading:
        'مجموعات معمارية للرجال والنساء لفصلي الشتاء والصيف — مصممة من النايلون التقني المطفي، الصوف البكر، الكتان العضوي، وجلد العجل الطبيعي.',
      finishSingular: 'خيار',
      finishPlural: 'خيارات',
      pieceCount: 'قطع',
      genderLabel: 'التشكيلة',
      seasonLabel: 'الموسم',
      categoryLabel: 'الفئة',
      emptyFilter: 'لا توجد قطع تطابق خيارات التصفية المحددة.',
      resetFilters: 'إعادة تعيين التصفية',
    },
    pdp: {
      finish: 'التشطيب',
      size: 'المقاس',
      sizeGuide: 'دليل المقاسات',
      addToBag: 'أضف إلى الحقيبة',
      addedToBag: 'تمت الإضافة إلى الحقيبة',
      viewBag: 'عرض الحقيبة',
      inspect: 'معاينة',
      view: 'زاوية',
      codNote:
        'الدفع عند الاستلام متاح عبر 58 ولاية · توصيل مجاني للطلبات فوق 75,000 د.ج',
      sizeGuideTitle: 'قياسات القطعة (سم)',
      sizeGuideFootnote:
        'قياسات مسطحة للجزء الخارجي من القطعة. يرجى السماح بهامش 1–2 سم حسب نوع النسيج.',
      sizeCol: 'المقاس',
      chestCol: 'الصدر',
      shoulderCol: 'الكتف',
      lengthCol: 'الطول',
    },
    bag: {
      title: 'حقيبة التسوق',
      emptyTitle: 'الحقيبة فارغة',
      emptyBody: 'اختر التشطيب والمقاس لأي قطعة لإضافتها إلى حقيبتك.',
      remove: 'حذف',
      subtotal: 'المجموع الفرعي',
      delivery: 'التوصيل (58 ولاية)',
      free: 'مجاني',
      freeThresholdHint: 'شحن مجاني للطلبات التي تتجاوز 75,000 د.ج.',
      total: 'الإجمالي المستحق',
      codBadge: 'الدفع عند الاستلام · الجزائر',
      proceedToCod: 'إتمام الطلب (الدفع عند الاستلام)',
      codTitle: 'تأكيد عنوان التوصيل',
      fullName: 'الاسم الكامل',
      phone: 'رقم الهاتف (+213)',
      wilayaAddress: 'الولاية والعنوان الكامل',
      postalCode: 'الرمز البريدي',
      confirmCodOrder: 'تأكيد الطلب',
      backToBag: 'العودة إلى الحقيبة',
      orderConfirmed: 'تم تأكيد الطلب',
      dispatchTitle: 'جاري تجهيز الشحنة',
      dispatchBody:
        'تم حجز قطعك المرقمة. سيتصل بك مندوب التوصيل لتنسيق التسليم في ولايتك.',
      paymentMethodLabel: 'طريقة الدفع',
      paymentMethodValue: 'الدفع عند الاستلام (د.ج)',
      returnToStore: 'العودة إلى المتجر',
      validationError:
        'يرجى إدخال الاسم ورقم الهاتف والعنوان والرمز البريدي.',
    },
    vision: {
      kicker: 'البيان · الجزائر / برلين',
      heading: 'الشكل مختزل إلى صمت معماري خالص',
      p1: 'تطور IRON THEORY قطعاً تقنية خالية من الزخرفة، مرتكزة على النسب الوحشية لتلائم قسوة الشتاء وخفة الصيف. من المعاطف الصوفية الثقيلة إلى الكتان العضوي المسامي، كل تصميم يرفض الفائض.',
      p2: 'تُنتج كل قطعة في دفعات مرقمة داخل ورش متخصصة لتجمع بين الحماية العملية والوقار المعماري.',
      pillars: [
        {
          label: '01. الخامات',
          value: 'نايلون ثلاثي الطبقات، صوف بكر، ميرينو وكتان عضوي مسامي',
        },
        {
          label: '02. التفاصيل',
          value: 'سحابات معدنية مطفية ونعال مطاطية سميكة معزولة',
        },
        {
          label: '03. الإنتاج',
          value: 'سلاسل إنتاج صغيرة مرقمة للرجال والنساء والجنسين',
        },
      ],
      cta: 'استعراض المعطف الرئيسي',
    },
    magazine: {
      kicker: 'الأرشيف التحريري',
      heading: 'مجلة IRON THEORY',
      cta: 'اكتشف القطعة المرتبطة',
    },
    footer: {
      rights: '© 2026 IRON THEORY. جميع الحقوق محفوظة.',
    },
  },
};
