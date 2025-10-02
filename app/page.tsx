import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { MaggotCategories } from "@/components/maggot-categories"
import { Products } from "@/components/products"
import { News } from "@/components/news"
import { Footer } from "@/components/footer"
import { Navigation } from "@/components/navigation"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <About />
      <MaggotCategories />
      <Products />
      <News />
      <Footer />
    </main>
  )
}
