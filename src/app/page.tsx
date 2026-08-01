import Hero from "@/components/home/Hero";
import HeroVideo from "@/components/home/HeroVideo";
import LogoMarquee from "@/components/LogoMarquee";
import ServicesList from "@/components/home/ServicesList";
import Testimonials from "@/components/home/Testimonials";
import CtaBand from "@/components/home/CtaBand";
import JoinTeam from "@/components/home/JoinTeam";

export default function Home() {
  return (
    <>
      <div className="relative">
        <HeroVideo />
        <div className="relative z-10">
          <Hero />
          <LogoMarquee />
        </div>
      </div>
      <ServicesList />
      <Testimonials />
      <CtaBand />
      <JoinTeam />
    </>
  );
}
