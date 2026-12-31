import HeroBottom from "./HeroBottom";
import HeroSection from "./HeroSection";

export default function HomeComponent() {
  return (
    <div className="mx-auto w-full max-w-[1260px] px-4 pt-4 sm:px-6 sm:pt-5 xl:px-0">
      <HeroSection />
      <HeroBottom />
    </div>
  );
}
