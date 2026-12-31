import HeroBottom from "./HeroBottom";
import HeroSection from "./HeroSection";

export default function HomeComponent() {
  return (
    <div className="mx-auto max-w-[1260px] pt-5">
        <HeroSection />
        <HeroBottom />
    </div>
  );
}
