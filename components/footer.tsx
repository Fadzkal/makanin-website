"use client"

import Image from "next/image"
import Link from "next/link"
import { Facebook, Instagram, Mail, Phone, MapPin, Youtube } from "lucide-react"

export function Footer() {
  const handleSocialClick = (platform: string) => {
    const urls: Record<string, string> = {
      facebook: "https://facebook.com",
      instagram: "https://instagram.com",
      youtube: "https://youtube.com",
    }
    window.open(urls[platform], "_blank")
  }

  const handlePhoneClick = () => {
    window.open("tel:+6289534428335", "_blank")
  }

  const handleEmailClick = () => {
    window.open("mailto:fathandean13@gmail.com", "_blank")
  }

  return (
    <footer className="bg-primary text-primary-foreground py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="animate-fade-in-up">
            <Link href="#home" className="flex items-center gap-3 mb-4 hover:scale-105 transition-transform">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo_manggot-bUK0UsUv4vwQKgyv2oruuHOk7tacSJ.png"
                alt="MAKANIN Logo"
                width={50}
                height={50}
                className="w-12 h-12 bg-white rounded-lg p-1"
              />
              <div className="flex flex-col">
                <span className="text-xl font-bold">makanin</span>
                <span className="text-xs uppercase tracking-wider opacity-80">Organic Waste Management</span>
              </div>
            </Link>
            <p className="text-sm opacity-90 mb-4">
              Inovasi budidaya maggot berbasis sampah organik untuk masa depan berkelanjutan.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => handleSocialClick("facebook")}
                className="w-10 h-10 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 flex items-center justify-center transition-all duration-300 hover:scale-110"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </button>
              <button
                onClick={() => handleSocialClick("instagram")}
                className="w-10 h-10 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 flex items-center justify-center transition-all duration-300 hover:scale-110"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </button>
              <button
                onClick={() => handleSocialClick("youtube")}
                className="w-10 h-10 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 flex items-center justify-center transition-all duration-300 hover:scale-110"
                aria-label="YouTube"
              >
                <Youtube className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="animate-fade-in-up" style={{ animationDelay: "100ms" }}>
            <h3 className="font-bold text-lg mb-4">Tautan Cepat</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="#about"
                  className="text-sm opacity-80 hover:opacity-100 transition-all hover:translate-x-1 inline-block"
                >
                  Tentang Kami
                </Link>
              </li>
              <li>
                <Link
                  href="#categories"
                  className="text-sm opacity-80 hover:opacity-100 transition-all hover:translate-x-1 inline-block"
                >
                  Kategori Maggot
                </Link>
              </li>
              <li>
                <Link
                  href="#products"
                  className="text-sm opacity-80 hover:opacity-100 transition-all hover:translate-x-1 inline-block"
                >
                  Produk
                </Link>
              </li>
              <li>
                <Link
                  href="#news"
                  className="text-sm opacity-80 hover:opacity-100 transition-all hover:translate-x-1 inline-block"
                >
                  Berita
                </Link>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div className="animate-fade-in-up" style={{ animationDelay: "200ms" }}>
            <h3 className="font-bold text-lg mb-4">Produk Kami</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="#products"
                  className="text-sm opacity-80 hover:opacity-100 transition-all hover:translate-x-1 inline-block"
                >
                  Maggot Segar
                </Link>
              </li>
              <li>
                <Link
                  href="#products"
                  className="text-sm opacity-80 hover:opacity-100 transition-all hover:translate-x-1 inline-block"
                >
                  Maggot Kering
                </Link>
              </li>
              <li>
                <Link
                  href="#products"
                  className="text-sm opacity-80 hover:opacity-100 transition-all hover:translate-x-1 inline-block"
                >
                  Kasgot (Pupuk Organik)
                </Link>
              </li>
              <li>
                <Link
                  href="#products"
                  className="text-sm opacity-80 hover:opacity-100 transition-all hover:translate-x-1 inline-block"
                >
                  Paket Starter Budidaya
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="animate-fade-in-up" style={{ animationDelay: "300ms" }}>
            <h3 className="font-bold text-lg mb-4">Hubungi Kami</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span className="text-sm opacity-90">Politeknik Manufaktur Bandung, Jawa Barat, Indonesia</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-5 h-5 flex-shrink-0" />
                <button
                  onClick={handlePhoneClick}
                  className="text-sm opacity-90 hover:opacity-100 transition-opacity hover:underline"
                >
                  +62 895-3442-83335
                </button>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-5 h-5 flex-shrink-0" />
                <button
                  onClick={handleEmailClick}
                  className="text-sm opacity-90 hover:opacity-100 transition-opacity hover:underline"
                >
                  fathandean13@gmail.com
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-primary-foreground/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm opacity-90">
              © 2025 MAKANIN. All rights reserved. Program Pembinaan Mahasiswa Wirausaha (P2MW) 2025
            </p>
            <div className="flex gap-6">
              <Link href="#" className="text-sm opacity-80 hover:opacity-100 transition-opacity">
                Kebijakan Privasi
              </Link>
              <Link href="#" className="text-sm opacity-80 hover:opacity-100 transition-opacity">
                Syarat & Ketentuan
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
