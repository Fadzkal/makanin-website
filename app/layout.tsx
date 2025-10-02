import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

// SEO Metadata yang Komprehensif
export const metadata: Metadata = {
  // Basic Metadata
  title: {
    default: "MAKANIN - Budidaya Maggot BSF & Pengelolaan Sampah Organik Indonesia",
    template: "%s | MAKANIN"
  },
  description:
    "MAKANIN adalah solusi inovatif budidaya maggot Black Soldier Fly (BSF) berbasis sampah organik untuk menghasilkan pakan ternak berkualitas tinggi, pupuk organik (kasgot), dan mengurangi limbah rumah tangga. Kemitraan dengan desa dan komunitas di Jawa Barat untuk ekonomi sirkular berkelanjutan.",
  
  // Keywords untuk SEO
  keywords: [
    "budidaya maggot",
    "maggot BSF",
    "Black Soldier Fly",
    "pakan ternak alternatif",
    "pengelolaan sampah organik",
    "limbah organik Indonesia",
    "maggot segar",
    "maggot kering",
    "kasgot",
    "pupuk organik",
    "pakan lele",
    "pakan ayam",
    "pakan burung",
    "pakan reptil",
    "ekonomi sirkular",
    "UMKM peternakan",
    "budidaya maggot Jawa Barat",
    "solusi sampah desa",
    "protein alternatif",
    "maggot untuk iguana",
    "pakan serangga",
    "kompos maggot",
    "waste management Indonesia",
    "organic waste solution",
    "sustainable farming",
    "P2MW 2025",
    "mahasiswa wirausaha",
    "Politeknik Manufaktur Bandung"
  ],

  // Author & Creator
  authors: [
    { 
      name: "Tim MAKANIN",
      url: "https://makanin.id"
    },
    {
      name: "Fathan Julian Achmad"
    }
  ],
  creator: "MAKANIN Team - Politeknik Manufaktur Bandung",
  publisher: "MAKANIN",

  // Robots & Indexing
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

  // Open Graph untuk Social Media
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://makanin.id",
    siteName: "MAKANIN",
    title: "MAKANIN - Budidaya Maggot BSF & Solusi Sampah Organik",
    description:
      "Solusi pengelolaan sampah organik melalui budidaya maggot Black Soldier Fly. Menghasilkan pakan ternak berkualitas, pupuk organik, dan mendukung ekonomi sirkular di Indonesia.",
    images: [
      {
        url: "/logo_manggot.png", // Ganti dengan URL gambar logo Anda
        width: 1200,
        height: 630,
        alt: "MAKANIN - Organic Waste Management",
        type: "image/jpeg",
      },
      {
        url: "/logo.png",
        width: 800,
        height: 800,
        alt: "Logo MAKANIN",
      }
    ],
  },

  // Twitter Card
  twitter: {
    card: "summary_large_image",
    title: "MAKANIN - Budidaya Maggot BSF & Solusi Sampah Organik",
    description:
      "Inovasi budidaya maggot Black Soldier Fly berbasis sampah organik untuk pakan ternak dan pupuk organik berkualitas.",
    images: ["/logo_manggot.png"],
    creator: "@makanin_id", // Ganti dengan handle Twitter jika ada
  },

  // Verification Tags (tambahkan jika sudah punya)
  verification: {
    google: "your-google-verification-code", // Ganti dengan kode verifikasi Google
    // yandex: "your-yandex-verification-code",
    // bing: "your-bing-verification-code",
  },

  // App Links (jika ada mobile app di masa depan)
  // appleWebApp: {
  //   capable: true,
  //   title: "MAKANIN",
  //   statusBarStyle: "black-translucent",
  // },

  // Format Detection
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },

  // Category
  category: "agriculture, sustainability, waste management, livestock feed",

  // Alternate Languages (jika ada versi bahasa lain)
  alternates: {
    canonical: "https://makanin.id",
    languages: {
      'id-ID': 'https://makanin.id',
      // 'en-US': 'https://makanin.id/en', // Jika ada versi Inggris
    },
  },

  // Other Metadata
  other: {
    "fb:app_id": "your-facebook-app-id", // Jika punya Facebook App
    "geo.region": "ID-JB", // Jawa Barat
    "geo.placename": "Bandung",
    "geo.position": "-6.914744;107.609810", // Koordinat Bandung
    "ICBM": "-6.914744, 107.609810",
  },

  // Manifest
  manifest: "/manifest.json", // Pastikan file manifest.json ada

  // Icons
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    other: [
      {
        rel: "mask-icon",
        url: "/safari-pinned-tab.svg",
        color: "#2f5233", // Warna hijau dari logo
      },
    ],
  },

  // Theme Color
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f5f0" },
    { media: "(prefers-color-scheme: dark)", color: "#1a1a1a" },
  ],

  // Additional meta tags
  metadataBase: new URL("https://makanin.id"), // Ganti dengan domain Anda

  // Generator
  generator: "Next.js",
}

// JSON-LD Structured Data untuk Rich Snippets
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    // Organization Schema
    {
      "@type": "Organization",
      "@id": "https://makanin.id/#organization",
      name: "MAKANIN",
      url: "https://makanin.id",
      logo: {
        "@type": "ImageObject",
        url: "https://makanin.id/logo.png",
        width: 800,
        height: 800
      },
      description: "Inovasi budidaya maggot Black Soldier Fly berbasis sampah organik untuk pakan ternak dan pupuk organik",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Bandung",
        addressRegion: "Jawa Barat",
        addressCountry: "ID"
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+62-895-3442-83335",
        contactType: "Customer Service",
        email: "fathandean13@gmail.com",
        availableLanguage: ["Indonesian"]
      },
      sameAs: [
        "https://instagram.com/makanin.id", // Ganti dengan link sosmed Anda
        "https://facebook.com/makanin.id",
        "https://twitter.com/makanin_id",
        "https://linkedin.com/company/makanin"
      ],
      founder: {
        "@type": "Person",
        name: "Fathan Julian Achmad",
        jobTitle: "CEO",
        affiliation: "Politeknik Manufaktur Bandung"
      }
    },
    // Website Schema
    {
      "@type": "WebSite",
      "@id": "https://makanin.id/#website",
      url: "https://makanin.id",
      name: "MAKANIN",
      description: "Platform budidaya maggot BSF dan pengelolaan sampah organik",
      publisher: {
        "@id": "https://makanin.id/#organization"
      },
      inLanguage: "id-ID"
    },
    // Local Business Schema
    {
      "@type": "LocalBusiness",
      "@id": "https://makanin.id/#business",
      name: "MAKANIN",
      image: "https://makanin.id/og-image.jpg",
      "@id": "https://makanin.id",
      url: "https://makanin.id",
      telephone: "+62-895-3442-83335",
      priceRange: "Rp 7.000 - Rp 15.000",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Politeknik Manufaktur Bandung",
        addressLocality: "Bandung",
        addressRegion: "Jawa Barat",
        postalCode: "40124",
        addressCountry: "ID"
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: -6.914744,
        longitude: 107.609810
      },
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday"
        ],
        opens: "08:00",
        closes: "17:00"
      },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.8",
        reviewCount: "24"
      }
    },
    // Product Schema (untuk maggot)
    {
      "@type": "Product",
      name: "Maggot BSF Segar",
      image: "https://makanin.id/product-maggot.jpg",
      description: "Maggot Black Soldier Fly segar berkualitas tinggi untuk pakan ternak dan reptil",
      brand: {
        "@type": "Brand",
        name: "MAKANIN"
      },
      offers: {
        "@type": "Offer",
        url: "https://makanin.id/#produk",
        priceCurrency: "IDR",
        price: "10000",
        priceValidUntil: "2025-12-31",
        itemCondition: "https://schema.org/NewCondition",
        availability: "https://schema.org/InStock",
        seller: {
          "@id": "https://makanin.id/#organization"
        }
      },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.9",
        reviewCount: "47"
      }
    },
    // Service Schema
    {
      "@type": "Service",
      serviceType: "Organic Waste Management",
      provider: {
        "@id": "https://makanin.id/#organization"
      },
      areaServed: {
        "@type": "State",
        name: "Jawa Barat"
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Layanan MAKANIN",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Budidaya Maggot BSF"
            }
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Pengelolaan Sampah Organik"
            }
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Product",
              name: "Pakan Ternak Maggot"
            }
          }
        ]
      }
    }
  ]
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="id" className="scroll-smooth">
      <head>
        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        
        {/* Additional Meta Tags */}
        <meta name="theme-color" content="#2f5233" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        
        {/* Preconnect untuk performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased`}>
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}