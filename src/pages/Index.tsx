import { Header } from "@/components/liz/Header";
import { Hero } from "@/components/liz/Hero";
import { WelcomeBar } from "@/components/liz/WelcomeBar";
import { CongressBanner } from "@/components/liz/CongressBanner";
import { Journey } from "@/components/liz/Journey";
import { YoutubeBanner } from "@/components/liz/YoutubeBanner";
import { BookBanner } from "@/components/liz/BookBanner";
import { Ecosystem } from "@/components/liz/Ecosystem";
import { ImportantLinks } from "@/components/liz/ImportantLinks";
import { Footer } from "@/components/liz/Footer";
import { Formation2027 } from "@/components/liz/Formation2027";
import { useHashScroll } from "@/hooks/use-hash-scroll";

const Index = () => {
  useHashScroll();
  return (
    <>
      <Header />
      <main className="liz-home min-h-screen">
      <Hero />
      <WelcomeBar />
      <Formation2027 />
      <CongressBanner />
      <ImportantLinks />
      <Journey />
      <BookBanner />
      <YoutubeBanner />
      <Ecosystem />
      </main>
      <Footer />
    </>
  );
};

export default Index;
