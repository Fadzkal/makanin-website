"use client"

import { useEffect, useRef, useState } from "react"
import { Card } from "@/components/ui/card"
import { Leaf, Users, Target, Award, Sparkles, TrendingUp, Heart } from "lucide-react"

export function About() {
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

  const features = [
    {
      icon: Leaf,
      title: "Ekonomi Sirkular",
      description: "Mengubah sampah organik menjadi sumber daya produktif yang bernilai ekonomi tinggi.",
      color: "text-emerald-600",
      bgColor: "bg-emerald-50 hover:bg-emerald-100",
    },
    {
      icon: Users,
      title: "Kemitraan Komunitas",
      description: "Bekerja sama dengan desa dan komunitas untuk pengelolaan sampah berkelanjutan.",
      color: "text-blue-600",
      bgColor: "bg-blue-50 hover:bg-blue-100",
    },
    {
      icon: Target,
      title: "Solusi Terpadu",
      description: "Mengatasi masalah sampah organik sekaligus menyediakan pakan ternak berkualitas.",
      color: "text-purple-600",
      bgColor: "bg-purple-50 hover:bg-purple-100",
    },
    {
      icon: Award,
      title: "Kualitas Terjamin",
      description: "Maggot BSF dengan kandungan protein tinggi (>40%) untuk pertumbuhan optimal.",
      color: "text-amber-600",
      bgColor: "bg-amber-50 hover:bg-amber-100",
    },
  ]

  return (
    <section id="about" ref={sectionRef} className="py-20 md:py-32 bg-gradient-to-b from-white via-emerald-50/30 to-white relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-200/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-lime-200/20 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div
            className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-emerald-500 to-lime-500 text-white text-sm font-semibold mb-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <Sparkles className="w-4 h-4" />
              Tentang MAKANIN
            </span>
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-balance bg-gradient-to-r from-emerald-700 to-lime-600 bg-clip-text text-transparent">
              Inovasi Budidaya Maggot untuk Masa Depan Berkelanjutan
            </h2>
            <p className="text-lg text-gray-600 text-pretty leading-relaxed">
              MAKANIN adalah usaha budidaya maggot Black Soldier Fly berbasis sampah organik masyarakat. Kami
              menghadirkan solusi terpadu untuk mengatasi permasalahan limbah organik sekaligus menyediakan sumber
              protein alternatif yang terjangkau dan berkualitas tinggi.
            </p>
          </div>
        </div>

        {/* Mission Statement */}
        <div
          className={`max-w-4xl mx-auto mb-16 transition-all duration-700 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <Card className="p-8 md:p-12 bg-gradient-to-br from-emerald-500 via-emerald-600 to-lime-600 border-0 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-[1.02] relative overflow-hidden">
            {/* Decorative Elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full blur-2xl"></div>
            
            <div className="relative z-10">
              <div className="flex items-center justify-center mb-6">
                <Heart className="w-8 h-8 text-white mr-3" />
                <h3 className="text-2xl md:text-3xl font-bold text-white">Visi & Misi Kami</h3>
              </div>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300">
                  <h4 className="text-xl font-bold mb-3 text-white flex items-center gap-2">
                    <TrendingUp className="w-5 h-5" />
                    Visi
                  </h4>
                  <p className="text-white/95 leading-relaxed">
                    Menjadi pelopor usaha budidaya maggot yang ramah lingkungan, berkelanjutan, dan berdampak luas dalam
                    mendukung ekonomi sirkular di Indonesia.
                  </p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300">
                  <h4 className="text-xl font-bold mb-3 text-white flex items-center gap-2">
                    <Target className="w-5 h-5" />
                    Misi
                  </h4>
                  <ul className="space-y-2 text-white/95">
                    <li className="flex items-start gap-2">
                      <span className="text-lime-300 mt-1">✓</span>
                      <span>Mengurangi timbulan sampah organik</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-lime-300 mt-1">✓</span>
                      <span>Menyediakan pakan ternak berkualitas</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-lime-300 mt-1">✓</span>
                      <span>Memberdayakan komunitas lokal</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-lime-300 mt-1">✓</span>
                      <span>Mendukung pertanian berkelanjutan</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {features.map((feature, index) => (
            <Card
              key={index}
              className={`p-6 hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 border-2 border-transparent hover:border-emerald-200 group ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${300 + index * 100}ms` }}
            >
              <div className={`w-14 h-14 rounded-xl ${feature.bgColor} flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3`}>
                <feature.icon className={`w-7 h-7 ${feature.color}`} />
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-800">{feature.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
            </Card>
          ))}
        </div>

        {/* Process Overview */}
        <div
          className={`transition-all duration-700 delay-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-emerald-700 to-lime-600 bg-clip-text text-transparent">
              Bagaimana Kami Bekerja
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Proses sederhana namun berdampak besar untuk lingkungan dan ekonomi
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                step: 1,
                title: "Pengumpulan Sampah",
                desc: "Mitra komunitas menyediakan sampah organik rumah tangga sebagai bahan baku pakan maggot.",
                icon: "🗑️",
                gradient: "from-emerald-500 to-teal-500",
              },
              {
                step: 2,
                title: "Budidaya Maggot",
                desc: "Maggot BSF mengonsumsi sampah organik dan tumbuh menjadi larva berprotein tinggi dalam 2-3 minggu.",
                icon: "🐛",
                gradient: "from-lime-500 to-emerald-500",
              },
              {
                step: 3,
                title: "Distribusi Produk",
                desc: "Maggot segar dan kasgot (pupuk organik) didistribusikan ke peternak, toko pakan, dan komunitas.",
                icon: "📦",
                gradient: "from-teal-500 to-cyan-500",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className={`text-center transition-all duration-500 hover:scale-105 ${
                  isVisible ? "animate-scale-in" : "opacity-0"
                }`}
                style={{ animationDelay: `${600 + idx * 150}ms` }}
              >
                <div className={`relative w-20 h-20 rounded-2xl bg-gradient-to-br ${item.gradient} flex items-center justify-center mx-auto mb-4 shadow-lg hover:shadow-2xl transition-all duration-300 hover:rotate-6 group`}>
                  <span className="text-3xl group-hover:scale-110 transition-transform duration-300">{item.icon}</span>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center text-sm font-bold text-emerald-600 shadow-md">
                    {item.step}
                  </div>
                </div>
                <h4 className="text-xl font-bold mb-2 text-gray-800">{item.title}</h4>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}