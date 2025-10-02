"use client"

import { useEffect, useRef, useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, ArrowRight, Tag } from "lucide-react"

export function News() {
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

  const newsItems = [
    {
      id: "p2mw-2025",
      title: "MAKANIN Raih Pendanaan P2MW 2025",
      excerpt:
        "Program Pembinaan Mahasiswa Wirausaha memberikan dukungan Rp 15 juta untuk pengembangan usaha budidaya maggot berbasis komunitas.",
      date: "3 Juni 2025",
      category: "Prestasi",
      image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&h=600&fit=crop",
      featured: true,
    },
    {
      id: "kemitraan-sukamaju",
      title: "Kemitraan dengan Desa Sukamaju",
      excerpt:
        "MAKANIN menjalin kerjasama dengan Desa Sukamaju untuk pengelolaan 5 ton sampah organik per bulan menjadi maggot berkualitas.",
      date: "15 Mei 2025",
      category: "Kemitraan",
      image: "https://images.unsplash.com/photo-1handshake-business?w=800&h=600&fit=crop",
    },
    {
      id: "manfaat-maggot-lele",
      title: "Manfaat Maggot BSF untuk Pakan Lele",
      excerpt:
        "Penelitian menunjukkan maggot BSF dapat meningkatkan pertumbuhan lele hingga 30% lebih cepat dibanding pakan konvensional.",
      date: "28 April 2025",
      category: "Edukasi",
      image: "https://images.unsplash.com/photo-1524704654690-b56c05c78a00?w=800&h=600&fit=crop",
    },
    {
      id: "workshop-budidaya",
      title: "Workshop Budidaya Maggot untuk UMKM",
      excerpt:
        "MAKANIN mengadakan pelatihan gratis bagi pelaku UMKM yang ingin memulai usaha budidaya maggot di wilayah mereka.",
      date: "10 April 2025",
      category: "Event",
      image: "https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=800&h=600&fit=crop",
    },
    {
      id: "kasgot-pupuk-organik",
      title: "Kasgot: Pupuk Organik dari Residu Maggot",
      excerpt: "Kasgot terbukti meningkatkan kesuburan tanah dan hasil panen sayuran organik hingga 40% lebih tinggi.",
      date: "22 Maret 2025",
      category: "Edukasi",
      image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&h=600&fit=crop",
    },
    {
      id: "ekspansi-jabar",
      title: "Ekspansi ke 10 Desa di Jawa Barat",
      excerpt:
        "Target 2025: MAKANIN akan bermitra dengan 10 desa untuk mengelola total 50 ton sampah organik per bulan.",
      date: "5 Maret 2025",
      category: "Pengumuman",
      image: "https://images.unsplash.com/photo-1473186578172-c141e6798cf4?w=800&h=600&fit=crop",
    },
  ]

  const handleReadMore = (id: string) => {
    // Navigate to news detail page
    window.location.href = `/news/${id}`
  }

  return (
    <section id="news" ref={sectionRef} className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div
            className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Berita & Artikel
            </span>
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-balance">Berita Terbaru dari MAKANIN</h2>
            <p className="text-lg text-muted-foreground text-pretty">
              Update terkini seputar perkembangan usaha, kemitraan, dan edukasi tentang budidaya maggot BSF.
            </p>
          </div>
        </div>

        {/* Featured News */}
        <div
          className={`mb-12 transition-all duration-700 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <Card className="overflow-hidden hover:shadow-2xl transition-all duration-300 group cursor-pointer">
            <div className="grid md:grid-cols-2 gap-0" onClick={() => handleReadMore(newsItems[0].id)}>
              <div className="relative h-64 md:h-auto overflow-hidden bg-muted">
                <img
                  src={newsItems[0].image}
                  alt={newsItems[0].title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4">
                  <span className="inline-block px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-medium animate-pulse">
                    Featured
                  </span>
                </div>
              </div>
              <div className="p-8 md:p-12 flex flex-col justify-center">
                <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    {newsItems[0].date}
                  </div>
                  <div className="flex items-center gap-2">
                    <Tag className="w-4 h-4" />
                    {newsItems[0].category}
                  </div>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold mb-4">{newsItems[0].title}</h3>
                <p className="text-muted-foreground mb-6">{newsItems[0].excerpt}</p>
                <Button className="gap-2 w-fit">
                  Baca Selengkapnya
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </Card>
        </div>

        {/* News Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {newsItems.slice(1).map((item, index) => (
            <Card
              key={item.id}
              className={`overflow-hidden hover:shadow-xl transition-all duration-500 hover:-translate-y-2 group cursor-pointer ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${300 + index * 100}ms` }}
              onClick={() => handleReadMore(item.id)}
            >
              <div className="relative h-48 overflow-hidden bg-muted">
                <img
                  src={item.image}
                  alt={item.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-4 mb-3 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {item.date}
                  </div>
                  <div className="flex items-center gap-1">
                    <Tag className="w-3 h-3" />
                    {item.category}
                  </div>
                </div>
                <h3 className="text-lg font-bold mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{item.excerpt}</p>
                <Button variant="ghost" className="gap-2 p-0 h-auto hover:bg-transparent hover:text-primary">
                  Baca Selengkapnya
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* Load More */}
        <div
          className={`text-center mt-12 transition-all duration-700 delay-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <Button variant="outline" size="lg" onClick={() => window.location.href = '/news'}>
            Lihat Semua Berita
          </Button>
        </div>
      </div>
    </section>
  )
}