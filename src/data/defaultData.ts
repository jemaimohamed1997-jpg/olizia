import bottleAmphora from '../assets/images/olizia_bottle_amphora_1798150644901.jpg';
import bottleApothecary from '../assets/images/olizia_bottle_apothecary_1798150641830.jpg';
import bottleSquare from '../assets/images/olizia_bottle_square_1798150648122.jpg';
import bottleTin from '../assets/images/olizia_bottle_tin_1798150646121.jpg';
import { OLIZIA_BOTTLE_PHOTO } from '../scene/bottleTextures';
import {
  Currency,
  CustomerReview,
  PaymentGatewayConfig,
  Product,
  ShippingZone,
  StoreContent,
} from '../types/olizia';

export const CURRENCY_RATES: Record<Currency, number> = {
  EUR: 1,
  USD: 1.09,
  GBP: 0.85,
  TND: 3.38,
};

export const CURRENCY_SYMBOLS: Record<Currency, string> = {
  EUR: '€',
  USD: '$',
  GBP: '£',
  TND: 'DT',
};

export function formatMoney(amountEur: number, currency: Currency): string {
  const val = amountEur * CURRENCY_RATES[currency];
  if (currency === 'TND') {
    return `${val.toFixed(2)} TND`;
  }
  return `${CURRENCY_SYMBOLS[currency]}${val.toFixed(2)}`;
}

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'olizia-1l',
    sku: 'OLZ-EVOO-1000',
    slug: 'olizia-extra-virgin-1l',
    volumeLabel: '1L · 34 FL.OZ.',
    volumeMl: 1000,
    category: 'signature',
    name: {
      en: 'OLIZIA Extra Virgin Olive Oil — 1L',
      fr: 'OLIZIA Huile d’Olive Vierge Extra — 1L',
      ar: 'أوليزيا زيت زيتون بكر ممتاز — ١ لتر',
    },
    shortDesc: {
      en: 'Flagship dark olive glass edition with matte black textured cotton label and embossed gold crest.',
      fr: 'Flacon signature en verre olive foncé, étiquette noire mate et blason doré embossé.',
      ar: 'الإصدار الرئيسي في زجاج زيتوني داكن مع ملصق قطني أسود مطفي وشعار ذهبي بارز.',
    },
    description: {
      en: 'Presented in the authentic tall cylindrical OLIZIA silhouette (1L / 34 FL.OZ.) seen in our official photography. Heavy dark amber-olive UV-protective glass pairs with a matte charcoal textured label and metallic olive-green rolled screw cap.',
      fr: 'Présentée dans la silhouette cylindrique officielle OLIZIA (1L / 34 FL.OZ.). Verre sombre protecteur, étiquette texturée noire mate et capsule vert olive métallique.',
      ar: 'يُقدّم في العبوة الأسطوانية الرسمية لأوليزيا سعة ١ لتر (٣٤ أونصة سائلة)، بزجاج داكن واقٍ من الضوء وملصق أسود مطفي فاخر.',
    },
    priceEur: 34,
    stock: 240,
    available: true,
    image: OLIZIA_BOTTLE_PHOTO,
    origin: { en: 'Tunisia', fr: 'Tunisie', ar: 'تونس' },
    oliveVariety: '',
    harvestSeason: '',
    extractionMethod: {
      en: 'Pending verified lot sheet',
      fr: 'En attente de fiche de lot vérifiée',
      ar: 'بانتظار بطاقة الدفعة الموثقة',
    },
    packaging: {
      en: 'Dark olive-amber UV glass · 1L (34 FL.OZ.)',
      fr: 'Verre foncé anti-UV · 1L (34 FL.OZ.)',
      ar: 'زجاج زيتوني داكن واقٍ من الأشعة · ١ لتر',
    },
    nutritionNote: {
      en: 'Indicative nutritional table placeholder ready for certified laboratory report values per 100ml.',
      fr: 'Tableau nutritionnel indicatif prêt à recevoir les valeurs certifiées pour 100 ml.',
      ar: 'جدول قيم غذائية استرشادي جاهز لاستقبال القيم المخبرية المعتمدة لكل ١٠٠ مل.',
    },
  },
  {
    id: 'olizia-750ml',
    sku: 'OLZ-EVOO-750',
    slug: 'olizia-amphore-reserve-750ml',
    volumeLabel: '750ML · 25.4 FL.OZ.',
    volumeMl: 750,
    category: 'reserve',
    name: {
      en: 'OLIZIA Amphore Réserve — 750ml',
      fr: 'OLIZIA Amphore Réserve — 750ml',
      ar: 'أوليزيا أمفورة ريزيرف — ٧٥٠ مل',
    },
    shortDesc: {
      en: 'Sculpted estate amphora with gold neck band and matte olive wooden stopper.',
      fr: 'Flacon amphore sculpté, col doré et bouchon en bois vert olive mat.',
      ar: 'زجاجة أمفورة منحوتة بعنق ذهبي وغطاء خشبي بلون الزيتون المطفي.',
    },
    description: {
      en: 'An elegant 750ml Mediterranean carafe silhouette designed for collector tables and special dining, wearing the identical OLIZIA matte jet-black cotton label and embossed gold monogram.',
      fr: 'Une silhouette carafe méditerranéenne de 750 ml pensée pour les tables d’exception, habillée de l’étiquette noire mate texturée et du monogramme doré embossé OLIZIA.',
      ar: 'تصميم متوسطي أنيق سعة ٧٥٠ مل للمائدة الفاخرة، يحمل نفس الملصق الأسود المطفي والشعار الذهبي البارز لأوليزيا.',
    },
    priceEur: 0,
    stock: 0,
    available: true,
    image: bottleAmphora,
    origin: { en: 'Gabès, Tunisia', fr: 'Gabès, Tunisie', ar: 'قابس، تونس' },
    oliveVariety: '',
    harvestSeason: '',
    extractionMethod: {
      en: 'Cold extraction · Huilerie Jemai',
      fr: 'Extraction à froid · Huilerie Jemai',
      ar: 'عصر على البارد · معصرة الجماعي',
    },
    packaging: {
      en: 'Sculpted dark UV glass · Wooden stopper · 750ml',
      fr: 'Verre foncé anti-UV sculpté · Bouchon bois · 750ml',
      ar: 'زجاج داكن واقٍ من الأشعة · غطاء خشبي · ٧٥٠ مل',
    },
    nutritionNote: {
      en: 'Full technical sheet and pricing available upon email request.',
      fr: 'Fiche technique complète et tarifs disponibles sur demande par email.',
      ar: 'البطاقة التقنية الكاملة والأسعار متوفرة عند الطلب عبر البريد الإلكتروني.',
    },
  },
  {
    id: 'olizia-500ml',
    sku: 'OLZ-EVOO-500',
    slug: 'olizia-cylindrique-500ml',
    volumeLabel: '500ML · 17 FL.OZ.',
    volumeMl: 500,
    category: 'signature',
    name: {
      en: 'OLIZIA Apothecary Cylinder — 500ml',
      fr: 'OLIZIA Cylindrique Apothicaire — 500ml',
      ar: 'أوليزيا أسطوانية فاخرة — ٥٠٠ مل',
    },
    shortDesc: {
      en: 'Thick rounded-shoulder apothecary bottle in heavy dark olive glass with matte black ticket.',
      fr: 'Flacon cylindrique aux épaules arrondies en verre olive foncé et capsule longue mate.',
      ar: 'عبوة أسطوانية بأكتاف مستديرة وزجاج زيتوني داكن مع ملصق أسود مطفي.',
    },
    description: {
      en: 'A refined 500ml cylindrical apothecary proportion adopting the identical OLIZIA dark-glass architecture, matte jet-black paper label, and embossed gold droplet monogram.',
      fr: 'Un format 500 ml raffiné aux épaules arrondies reprenant la même signature en verre foncé et étiquette noire mate texturée OLIZIA.',
      ar: 'عبوة ٥٠٠ مل أنيقة بنفس هوية الزجاج الداكن والملصق الأسود المطفي والشعار الذهبي البارز.',
    },
    priceEur: 0,
    stock: 0,
    available: true,
    image: bottleApothecary,
    origin: { en: 'Gabès, Tunisia', fr: 'Gabès, Tunisie', ar: 'قابس، تونس' },
    oliveVariety: '',
    harvestSeason: '',
    extractionMethod: {
      en: 'Cold extraction · Huilerie Jemai',
      fr: 'Extraction à froid · Huilerie Jemai',
      ar: 'عصر على البارد · معصرة الجماعي',
    },
    packaging: {
      en: 'Heavy dark olive glass · 500ml (17 FL.OZ.)',
      fr: 'Verre olive foncé épais · 500ml (17 FL.OZ.)',
      ar: 'زجاج زيتوني داكن سميك · ٥٠٠ مل',
    },
    nutritionNote: {
      en: 'Full technical sheet and pricing available upon email request.',
      fr: 'Fiche technique complète et tarifs disponibles sur demande par email.',
      ar: 'البطاقة التقنية الكاملة والأسعار متوفرة عند الطلب عبر البريد الإلكتروني.',
    },
  },
  {
    id: 'olizia-250ml',
    sku: 'OLZ-EVOO-250',
    slug: 'olizia-carree-marasca-250ml',
    volumeLabel: '250ML · 8.5 FL.OZ.',
    volumeMl: 250,
    category: 'tasting',
    name: {
      en: 'OLIZIA Square Marasca — 250ml',
      fr: 'OLIZIA Carrée Marasca — 250ml',
      ar: 'أوليزيا مربعة ماراسكا — ٢٥٠ مل',
    },
    shortDesc: {
      en: 'Sleek architectural square table cruet with crisp beveled edges for tasting and fine dining.',
      fr: 'Flacon carré architectural aux arêtes biseautées, idéal pour la table et la dégustation.',
      ar: 'زجاجة مربعة أنيقة بحواف مصقولة مثالية للمائدة والتذوق.',
    },
    description: {
      en: 'Tailored for luxury hospitality tables, tasting discovery, and gifting in a crisp beveled 250ml square silhouette wearing the official OLIZIA gold-on-black label.',
      fr: 'Pensée pour l’hôtellerie de prestige, la dégustation et les coffrets cadeaux dans une silhouette carrée biseautée de 250 ml.',
      ar: 'مصممة خصيصاً للضيافة الراقية والتذوق والهدايا في تصميم مربع أنيق سعة ٢٥٠ مل.',
    },
    priceEur: 0,
    stock: 0,
    available: true,
    image: bottleSquare,
    origin: { en: 'Gabès, Tunisia', fr: 'Gabès, Tunisie', ar: 'قابس، تونس' },
    oliveVariety: '',
    harvestSeason: '',
    extractionMethod: {
      en: 'Cold extraction · Huilerie Jemai',
      fr: 'Extraction à froid · Huilerie Jemai',
      ar: 'عصر على البارد · معصرة الجماعي',
    },
    packaging: {
      en: 'Beveled dark UV glass · 250ml (8.5 FL.OZ.)',
      fr: 'Verre foncé biseauté anti-UV · 250ml (8.5 FL.OZ.)',
      ar: 'زجاج داكن مصقول واقٍ من الأشعة · ٢٥٠ مل',
    },
    nutritionNote: {
      en: 'Full technical sheet and pricing available upon email request.',
      fr: 'Fiche technique complète et tarifs disponibles sur demande par email.',
      ar: 'البطاقة التقنية الكاملة والأسعار متوفرة عند الطلب عبر البريد الإلكتروني.',
    },
  },
  {
    id: 'olizia-3l-tin',
    sku: 'OLZ-TIN-3000',
    slug: 'olizia-bidon-luxe-3l',
    volumeLabel: '3L · 101.4 FL.OZ.',
    volumeMl: 3000,
    category: 'reserve',
    name: {
      en: 'OLIZIA Heritage Tin — 3L',
      fr: 'OLIZIA Bidon Luxe Métallique — 3L',
      ar: 'أوليزيا علبة معدنية فاخرة — ٣ لتر',
    },
    shortDesc: {
      en: 'Matte jet-black rectangular metallic heritage tin with dark olive trim and embossed gold crest.',
      fr: 'Bidon métallique rectangulaire noir mat à bordure vert olive et logo doré en relief.',
      ar: 'علبة معدنية فاخرة باللون الأسود المطفي مع حافة زيتونية وشعار ذهبي بارز.',
    },
    description: {
      en: 'Built for optimal light protection and generous family or restaurant kitchens, finished in velvety matte jet-black metal echoing the exact OLIZIA label and embossed gold emblem.',
      fr: 'Conçu pour une protection totale contre la lumière et les grandes tables ou cuisines gastronomiques, fini en métal noir velouté reprenant l’emblème doré embossé OLIZIA.',
      ar: 'مصممة لحماية كاملة من الضوء وللمطابخ العائلية والمطاعم، بطلاء معدني أسود مطفي وشعار ذهبي بارز.',
    },
    priceEur: 0,
    stock: 0,
    available: true,
    image: bottleTin,
    origin: { en: 'Gabès, Tunisia', fr: 'Gabès, Tunisie', ar: 'قابس، تونس' },
    oliveVariety: '',
    harvestSeason: '',
    extractionMethod: {
      en: 'Cold extraction · Huilerie Jemai',
      fr: 'Extraction à froid · Huilerie Jemai',
      ar: 'عصر على البارد · معصرة الجماعي',
    },
    packaging: {
      en: 'Light-proof matte black metal tin · 3L',
      fr: 'Bidon métal noir mat opaque · 3L',
      ar: 'علبة معدنية سوداء مطفية مانعة للضوء · ٣ لتر',
    },
    nutritionNote: {
      en: 'Full technical sheet and pricing available upon email request.',
      fr: 'Fiche technique complète et tarifs disponibles sur demande par email.',
      ar: 'البطاقة التقنية الكاملة والأسعار متوفرة عند الطلب عبر البريد الإلكتروني.',
    },
  },
  {
    id: 'olizia-gift-duo',
    sku: 'OLZ-GIFT-DUO',
    slug: 'olizia-collector-duo',
    volumeLabel: '1L + 500ML',
    volumeMl: 1500,
    category: 'gift',
    name: {
      en: 'OLIZIA Collector Duo Presentation',
      fr: 'Coffret Duo OLIZIA',
      ar: 'ثنائي أوليزيا للهدايا',
    },
    shortDesc: {
      en: 'Pairing of the flagship 1L kitchen bottle and 500ml table edition for executive gifting.',
      fr: 'Association du flacon 1L et de l’édition table 500ml pour les cadeaux d’exception.',
      ar: 'يجمع بين زجاجة ١ لتر وإصدار المائدة ٥٠٠ مل لتقديم الهدايا الفاخرة.',
    },
    description: {
      en: 'Designed as a seasonal and corporate gifting presentation pairing our flagship 1L bottle with the 500ml dining format.',
      fr: 'Coffret saisonnier réunissant les deux formats emblématiques OLIZIA pour les présents et réceptions.',
      ar: 'مجموعة راقية تجمع بين الإصدار الرئيسي وإصدار المائدة لتقديم الهدايا.',
    },
    priceEur: 0,
    stock: 0,
    available: true,
    image: OLIZIA_BOTTLE_PHOTO,
    origin: { en: 'Gabès, Tunisia', fr: 'Gabès, Tunisie', ar: 'قابس، تونس' },
    oliveVariety: '',
    harvestSeason: '',
    extractionMethod: {
      en: 'Cold extraction · Huilerie Jemai',
      fr: 'Extraction à froid · Huilerie Jemai',
      ar: 'عصر على البارد · معصرة الجماعي',
    },
    packaging: {
      en: '1L + 500ml dark olive glass presentation pair',
      fr: 'Duo 1L + 500ml en verre olive foncé',
      ar: 'طقم ١ لتر + ٥٠٠ مل من الزجاج الداكن',
    },
    nutritionNote: {
      en: 'Detailed specifications and pricing available upon email request.',
      fr: 'Spécifications détaillées et tarifs disponibles sur demande par email.',
      ar: 'التفاصيل الكاملة والأسعار متوفرة عند الطلب عبر البريد الإلكتروني.',
    },
  },
];

export const INITIAL_SHIPPING_ZONES: ShippingZone[] = [
  { id: 'eu', region: 'European Union (EU)', configured: false, estimatedDays: 'Pending carrier', flatRateEur: null },
  { id: 'uk', region: 'United Kingdom', configured: false, estimatedDays: 'Pending carrier', flatRateEur: null },
  { id: 'us', region: 'United States & Canada', configured: false, estimatedDays: 'Pending carrier', flatRateEur: null },
  { id: 'gcc', region: 'Gulf Countries (GCC)', configured: false, estimatedDays: 'Pending carrier', flatRateEur: null },
  { id: 'tn', region: 'Tunisia (Domestic)', configured: false, estimatedDays: 'Pending carrier', flatRateEur: null },
];

export const INITIAL_PAYMENT_GATEWAYS: PaymentGatewayConfig[] = [
  { id: 'stripe', label: 'Stripe (EUR / USD / GBP)', configured: false, note: 'Awaiting live merchant API keys' },
  { id: 'paypal', label: 'PayPal International', configured: false, note: 'Awaiting live client configuration' },
  { id: 'wire', label: 'B2B Bank Wire / Proforma Invoice', configured: false, note: 'Ready for IBAN / SWIFT entry' },
  { id: 'tnd', label: 'Local Tunisia Payment Gateway', configured: false, note: 'Optional TND domestic processing' },
];

// Intentionally empty by default: user prompt strictly mandates "verified customer reviews only".
export const INITIAL_REVIEWS: CustomerReview[] = [];

export const INITIAL_CONTENT: StoreContent = {
  foundingYear: '1720',
  productionRegion: 'Gabès, Tunisie',
  oliveVarieties: '',
  contactEmail: 'export@olizia.com',
  whatsappNumber: '',
  instagramHandle: '@olizia',
  catalogPdfUrl: '',
  profilePdfUrl: '',
  announcementBanner: {
    en: 'International distribution inquiries open · Verified retail & B2B samples available upon request',
    fr: 'Ouverture des demandes de distribution internationale · Échantillons B2B sur demande',
    ar: 'باب طلبات التوزيع الدولي مفتوح · عينات للشركاء والمتاجر عند الطلب',
  },
  showAnnouncement: false,
};
