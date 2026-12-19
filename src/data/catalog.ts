import { Locale } from './i18n';

export type LocalizedText = Record<Locale, string>;

export interface ProductVariant {
  id: string;
  name: LocalizedText;
  sku: string;
  priceDzd: number;
  stockRemaining: number;
  image: string;
  detailImages: string[];
  swatchHex: string;
}

export interface ProductSpec {
  label: LocalizedText;
  value: LocalizedText;
}

export type ProductGender = 'Men' | 'Women' | 'Unisex';
export type ProductSeason = 'Winter' | 'Summer' | 'All-Season';
export type ProductCategory =
  | 'Outerwear'
  | 'Footwear'
  | 'Tailoring'
  | 'Knitwear'
  | 'Shirts & Tees'
  | 'Dresses & Sets'
  | 'Accessories';

export interface Product {
  id: string;
  code: string;
  gender: ProductGender;
  season: ProductSeason;
  category: ProductCategory;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  sizes: string[];
  sizeNote: LocalizedText;
  variants: ProductVariant[];
  specs: ProductSpec[];
}

export const CATALOG: Product[] = [
  {
    id: 'monolith-shell',
    code: 'IT-014',
    gender: 'Unisex',
    season: 'Winter',
    category: 'Outerwear',
    title: {
      en: 'MONOLITH TECHNICAL SHELL',
      fr: 'PARKA TECHNIQUE MONOLITH',
      ar: 'معطف مونوليث التقني',
    },
    subtitle: {
      en: '3-Layer Matte Membrane Parka',
      fr: 'Parka à membrane mate 3 couches',
      ar: 'معطف واقٍ بغشاء مطفي ثلاثي الطبقات',
    },
    description: {
      en: 'Engineered from dense Japanese 3-layer matte polyamide with storm-sealed collar geometry and concealed anodized hardware. Cut in a structured architectural silhouette with articulated sleeve volume.',
      fr: 'Conçue en polyamide japonais mat 3 couches haute densité avec col tempête thermosoudé et quincaillerie anodisée dissimulée. Coupe architecturale structurée à manches articulées.',
      ar: 'مصمم من البولياميد الياباني المطفي ثلاثي الطبقات عالي الكثافة مع ياقة محكمة ضد الرياح وسحابات معدنية مخفية. قصة معمارية مهيكلة بأكمام منحوتة.',
    },
    sizes: ['01 / S', '02 / M', '03 / L', '04 / XL'],
    sizeNote: {
      en: 'Relaxed architectural fit. Take your standard size.',
      fr: 'Coupe architecturale ample. Prenez votre taille habituelle.',
      ar: 'قصة معمارية مريحة. اختر مقاسك المعتاد.',
    },
    variants: [
      {
        id: 'obsidian-matte',
        name: {
          en: 'Obsidian Matte',
          fr: 'Obsidienne Mat',
          ar: 'أسود أوبسيديان مطفي',
        },
        sku: 'IT-014-OBS',
        priceDzd: 118000,
        stockRemaining: 2,
        image: '/src/assets/images/product_jacket_obsidian_1797529485002.jpg',
        detailImages: [
          '/src/assets/images/product_jacket_obsidian_1797529485002.jpg',
          '/src/assets/images/product_jacket_detail_1797529486563.jpg',
        ],
        swatchHex: '#141414',
      },
      {
        id: 'ash-concrete',
        name: {
          en: 'Ash Concrete',
          fr: 'Béton Cendré',
          ar: 'رمادي خرساني',
        },
        sku: 'IT-014-ASH',
        priceDzd: 118000,
        stockRemaining: 4,
        image: '/src/assets/images/product_jacket_ash_1797529484582.jpg',
        detailImages: ['/src/assets/images/product_jacket_ash_1797529484582.jpg'],
        swatchHex: '#7A7C78',
      },
      {
        id: 'raw-bone',
        name: {
          en: 'Raw Bone',
          fr: 'Os Brut',
          ar: 'عاجي خام',
        },
        sku: 'IT-014-BON',
        priceDzd: 124000,
        stockRemaining: 1,
        image: '/src/assets/images/product_jacket_bone_1797529485061.jpg',
        detailImages: ['/src/assets/images/product_jacket_bone_1797529485061.jpg'],
        swatchHex: '#DCD8CE',
      },
    ],
    specs: [
      {
        label: { en: 'Fabrication', fr: 'Matière', ar: 'النسيج' },
        value: {
          en: '100% High-Density Japanese 3L Nylon (285 GSM)',
          fr: '100 % Nylon japonais 3L haute densité (285 g/m²)',
          ar: 'نايلون ياباني ثلاثي الطبقات 100% (285 جم/م²)',
        },
      },
      {
        label: { en: 'Construction', fr: 'Construction', ar: 'التصنيع' },
        value: {
          en: 'Ultrasonic 14mm taped internal seams, storm placket',
          fr: 'Coutures internes thermosoudées 14 mm, patte tempête',
          ar: 'درزات داخلية معزولة 14 ملم بالموجات فوق الصوتية',
        },
      },
      {
        label: { en: 'Origin', fr: 'Origine', ar: 'المنشأ' },
        value: {
          en: 'Designed in Berlin · Crafted in Porto',
          fr: 'Dessiné à Berlin · Confectionné à Porto',
          ar: 'صُمم في برلين · صُنع في بورتو',
        },
      },
    ],
  },
  {
    id: 'felted-wool-overcoat',
    code: 'IT-019',
    gender: 'Men',
    season: 'Winter',
    category: 'Outerwear',
    title: {
      en: 'FELTED WOOL TRENCH OVERCOAT',
      fr: 'MANTEAU TRENCH EN LAINE FEUTRÉE',
      ar: 'معطف ترنش من الصوف المضغوط',
    },
    subtitle: {
      en: 'Full-Length Double-Faced Wool Coat',
      fr: 'Manteau long en laine double face',
      ar: 'معطف طويل من الصوف المضغوط مزدوج الوجه',
    },
    description: {
      en: 'Heavyweight felted virgin wool trench cut to fall cleanly below the knee. Features broad architectural lapels, concealed horn-button placket, and an integrated waist cinch strap.',
      fr: 'Trench en laine vierge feutrée épaisse tombant sous le genou. Larges revers architecturaux, patte à boutons en corne dissimulée et sangle de taille intégrée.',
      ar: 'معطف طويل من الصوف البكر المضغوط يمتد بانسيابية أسفل الركبة، مع طية صدر عريضة وأزرار مخفية وحزام خصر مدمج.',
    },
    sizes: ['01 / S', '02 / M', '03 / L', '04 / XL'],
    sizeNote: {
      en: 'Generous overcoat drape engineered to layer over tailoring.',
      fr: 'Volume ample conçu pour se superposer sur un blazer.',
      ar: 'قصة واسعة مصممة للارتداء فوق البدل والكنزات.',
    },
    variants: [
      {
        id: 'charcoal-obsidian',
        name: {
          en: 'Charcoal Obsidian',
          fr: 'Anthracite Obsidienne',
          ar: 'فحمي داكن',
        },
        sku: 'IT-019-CHR',
        priceDzd: 148000,
        stockRemaining: 2,
        image: '/src/assets/images/product_overcoat_slate_1797536114629.jpg',
        detailImages: ['/src/assets/images/product_overcoat_slate_1797536114629.jpg'],
        swatchHex: '#1D1E1D',
      },
    ],
    specs: [
      {
        label: { en: 'Fabrication', fr: 'Matière', ar: 'النسيج' },
        value: {
          en: '100% Double-Faced Felted Virgin Wool (640 GSM)',
          fr: '100 % Laine vierge feutrée double face (640 g/m²)',
          ar: 'صوف بكر مضغوط مزدوج الوجه 100% (640 جم/م²)',
        },
      },
      {
        label: { en: 'Origin', fr: 'Origine', ar: 'المنشأ' },
        value: {
          en: 'Crafted in Northern Italy',
          fr: 'Confectionné dans le Nord de l’Italie',
          ar: 'صُنع في شمال إيطاليا',
        },
      },
    ],
  },
  {
    id: 'baffle-down-puffer',
    code: 'IT-022',
    gender: 'Men',
    season: 'Winter',
    category: 'Outerwear',
    title: {
      en: 'BAFFLE DOWN PUFFER JACKET',
      fr: 'DOUDOUNE ARCHITECTURALE MATELASSÉE',
      ar: 'سترة شتوية منفوخة بالريش',
    },
    subtitle: {
      en: '750-Fill Matte Ripstop Down Shell',
      fr: 'Doudoune ripstop mate 750 cuin',
      ar: 'سترة معزولة بريش الإوز ونسيج ريبستوب مطفي',
    },
    description: {
      en: 'Boxy cold-weather puffer insulated with high-loft recycled down inside windproof matte nylon baffles. Finished with an architectural high stand collar and concealed storm zipper.',
      fr: 'Doudoune carrée grand froid garnie de duvet haute isolation dans des caissons en nylon mat coupe-vent. Col montant sculptural et glissière dissimulée.',
      ar: 'سترة شتوية مربعة القصة معزولة بريش عالي الكثافة داخل حجيرات نايلون مقاومة للرياح، مع ياقة عالية مهيكلة وسحاب مخفي.',
    },
    sizes: ['01 / S', '02 / M', '03 / L', '04 / XL'],
    sizeNote: {
      en: 'Boxy cropped volume. Take standard size.',
      fr: 'Volume court et carré. Prenez votre taille habituelle.',
      ar: 'حجم مربع مريح. اختر مقاسك المعتاد.',
    },
    variants: [
      {
        id: 'obsidian-ripstop',
        name: {
          en: 'Obsidian Ripstop',
          fr: 'Ripstop Obsidienne',
          ar: 'أسود ريبستوب مطفي',
        },
        sku: 'IT-022-BLK',
        priceDzd: 132000,
        stockRemaining: 3,
        image: '/src/assets/images/product_puffer_winter_1797536740275.jpg',
        detailImages: ['/src/assets/images/product_puffer_winter_1797536740275.jpg'],
        swatchHex: '#151515',
      },
    ],
    specs: [
      {
        label: { en: 'Insulation', fr: 'Isolation', ar: 'العزل' },
        value: {
          en: '90/10 Recycled Goose Down (750 Fill Power)',
          fr: '90/10 Duvet d’oie recyclé (750 cuin)',
          ar: '90/10 ريش إوز معاد تدويره (قوة ملء 750)',
        },
      },
      {
        label: { en: 'Shell', fr: 'Tissu externe', ar: 'الطبقة الخارجية' },
        value: {
          en: 'Water-repellent matte Japanese micro-ripstop',
          fr: 'Micro-ripstop japonais mat déperlant',
          ar: 'مايكرو ريبستوب ياباني مطفي طارد للماء',
        },
      },
    ],
  },
  {
    id: 'belted-wool-wrap-coat',
    code: 'IT-025',
    gender: 'Women',
    season: 'Winter',
    category: 'Outerwear',
    title: {
      en: 'BELTED WOOL WRAP COAT',
      fr: 'MANTEAU PEIGNOIR EN LAINE CEINTURÉ',
      ar: 'معطف نسائي صوفي بحزام خصر',
    },
    subtitle: {
      en: 'Women’s Sculptural Double-Faced Coat',
      fr: 'Manteau femme sculpté en laine double face',
      ar: 'معطف نسائي من الصوف مزدوج الوجه بياقة واسعة',
    },
    description: {
      en: 'Hand-finished double-faced virgin wool wrap coat with an architectural shawl collar and detachable tonal tie belt. Designed for fluid drape over winter knitwear.',
      fr: 'Manteau portefeuille fini main en laine vierge double face avec col châle architectural et ceinture ton sur ton amovible.',
      ar: 'معطف نسائي مشطّب يدوياً من الصوف البكر مزدوج الوجه، يتميز بياقة شال عريضة وحزام خصر متطابق قابل للإزالة.',
    },
    sizes: ['34 FR', '36 FR', '38 FR', '40 FR'],
    sizeNote: {
      en: 'Relaxed wrap silhouette. Take your usual size.',
      fr: 'Coupe fluide croisée. Prenez votre taille habituelle.',
      ar: 'قصة ملفوفة مريحة. اختر مقاسك المعتاد.',
    },
    variants: [
      {
        id: 'stone-ash',
        name: {
          en: 'Stone Ash',
          fr: 'Gris Pierre',
          ar: 'رمادي حجري',
        },
        sku: 'IT-025-STN',
        priceDzd: 138000,
        stockRemaining: 2,
        image: '/src/assets/images/product_womens_winter_coat_1797536741533.jpg',
        detailImages: [
          '/src/assets/images/product_womens_winter_coat_1797536741533.jpg',
        ],
        swatchHex: '#7F7F7B',
      },
    ],
    specs: [
      {
        label: { en: 'Fabrication', fr: 'Matière', ar: 'النسيج' },
        value: {
          en: '90% Virgin Wool, 10% Cashmere Double-Face',
          fr: '90 % Laine vierge, 10 % Cachemire double face',
          ar: '90% صوف بكر، 10% كشمير مزدوج الوجه',
        },
      },
      {
        label: { en: 'Origin', fr: 'Origine', ar: 'المنشأ' },
        value: {
          en: 'Crafted in Northern Italy',
          fr: 'Confectionné dans le Nord de l’Italie',
          ar: 'صُنع في شمال إيطاليا',
        },
      },
    ],
  },
  {
    id: 'monolith-derby-boot',
    code: 'IT-029',
    gender: 'Men',
    season: 'Winter',
    category: 'Footwear',
    title: {
      en: 'MONOLITH LUG DERBY BOOT',
      fr: 'BOTTINE DERBY À SEMELLE CRANTÉE',
      ar: 'حذاء ديربي بنعل مونوليث بارز',
    },
    subtitle: {
      en: 'Full-Grain Calfskin Architectural Boot',
      fr: 'Bottine architecturale en cuir de veau pleine fleur',
      ar: 'حذاء معماري من جلد العجل الكامل',
    },
    description: {
      en: 'Sculptural high-ankle derby constructed from vegetable-tanned Italian calfskin over a custom monolithic vulcanized rubber lug sole. Reinforced heel counter with raw-edge storm welt.',
      fr: 'Derby montante sculpturale en cuir de veau italien tannage végétal sur semelle crantée monolithique en caoutchouc vulcanisé.',
      ar: 'حذاء ديربي مرتفع الكاحل مصنوع من جلد العجل الإيطالي المدبوغ نباتياً فوق نعل مطاطي مبركن سميك مع كعب مقوى.',
    },
    sizes: ['40 EU', '41 EU', '42 EU', '43 EU', '44 EU'],
    sizeNote: {
      en: 'True to European sizing. Half sizes should size down.',
      fr: 'Pointure européenne exacte.',
      ar: 'مقاس أوروبي دقيق.',
    },
    variants: [
      {
        id: 'matte-black-calf',
        name: {
          en: 'Matte Black Calf',
          fr: 'Veau Noir Mat',
          ar: 'جلد عجل أسود مطفي',
        },
        sku: 'IT-029-BLK',
        priceDzd: 86000,
        stockRemaining: 3,
        image: '/src/assets/images/product_boot_monolith_1797529486298.jpg',
        detailImages: ['/src/assets/images/product_boot_monolith_1797529486298.jpg'],
        swatchHex: '#121212',
      },
    ],
    specs: [
      {
        label: { en: 'Upper', fr: 'Tige', ar: 'الجزء العلوي' },
        value: {
          en: '1.8mm Full-grain vegetable-tanned Italian calfskin',
          fr: 'Cuir de veau italien tannage végétal 1,8 mm',
          ar: 'جلد عجل إيطالي كامل بسماكة 1.8 ملم',
        },
      },
      {
        label: { en: 'Sole Unit', fr: 'Semelle', ar: 'النعل' },
        value: {
          en: '45mm custom brutalist-cleat vulcanized rubber',
          fr: 'Caoutchouc vulcanisé cranté 45 mm',
          ar: 'مطاط مبركن بارز بارتفاع 45 ملم',
        },
      },
    ],
  },
  {
    id: 'architectural-chelsea-boot',
    code: 'IT-034',
    gender: 'Women',
    season: 'Winter',
    category: 'Footwear',
    title: {
      en: 'ARCHITECTURAL CHELSEA BOOT',
      fr: 'CHELSEA BOOT ARCHITECTURALE',
      ar: 'حذاء تشيلسي معماري',
    },
    subtitle: {
      en: 'Women’s Pull-On Calfskin Ankle Boot',
      fr: 'Bottine Chelsea femme en cuir de veau',
      ar: 'حذاء تشيلسي نسائي من جلد العجل',
    },
    description: {
      en: 'Laceless monolithic Chelsea silhouette featuring high-tension matte elastic gussets, reinforced woven heel pull, and deep-tread vulcanized outsole.',
      fr: 'Silhouette Chelsea monolithique sans lacets dotée d’empiècements élastiques haute tension et semelle crantée profonde.',
      ar: 'تصميم تشيلسي أحادي بدون أربطة مع جوانب مرنة عالية الشد وحلقة سحب خلفية معززة ونعل سميك مقاوم للانزلاق.',
    },
    sizes: ['36 EU', '37 EU', '38 EU', '39 EU', '40 EU'],
    sizeNote: {
      en: 'Snug ankle collar softens after initial wear. True to EU size.',
      fr: 'Maintien ajusté à la cheville. Pointure européenne standard.',
      ar: 'عنق محكم يلين مع الارتداء. مقاس أوروبي قياسي.',
    },
    variants: [
      {
        id: 'obsidian-calf',
        name: {
          en: 'Obsidian Calf',
          fr: 'Veau Obsidienne',
          ar: 'جلد أسود داكن',
        },
        sku: 'IT-034-BLK',
        priceDzd: 82000,
        stockRemaining: 2,
        image: '/src/assets/images/product_chelsea_boot_1797536114652.jpg',
        detailImages: ['/src/assets/images/product_chelsea_boot_1797536114652.jpg'],
        swatchHex: '#151515',
      },
    ],
    specs: [
      {
        label: { en: 'Upper', fr: 'Tige', ar: 'الجزء العلوي' },
        value: {
          en: 'Box-finished full-grain calfskin with matte elastic panels',
          fr: 'Cuir de veau pleine fleur lisse et empiècements mats',
          ar: 'جلد عجل طبيعي أملس مع جوانب مطاطية مطفية',
        },
      },
      {
        label: { en: 'Origin', fr: 'Origine', ar: 'المنشأ' },
        value: {
          en: 'Crafted in Marche, Italy',
          fr: 'Fabriqué dans les Marches, Italie',
          ar: 'صُنع في ماركي، إيطاليا',
        },
      },
    ],
  },
  {
    id: 'heavy-merino-crewneck',
    code: 'IT-041',
    gender: 'Men',
    season: 'Winter',
    category: 'Knitwear',
    title: {
      en: 'HEAVY RIBBED MERINO KNIT',
      fr: 'PULL MÉRINOS CÔTELÉ LOURD',
      ar: 'كنزة ميرينو محبوكة ثقيلة',
    },
    subtitle: {
      en: '5-Gauge Architectural Ribbed Crewneck',
      fr: 'Pull col rond côtelé jauge 5',
      ar: 'كنزة بياقة دائرية محبوكة بعيار 5',
    },
    description: {
      en: 'Knit from 5-gauge extra-fine Australian merino wool in a dense horizontal rib that holds structural volume across the chest and dropped shoulder seam.',
      fr: 'Tricoté en laine mérinos extra-fine jauge 5 à côtes horizontales denses offrant une tenue sculpturale aux épaules tombantes.',
      ar: 'محبوكة من صوف الميرينو فائق النعومة بعيار 5 بتضليع أفقي كثيف يحافظ على حجمه البنيوي عند الأكتاف.',
    },
    sizes: ['01 / S', '02 / M', '03 / L', '04 / XL'],
    sizeNote: {
      en: 'Dropped shoulder cut with ribbed cuffs.',
      fr: 'Épaules tombantes et poignets côtelés.',
      ar: 'أكتاف منسدلة وأساور مضلعة.',
    },
    variants: [
      {
        id: 'obsidian-wool',
        name: {
          en: 'Obsidian Wool',
          fr: 'Laine Obsidienne',
          ar: 'صوف أسود أوبسيديان',
        },
        sku: 'IT-041-BLK',
        priceDzd: 49000,
        stockRemaining: 5,
        image: '/src/assets/images/product_knit_merino_1797536113989.jpg',
        detailImages: ['/src/assets/images/product_knit_merino_1797536113989.jpg'],
        swatchHex: '#151515',
      },
    ],
    specs: [
      {
        label: { en: 'Fabrication', fr: 'Matière', ar: 'النسيج' },
        value: {
          en: '100% Extra-Fine Combed Merino Wool (880g)',
          fr: '100 % Laine mérinos peignée extra-fine (880 g)',
          ar: 'صوف ميرينو ممشط فائق النعومة 100% (880 جم)',
        },
      },
      {
        label: { en: 'Origin', fr: 'Origine', ar: 'المنشأ' },
        value: {
          en: 'Knitted in Biella, Italy',
          fr: 'Tricoté à Biella, Italie',
          ar: 'حِيكت في بييلا، إيطاليا',
        },
      },
    ],
  },
  {
    id: 'funnel-neck-knit',
    code: 'IT-046',
    gender: 'Women',
    season: 'Winter',
    category: 'Knitwear',
    title: {
      en: 'HIGH-COLLAR FUNNEL KNIT',
      fr: 'PULL COL CHEMINÉE ARCHITECTURAL',
      ar: 'كنزة بياقة مرتفعة معمارية',
    },
    subtitle: {
      en: 'Vertical Fisherman-Rib Wool Pullover',
      fr: 'Pull col cheminée en laine côte anglaise',
      ar: 'كنزة صوفية بياقة أنبوبية وتضليع عمودي',
    },
    description: {
      en: 'Substantial vertical fisherman-rib knit crowned with a self-supporting funnel collar designed to stand upright against winter wind without collapsing.',
      fr: 'Maille côte anglaise épaisse surmontée d’un col cheminée autoportant conçu pour rester droit face au vent hivernal.',
      ar: 'حياكة صوفية عمودية ثقيلة تتوجها ياقة مرتفعة قائمة بذاتها توفر حماية دافئة دون أن تنثني.',
    },
    sizes: ['01 / S', '02 / M', '03 / L', '04 / XL'],
    sizeNote: {
      en: 'Slightly cropped boxy torso with elongated sleeve.',
      fr: 'Buste légèrement court et manches allongées.',
      ar: 'جذع مربع أقصر قليلاً مع أكمام ممدودة.',
    },
    variants: [
      {
        id: 'ash-stone',
        name: {
          en: 'Ash Stone',
          fr: 'Pierre Cendrée',
          ar: 'رمادي حجري',
        },
        sku: 'IT-046-ASH',
        priceDzd: 54000,
        stockRemaining: 1,
        image: '/src/assets/images/product_knit_funnel_1797536115475.jpg',
        detailImages: ['/src/assets/images/product_knit_funnel_1797536115475.jpg'],
        swatchHex: '#7B7D79',
      },
    ],
    specs: [
      {
        label: { en: 'Fabrication', fr: 'Matière', ar: 'النسيج' },
        value: {
          en: '85% Virgin Merino Wool, 15% Cashmere Blend',
          fr: '85 % Laine mérinos vierge, 15 % Cachemire',
          ar: '85% صوف ميرينو بكر، 15% كشمير',
        },
      },
      {
        label: { en: 'Origin', fr: 'Origine', ar: 'المنشأ' },
        value: {
          en: 'Knitted in Biella, Italy',
          fr: 'Tricoté à Biella, Italie',
          ar: 'حِيكت في بييلا، إيطاليا',
        },
      },
    ],
  },
  {
    id: 'boxy-wool-blazer',
    code: 'IT-011',
    gender: 'Women',
    season: 'Winter',
    category: 'Tailoring',
    title: {
      en: 'BOXY VIRGIN WOOL BLAZER',
      fr: 'BLAZER ARCHITECTURAL EN LAINE',
      ar: 'بليزر صوف بكر بقصة مربعة',
    },
    subtitle: {
      en: 'Concealed-Placket Structured Jacket',
      fr: 'Veste structurée à boutonnage dissimulé',
      ar: 'سترة مفصلة بإغلاق مخفي وأكتاف مهيكلة',
    },
    description: {
      en: 'Reduced tailored jacket stripped of external pockets and visible buttons. Built on a squared shoulder canvas with deep storm-flap cuffs and smooth concealed closure.',
      fr: 'Veste de tailleur épurée dépourvue de poches apparentes. Épaule carrée structurée, poignets profonds et boutonnage entièrement dissimulé.',
      ar: 'سترة تفصيلية خالية من الجيوب الظاهرة، مبنية على أكتاف مربعة مهيكلة وأكمام بحواف عريضة وإغلاق أمامي مخفي.',
    },
    sizes: ['34 FR', '36 FR', '38 FR', '40 FR'],
    sizeNote: {
      en: 'Boxy cropped proportion pairing directly with IT-008 trouser.',
      fr: 'Proportion carrée s’associant parfaitement au pantalon IT-008.',
      ar: 'قصة مربعة متناسقة مع بنطال IT-008.',
    },
    variants: [
      {
        id: 'deep-charcoal',
        name: {
          en: 'Deep Charcoal',
          fr: 'Anthracite Profond',
          ar: 'رمادي فحمي عميق',
        },
        sku: 'IT-011-CHR',
        priceDzd: 94000,
        stockRemaining: 3,
        image: '/src/assets/images/product_blazer_charcoal_1797536114531.jpg',
        detailImages: ['/src/assets/images/product_blazer_charcoal_1797536114531.jpg'],
        swatchHex: '#2B2C2E',
      },
    ],
    specs: [
      {
        label: { en: 'Fabrication', fr: 'Matière', ar: 'النسيج' },
        value: {
          en: '100% High-Twist Virgin Wool Barathea',
          fr: '100 % Laine vierge haute torsion Barathea',
          ar: 'صوف بكر عالي الالتواء 100%',
        },
      },
      {
        label: { en: 'Origin', fr: 'Origine', ar: 'المنشأ' },
        value: {
          en: 'Crafted in Porto',
          fr: 'Confectionné à Porto',
          ar: 'صُنع في بورتو',
        },
      },
    ],
  },
  {
    id: 'pleated-column-trouser',
    code: 'IT-008',
    gender: 'Unisex',
    season: 'All-Season',
    category: 'Tailoring',
    title: {
      en: 'COLUMN PLEATED TROUSER',
      fr: 'PANTALON PLISSÉ COLONNE',
      ar: 'بنطال مطوي بقصة عمودية',
    },
    subtitle: {
      en: 'Wide-Leg Virgin Wool & Technical Nylon',
      fr: 'Pantalon large en laine vierge et nylon technique',
      ar: 'بنطال واسع من الصوف البكر والنايلون التقني',
    },
    description: {
      en: 'Deep twin-pleated front creates an uninterrupted vertical column from waist to hem. Woven from a crisp dry-hand virgin wool and high-tenacity nylon blend that holds sharp architectural creases.',
      fr: 'Le double pli profond crée une colonne verticale nette de la taille à l’ourlet. Tissé en mélange sec de laine vierge et nylon haute ténacité.',
      ar: 'ثنيات أمامية مزدوجة عميقة تمنح امتداداً عمودياً مستقيماً من الخصر حتى الحاشية، من مزيج الصوف البكر والنايلون المتين.',
    },
    sizes: ['01 / S', '02 / M', '03 / L', '04 / XL'],
    sizeNote: {
      en: 'Mid-rise wide silhouette with full-length hem.',
      fr: 'Taille mi-haute, jambe large toute longueur.',
      ar: 'خصر متوسط وقصة واسعة بطول كامل.',
    },
    variants: [
      {
        id: 'charcoal-slate',
        name: {
          en: 'Charcoal Slate',
          fr: 'Ardoise Anthracite',
          ar: 'رمادي أردوازي',
        },
        sku: 'IT-008-CHR',
        priceDzd: 58000,
        stockRemaining: 2,
        image: '/src/assets/images/product_trouser_cargo_1797529486614.jpg',
        detailImages: ['/src/assets/images/product_trouser_cargo_1797529486614.jpg'],
        swatchHex: '#333436',
      },
    ],
    specs: [
      {
        label: { en: 'Fabrication', fr: 'Matière', ar: 'النسيج' },
        value: {
          en: '72% Virgin Wool, 28% High-Tenacity Polyamide',
          fr: '72 % Laine vierge, 28 % Polyamide haute ténacité',
          ar: '72% صوف بكر، 28% بولياميد عالي المتانة',
        },
      },
      {
        label: { en: 'Origin', fr: 'Origine', ar: 'المنشأ' },
        value: {
          en: 'Crafted in Porto',
          fr: 'Confectionné à Porto',
          ar: 'صُنع في بورتو',
        },
      },
    ],
  },
  {
    id: 'raw-linen-shirt',
    code: 'IT-061',
    gender: 'Men',
    season: 'Summer',
    category: 'Shirts & Tees',
    title: {
      en: 'RAW LINEN ARCHITECTURAL SHIRT',
      fr: 'CHEMISE ARCHITECTURALE EN LIN BRUT',
      ar: 'قميص كتان خام بقصة معمارية',
    },
    subtitle: {
      en: 'Breathable Belgian Linen Mandarin Shirt',
      fr: 'Chemise col officier respirante en lin belge',
      ar: 'قميص صيفي مسامي من الكتان البلجيكي بياقة منخفضة',
    },
    description: {
      en: 'Cut in crisp heavyweight organic Belgian linen with a minimal stand collar, concealed mother-of-pearl placket, and wide dropped shoulders built for warm summer airflow.',
      fr: 'Coupée dans un lin belge biologique épais avec col officier minimaliste, patte dissimulée en nacre et épaules tombantes respirantes pour l’été.',
      ar: 'مصمم من الكتان البلجيكي العضوي المتين بياقة منخفضة بسيطة وأزرار صدف مخفية وأكتاف منسدلة للتهوية المثالية في الصيف.',
    },
    sizes: ['01 / S', '02 / M', '03 / L', '04 / XL'],
    sizeNote: {
      en: 'Boxy summer drape. Take standard size.',
      fr: 'Coupe ample estivale. Prenez votre taille habituelle.',
      ar: 'قصة صيفية مريحة. اختر مقاسك المعتاد.',
    },
    variants: [
      {
        id: 'raw-ecru-linen',
        name: {
          en: 'Raw Ecru',
          fr: 'Écru Brut',
          ar: 'بيج كتان خام',
        },
        sku: 'IT-061-ECR',
        priceDzd: 34000,
        stockRemaining: 4,
        image: '/src/assets/images/product_linen_shirt_summer_1797536744641.jpg',
        detailImages: [
          '/src/assets/images/product_linen_shirt_summer_1797536744641.jpg',
        ],
        swatchHex: '#E5E0D5',
      },
    ],
    specs: [
      {
        label: { en: 'Fabrication', fr: 'Matière', ar: 'النسيج' },
        value: {
          en: '100% Unbleached Organic Belgian Linen (210 GSM)',
          fr: '100 % Lin belge biologique non blanchi (210 g/m²)',
          ar: 'كتان بلجيكي عضوي غير مبيض 100% (210 جم/م²)',
        },
      },
      {
        label: { en: 'Origin', fr: 'Origine', ar: 'المنشأ' },
        value: {
          en: 'Crafted in Porto',
          fr: 'Confectionné à Porto',
          ar: 'صُنع في بورتو',
        },
      },
    ],
  },
  {
    id: 'summer-tee-shorts-set',
    code: 'IT-064',
    gender: 'Men',
    season: 'Summer',
    category: 'Shirts & Tees',
    title: {
      en: 'COMBED COTTON TEE & SHORTS SET',
      fr: 'ENSEMBLE TEE-SHIRT & SHORT PLISSÉ',
      ar: 'طقم تيشيرت قطني وشورت مطوي صيفي',
    },
    subtitle: {
      en: 'Dry-Touch Box Tee & Pleated Technical Shorts',
      fr: 'Tee-shirt carré coton sec et short technique plissé',
      ar: 'تيشيرت قطني مربع القصة مع شورت صيفي مطوي',
    },
    description: {
      en: 'Two-piece summer uniform pairing a breathable 240 GSM combed cotton box tee with tailored knee-length pleated shorts in crisp tropical-weight cotton-nylon.',
      fr: 'Ensemble estival deux pièces associant un tee-shirt carré en coton peigné 240 g/m² à un short plissé longueur genou en coton-nylon léger.',
      ar: 'طقم صيفي من قطعتين يجمع بين تيشيرت قطني مسامي بوزن 240 جم وشورت مطوي بطول الركبة من مزيج القطن والنايلون الخفيف.',
    },
    sizes: ['01 / S', '02 / M', '03 / L', '04 / XL'],
    sizeNote: {
      en: 'Relaxed summer fit sold as a coordinated set.',
      fr: 'Coupe décontractée d’été vendue en ensemble coordonné.',
      ar: 'قصة صيفية مريحة تُباع كطقم متناسق من قطعتين.',
    },
    variants: [
      {
        id: 'washed-charcoal',
        name: {
          en: 'Washed Charcoal',
          fr: 'Anthracite Délavé',
          ar: 'فحمي مغسول',
        },
        sku: 'IT-064-CHR',
        priceDzd: 42000,
        stockRemaining: 3,
        image: '/src/assets/images/product_summer_shorts_tee_1797536741013.jpg',
        detailImages: [
          '/src/assets/images/product_summer_shorts_tee_1797536741013.jpg',
        ],
        swatchHex: '#3B3C3E',
      },
    ],
    specs: [
      {
        label: { en: 'Top', fr: 'Haut', ar: 'التيشيرت' },
        value: {
          en: '100% High-Twist Breathable Combed Cotton (240 GSM)',
          fr: '100 % Coton peigné haute torsion respirant (240 g/m²)',
          ar: 'قطن ممشط عالي الالتواء مسامي 100% (240 جم/م²)',
        },
      },
      {
        label: { en: 'Shorts', fr: 'Short', ar: 'الشورت' },
        value: {
          en: '65% Cotton, 35% Lightweight Technical Polyamide',
          fr: '65 % Coton, 35 % Polyamide technique léger',
          ar: '65% قطن، 35% بولياميد تقني خفيف الوزن',
        },
      },
    ],
  },
  {
    id: 'linen-column-dress',
    code: 'IT-068',
    gender: 'Women',
    season: 'Summer',
    category: 'Dresses & Sets',
    title: {
      en: 'SLEEVELESS LINEN COLUMN DRESS',
      fr: 'ROBE COLONNE SANS MANCHES EN LIN',
      ar: 'فستان كتان صيفي بقصة عمودية',
    },
    subtitle: {
      en: 'Women’s Structured Summer Midi Dress',
      fr: 'Robe midi architecturale femme en lin',
      ar: 'فستان ميدي صيفي نسائي بدرزات معمارية',
    },
    description: {
      en: 'Architectural sleeveless column dress constructed with vertical princess seams, clean boat neckline, and a sharp left-leg walking vent in breathable dry-touch linen.',
      fr: 'Robe colonne sans manches à coutures princesse verticales, encolure bateau nette et fente latérale franche en lin sec respirant.',
      ar: 'فستان عمودي بلا أكمام مصمم بدرزات طولية دقيقة وياقة نظيفة مع فتحة جانبية عملية من الكتان الصيفي المسامي.',
    },
    sizes: ['34 FR', '36 FR', '38 FR', '40 FR'],
    sizeNote: {
      en: 'Tailored column cut through waist and hip.',
      fr: 'Coupe colonne ajustée à la taille et aux hanches.',
      ar: 'قصة عمودية متناسقة عند الخصر والورك.',
    },
    variants: [
      {
        id: 'slate-sand',
        name: {
          en: 'Slate Sand',
          fr: 'Sable Ardoise',
          ar: 'رملي أردوازي',
        },
        sku: 'IT-068-SND',
        priceDzd: 56000,
        stockRemaining: 2,
        image: '/src/assets/images/product_summer_dress_set_1797536741077.jpg',
        detailImages: [
          '/src/assets/images/product_summer_dress_set_1797536741077.jpg',
        ],
        swatchHex: '#A7A399',
      },
    ],
    specs: [
      {
        label: { en: 'Fabrication', fr: 'Matière', ar: 'النسيج' },
        value: {
          en: '100% High-Twist European Linen with Cotton Voile Lining',
          fr: '100 % Lin européen haute torsion doublé voile de coton',
          ar: 'كتان أوروبي عالي الالتواء 100% مبطن بفوال القطن',
        },
      },
      {
        label: { en: 'Origin', fr: 'Origine', ar: 'المنشأ' },
        value: {
          en: 'Crafted in Porto',
          fr: 'Confectionné à Porto',
          ar: 'صُنع في بورتو',
        },
      },
    ],
  },
  {
    id: 'two-strap-architectural-sandal',
    code: 'IT-072',
    gender: 'Unisex',
    season: 'Summer',
    category: 'Footwear',
    title: {
      en: 'ARCHITECTURAL TWO-STRAP SANDAL',
      fr: 'SANDALE ARCHITECTURALE DOUBLE BRIDE',
      ar: 'صندل جلدي معماري بحزامين',
    },
    subtitle: {
      en: 'Molded Footbed & Sculpted Lug Sole',
      fr: 'Semelle anatomique et patin cranté sculpté',
      ar: 'وسادة قدم مريحة ونعل مطاطي بارز',
    },
    description: {
      en: 'Brutalist summer footwear crafted with wide vegetable-tanned calfskin straps over an anatomical leather footbed and deep-lugged vulcanized sole.',
      fr: 'Sandale d’été brutaliste à larges brides en veau tannage végétal sur lit de pied anatomique en cuir et semelle crantée vulcanisée.',
      ar: 'صندل صيفي بأحزمة عريضة من جلد العجل المدبوغ نباتياً فوق قاعدة قدم مريحة ونعل مطاطي مبركن منحوت.',
    },
    sizes: ['37 EU', '39 EU', '41 EU', '42 EU', '43 EU'],
    sizeNote: {
      en: 'Unisex EU sizing with hidden hook-and-loop strap adjustment.',
      fr: 'Pointure mixte européenne avec réglage discret par velcro.',
      ar: 'مقاسات أوروبية للجنسين مع تعديل مخفي للأحزمة.',
    },
    variants: [
      {
        id: 'matte-black-strap',
        name: {
          en: 'Matte Black Leather',
          fr: 'Cuir Noir Mat',
          ar: 'جلد أسود مطفي',
        },
        sku: 'IT-072-BLK',
        priceDzd: 46000,
        stockRemaining: 4,
        image: '/src/assets/images/product_summer_sandal_1797536741167.jpg',
        detailImages: [
          '/src/assets/images/product_summer_sandal_1797536741167.jpg',
        ],
        swatchHex: '#151515',
      },
    ],
    specs: [
      {
        label: { en: 'Upper', fr: 'Brides', ar: 'الأحزمة' },
        value: {
          en: 'Full-grain Italian calfskin with soft suede lining',
          fr: 'Cuir de veau italien pleine fleur doublé suède',
          ar: 'جلد عجل إيطالي كامل مبطن بالشمواه الناعم',
        },
      },
      {
        label: { en: 'Origin', fr: 'Origine', ar: 'المنشأ' },
        value: {
          en: 'Crafted in Marche, Italy',
          fr: 'Fabriqué dans les Marches, Italie',
          ar: 'صُنع في ماركي، إيطاليا',
        },
      },
    ],
  },
  {
    id: 'brutalist-crossbody-bag',
    code: 'IT-052',
    gender: 'Unisex',
    season: 'All-Season',
    category: 'Accessories',
    title: {
      en: 'BRUTALIST CROSSBODY BAG',
      fr: 'SAC BANDOULIÈRE BRUTALISTE',
      ar: 'حقيبة كتف جلدية وحشية التصميم',
    },
    subtitle: {
      en: 'Pebbled Calfskin & Anodized Clasp',
      fr: 'Cuir de veau grainé et boucle anodisée',
      ar: 'جلد عجل محبب مع مشبك ألمنيوم مطفي',
    },
    description: {
      en: 'Rigid architectural messenger crafted from full-grain pebbled calfskin with bevelled geometric flap and quick-release anodized aluminum buckle hardware.',
      fr: 'Besace architecturale rigide en cuir de veau grainé pleine fleur avec rabat géométrique biseauté et boucle rapide en aluminium anodisé.',
      ar: 'حقيبة كتف هندسية صلبة مصنوعة من جلد العجل المحبب الكامل مع غطاء مشطوف ومشبك ألمنيوم مؤكسد سريع الفتح.',
    },
    sizes: ['ONE SIZE'],
    sizeNote: {
      en: 'Dimensions: 24 × 29 × 8 cm · Adjustable strap (92–136 cm).',
      fr: 'Dimensions : 24 × 29 × 8 cm · Sangle réglable (92–136 cm).',
      ar: 'الأبعاد: 24 × 29 × 8 سم · حزام قابل للتعديل (92–136 سم).',
    },
    variants: [
      {
        id: 'pebbled-black',
        name: {
          en: 'Pebbled Black Calf',
          fr: 'Veau Grainé Noir',
          ar: 'جلد أسود محبب',
        },
        sku: 'IT-052-BLK',
        priceDzd: 64000,
        stockRemaining: 2,
        image: '/src/assets/images/product_bag_crossbody_1797536114976.jpg',
        detailImages: ['/src/assets/images/product_bag_crossbody_1797536114976.jpg'],
        swatchHex: '#131313',
      },
    ],
    specs: [
      {
        label: { en: 'Material', fr: 'Matière', ar: 'الخامة' },
        value: {
          en: 'Full-grain drum-dyed pebbled Italian calfskin',
          fr: 'Cuir de veau italien grainé pleine fleur teint en tonneau',
          ar: 'جلد عجل إيطالي محبب مصبوغ بالكامل',
        },
      },
      {
        label: { en: 'Hardware', fr: 'Bouclerie', ar: 'المشبك' },
        value: {
          en: 'CNC-machined matte anodized aluminum tactical clasp',
          fr: 'Boucle tactique en aluminium anodisé mat usiné CNC',
          ar: 'مشبك ألمنيوم مؤكسد مطفي مصنع بدقة CNC',
        },
      },
      {
        label: { en: 'Origin', fr: 'Origine', ar: 'المنشأ' },
        value: {
          en: 'Crafted in Ubrique, Spain',
          fr: 'Fabriqué à Ubrique, Espagne',
          ar: 'صُنع في أوبريكي، إسبانيا',
        },
      },
    ],
  },
];

export interface MagazineIssue {
  issue: string;
  title: LocalizedText;
  date: LocalizedText;
  summary: LocalizedText;
  excerpt: LocalizedText;
  image: string;
}

export const MAGAZINE_ISSUES: MagazineIssue[] = [
  {
    issue: 'ISSUE 04',
    title: {
      en: 'CONCRETE SILENCE & WEATHERPROOF FORM',
      fr: 'SILENCE DU BÉTON & FORME IMPERMÉABLE',
      ar: 'صمت الخرسانة والشكل المقاوم للعوامل',
    },
    date: {
      en: 'WINTER ARCHIVE',
      fr: 'ARCHIVE HIVER',
      ar: 'أرشيف الشتاء',
    },
    summary: {
      en: 'A study on how unornamented industrial infrastructure dictates volume, seam placement, and matte surface tension in contemporary outerwear.',
      fr: 'Une étude sur la manière dont l’architecture industrielle dicte les volumes, le placement des coutures et la tension mate des manteaux.',
      ar: 'دراسة حول كيفية تأثير البنية الصناعية المجردة في تحديد الحجم وتوزيع الدرزات وتوتر السطح المطفي.',
    },
    excerpt: {
      en: 'Form begins where excess ends. By stripping external branding and contrasting hardware, garment geometry speaks exclusively through shadow line, fabric weight, and tension across the shoulder.',
      fr: 'La forme commence là où l’excès s’arrête. En supprimant tout marquage superflu, la géométrie du vêtement s’exprime uniquement par l’ombre et le poids du tissu.',
      ar: 'يبدأ الشكل حيث ينتهي الفائض. بإزالة الشعارات الخارجية والتفاصيل الزائدة، تتحدث هندسة القطعة عبر خط الظل ووزن النسيج فحسب.',
    },
    image: '/src/assets/images/product_jacket_detail_1797529486563.jpg',
  },
  {
    issue: 'ISSUE 03',
    title: {
      en: 'ORGANIC LINEN & THERMAL EQUILIBRIUM',
      fr: 'LIN BIOLOGIQUE & ÉQUILIBRE ESTIVAL',
      ar: 'الكتان العضوي والتوازن الصيفي',
    },
    date: {
      en: 'SUMMER ARCHIVE',
      fr: 'ARCHIVE ÉTÉ',
      ar: 'أرشيف الصيف',
    },
    summary: {
      en: 'Exploring unbleached Belgian linen and high-twist combed cotton engineered to keep architectural rigidity under intense Mediterranean heat.',
      fr: 'Exploration du lin belge non blanchi et du coton haute torsion conçus pour conserver une tenue architecturale sous la chaleur estivale.',
      ar: 'استكشاف الكتان البلجيكي غير المبيض والقطن عالي الالتواء المصمم للحفاظ على الصلابة المعمارية في حرارة الصيف.',
    },
    excerpt: {
      en: 'Lightness does not require softness. High-twist summer yarns preserve sculptural air space around the body while shedding heat naturally.',
      fr: 'La légèreté n’implique pas la mollesse. Les fils estivaux haute torsion préservent un volume d’air architectural autour du corps.',
      ar: 'الخفة لا تعني الترهل. الخيوط الصيفية عالية الالتواء تحافظ على فراغ معماري حول الجسم مع تبديد الحرارة طبيعياً.',
    },
    image: '/src/assets/images/product_linen_shirt_summer_1797536744641.jpg',
  },
];
