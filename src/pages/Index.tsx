import { Header } from "@/components/liz/Header";
import { Hero } from "@/components/liz/Hero";
import { Pathways } from "@/components/liz/Pathways";
import { WelcomeBar } from "@/components/liz/WelcomeBar";
import { CongressBanner } from "@/components/liz/CongressBanner";
import { Journey } from "@/components/liz/Journey";
import { YoutubeBanner } from "@/components/liz/YoutubeBanner";
import { Ecosystem } from "@/components/liz/Ecosystem";
import { ImportantLinks } from "@/components/liz/ImportantLinks";
import { Footer } from "@/components/liz/Footer";
import { Formation2027 } from "@/components/liz/Formation2027";
import { useHashScroll } from "@/hooks/use-hash-scroll";

const Index = () => {
  useHashScroll();
  return (
    <>
      <a href="#main" className="liz-skip-link">Pular para o conteúdo principal</a>
      <Header />
      <main id="main" tabIndex={-1} className="liz-home min-h-screen">
        <Hero />
        <Pathways />
        <Journey />
        <Formation2027 />
        <CongressBanner />
        <ImportantLinks />
        <WelcomeBar />
        <YoutubeBanner />
        <Ecosystem />
      </main>
      <Footer />
    </>
  );
};

export default Index;
