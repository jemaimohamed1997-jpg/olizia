import { Locale } from '../types/olizia';

export const TRANSLATIONS: Record<
  Locale,
  {
    seo: { title: string; description: string };
    nav: {
      collection: string;
      heritage: string;
      process: string;
      distribution: string;
      track: string;
      admin: string;
      bag: string;
    };
    hero: {
      kicker: string;
      headline: string;
      subtitle: string;
      ctaPrimary: string;
      ctaSecondary: string;
      dragHint: string;
    };
    dock: {
      front: string;
      cap: string;
      rear: string;
      reset: string;
      inspect: string;
      hideControls: string;
      showControls: string;
      studio: string;
      golden: string;
      gallery: string;
      dragHint: string;
    };
    intro: {
      kicker: string;
      headline: string;
      body: string;
      cta: string;
    };
    collection: {
      kicker: string;
      headline: string;
      subtitle: string;
      allFilter: string;
      signatureFilter: string;
      giftFilter: string;
      viewProduct: string;
      addToBag: string;
      indicativePrice: string;
    };
    heritage: {
      kicker: string;
      headline: string;
      bodyOne: string;
      bodyTwo: string;
      editableNote: string;
      factOriginLabel: string;
      factOriginVal: string;
      factVarietyLabel: string;
      factHarvestLabel: string;
      factRegionLabel: string;
      pendingValue: string;
    };
    process: {
      kicker: string;
      headline: string;
      subtitle: string;
      steps: { num: string; title: string; desc: string }[];
    };
    quality: {
      kicker: string;
      headline: string;
      subtitle: string;
      items: { title: string; desc: string; status: string }[];
    };
    living: {
      kicker: string;
      headline: string;
      subtitle: string;
      pairings: { title: string; desc: string }[];
    };
    b2b: {
      kicker: string;
      headline: string;
      subtitle: string;
      targetsLabel: string;
      targets: string[];
      ctaButton: string;
      downloadsTitle: string;
      profileDoc: string;
      catalogDoc: string;
      docPending: string;
      formTitle: string;
      companyName: string;
      contactPerson: string;
      country: string;
      email: string;
      phone: string;
      businessType: string;
      quantity: string;
      message: string;
      submit: string;
      submittedTitle: string;
      submittedBody: string;
    };
    reviews: {
      kicker: string;
      headline: string;
      subtitle: string;
      emptyTitle: string;
      emptyBody: string;
      manageInAdmin: string;
    };
    finalCta: {
      kicker: string;
      headline: string;
      subtitle: string;
      primary: string;
      secondary: string;
    };
    pdp: {
      backToCollection: string;
      origin: string;
      variety: string;
      harvest: string;
      extraction: string;
      packaging: string;
      nutrition: string;
      availability: string;
      inStock: string;
      unavailable: string;
      quantity: string;
      addToBag: string;
      buyNow: string;
      selectSize: string;
      priceNote: string;
      pendingSpec: string;
      interactive3d: string;
      photoView: string;
    };
    cart: {
      title: string;
      empty: string;
      browse: string;
      subtotal: string;
      shipping: string;
      shippingPending: string;
      checkoutCta: string;
      checkoutTitle: string;
      backToBag: string;
      fullName: string;
      email: string;
      phone: string;
      country: string;
      city: string;
      address: string;
      paymentTitle: string;
      paymentNote: string;
      placeOrder: string;
      orderConfirmedTitle: string;
      orderConfirmedBody: string;
      orderIdLabel: string;
      trackOrder: string;
    };
    track: {
      kicker: string;
      headline: string;
      subtitle: string;
      placeholder: string;
      lookupBtn: string;
      notFound: string;
      recentOrders: string;
    };
    newsletter: {
      headline: string;
      placeholder: string;
      button: string;
      success: string;
    };
    footer: {
      tagline: string;
      explore: string;
      international: string;
      contact: string;
      whatsapp: string;
      rights: string;
      honestyNote: string;
    };
    admin: {
      title: string;
      subtitle: string;
      localNotice: string;
      tabs: {
        products: string;
        orders: string;
        inquiries: string;
        shipping: string;
        reviews: string;
        content: string;
      };
    };
  }
> = {
  en: {
    seo: {
      title: 'OLIZIA — The Gold of the Mediterranean | Tunisian Olive Oil',
      description:
        'Discover OLIZIA, a luxury Tunisian extra virgin olive oil crafted for international tables, retailers, and hospitality partners. Inspect the bottle in 3D.',
    },
    nav: {
      collection: 'Collection',
      heritage: 'Heritage',
      process: 'Process',
      distribution: 'Distribute',
      track: 'Track Order',
      admin: 'Admin',
      bag: 'Bag',
    },
    hero: {
      kicker: 'Tunisian Extra Virgin Olive Oil',
      headline: 'The Gold of the Mediterranean.',
      subtitle: 'Discover the authentic taste of Tunisian olive oil.',
      ctaPrimary: 'Discover OLIZIA',
      ctaSecondary: 'Explore Our Collection',
      dragHint: 'Drag to rotate 360° · Scroll to inspect',
    },
    dock: {
      front: 'Front',
      cap: 'Cap & Collar',
      rear: 'Rear Label',
      reset: 'Reset',
      inspect: 'Inspect',
      hideControls: 'Hide Controls',
      showControls: '3D Controls',
      studio: 'Studio',
      golden: 'Golden Hour',
      gallery: 'Noir',
      dragHint: 'Drag to rotate · Scroll to zoom',
    },
    intro: {
      kicker: 'International Positioning',
      headline: 'Born from the Mediterranean. Crafted for the World.',
      body: 'OLIZIA brings Tunisian olive oil into a refined international presentation—dark UV-protective glass, matte textured cotton labeling, and embossed gold identity built for fine dining, specialty retail, and discerning kitchens across Europe, the United Kingdom, North America, and the Gulf.',
      cta: 'Read Our Story',
    },
    collection: {
      kicker: 'The OLIZIA Collection',
      headline: 'Presented in Its True Silhouette.',
      subtitle:
        'Every edition preserves the official OLIZIA bottle architecture in dark olive glass with matte black linen labeling and embossed gold crest.',
      allFilter: 'All Editions',
      signatureFilter: 'Bottles',
      giftFilter: 'Gift Sets',
      viewProduct: 'Inspect in 3D',
      addToBag: 'Add to Bag',
      indicativePrice: 'Indicative price · editable in Admin',
    },
    heritage: {
      kicker: 'Our Tunisian Heritage',
      headline: 'A Heritage Rooted in the Mediterranean.',
      bodyOne:
        'Tunisia’s Mediterranean climate, sunlit hillsides, and generations of agricultural stewardship form the backdrop behind OLIZIA. Our brand honors that authenticity through restrained modern presentation rather than ornament.',
      bodyTwo:
        'Specific estate coordinates, harvest dates, founding milestones, and olive cultivar declarations are intentionally kept editable so only verified information is ever presented to customers and trade partners.',
      editableNote: 'Company provenance fields remain configurable in the Admin dashboard until verified documentation is finalized.',
      factOriginLabel: 'Country of Origin',
      factOriginVal: 'Tunisia',
      factVarietyLabel: 'Olive Variety',
      factHarvestLabel: 'Harvest Window',
      factRegionLabel: 'Growing Region',
      pendingValue: 'To be confirmed',
    },
    process: {
      kicker: 'From Olive Grove to Bottle',
      headline: 'Five Stages of Stewardship.',
      subtitle:
        'A transparent framework documenting each chapter from grove selection to international bottling. Technical extraction claims are added solely upon verification.',
      steps: [
        {
          num: '01',
          title: 'The Land',
          desc: 'Mediterranean Tunisian soils and coastal light provide the agricultural foundation for olive cultivation.',
        },
        {
          num: '02',
          title: 'The Harvest',
          desc: 'Olives are gathered at the stage selected for each bottling edition, preserving fruit integrity prior to pressing.',
        },
        {
          num: '03',
          title: 'The Production',
          desc: 'Extraction procedures, temperature controls, and milling parameters are recorded per verified batch lot.',
        },
        {
          num: '04',
          title: 'The Quality',
          desc: 'Physical-chemical testing, acidity documentation, and official certificates are attached once issued per lot.',
        },
        {
          num: '05',
          title: 'The Final Bottle',
          desc: 'Sealed in dark olive UV-protective glass with matte black textured paper and OLIZIA’s metallic olive-green cap.',
        },
      ],
    },
    quality: {
      kicker: 'Quality & Authenticity',
      headline: 'Transparency Before Claims.',
      subtitle:
        'International buyers rely on verifiable documentation. This ledger displays verified specifications only—no unconfirmed seals or fabricated awards.',
      items: [
        {
          title: 'Protective Dark Glass Packaging',
          desc: 'Tall cylindrical dark olive-amber glass shields oil from direct light exposure during transport and display.',
          status: 'Confirmed from packaging',
        },
        {
          title: 'Official Brand & Lot Architecture',
          desc: 'Wrap-around matte cotton label includes bilingual English/French panels, nutritional box, and batch lot barcode area.',
          status: 'Confirmed from packaging',
        },
        {
          title: 'Laboratory Analysis (COA)',
          desc: 'Free acidity, peroxide value, and polyphenol metrics ready to upload per harvest lot.',
          status: 'Pending upload',
        },
        {
          title: 'Certifications & Organic Seals',
          desc: 'Official EU Organic, ISO, or origin certificates will be displayed once verified copies are supplied.',
          status: 'Pending verification',
        },
      ],
    },
    living: {
      kicker: 'The Art of Mediterranean Living',
      headline: 'Quiet Luxury at the Table.',
      subtitle:
        'Designed to sit comfortably beside fine ceramics, warm sourdough, and modern tasting menus from Paris to London, Dubai, and New York.',
      pairings: [
        {
          title: 'Finishing & Table Service',
          desc: 'Drizzle over warm artisanal bread, roasted Mediterranean vegetables, or burrata immediately prior to serving.',
        },
        {
          title: 'Hospitality & Culinary Craft',
          desc: 'Presented in a dramatic dark-and-gold silhouette tailored for boutique hotel tables and fine dining counters.',
        },
        {
          title: 'Thoughtful Gifting',
          desc: 'An understated olive-and-gold aesthetic built for seasonal gifting, executive hospitality, and curated gourmet hampers.',
        },
      ],
    },
    b2b: {
      kicker: 'International B2B & Distribution',
      headline: 'Bring OLIZIA to Your Market.',
      subtitle:
        'We welcome inquiries from qualified importers, national distributors, specialty retailers, hotels, and restaurants across Europe, the United Kingdom, the United States, and the Gulf.',
      targetsLabel: 'Partner Profiles',
      targets: [
        'Olive Oil Importers',
        'International Distributors',
        'Wholesale Buyers',
        'Gourmet Food Stores',
        'Luxury Hotels',
        'Fine Dining Restaurants',
        'Premium Supermarkets',
      ],
      ctaButton: 'Become an OLIZIA Partner',
      downloadsTitle: 'Trade Documentation',
      profileDoc: 'OLIZIA Company Profile',
      catalogDoc: 'Export Product Catalog',
      docPending: 'Available upon request · Upload ready in Admin',
      formTitle: 'Partner Inquiry',
      companyName: 'Company Name',
      contactPerson: 'Contact Person',
      country: 'Country',
      email: 'Business Email',
      phone: 'Phone / WhatsApp',
      businessType: 'Type of Business',
      quantity: 'Estimated Order Quantity',
      message: 'Message & Target Markets',
      submit: 'Submit Partner Inquiry',
      submittedTitle: 'Inquiry Received',
      submittedBody:
        'Thank you for your interest in distributing OLIZIA. Your inquiry has been logged and is visible inside the Admin dashboard.',
    },
    reviews: {
      kicker: 'Customer Perspectives',
      headline: 'Verified Voices Only.',
      subtitle:
        'We never publish fabricated ratings or anonymous testimonials. Verified reviews from customers and trade partners appear here once approved.',
      emptyTitle: 'Awaiting Verified Customer Reviews',
      emptyBody:
        'Once initial international orders are fulfilled, verified buyer feedback can be curated and published directly from the Admin dashboard.',
      manageInAdmin: 'Manage in Admin',
    },
    finalCta: {
      kicker: 'Experience OLIZIA',
      headline: 'Bring Home the Gold of the Mediterranean.',
      subtitle:
        'Explore the authentic OLIZIA bottle up close in interactive 3D or inquire regarding international distribution.',
      primary: 'Explore Our Collection',
      secondary: 'Partner With Us',
    },
    pdp: {
      backToCollection: 'Back to Collection',
      origin: 'Origin',
      variety: 'Olive Variety',
      harvest: 'Harvest Season',
      extraction: 'Extraction Method',
      packaging: 'Packaging',
      nutrition: 'Nutritional Information',
      availability: 'Availability',
      inStock: 'Available for Request',
      unavailable: 'Currently Unavailable',
      quantity: 'Quantity',
      addToBag: 'Add to Bag',
      buyNow: 'Buy Now',
      selectSize: 'Select Bottle Size',
      priceNote: 'Indicative pricing shown in selected currency. Final freight confirmed prior to capture.',
      pendingSpec: 'Pending lot confirmation',
      interactive3d: '3D Bottle',
      photoView: 'Original Photo',
    },
    cart: {
      title: 'Your Bag',
      empty: 'Your bag is currently empty.',
      browse: 'Explore Collection',
      subtotal: 'Subtotal',
      shipping: 'International Shipping',
      shippingPending: 'Confirmed per destination',
      checkoutCta: 'Proceed to Checkout',
      checkoutTitle: 'International Checkout',
      backToBag: 'Back to Bag',
      fullName: 'Full Name',
      email: 'Email Address',
      phone: 'Phone Number',
      country: 'Destination Country',
      city: 'City',
      address: 'Shipping Address',
      paymentTitle: 'Payment Architecture',
      paymentNote:
        'Live payment gateways (Stripe, PayPal, regional cards) are prepared in Admin configuration. Submitting creates a confirmed order request record without charging a card.',
      placeOrder: 'Place Order Request',
      orderConfirmedTitle: 'Order Request Recorded',
      orderConfirmedBody:
        'Your order reference has been saved locally. You may track its status below or review it in the Admin dashboard.',
      orderIdLabel: 'Order Reference',
      trackOrder: 'Track This Order',
    },
    track: {
      kicker: 'Order Tracking',
      headline: 'Track Your OLIZIA Order.',
      subtitle: 'Enter your order reference ID to inspect current fulfillment status.',
      placeholder: 'e.g. OLZ-2026-1001',
      lookupBtn: 'Lookup Order',
      notFound: 'No matching order reference found in this browser store.',
      recentOrders: 'Recent Orders',
    },
    newsletter: {
      headline: 'Receive Harvest Releases & International Updates',
      placeholder: 'Your email address',
      button: 'Subscribe',
      success: 'Thank you. Your email has been registered for upcoming OLIZIA announcements.',
    },
    footer: {
      tagline: 'The Gold of the Mediterranean · Tunisia',
      explore: 'Explore',
      international: 'International',
      contact: 'Direct Contact',
      whatsapp: 'WhatsApp Desk',
      rights: 'OLIZIA. All rights reserved.',
      honestyNote:
        'Product details, shipping lanes, payment providers, and certifications are structured for verified configuration prior to live launch.',
    },
    admin: {
      title: 'OLIZIA Administration',
      subtitle: 'Manage products, pricing, orders, B2B inquiries, shipping zones, reviews, and editable brand content.',
      localNotice: 'Data is persisted locally in this browser. Connect a Supabase project via environment variables for multi-user cloud synchronization.',
      tabs: {
        products: 'Products',
        orders: 'Orders',
        inquiries: 'B2B Inquiries',
        shipping: 'Shipping & Pay',
        reviews: 'Reviews',
        content: 'Brand Content',
      },
    },
  },
  fr: {
    seo: {
      title: 'OLIZIA — L’Or de la Méditerranée | Huile d’Olive Tunisienne',
      description:
        'Découvrez OLIZIA, huile d’olive vierge extra tunisienne présentée dans un écrin de luxe. Explorez la bouteille en 3D interactive.',
    },
    nav: {
      collection: 'Collection',
      heritage: 'Héritage',
      process: 'Processus',
      distribution: 'Distribution',
      track: 'Suivi',
      admin: 'Admin',
      bag: 'Panier',
    },
    hero: {
      kicker: 'Huile d’Olive Vierge Extra Tunisienne',
      headline: 'L’Or de la Méditerranée.',
      subtitle: 'Découvrez le goût authentique de l’huile d’olive tunisienne.',
      ctaPrimary: 'Découvrir OLIZIA',
      ctaSecondary: 'Explorer la Collection',
      dragHint: 'Glisser pour tourner à 360° · Défiler pour zoomer',
    },
    dock: {
      front: 'Face',
      cap: 'Capsule',
      rear: 'Dos',
      reset: 'Réinitialiser',
      inspect: 'Détail',
      hideControls: 'Masquer',
      showControls: 'Contrôles 3D',
      studio: 'Studio',
      golden: 'Heure Dorée',
      gallery: 'Noir',
      dragHint: 'Glisser pour tourner · Molette pour zoomer',
    },
    intro: {
      kicker: 'Positionnement International',
      headline: 'Née de la Méditerranée. Pensée pour le Monde.',
      body: 'OLIZIA inscrit l’huile d’olive tunisienne dans une signature internationale raffinée : verre sombre protecteur, étiquette en papier coton noir mat et monogramme doré embossé destinés aux tables d’exception, épiceries fines et hôtels internationaux.',
      cta: 'Découvrir Notre Histoire',
    },
    collection: {
      kicker: 'La Collection OLIZIA',
      headline: 'Présentée dans Sa Véritable Silhouette.',
      subtitle:
        'Chaque format reprend fidèlement la bouteille OLIZIA originale en verre olive foncé, étiquette noire texturée et capsule vert olive métallique.',
      allFilter: 'Toutes les Éditions',
      signatureFilter: 'Bouteilles',
      giftFilter: 'Coffrets',
      viewProduct: 'Inspecter en 3D',
      addToBag: 'Ajouter',
      indicativePrice: 'Tarif indicatif · modifiable dans Admin',
    },
    heritage: {
      kicker: 'Notre Héritage Tunisien',
      headline: 'Un Héritage Ancré en Méditerranée.',
      bodyOne:
        'Le climat méditerranéen de la Tunisie et sa culture oléicole composent l’inspiration d’OLIZIA. La marque privilégie une esthétique épurée et contemporaine qui laisse toute sa place à l’authenticité du produit.',
      bodyTwo:
        'Les coordonnées exactes des domaines, dates de récolte, historique et variétés d’olives restent modifiables afin de ne présenter que des données dûment vérifiées.',
      editableNote: 'Les informations d’origine restent éditables dans l’interface Admin jusqu’à validation finale.',
      factOriginLabel: 'Pays d’Origine',
      factOriginVal: 'Tunisie',
      factVarietyLabel: 'Variété d’Olive',
      factHarvestLabel: 'Récolte',
      factRegionLabel: 'Région',
      pendingValue: 'À confirmer',
    },
    process: {
      kicker: 'De l’Oliveraie à la Bouteille',
      headline: 'Cinq Étapes de Savoir-Faire.',
      subtitle:
        'Un parcours transparent retraçant chaque phase du terrain au flacon. Les spécifications techniques d’extraction ne sont renseignées qu’après vérification.',
      steps: [
        {
          num: '01',
          title: 'La Terre',
          desc: 'Les terroirs méditerranéens tunisiens offrent la base agricole de la culture oléicole.',
        },
        {
          num: '02',
          title: 'La Récolte',
          desc: 'La cueillette est effectuée selon le profil souhaité pour chaque édition.',
        },
        {
          num: '03',
          title: 'La Production',
          desc: 'Les paramètres d’extraction et de pression sont documentés pour chaque lot vérifié.',
        },
        {
          num: '04',
          title: 'La Qualité',
          desc: 'Analyses physico-chimiques et certificats officiels sont rattachés à chaque lot validé.',
        },
        {
          num: '05',
          title: 'La Bouteille Finale',
          desc: 'Flacon en verre sombre protecteur habillé d’une étiquette noire mate et d’une capsule olive métallique.',
        },
      ],
    },
    quality: {
      kicker: 'Qualité & Authenticité',
      headline: 'La Transparence Avant Tout.',
      subtitle:
        'Les acheteurs internationaux exigent des éléments vérifiables. Aucune récompense fictive ni certification non confirmée n’est affichée.',
      items: [
        {
          title: 'Verre Sombre Protecteur',
          desc: 'Bouteille cylindrique en verre olive foncé protégeant l’huile de la lumière.',
          status: 'Confirmé sur flacon',
        },
        {
          title: 'Étiquette & Traçabilité de Lot',
          desc: 'Étiquette bilingue anglais/français avec tableau nutritionnel et zone de code-barres de lot.',
          status: 'Confirmé sur flacon',
        },
        {
          title: 'Analyses de Laboratoire',
          desc: 'Taux d’acidité et indice de peroxyde prêts à être téléversés par lot.',
          status: 'En attente',
        },
        {
          title: 'Certifications Officielles',
          desc: 'Les certificats bio ou d’origine apparaîtront uniquement après fourniture des originaux.',
          status: 'En attente',
        },
      ],
    },
    living: {
      kicker: 'L’Art de Vivre Méditerranéen',
      headline: 'L’Élégance Discrète à Table.',
      subtitle:
        'Pensée pour accompagner la haute gastronomie et les tables contemporaines de Paris à Londres, Dubaï ou New York.',
      pairings: [
        {
          title: 'Service de Table',
          desc: 'En finition sur pain artisanal tiède, légumes rôtis ou créations méditerranéennes.',
        },
        {
          title: 'Hôtellerie & Restauration',
          desc: 'Une silhouette sombre et dorée adaptée aux restaurants gastronomiques et boutiques hôtels.',
        },
        {
          title: 'Coffrets & Cadeaux',
          desc: 'Une présentation sobre et luxueuse conçue pour les cadeaux d’affaires et sélections fines.',
        },
      ],
    },
    b2b: {
      kicker: 'Distribution Internationale B2B',
      headline: 'Introduisez OLIZIA sur Votre Marché.',
      subtitle:
        'Nous accueillons les demandes des importateurs, distributeurs, épiceries fines, hôtels et restaurants en Europe, au Royaume-Uni, aux États-Unis et dans le Golfe.',
      targetsLabel: 'Profils Partenaires',
      targets: [
        'Importateurs',
        'Distributeurs Internationaux',
        'Grossistes',
        'Épiceries Fines',
        'Hôtels de Luxe',
        'Restaurants',
        'Supermarchés Premium',
      ],
      ctaButton: 'Devenir Partenaire OLIZIA',
      downloadsTitle: 'Documents Commerciaux',
      profileDoc: 'Profil de l’Entreprise',
      catalogDoc: 'Catalogue Export',
      docPending: 'Disponible sur demande · Upload prêt dans Admin',
      formTitle: 'Demande de Partenariat',
      companyName: 'Société',
      contactPerson: 'Personne de Contact',
      country: 'Pays',
      email: 'Email Professionnel',
      phone: 'Téléphone / WhatsApp',
      businessType: 'Type d’Activité',
      quantity: 'Volume Estimé',
      message: 'Message & Marchés Cibles',
      submit: 'Envoyer la Demande',
      submittedTitle: 'Demande Enregistrée',
      submittedBody:
        'Merci pour votre intérêt. Votre demande de partenariat est enregistrée et consultable dans l’interface Admin.',
    },
    reviews: {
      kicker: 'Avis Clients',
      headline: 'Uniquement des Avis Vérifiés.',
      subtitle:
        'Aucun témoignage inventé. Les retours vérifiés de clients et partenaires apparaissent ici après validation.',
      emptyTitle: 'En Attente des Premiers Avis Vérifiés',
      emptyBody:
        'Les avis authentiques des clients pourront être publiés directement depuis l’espace Admin.',
      manageInAdmin: 'Gérer dans Admin',
    },
    finalCta: {
      kicker: 'Découvrir OLIZIA',
      headline: 'L’Or de la Méditerranée à Votre Table.',
      subtitle:
        'Inspectez le flacon officiel OLIZIA en 3D interactive ou contactez notre équipe distribution.',
      primary: 'Explorer la Collection',
      secondary: 'Devenir Partenaire',
    },
    pdp: {
      backToCollection: 'Retour à la Collection',
      origin: 'Origine',
      variety: 'Variété',
      harvest: 'Récolte',
      extraction: 'Extraction',
      packaging: 'Conditionnement',
      nutrition: 'Valeurs Nutritionnelles',
      availability: 'Disponibilité',
      inStock: 'Disponible sur Demande',
      unavailable: 'Indisponible',
      quantity: 'Quantité',
      addToBag: 'Ajouter au Panier',
      buyNow: 'Commander',
      selectSize: 'Format du Flacon',
      priceNote: 'Tarif indicatif. Les frais d’expédition exacts sont confirmés selon la destination.',
      pendingSpec: 'Confirmation par lot',
      interactive3d: 'Flacon 3D',
      photoView: 'Photo Originale',
    },
    cart: {
      title: 'Votre Panier',
      empty: 'Votre panier est actuellement vide.',
      browse: 'Voir la Collection',
      subtotal: 'Sous-total',
      shipping: 'Livraison Internationale',
      shippingPending: 'Confirmée par destination',
      checkoutCta: 'Passer à la Commande',
      checkoutTitle: 'Commande Internationale',
      backToBag: 'Retour au Panier',
      fullName: 'Nom Complet',
      email: 'Email',
      phone: 'Téléphone',
      country: 'Pays de Livraison',
      city: 'Ville',
      address: 'Adresse',
      paymentTitle: 'Architecture de Paiement',
      paymentNote:
        'Les passerelles de paiement réelles sont prêtes à être configurées dans Admin. Cette validation enregistre la demande de commande sans débit bancaire.',
      placeOrder: 'Valider la Demande',
      orderConfirmedTitle: 'Commande Enregistrée',
      orderConfirmedBody:
        'Votre référence est enregistrée localement. Consultez son statut ci-dessous ou dans l’espace Admin.',
      orderIdLabel: 'Référence',
      trackOrder: 'Suivre la Commande',
    },
    track: {
      kicker: 'Suivi de Commande',
      headline: 'Suivez Votre Commande OLIZIA.',
      subtitle: 'Saisissez votre numéro de référence pour consulter l’état d’avancement.',
      placeholder: 'ex. OLZ-2026-1001',
      lookupBtn: 'Rechercher',
      notFound: 'Aucune commande correspondante trouvée dans ce navigateur.',
      recentOrders: 'Commandes Récentes',
    },
    newsletter: {
      headline: 'Recevez les Nouvelles Récoltes & Actualités Export',
      placeholder: 'Votre adresse email',
      button: 'S’inscrire',
      success: 'Merci. Votre email a été enregistré.',
    },
    footer: {
      tagline: 'L’Or de la Méditerranée · Tunisie',
      explore: 'Explorer',
      international: 'International',
      contact: 'Contact Direct',
      whatsapp: 'Contact WhatsApp',
      rights: 'OLIZIA. Tous droits réservés.',
      honestyNote:
        'Les fiches produits, zones d’expédition, paiements et certifications sont prêts pour configuration vérifiée.',
    },
    admin: {
      title: 'Administration OLIZIA',
      subtitle: 'Gérez produits, prix, commandes, demandes B2B, livraisons, avis et contenus.',
      localNotice: 'Données stockées localement dans ce navigateur. Prêt pour connexion Supabase en production.',
      tabs: {
        products: 'Produits',
        orders: 'Commandes',
        inquiries: 'Demandes B2B',
        shipping: 'Livraison & Paiement',
        reviews: 'Avis',
        content: 'Contenu',
      },
    },
  },
  ar: {
    seo: {
      title: 'أوليزيا — ذهب المتوسط | زيت زيتون تونسي فاخر',
      description:
        'اكتشف أوليزيا، زيت زيتون بكر ممتاز تونسي فاخر موجّه للأسواق العالمية. استعرض العبوة الأصلية بتقنية ثلاثية الأبعاد.',
    },
    nav: {
      collection: 'المجموعة',
      heritage: 'الإرث',
      process: 'المراحل',
      distribution: 'التوزيع',
      track: 'تتبع الطلب',
      admin: 'الإدارة',
      bag: 'السلة',
    },
    hero: {
      kicker: 'زيت زيتون بكر ممتاز تونسي',
      headline: 'ذهب المتوسط.',
      subtitle: 'اكتشف المذاق الأصيل لزيت الزيتون التونسي الفاخر.',
      ctaPrimary: 'اكتشف أوليزيا',
      ctaSecondary: 'تصفح المجموعة',
      dragHint: 'اسحب للتدوير ٣٦٠° · مرر للتكبير',
    },
    dock: {
      front: 'الأمام',
      cap: 'الغطاء',
      rear: 'الخلف',
      reset: 'إعادة',
      inspect: 'التفاصيل',
      hideControls: 'إخفاء',
      showControls: 'تحكم ثلاثي الأبعاد',
      studio: 'استوديو',
      golden: 'ساعة ذهبية',
      gallery: 'داكن',
      dragHint: 'اسحب للتدوير · مرر للتكبير',
    },
    intro: {
      kicker: 'تموضع عالمي',
      headline: 'وُلد في المتوسط. صُنع للعالم.',
      body: 'تقدّم أوليزيا زيت الزيتون التونسي في حُلّة عالمية راقية: زجاج داكن واقٍ من الضوء، ملصق قطني أسود مطفي وشعار ذهبي بارز، مصمم للمائدة الراقية والمتاجر المختصة والفنادق العالمية.',
      cta: 'تعرّف على قصتنا',
    },
    collection: {
      kicker: 'مجموعة أوليزيا',
      headline: 'العبوة الأصلية بهويتها الحقيقية.',
      subtitle:
        'تحافظ جميع الأحجام على تصميم زجاجة أوليزيا الرسمي من الزجاج الزيتوني الداكن والملصق الأسود والشعار الذهبي.',
      allFilter: 'جميع الإصدارات',
      signatureFilter: 'الزجاجات',
      giftFilter: 'الهدايا',
      viewProduct: 'عرض ثلاثي الأبعاد',
      addToBag: 'إضافة للسلة',
      indicativePrice: 'سعر استرشادي · قابل للتعديل في الإدارة',
    },
    heritage: {
      kicker: 'إرثنا التونسي',
      headline: 'إرث متجذر في المتوسط.',
      bodyOne:
        'يمنح المناخ المتوسطي في تونس وتقاليد زراعة الزيتون الإلهام الأساسي لعلامة أوليزيا، مع إبراز هذه الأصالة عبر تصميم عصري راقٍ وبعيد عن التكلف.',
      bodyTwo:
        'تبقى بيانات الضيعات والمناطق ومواسم الجني وأصناف الزيتون قابلة للتعديل حتى لا تُعرض إلا المعلومات الموثقة فعلياً.',
      editableNote: 'حقول المنشأ قابلة للتحرير من لوحة الإدارة عند اعتماد الوثائق الرسمية.',
      factOriginLabel: 'بلد المنشأ',
      factOriginVal: 'تونس',
      factVarietyLabel: 'صنف الزيتون',
      factHarvestLabel: 'موسم الجني',
      factRegionLabel: 'المنطقة',
      pendingValue: 'قيد التأكيد',
    },
    process: {
      kicker: 'من الغابة إلى الزجاجة',
      headline: 'خمس مراحل من العناية.',
      subtitle:
        'منهجية شفافة توثّق كل خطوة من الأرض إلى التعبئة. تُضاف تفاصيل العصر الفنية فقط بعد توثيقها.',
      steps: [
        {
          num: '01',
          title: 'الأرض',
          desc: 'تشكّل التربة المتوسطية التونسية وأشعة الشمس الأساس الطبيعي لزراعة الزيتون.',
        },
        {
          num: '02',
          title: 'الجني',
          desc: 'تُقطف الثمار في المرحلة المناسبة لكل إصدار للحفاظ على جودة الثمرة.',
        },
        {
          num: '03',
          title: 'الإنتاج',
          desc: 'تُسجّل معايير الاستخلاص والعصر لكل دفعة موثقة على حدة.',
        },
        {
          num: '04',
          title: 'الجودة',
          desc: 'تُرفق التحاليل المخبرية والشهادات الرسمية بعد إصدارها لكل دفعة.',
        },
        {
          num: '05',
          title: 'الزجاجة النهائية',
          desc: 'تعبئة في زجاج داكن واقٍ مع ملصق قطني أسود وغطاء معدني بلون زيتوني أنيق.',
        },
      ],
    },
    quality: {
      kicker: 'الجودة والأصالة',
      headline: 'الشفافية قبل الادعاءات.',
      subtitle:
        'يعتمد الشركاء الدوليون على الوثائق الموثقة. لا تُعرض أي شهادات أو جوائز غير مؤكدة.',
      items: [
        {
          title: 'تغليف زجاجي داكن واقٍ',
          desc: 'زجاجة أسطوانية داكنة تحمي الزيت من التعرض المباشر للضوء.',
          status: 'مؤكد من العبوة',
        },
        {
          title: 'الهوية الرسمية وتتبع الدفعات',
          desc: 'ملصق مزدوج اللغة يشمل الجدول الغذائي ومساحة رقم الدفعة والباركود.',
          status: 'مؤكد من العبوة',
        },
        {
          title: 'التحاليل المخبرية',
          desc: 'جاهزة لرفع نسب الحموضة ومؤشرات الجودة لكل موسم جني.',
          status: 'بانتظار الرفع',
        },
        {
          title: 'الشهادات الرسمية',
          desc: 'تُعرض الشهادات المعتمدة فور تزويد النسخ الرسمية.',
          status: 'بانتظار التحقق',
        },
      ],
    },
    living: {
      kicker: 'فن العيش المتوسطي',
      headline: 'فخامة هادئة على المائدة.',
      subtitle:
        'مصممة لترافق المائدة الراقية والمطاعم المختصة من باريس ولندن إلى دبي ونيويورك.',
      pairings: [
        {
          title: 'التقديم على المائدة',
          desc: 'يُضاف كلمسة أخيرة فوق الخبز الدافئ والأطباق المتوسطية الطازجة.',
        },
        {
          title: 'الضيافة والفنادق',
          desc: 'حضور أنيق بالأسود والذهبي يليق بالفنادق الراقية والمطاعم الفاخرة.',
        },
        {
          title: 'الهدايا المختارة',
          desc: 'تصميم راقٍ ومناسب للهدايا المؤسسية والمناسبات الخاصة.',
        },
      ],
    },
    b2b: {
      kicker: 'التوزيع الدولي B2B',
      headline: 'أدخل أوليزيا إلى سوقك.',
      subtitle:
        'نرحب بطلبات المستوردين والموزعين والمتاجر المختصة والفنادق والمطاعم في أوروبا وبريطانيا وأمريكا والخليج.',
      targetsLabel: 'الشركاء المستهدفون',
      targets: [
        'مستوردو زيت الزيتون',
        'الموزعون الدوليون',
        'تجار الجملة',
        'المتاجر الفاخرة',
        'الفنادق الراقية',
        'المطاعم',
        'الأسواق الكبرى المختصة',
      ],
      ctaButton: 'كن شريكاً لأوليزيا',
      downloadsTitle: 'الوثائق التجارية',
      profileDoc: 'ملف الشركة',
      catalogDoc: 'كتالوج التصدير',
      docPending: 'متاح عند الطلب · قابل للرفع في الإدارة',
      formTitle: 'طلب شراكة وتوزيع',
      companyName: 'اسم الشركة',
      contactPerson: 'الشخص المسؤول',
      country: 'الدولة',
      email: 'البريد الإلكتروني المهني',
      phone: 'الهاتف / واتساب',
      businessType: 'نوع النشاط',
      quantity: 'الكمية المتوقعة',
      message: 'الرسالة والأسواق المستهدفة',
      submit: 'إرسال طلب الشراكة',
      submittedTitle: 'تم استلام الطلب',
      submittedBody:
        'شكراً لاهتمامك بالتوزيع مع أوليزيا. تم حفظ طلبك وهو ظاهر الآن في لوحة الإدارة.',
    },
    reviews: {
      kicker: 'آراء العملاء',
      headline: 'آراء موثقة فقط.',
      subtitle:
        'لا ننشر أي تقييمات وهمية. تظهر آراء العملاء والشركاء الموثقة هنا بعد اعتمادها.',
      emptyTitle: 'بانتظار التقييمات الموثقة',
      emptyBody: 'يمكن إضافة ونشر التقييمات الموثقة مباشرة من لوحة الإدارة.',
      manageInAdmin: 'إدارة في اللوحة',
    },
    finalCta: {
      kicker: 'اكتشف أوليزيا',
      headline: 'أحضر ذهب المتوسط إلى مائدتك.',
      subtitle: 'استعرض عبوة أوليزيا الأصلية بتقنية ثلاثية الأبعاد أو تواصل لطلبات التوزيع الدولي.',
      primary: 'تصفح المجموعة',
      secondary: 'كن شريكاً لنا',
    },
    pdp: {
      backToCollection: 'العودة إلى المجموعة',
      origin: 'المنشأ',
      variety: 'صنف الزيتون',
      harvest: 'موسم الجني',
      extraction: 'طريقة العصر',
      packaging: 'التغليف',
      nutrition: 'المعلومات الغذائية',
      availability: 'التوفر',
      inStock: 'متاح للطلب',
      unavailable: 'غير متوفر حالياً',
      quantity: 'الكمية',
      addToBag: 'إضافة للسلة',
      buyNow: 'شراء الآن',
      selectSize: 'اختر الحجم',
      priceNote: 'الأسعار استرشادية وتُؤكد تكلفة الشحن النهائية حسب الدولة.',
      pendingSpec: 'يُؤكد حسب الدفعة',
      interactive3d: 'عرض ثلاثي الأبعاد',
      photoView: 'الصورة الأصلية',
    },
    cart: {
      title: 'سلة التسوق',
      empty: 'سلة التسوق فارغة حالياً.',
      browse: 'تصفح المجموعة',
      subtotal: 'المجموع الفرعي',
      shipping: 'الشحن الدولي',
      shippingPending: 'يُؤكد حسب الوجهة',
      checkoutCta: 'إتمام الطلب',
      checkoutTitle: 'إتمام الطلب الدولي',
      backToBag: 'العودة للسلة',
      fullName: 'الاسم الكامل',
      email: 'البريد الإلكتروني',
      phone: 'رقم الهاتف',
      country: 'الدولة',
      city: 'المدينة',
      address: 'العنوان',
      paymentTitle: 'بنية الدفع الإلكتروني',
      paymentNote:
        'بوابات الدفع الدولية جاهزة للربط في لوحة الإدارة. يقوم الإرسال بتسجيل طلب رسمي بدون خصم مالي.',
      placeOrder: 'تأكيد طلب الشراء',
      orderConfirmedTitle: 'تم تسجيل الطلب',
      orderConfirmedBody: 'تم حفظ رقم الطلب محلياً. يمكنك تتبع حالته أدناه أو مراجعته في لوحة الإدارة.',
      orderIdLabel: 'رقم الطلب',
      trackOrder: 'تتبع هذا الطلب',
    },
    track: {
      kicker: 'تتبع الطلب',
      headline: 'تتبّع طلب أوليزيا الخاص بك.',
      subtitle: 'أدخل رقم مرجع الطلب لعرض الحالة الحالية.',
      placeholder: 'مثال: OLZ-2026-1001',
      lookupBtn: 'بحث',
      notFound: 'لم يتم العثور على رقم طلب مطابق.',
      recentOrders: 'الطلبات الأخيرة',
    },
    newsletter: {
      headline: 'اشترك لتصلك أخبار المواسم والإصدارات الجديدة',
      placeholder: 'بريدك الإلكتروني',
      button: 'اشتراك',
      success: 'شكراً لك. تم تسجيل بريدك الإلكتروني بنجاح.',
    },
    footer: {
      tagline: 'ذهب المتوسط · تونس',
      explore: 'استكشف',
      international: 'دولي',
      contact: 'تواصل مباشر',
      whatsapp: 'واتساب',
      rights: 'أوليزيا. جميع الحقوق محفوظة.',
      honestyNote: 'تفاصيل المنتجات والشحن والدفع والشهادات جاهزة للإعداد الموثق قبل الإطلاق الرسمي.',
    },
    admin: {
      title: 'لوحة إدارة أوليزيا',
      subtitle: 'إدارة المنتجات والأسعار والطلبات وطلبات الشراكة B2B والشحن والتقييمات والمحتوى.',
      localNotice: 'تُحفظ البيانات محلياً في المتصفح وجاهزة للربط بقاعدة بيانات Supabase.',
      tabs: {
        products: 'المنتجات',
        orders: 'الطلبات',
        inquiries: 'طلبات B2B',
        shipping: 'الشحن والدفع',
        reviews: 'التقييمات',
        content: 'المحتوى',
      },
    },
  },
};
