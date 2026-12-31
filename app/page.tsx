import BestSellerSection from "@/components/BestSellerSection/BestSellerSection";
import FAQSection from "@/components/FAQSection/FAQSection";
import Footer from "@/components/footer/Footer";
import HomeCategory from "@/components/HomeCategory/HomeCategory";
import HomeComponent from "@/components/HomeSection/HomeComponent";
import Navbar from "@/components/navbar/Navbar";
import SeasonalOffers from "@/components/SeasonalOffers/SeasonalOffers";
import Testimonials from "@/components/Testimonials/Testimonials";

export default function Home() {
  return (
    <main id="home">
      <Navbar />

      <HomeComponent />

      <HomeCategory />

      <BestSellerSection />

      <SeasonalOffers />

      <Testimonials />

      <FAQSection />

      <Footer />
    </main>
  );
}
