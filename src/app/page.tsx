import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Advantages } from "@/components/sections/Advantages";
import { Categories } from "@/components/sections/Categories";
import { FAQ } from "@/components/sections/FAQ";
import { FeaturedProducts } from "@/components/sections/FeaturedProducts";
import { Hero } from "@/components/sections/Hero";
import { Reviews } from "@/components/sections/Reviews";
import { Reveal } from "@/components/ui/Reveal";

export default function Home() {
  return (
    <>
      <Header />

      <main>
        <Hero />

        <Reveal>
          <Categories />
        </Reveal>

        <FeaturedProducts />

        <Reveal>
          <Advantages />
        </Reveal>

        <Reveal>
          <Reviews />
        </Reveal>

        <Reveal>
          <FAQ />
        </Reveal>
      </main>

      <Footer />
    </>
  );
}
