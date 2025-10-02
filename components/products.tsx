"use client"

import { useEffect, useRef, useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ShoppingCart, Package, Leaf, Star } from "lucide-react"

export function Products() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const products = [
    {
      name: "Maggot Segar",
      category: "Pakan Ternak",
      price: "Rp 10.000 - 15.000",
      unit: "per kg",
      description:
        "Maggot BSF segar dengan kandungan protein tinggi (40-45%), ideal untuk pakan lele, ayam, burung, dan reptil.",
      features: ["Protein 40-45%", "Segar & Higienis", "Siap Pakai", "Pengiriman Cepat"],
      image: "/fresh-black-soldier-fly-larvae-in-container.jpg",
      badge: "Terlaris",
    },
    {
      name: "Maggot Kering",
      category: "Pakan Ternak",
      price: "Rp 80.000 - 100.000",
      unit: "per kg",
      description: "Maggot BSF yang telah dikeringkan untuk penyimpanan jangka panjang. Praktis dan tahan lama.",
      features: ["Tahan Lama", "Mudah Disimpan", "Nutrisi Terjaga", "Praktis"],
      image: "/dried-insect-larvae-protein.jpg",
      badge: "Praktis",
    },
    {
      name: "Kasgot (Kompos Maggot)",
      category: "Pupuk Organik",
      price: "Rp 5.000 - 8.000",
      unit: "per kg",
      description: "Pupuk organik berkualitas tinggi hasil residu budidaya maggot. Kaya nutrisi untuk tanaman.",
      features: ["100% Organik", "Kaya Nutrisi", "Ramah Lingkungan", "Meningkatkan Hasil Panen"],
      image: "/organic-compost-soil-fertilizer.jpg",
      badge: "Eco-Friendly",
    },
    {
      name: "Paket Starter Budidaya",
      category: "Peralatan",
      price: "Rp 500.000 - 1.000.000",
      unit: "per paket",
      description: "Paket lengkap untuk memulai budidaya maggot sendiri, termasuk bibit, box, dan panduan lengkap.",
      features: ["Bibit BSF", "Box Budidaya", "Panduan Lengkap", "Konsultasi Gratis"],
      image: "/insect-farming-starter-kit.jpg",
      badge: "Paket Hemat",
    },
  ]

  const handleOrder = (productName: string) => {
    const message = `Halo, saya tertarik untuk memesan ${productName}. Mohon informasi lebih lanjut.`
    window.open(`https://wa.me/6289534428335?text=${encodeURIComponent(message)}`, "_blank")
  }

  const handleContact = () => {
    window.open("https://wa.me/6289534428335", "_blank")
  }

  return (
    <section id="products" ref={sectionRef} className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div
            className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            <span className="inline-block px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
              Produk Kami
            </span>
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-balance">
              Produk Berkualitas untuk Kebutuhan Anda
            </h2>
            <p className="text-lg text-muted-foreground text-pretty">
              Berbagai produk hasil budidaya maggot BSF yang ramah lingkungan dan bernilai ekonomi tinggi.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <Card
              key={index}
              className={`overflow-hidden hover:shadow-xl transition-all duration-500 hover:-translate-y-2 group ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${200 + index * 100}ms` }}
            >
              <div className="relative h-48 overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                  style={{ backgroundImage: `url(${product.image})` }}
                />
                <div className="absolute top-3 right-3">
                  <span className="inline-block px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-medium animate-pulse">
                    {product.badge}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-2">
                  <Package className="w-4 h-4 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground uppercase tracking-wider">{product.category}</span>
                </div>
                <h3 className="text-xl font-bold mb-2">{product.name}</h3>
                <div className="flex items-baseline gap-1 mb-3">
                  <span className="text-2xl font-bold text-primary">{product.price}</span>
                  <span className="text-sm text-muted-foreground">/{product.unit}</span>
                </div>
                <p className="text-sm text-muted-foreground mb-4">{product.description}</p>
                <div className="space-y-2 mb-4">
                  {product.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <Star className="w-3 h-3 text-accent fill-accent" />
                      <span className="text-xs text-muted-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
                <Button className="w-full gap-2" onClick={() => handleOrder(product.name)}>
                  <ShoppingCart className="w-4 h-4" />
                  Pesan Sekarang
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div
          className={`mt-16 transition-all duration-700 delay-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <Card className="p-8 md:p-12 bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/20 text-center hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
            <Leaf className="w-16 h-16 text-primary mx-auto mb-4 animate-bounce" />
            <h3 className="text-2xl md:text-3xl font-bold mb-4">Tertarik Menjadi Mitra?</h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Bergabunglah dengan program kemitraan MAKANIN dan dapatkan solusi pengelolaan sampah organik sekaligus
              peluang usaha yang menguntungkan.
            </p>
            <Button size="lg" className="gap-2" onClick={handleContact}>
              Hubungi Kami
            </Button>
          </Card>
        </div>
      </div>
    </section>
  )
}
