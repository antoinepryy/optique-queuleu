export interface BrandSpecs {
  founded?: string;
  origin?: string;
  group?: string;
  madeIn?: string[];
  materials?: string[];
  frameTypes?: string[];
  audience?: string[];
  warranty?: string;
}

export interface BrandGalleryImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface BrandModel {
  name: string;
  description: string;
  image?: { src: string; alt: string };
}

export interface BrandDetail {
  slug: string;
  seo?: { title: string; description: string };
  models?: BrandModel[];
  tagline: string;
  story: string[];
  savoirFaire?: string[];
  signature?: string[];
  specs: BrandSpecs;
  gallery?: BrandGalleryImage[];
  website?: string;
  /** URLs consultées lors de la collecte. Jamais affiché, contrôle interne. */
  sources: string[];
  /** Passe à true seulement après relecture par le gérant. */
  verified: boolean;
}

export const brandDetails: Record<string, BrandDetail> = {
  persol: {
    slug: "persol",
    seo: {
      title: "Lunettes de soleil Persol à Metz",
      description: "Persol 649, 714 pliable ou PO3019S : découvrez les détails de ces solaires italiennes et préparez votre essayage chez Optique Queuleu à Metz.",
    },
    tagline: "Les premières lunettes de pilote de Giuseppe Ratti",
    story: [
      "À Turin en 1917, Giuseppe Ratti fabrique des lunettes de protection pour les aviateurs et les pilotes automobiles. Sur ses premières Protector, un élastique maintient les verres ronds fumés en place. Le nom Persol viendra plus tard, de l’italien « per il sole », pour le soleil.",
      "Si vous venez essayer des lunettes Persol à Metz, prenez le temps de les regarder de profil. Une flèche relie la face de la monture à la branche. Sur la 714, une autre articulation se cache entre les verres.",
    ],
    models: [
      {
        name: "649 Original",
        image: {
          src: "/images/modeles/persol-649-original.webp",
          alt: "Lunettes Persol 649 Original, coloris havane à verres verts",
        },
        description: "En 1957, Persol crée cette solaire pour protéger les conducteurs de tramway de Turin de la poussière et de l’éblouissement. Marcello Mastroianni la porte dans Divorce à l’italienne.",
      },
      {
        name: "714",
        image: {
          src: "/images/modeles/persol-714.webp",
          alt: "Lunettes Persol 714, coloris havane à verres verts",
        },
        description: "Cette version pliable de la 649 apparaît dans les années 1960. Elle conserve la forme pilote et se replie au niveau du pont en trou de serrure.",
      },
      {
        name: "PO3019S",
        image: {
          src: "/images/modeles/persol-po3019s.webp",
          alt: "Lunettes Persol PO3019S, coloris havane à verres verts",
        },
        description: "Ses lignes carrées contrastent avec les courbes de la 649. Dans la version havane, l’acétate brun entoure des verres verts.",
      },
    ],
    signature: [
      "Charnière en forme de flèche",
      "Branches flexibles Meflecto",
      "Verres minéraux sur certaines solaires",
    ],
    savoirFaire: [
      "Breveté dans les années 1930, le système Meflecto permet aux branches de fléchir pour épouser les contours du visage.",
    ],
    specs: {
      founded: "1917",
      origin: "Turin, Italie",
      madeIn: ["Italie"],
    },
    website: "https://www.persol.com/",
    sources: [
      "https://www.otticavascellari.it/en/100-years-of-persol/",
      "https://www.persol.com/fr-fr/blogs/editorials/heritage",
      "https://www.persol.com/en-us/collections/sunglasses-bestsellers-649-model",
      "https://www.persol.com/en-us/products/0po0649-1025s3",
      "https://www.persol.com/en-us/collections/sunglasses-bestsellers-714-model",
      "https://www.persol.com/en-us/products/0po0714sm-96_56",
      "https://www.persol.com/en-us/collections/sunglasses-icons",
      "https://www.persol.com/en-us/products/0po3019s-24_31",
      "https://www.sunglasshut.com/ca-en/persol/po3019s-713132394076",
    ],
    verified: false,
  },
  gucci: {
    slug: "gucci",
    seo: {
      title: "Lunettes de soleil Gucci à Metz",
      description: "Ovale en acétate noir, aviateur en métal doré ou rectangle sans cerclage : comparez trois solaires Gucci avant votre visite chez Optique Queuleu à Metz.",
    },
    tagline: "Comment reconnaître une monture Gucci de profil ?",
    story: [
      "En 1921, Guccio Gucci ouvre sa première boutique à Florence. La maison italienne se fait connaître par ses articles de maroquinerie. Sur ses lunettes, c’est souvent en tournant la tête qu’on aperçoit la signature de la maison.",
      "Sur certaines solaires, les lettres du logo en métal se lisent à la verticale. Sur les branches de la GG1220S, les deux G de Gucci côtoient une bande en émail. Pour choisir vos lunettes de soleil Gucci à Metz, comparez le profil de la monture autant que sa forme de face.",
    ],
    models: [
      {
        name: "Lunettes de soleil ovales (GG2215S)",
        image: {
          src: "/images/modeles/gucci-gg2215s.webp",
          alt: "Lunettes de soleil Gucci GG2215S vues de face, monture ovale en acétate noir, mors sur les branches et verres gris",
        },
        description: "De face, l’acétate noir souligne l’ovale des verres gris et, de profil, on distingue le mors qui traverse chaque branche.",
      },
      {
        name: "Lunettes de soleil à monture aviateur (GG1220S)",
        image: {
          src: "/images/modeles/gucci-gg1220s.webp",
          alt: "Lunettes de soleil Gucci GG1220S vues de face, monture aviateur en métal doré et verres verts dégradés à motif Guccissima",
        },
        description: "Le motif Guccissima se répète sur les verres verts dégradés de cette monture aviateur en métal doré.",
      },
      {
        name: "GG1808S",
        image: {
          src: "/images/modeles/gucci-gg1808s.webp",
          alt: "Lunettes Gucci GG1808S, coloris doré à verres gris",
        },
        description: "Sur la version 003, les verres gris rectangulaires se passent de cerclage. Le métal doré se remarque surtout au niveau du pont et des branches.",
      },
    ],
    savoirFaire: [
      "Gucci taille dans l’acétate épais des formes très différentes, de l’œil de chat large au rectangle étroit.",
    ],
    specs: {
      founded: "1921",
      origin: "Florence, Italie",
      group: "Kering",
    },
    gallery: [
      {
        src: "/images/produits/gucci-campagne.webp",
        alt: "Lunettes de soleil Gucci à monture écaille et verres verts, portées dans une campagne de la maison",
      },
    ],
    website: "https://www.gucci.com",
    sources: [
      "https://www.kering.com/en/houses/fashion-and-leather-goods/gucci/",
      "https://www.keringeyewear.com/en/brands/gucci",
      "https://www.gucci.com/fr/fr/pr/women/accessories-for-women/eyewear-for-women/sunglasses-for-women/oval-frame-sunglasses-p-A000Q0J07401012",
      "https://www.gucci.com/fr/fr/pr/men/accessories-for-men/eyewear-for-men/sunglasses-for-men/aviator-frame-sunglasses-p-706707I33318037",
      "https://www.sunglasshut.com/us/gucci/gc002368-889652528502",
      "https://www.visiondirect.com.au/designer-sunglasses/Gucci/Gucci-GG1808S-003-711403.html",
    ],
    verified: false,
  },
  "moscot-eyewear": {
    slug: "moscot-eyewear",
    seo: {
      title: "Lunettes Moscot à Metz",
      description: "Lemtosh, Miltzen ou Dahven ? Comparez les formes et les détails de trois montures Moscot avant un essayage chez Optique Queuleu à Metz.",
    },
    tagline: "Une charrette sur Orchard Street",
    story: [
      "Avant d’ouvrir sa boutique, Hyman Moscot vendait des lunettes dans les rues de New York. Il poussait sa charrette sur Orchard Street, dans le Lower East Side de Manhattan. En 1915, il s’est installé à quelques pas de là, au 94 Rivington Street.",
      "Pour choisir vos lunettes Moscot à Metz, regardez d’abord le haut de la monture. Sur ces trois modèles en acétate italien, le pont dessine un petit trou de serrure au-dessus du nez. Ce qui change, c’est l’épaisseur du cadre et la façon dont il entoure les yeux.",
    ],
    models: [
      {
        name: "Lemtosh",
        image: {
          src: "/images/modeles/moscot-lemtosh.webp",
          alt: "Lunettes Moscot Lemtosh, coloris noir",
        },
        description: "Sa forme carrée s’arrondit aux angles. De chaque côté de la monture, un rivet en losange marque la naissance de la branche.",
      },
      {
        name: "Miltzen",
        image: {
          src: "/images/modeles/moscot-miltzen.webp",
          alt: "Lunettes Moscot Miltzen, coloris noir à verres dégradés Denim Blue",
        },
        description: "Ses verres sont ronds et ses rivets vont par deux. Ce modèle des années 1930 porte le surnom d’un oncle de la famille Moscot.",
      },
      {
        name: "Dahven",
        image: {
          src: "/images/modeles/moscot-dahven.webp",
          alt: "Lunettes Moscot Dahven, coloris écaille",
        },
        description: "L’acétate épais souligne le dessin carré de la monture. Sur les branches, on peut sentir sous le doigt les deux points en relief des rivets.",
      },
    ],
    specs: {
      founded: "1915",
      origin: "New York, États-Unis",
    },
    website: "https://moscot.com/",
    sources: [
      "https://moscot.com/blogs/moscot-moments/108-years-at-moscot",
      "https://moscot.com/collections/global-best-sellers",
      "https://moscot.com/products/lemtosh",
      "https://moscot.com/products/miltzen",
      "https://moscot.com/products/dahven",
    ],
    verified: false,
  },
  "ray-ban": {
    slug: "ray-ban",
    seo: {
      title: "Lunettes Ray-Ban à Metz",
      description: "Aviator, Wayfarer ou Clubmaster ? Découvrez trois lunettes Ray-Ban et leurs différences de forme et de matière chez Optique Queuleu à Metz.",
    },
    tagline: "Du métal de l’Aviator à l’acétate de la Wayfarer",
    story: [
      "En 1937, Ray-Ban dessine l’Aviator pour les pilotes américains. En 1952, la première Wayfarer change la silhouette des lunettes de soleil de la marque. À la finesse du métal succède un large contour en acétate qui souligne le regard.",
      "Ces deux familles de lunettes existent aussi en version optique, tout comme la Clubmaster. Lors d’un essayage chez Optique Queuleu à Metz, observez dans le miroir où passe le bord supérieur de chaque monture par rapport à vos sourcils.",
    ],
    models: [
      {
        name: "Aviator Classic RB3025",
        image: {
          src: "/images/modeles/ray-ban-aviator-classic-rb3025.webp",
          alt: "Lunettes Ray-Ban Aviator Classic RB3025, coloris doré à verres verts G-15",
        },
        description: "Une fine monture métallique suit le contour des verres en goutte d’eau. Sur la version dorée, le double pont se détache au-dessus du nez.",
      },
      {
        name: "Original Wayfarer Classic RB2140",
        image: {
          src: "/images/modeles/ray-ban-original-wayfarer-classic-rb2140.webp",
          alt: "Lunettes Ray-Ban Original Wayfarer Classic RB2140, coloris noir",
        },
        description: "Sur la Wayfarer noire, l’acétate dessine un carré autour de chaque verre. Le contour reste bien marqué sous les yeux, là où celui de la Clubmaster s’affine.",
      },
      {
        name: "Clubmaster Classic RB3016",
        image: {
          src: "/images/modeles/ray-ban-clubmaster-classic-rb3016.webp",
          alt: "Lunettes Ray-Ban Clubmaster Classic RB3016, coloris noir et doré",
        },
        description: "Apparue en 1986, elle concentre le trait le plus épais au niveau des sourcils. Sur la version noire et dorée, le bas des verres paraît presque nu.",
      },
    ],
    specs: {
      founded: "1937",
      origin: "États-Unis",
    },
    website: "https://www.ray-ban.com/",
    sources: [
      "https://www.ray-ban.com/usa/ray-ban-glasses-history",
      "https://www.ray-ban.com/usa/sunglasses/most-popular",
      "https://www.ray-ban.com/usa/sunglasses/RB3025aviator%20classic-arista%20gold/805289602057",
      "https://www.ray-ban.com/usa/sunglasses/RB2140original%20wayfarer%20classic-black/805289126591",
      "https://www.ray-ban.com/usa/sunglasses/RB3016clubmaster%20classic-black%20on%20gold/805289304449",
    ],
    verified: false,
  },
  oakley: {
    slug: "oakley",
    seo: {
      title: "Lunettes Oakley à Metz pour le sport",
      description: "Sutro, Radar EV Path et Holbrook : comparez le champ de vision, les formes et les appuis de ces lunettes Oakley chez Optique Queuleu à Metz.",
    },
    tagline: "Des poignées de moto aux lunettes de sport",
    story: [
      "Le premier produit d’Oakley tenait dans la main. En 1975, Jim Jannard lance la marque dans un garage en Californie. Pour ses poignées de moto, il utilise un caoutchouc baptisé Unobtainium. On retrouve aujourd’hui cette matière au contact du nez sur les lunettes Sutro et Radar EV Path.",
      "Vous cherchez des lunettes Oakley à Metz pour faire du vélo ? À l’essayage, penchez le buste en avant comme sur votre guidon, puis relevez les yeux. Repérez le bord supérieur de la monture dans cette position.",
    ],
    models: [
      {
        name: "Sutro",
        image: {
          src: "/images/modeles/oakley-sutro.webp",
          alt: "Lunettes Oakley Sutro, coloris noir brillant à écran Prizm Sapphire",
        },
        description: "Inspiré des déplacements à vélo en ville, son large écran enveloppe le visage. Les plaquettes adhèrent davantage au nez quand on transpire.",
      },
      {
        name: "Radar EV Path",
        image: {
          src: "/images/modeles/oakley-radar-ev-path.webp",
          alt: "Lunettes Oakley Radar EV Path, coloris noir mat à écran Prizm Grey",
        },
        description: "Son verre plus haut que celui de la Radar d’origine élargit la partie supérieure du champ de vision. Les branches sont munies de manchons en Unobtainium.",
      },
      {
        name: "Holbrook",
        image: {
          src: "/images/modeles/oakley-holbrook.webp",
          alt: "Lunettes Oakley Holbrook, coloris gris fumé mat",
        },
        description: "Cette monture carrée à deux verres rappelle les lunettes de soleil de ville. On la reconnaît à ses rivets métalliques sur la face et au logo sur les branches.",
      },
    ],
    specs: {
      founded: "1975",
      origin: "Californie, États-Unis",
    },
    website: "https://www.oakley.com/",
    sources: [
      "https://www.essilorluxottica.com/en/newsroom/stories/oakley-celebrates-its-anniversary",
      "https://www.oakley.com/en-us/lp/heritage",
      "https://www.oakley.com/en-us/category/sunglasses/best-sellers",
      "https://www.oakley.com/fr-fr/product/W0OO9406",
      "https://www.oakley.com/fr-fr/product/W0OO9208",
      "https://www.oakley.com/fr-fr/product/W0OO9102",
    ],
    verified: false,
  },
  "ancet-fayolle": {
    slug: "ancet-fayolle",
    tagline: "L’atelier lyonnais où la soie a laissé place à l’acétate.",
    story: [
      "L’histoire commence dans la soierie lyonnaise. Marcel Fayolle s’associe à Louis Ancet pour mettre au point le premier métier à tisser circulaire, puis un métier sans navette. Fiables, abordables et réparables, ces machines connaissent un succès international après les foires de New-York en 1948 et de Bruxelles en 1955.",
      "Florentin, descendant de Marcel Fayolle, reprend le fil sur la colline de la Croix-Rousse. La soie laisse place à l’acétate de cellulose. Artisan-lunetier depuis 2013, il fabrique d’abord des montures sur mesure pour ses premiers clients, avant que l’atelier ne s’agrandisse et que la marque ne voie le jour.",
    ],
    savoirFaire: [
      "Formé par un Meilleur Ouvrier de France, Florentin maîtrise toutes les étapes, de la conception à la finition de la monture.",
      "Les montures sont fabriquées à la main dans l’atelier lyonnais de la marque.",
      "L’atelier associe techniques artisanales et technologie de pointe, comme l’avait fait Marcel Fayolle en son temps.",
    ],
    signature: [
      "Fabrication sur mesure à la Croix-Rousse, à Lyon",
      "Montures optiques et solaires, pour homme et pour femme",
    ],
    specs: {
      origin: "Lyon, France",
      madeIn: ["France"],
    },
    sources: [
      "https://www.carrerondopticiens.com/createurs/ancet-fayolle",
      "https://histoire-dy-voir.com/ancetfayolle",
      "https://www.sacreesmirettes.com/ancetfayolle/",
    ],
    verified: false,
  },
  bolle: {
    slug: "bolle",
    tagline: "Née à Oyonnax en 1888, passée du peigne au verre de sport.",
    story: [
      "L’entreprise Bollé est fondée en 1888 à Oyonnax, dans l’Ain, par Séraphin Bollé. Elle se spécialise dans la fabrication de peignes et ne commercialise sa première paire de lunettes qu’en 1946, avant de lancer sa première collection de lunettes de ski dans les années 1960.",
      "En 2018, après le rachat de Bollé, Cébé et Serengeti au groupe Vista Outdoor, une holding est créée sous le nom de Bollé Brands. Son siège reste en France, pays où la marque est basée depuis 1888.",
    ],
    savoirFaire: [
      "Bollé s’appuie sur deux technologies de verres maison : Phantom et Volt +, ce dernier présenté par la marque comme le premier verre solaire développé à l’aide de l’intelligence artificielle.",
      "Volt + a été mis au point en analysant plus de 20 millions de combinaisons. Il améliore la perception des couleurs de 30 % par rapport à un verre standard, en empruntant notamment aux verres destinés aux daltoniens, tout en conservant naturellement les blancs.",
    ],
    signature: [
      "Verres Phantom",
      "Verres Volt + à polarisation haute performance, nommés aux Silmo d’Or 2020 dans la catégorie Vision",
      "Lunettes, masques de ski et casques dessinés pour la pratique sportive",
    ],
    specs: {
      founded: "1888",
      origin: "Oyonnax, France",
      group: "Bollé Brands",
    },
    gallery: [
      {
        src: "/images/produits/bolle-icarus.webp",
        alt: "Cycliste portant des lunettes de soleil et un casque Bollé, verres teintés ambre",
      },
    ],
    website: "https://www.bolle.com/",
    sources: [
      "https://fr.wikipedia.org/wiki/Boll%C3%A9_(entreprise)",
      "https://www.acuite.fr/actualite/economie/144760/les-marques-bolle-cebe-et-serengeti-regroupees-au-sein-dune-nouvelle",
      "https://www.acuite.fr/actualite/produit/206416/bolle-ameliore-la-perception-des-couleurs-au-dela-de-lhumainement-possible",
    ],
    verified: false,
  },
  komono: {
    slug: "komono",
    tagline: "Anvers, 2009 : l’avant-garde rendue accessible.",
    story: [
      "Komono est fondée en 2009 en Belgique par Anton Janssens et Raf Maes, deux anciens snowboardeurs professionnels qui se sont connus bien avant leurs années mode. La marque est profondément ancrée dans la scène anversoise, une ville tournée vers la mode, entre son académie de mode et le groupe des Antwerp Six.",
      "Son nom vient du japonais, où komono désigne un petit objet. Le choix est d’abord graphique : les deux premiers O évoquent les verres d’une paire de lunettes, le dernier le boîtier d’une montre. Le catalogue suit la même logique — lunettes de soleil, montures optiques, montres et masques de ski.",
    ],
    savoirFaire: [
      "Le prix juste est un parti pris assumé : Anton Janssens dit vouloir des marges « fair » plutôt que les marges « fake » de certains concurrents, alors que la marque travaille avec les mêmes usines qu’eux. Face à ces grandes campagnes portées par des stars, Komono se dit plus limitée et doit souvent renoncer à un gros budget publicitaire.",
    ],
    specs: {
      founded: "2009",
      origin: "Anvers, Belgique",
    },
    gallery: [
      {
        src: "/images/produits/komono.webp",
        alt: "Cinq mannequins portant des lunettes de soleil Komono aux formes et teintes variées",
      },
      {
        src: "/images/marques/komono/01.webp",
        alt: "Lunettes de soleil Komono Hayden, monture rectangulaire en acétate noir et verres verts",
      },
      {
        src: "/images/marques/komono/02.webp",
        alt: "Lunettes de soleil Komono Lani, monture métal fine et verres orangés",
      },
    ],
    website: "https://komono.com/fr",
    sources: [
      "https://komono.com/pages/about",
      "https://metalmagazine.eu/en/post/komono-vision-and-timing",
      "https://komono.com/fr",
    ],
    verified: false,
  },
};

export function getBrandDetail(slug: string): BrandDetail | undefined {
  return brandDetails[slug];
}
