"use client"

import { useEffect, useRef, useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Bug, Egg, Sprout, Package, Clock, CheckCircle2, ArrowRight } from "lucide-react"

export function MaggotCategories() {
  const [isVisible, setIsVisible] = useState(false)
  const [activeCategory, setActiveCategory] = useState(0)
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

  const categories = [
    {
      icon: Egg,
      title: "Telur BSF",
      stage: "Tahap Awal",
      description:
        "Telur Black Soldier Fly yang baru diletakkan oleh lalat betina. Setiap kelompok telur mengandung 500-900 butir telur yang akan menetas dalam 3-4 hari.",
      features: [
        "Ukuran sangat kecil (1mm)",
        "Warna putih kekuningan",
        "Menetas dalam 3-4 hari",
        "Diletakkan di dekat sumber makanan",
      ],
      image: "https://images.unsplash.com/photo-1628863353691-0071c8c1874c?w=800&h=600&fit=crop",
      gradient: "from-yellow-400 to-orange-500",
      bgColor: "bg-yellow-50",
    },
    {
      icon: Bug,
      title: "Larva Muda (Baby Maggot)",
      stage: "Tahap Pertumbuhan",
      description:
        "Larva yang baru menetas dan mulai aktif mengonsumsi sampah organik. Pada tahap ini, maggot sangat rakus dan tumbuh dengan cepat.",
      features: ["Ukuran 1-5mm", "Warna putih keabu-abuan", "Sangat aktif makan", "Pertumbuhan cepat"],
      image: "https://images.unsplash.com/photo-1530587191325-3db32d826c18?w=800&h=600&fit=crop",
      gradient: "from-green-400 to-emerald-500",
      bgColor: "bg-green-50",
    },
    {
      icon: Sprout,
      title: "Larva Dewasa (Maggot Siap Panen)",
      stage: "Tahap Panen",
      description:
        "Maggot yang telah mencapai ukuran optimal untuk dipanen. Kandungan protein mencapai 40-45% dengan nutrisi lengkap untuk pakan ternak.",
      features: ["Ukuran 15-20mm", "Warna coklat kehitaman", "Kandungan protein 40-45%", "Siap dipanen dan dijual"],
      image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&h=600&fit=crop",
      gradient: "from-emerald-500 to-teal-600",
      bgColor: "bg-emerald-50",
    },
    {
      icon: Package,
      title: "Prepupa & Kasgot",
      stage: "Tahap Akhir",
      description:
        "Maggot yang mulai berubah menjadi prepupa dan residu budidaya (kasgot) yang menjadi pupuk organik berkualitas tinggi.",
      features: [
        "Prepupa untuk breeding",
        "Kasgot sebagai pupuk organik",
        "Kaya nutrisi untuk tanaman",
        "Ramah lingkungan",
      ],
      image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&h=600&fit=crop",
      gradient: "from-amber-500 to-orange-600",
      bgColor: "bg-amber-50",
    },
  ]

  return (
    <section id="categories" ref={sectionRef} className="py-20 md:py-32 bg-gradient-to-b from-white via-gray-50 to-white relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-40 right-20 w-96 h-96 bg-emerald-200/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-40 left-20 w-80 h-80 bg-lime-200/20 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div
            className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-sm font-semibold mb-6 shadow-lg">
              <Bug className="w-4 h-4" />
              Kategori Maggot
            </span>
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-balance bg-gradient-to-r from-emerald-700 to-teal-600 bg-clip-text text-transparent">
              Siklus Hidup Black Soldier Fly
            </h2>
            <p className="text-lg text-gray-600 text-pretty leading-relaxed">
              Memahami setiap tahap pertumbuhan maggot BSF untuk hasil budidaya yang optimal dan berkualitas tinggi.
            </p>
          </div>
        </div>

        {/* Category Tabs */}
        <div
          className={`flex flex-wrap justify-center gap-4 mb-12 transition-all duration-700 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          {categories.map((category, index) => (
            <Button
              key={index}
              variant={activeCategory === index ? "default" : "outline"}
              onClick={() => setActiveCategory(index)}
              className={`gap-2 transition-all duration-300 hover:scale-105 ${
                activeCategory === index
                  ? `bg-gradient-to-r ${category.gradient} text-white border-0 shadow-lg hover:shadow-xl`
                  : "hover:border-emerald-300"
              }`}
            >
              <category.icon className="w-4 h-4" />
              {category.title}
            </Button>
          ))}
        </div>

        {/* Active Category Display */}
        <div className={`transition-all duration-500 ${isVisible ? "opacity-100" : "opacity-0"}`}>
          <Card className="overflow-hidden shadow-2xl border-0 hover:shadow-3xl transition-all duration-500">
            <div className="grid md:grid-cols-2 gap-0">
              <div className="relative h-64 md:h-auto overflow-hidden group">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-all duration-700 group-hover:scale-110"
                  style={{
                    backgroundImage: `url(${categories[activeCategory].image})`,
                  }}
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${categories[activeCategory].gradient} opacity-30 group-hover:opacity-20 transition-opacity duration-500`} />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="bg-white/90 backdrop-blur-sm rounded-xl p-4 shadow-lg">
                    <div className={`text-sm font-semibold bg-gradient-to-r ${categories[activeCategory].gradient} bg-clip-text text-transparent`}>
                      {categories[activeCategory].stage}
                    </div>
                  </div>
                </div>
              </div>
              <div className={`p-8 md:p-12 ${categories[activeCategory].bgColor}`}>
                <div className="flex items-center gap-3 mb-6">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${categories[activeCategory].gradient} flex items-center justify-center shadow-lg`}>
                    {(() => {
                      const Icon = categories[activeCategory].icon
                      return <Icon className="w-7 h-7 text-white" />
                    })()}
                  </div>
                  <div>
                    <h3 className="text-2xl md:text-3xl font-bold text-gray-800">{categories[activeCategory].title}</h3>
                  </div>
                </div>
                <p className="text-gray-600 mb-8 leading-relaxed">{categories[activeCategory].description}</p>
                <div className="space-y-4">
                  <h4 className="font-bold text-lg text-gray-800 flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    Karakteristik:
                  </h4>
                  <ul className="space-y-3">
                    {categories[activeCategory].features.map((feature, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 animate-fade-in-left bg-white/50 rounded-lg p-3 hover:bg-white/80 transition-all duration-300"
                        style={{ animationDelay: `${idx * 100}ms` }}
                      >
                        <div className={`w-6 h-6 rounded-full bg-gradient-to-br ${categories[activeCategory].gradient} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                          <span className="text-white text-xs font-bold">{idx + 1}</span>
                        </div>
                        <span className="text-gray-700 font-medium">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Timeline */}
        <div
          className={`mt-20 transition-all duration-700 delay-400 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-teal-500 to-cyan-500 text-white text-sm font-semibold mb-4 shadow-lg">
              <Clock className="w-4 h-4" />
              Timeline Lengkap
            </div>
            <h3 className="text-2xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-teal-700 to-cyan-600 bg-clip-text text-transparent">
              Timeline Budidaya BSF
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Proses transformasi dari telur hingga menjadi produk bernilai ekonomi tinggi
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-emerald-500 via-teal-500 to-cyan-500 -translate-x-1/2 hidden md:block rounded-full" />
              <div className="space-y-12">
                {[
                  { 
                    day: "Hari 0-4", 
                    title: "Telur Menetas", 
                    desc: "Telur BSF menetas menjadi larva kecil",
                    icon: Egg,
                    gradient: "from-yellow-400 to-orange-500",
                    emoji: "🥚"
                  },
                  {
                    day: "Hari 5-14",
                    title: "Pertumbuhan Aktif",
                    desc: "Larva mengonsumsi sampah organik dengan rakus",
                    icon: Bug,
                    gradient: "from-green-400 to-emerald-500",
                    emoji: "🐛"
                  },
                  { 
                    day: "Hari 15-21", 
                    title: "Siap Panen", 
                    desc: "Maggot mencapai ukuran optimal untuk dipanen",
                    icon: Sprout,
                    gradient: "from-emerald-500 to-teal-600",
                    emoji: "🌱"
                  },
                  {
                    day: "Hari 22+",
                    title: "Prepupa & Kasgot",
                    desc: "Sisa maggot menjadi prepupa, residu jadi pupuk",
                    icon: Package,
                    gradient: "from-amber-500 to-orange-600",
                    emoji: "📦"
                  },
                ].map((item, idx) => (
                  <div key={idx} className="relative grid md:grid-cols-2 gap-8 items-center">
                    <div className={`${idx % 2 === 0 ? "md:text-right md:pr-12" : "md:col-start-2 md:pl-12"}`}>
                      <Card className={`p-6 hover:shadow-2xl transition-all duration-500 hover:scale-105 border-0 bg-gradient-to-br ${item.gradient} text-white group relative overflow-hidden`}>
                        <div className="absolute top-0 right-0 text-6xl opacity-10 group-hover:opacity-20 transition-opacity duration-300">
                          {item.emoji}
                        </div>
                        <div className="relative z-10">
                          <div className="flex items-center gap-3 mb-3">
                            <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                              <item.icon className="w-5 h-5 text-white" />
                            </div>
                            <div className="font-bold text-lg">{item.day}</div>
                          </div>
                          <div className="font-bold text-xl mb-2">{item.title}</div>
                          <div className="text-white/90 text-sm leading-relaxed">{item.desc}</div>
                          <div className="mt-4 flex items-center gap-2 text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            Lihat Detail
                            <ArrowRight className="w-4 h-4" />
                          </div>
                        </div>
                      </Card>
                    </div>
                    <div className={`absolute left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-gradient-to-br ${item.gradient} border-4 border-white shadow-xl hidden md:flex items-center justify-center group-hover:scale-125 transition-transform duration-300`}>
                      <span className="text-xl">{item.emoji}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}