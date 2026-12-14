import { ArrowUpRight } from "lucide-react";
import bannerImg from "@/assets/codigo-1200.webp.asset.json";
import bannerSmall from "@/assets/codigo-720.webp.asset.json";
import { handleImageError } from "@/lib/image-fallback";

const BOOK_URL = "https://go.hotmart.com/X106406130U?dp=1";

export const BookBanner = () => (
  <div aria-labelledby="codigo-sagrado-title" className="liz-book bg-deep text-deep-foreground">
    <div className="liz-book-copy flex flex-col justify-center">
      <p className="liz-editorial-kicker text-gold">Livro de Letícia Kuchockowolec Baccin</p>
      <h3 id="codigo-sagrado-title" className="mt-4 font-display text-3xl font-bold leading-tight md:text-4xl">O Código Sagrado dos Dentes</h3>
      <p className="mt-4 leading-relaxed text-deep-foreground/85">O lançamento já está disponível. Compre seu exemplar diretamente pela Hotmart.</p>
      <a href={BOOK_URL} target="_blank" rel="noopener noreferrer" className="liz-button liz-button-light mt-7 w-fit" aria-label="Comprar o livro O Código Sagrado dos Dentes na Hotmart — abre em nova aba">
        Comprar o livro<ArrowUpRight aria-hidden="true" />
      </a>
    </div>
    <a href={BOOK_URL} target="_blank" rel="noopener noreferrer" className="liz-book-art group" aria-label="Abrir a compra de O Código Sagrado dos Dentes na Hotmart — nova aba">
      <img src={bannerImg.url} srcSet={`${bannerSmall.url} 720w, ${bannerImg.url} 1200w`} sizes="(min-width: 1024px) 58vw, 100vw" width={1200} height={300} alt="O Código Sagrado dos Dentes, de Letícia Kuchockowolec Baccin" onError={handleImageError} loading="lazy" decoding="async" className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.015]" />
    </a>
  </div>
);
