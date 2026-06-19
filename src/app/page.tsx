import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WhyChoose from "@/components/WhyChoose";
import Experiences from "@/components/Experiences";
import Menu from "@/components/Menu";
import Gallery from "@/components/Gallery";
import Celebrations from "@/components/Celebrations";
import Testimonials from "@/components/Testimonials";
import ActionJourney from "@/components/ActionJourney";
import Reservation from "@/components/Reservation";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import MobileActionBar from "@/components/MobileActionBar";

export default function Home() {
  return (
    <main className="w-full">
      <Navbar />
      <Hero />
      <WhyChoose />
      <Experiences />
      <Menu />
      <Gallery />
      <Celebrations />
      <Testimonials />
      <ActionJourney />
      <Reservation />
      <Contact />
      <Footer />
      <FloatingActions />
      <MobileActionBar />
    </main>
  );
}
