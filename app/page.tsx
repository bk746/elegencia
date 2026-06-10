import IntroAnimation from "@/components/ui/IntroAnimation";
import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import Agency from "@/components/sections/Agency";
import Cta from "@/components/sections/Cta";
import Destinations from "@/components/sections/Destinations";
import Hero from "@/components/sections/Hero";
import Process from "@/components/sections/Process";
import Properties from "@/components/sections/Properties";
import Services from "@/components/sections/Services";
import Testimonials from "@/components/sections/Testimonials";
import { getProperties } from "@/lib/wordpress";

export default async function Home() {
  const properties = await getProperties();

  return (
    <>
      <IntroAnimation />
      <Navbar />
      <Hero />
      <div className="relative z-20 -mt-8 overflow-hidden rounded-t-[2rem] bg-white shadow-[0_-24px_60px_-24px_rgba(0,0,0,0.55)] md:-mt-12 md:rounded-t-[3rem]">
        <Properties properties={properties} limit={6} showViewAllButton />
      </div>
      <Agency />
      <Process />
      <Destinations />
      <Services />
      <Testimonials />
      <Cta />
      <Footer />
    </>
  );
}
