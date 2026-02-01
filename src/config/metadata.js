// Configuration SEO complète pour le site
export const siteConfig = {
  name: "Lavallee du Web",
  title: "Lavallee du Web - Agence de Création de Sites Web Modernes | Bretagne",
  description: "Agence web spécialisée dans la création de sites internet modernes et performants. Design UI/UX, développement web, SEO, e-commerce. Basée en Bretagne.",
  url: "https://www.lavallee-du-web.fr",
  ogImage: "https://www.lavallee-du-web.fr/images/og-image.jpg",
  links: {
    twitter: "https://twitter.com/lavallee-du-web",
    facebook: "https://facebook.com/lavallee-du-web",
    linkedin: "https://linkedin.com/company/lavallee-du-web",
    instagram: "https://instagram.com/lavallee-du-web",
  },
  creator: "Lavallee du Web",
  keywords: [
    "agence web",
    "création site internet",
    "développement web",
    "design UI/UX",
    "site vitrine",
    "e-commerce",
    "SEO",
    "responsive design",
    "site moderne",
    "agence digitale",
    "Bretagne",
    "Saint-Brandan"
  ],
  authors: [
    {
      name: "Lavallee du Web",
      url: "https://www.lavallee-du-web.fr",
    },
  ],
}

// Meta tags pour la page d'accueil
export const homeMetadata = {
  title: siteConfig.title,
  description: siteConfig.description,
  keywords: siteConfig.keywords.join(", "),
  authors: siteConfig.authors,
  creator: siteConfig.creator,
  publisher: siteConfig.name,
  
  // Open Graph (Facebook, LinkedIn)
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: siteConfig.url,
    title: siteConfig.title,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  
  // Twitter Card
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
    creator: "@lavalleeduweb",
    site: "@lavalleeduweb",
  },
  
  // Autres meta tags
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  
  // Verification
  verification: {
    google: "votre-code-google-search-console",
    // yandex: "votre-code-yandex",
    // bing: "votre-code-bing",
  },
  
  // Alternates (multi-langue si besoin)
  alternates: {
    canonical: siteConfig.url,
    // languages: {
    //   'en-US': 'https://www.lavallee-du-web.fr/en',
    //   'fr-FR': 'https://www.lavallee-du-web.fr',
    // },
  },
  
  // Other
  category: "technology",
}

// Données structurées Schema.org pour la page d'accueil
export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "WebDesignCompany",
  "name": siteConfig.name,
  "description": siteConfig.description,
  "url": siteConfig.url,
  "logo": `${siteConfig.url}/images/logo.png`,
  "image": siteConfig.ogImage,
  "telephone": "+33-1-23-45-67-89",
  "email": "contact@lavallee-du-web.fr",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Saint-Brandan",
    "addressRegion": "Bretagne",
    "addressCountry": "FR"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "48.3904",
    "longitude": "-2.8674"
  },
  "areaServed": {
    "@type": "Country",
    "name": "France"
  },
  "sameAs": [
    siteConfig.links.twitter,
    siteConfig.links.facebook,
    siteConfig.links.linkedin,
    siteConfig.links.instagram
  ],
  "priceRange": "€€",
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday"
      ],
      "opens": "09:00",
      "closes": "18:00"
    }
  ]
}

// Schema pour les services
export const servicesSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "serviceType": "Web Development and Design",
  "provider": {
    "@type": "Organization",
    "name": siteConfig.name,
    "url": siteConfig.url
  },
  "areaServed": {
    "@type": "Country",
    "name": "France"
  },
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Services Web",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Design UI/UX",
          "description": "Interfaces modernes et intuitives qui captivent vos utilisateurs"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Développement Web",
          "description": "Sites ultra-rapides et optimisés pour tous les appareils"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "SEO & Analytics",
          "description": "Visibilité maximale sur Google et suivi de performance"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "E-commerce",
          "description": "Boutiques en ligne performantes et sécurisées"
        }
      }
    ]
  }
}

// Schema pour les offres/pricing
export const offersSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "item": {
        "@type": "Offer",
        "name": "Pack Starter",
        "description": "Parfait pour démarrer votre présence en ligne",
        "price": "499",
        "priceCurrency": "EUR",
        "availability": "https://schema.org/InStock",
        "url": `${siteConfig.url}#pricing`,
        "seller": {
          "@type": "Organization",
          "name": siteConfig.name
        }
      }
    },
    {
      "@type": "ListItem",
      "position": 2,
      "item": {
        "@type": "Offer",
        "name": "Pack Pro",
        "description": "Pour les entreprises en croissance",
        "price": "999",
        "priceCurrency": "EUR",
        "availability": "https://schema.org/InStock",
        "url": `${siteConfig.url}#pricing`,
        "seller": {
          "@type": "Organization",
          "name": siteConfig.name
        }
      }
    },
    {
      "@type": "ListItem",
      "position": 3,
      "item": {
        "@type": "Offer",
        "name": "Pack Premium",
        "description": "Solution complète pour votre succès",
        "price": "1999",
        "priceCurrency": "EUR",
        "availability": "https://schema.org/InStock",
        "url": `${siteConfig.url}#pricing`,
        "seller": {
          "@type": "Organization",
          "name": siteConfig.name
        }
      }
    }
  ]
}

// Breadcrumb Schema
export const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Accueil",
      "item": siteConfig.url
    }
  ]
}