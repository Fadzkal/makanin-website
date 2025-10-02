"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Leaf, Recycle, TrendingUp } from "lucide-react"

export function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center animate-ken-burns"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=1920&h=1080&fit=crop)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-900/80 via-emerald-800/60 to-emerald-950/90" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.3)_100%)]" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10 pt-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block mb-6 animate-fade-in">
            <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/15 text-white text-sm font-semibold backdrop-blur-md border border-white/40 shadow-lg hover:bg-white/20 transition-all duration-300">
              <Leaf className="w-4 h-4 animate-pulse" />
              Solusi Pengelolaan Sampah Organik
            </span>
          </div>

          <h1
            className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 animate-fade-in text-balance drop-shadow-2xl"
            style={{ animationDelay: "200ms" }}
          >
            Ubah Sampah Organik Menjadi <span className="text-lime-300 drop-shadow-lg">Protein Berkualitas</span>
          </h1>

          <p
            className="text-lg md:text-xl text-white/95 mb-8 max-w-2xl mx-auto animate-fade-in text-pretty drop-shadow-lg leading-relaxed"
            style={{ animationDelay: "400ms" }}
          >
            MAKANIN menghadirkan inovasi budidaya maggot Black Soldier Fly yang mengubah limbah organik menjadi pakan
            ternak bernilai tinggi dan pupuk organik berkualitas.
          </p>

          <div
            className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in"
            style={{ animationDelay: "600ms" }}
          >
            <Button size="lg" className="text-lg gap-2" onClick={() => scrollToSection("about")}>
              Pelajari Lebih Lanjut
              <ArrowRight className="w-5 h-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20"
              onClick={() => scrollToSection("products")}
            >
              Lihat Produk Kami
            </Button>
          </div>

          {/* Stats */}
          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 animate-fade-in"
            style={{ animationDelay: "800ms" }}
          >
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300 hover:scale-105">
              <Recycle className="w-8 h-8 text-lime-300 mb-3 mx-auto" />
              <div className="text-3xl font-bold text-white mb-1">16+ Ton</div>
              <div className="text-sm text-white/90">Sampah Organik/Bulan</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300 hover:scale-105">
              <TrendingUp className="w-8 h-8 text-lime-300 mb-3 mx-auto" />
              <div className="text-3xl font-bold text-white mb-1">360 Kg</div>
              <div className="text-sm text-white/90">Maggot Segar/Bulan</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300 hover:scale-105">
              <Leaf className="w-8 h-8 text-lime-300 mb-3 mx-auto" />
              <div className="text-3xl font-bold text-white mb-1">100%</div>
              <div className="text-sm text-white/90">Ramah Lingkungan</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-white/50 flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-white/50 rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  )
}