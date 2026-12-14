import { ArrowUpRight } from "lucide-react";
import congressArtwork from "@/assets/entrelacos-2027.webp.asset.json";
import { handleImageError } from "@/lib/image-fallback";
import { lizDestinations } from "@/lib/liz-destinations";

export const CongressBanner = () => (
  <section id="congresso-2027" aria-labelledby="congresso-title" className="liz-congress bg-congress-jade text-congress-ivory">
    <div className="mx-auto grid max-w-[90rem] lg:grid-cols-[0.82fr_1.18fr]">
      <div className="flex min-w-0 flex-col justify-center px-6 py-14 md:px-10 md:py-20 lg:pl-12">
        <p className="font-semibold text-congress-ivory/90">IV Congresso de Psicogenealogia</p>
        <h2 id="congresso-title" className="mt-4 font-display text-4xl font-extrabold leading-tight md:text-5xl">Congresso EntreLaços 2027</h2>
        <p className="mt-6 border-y border-congress-copper/60 py-4 text-xl font-semibold leading-relaxed md:text-2xl">
          <time dateTime="2027-10-22">22</time> a <time dateTime="2027-10-24">24 de outubro de 2027</time>
        </p>
        <p className="mt-6 max-w-[48ch] text-lg leading-relaxed text-congress-ivory/90">Um encontro sobre relações de casal, vínculos entre pais e filhos e espiritualidade.</p>
        <a href={lizDestinations.congress} className="liz-button mt-7 w-fit bg-congress-ivory text-congress-jade hover:bg-congress-copper focus-visible:outline-congress-ivory">
          Conhecer o Congresso 2027<ArrowUpRight aria-hidden="true" />
        </a>
        <p className="mt-4 text-sm leading-relaxed text-congress-ivory/85">Informações e contato no site oficial · mesma aba.</p>
      </div>
      <figure className="liz-congress-art min-w-0 overflow-hidden border-t border-congress-copper/50 lg:border-l lg:border-t-0">
        <img src={congressArtwork.url} alt="Escultura em jade e cobre com um coração botânico" width={1659} height={948} loading="lazy" decoding="async" onError={handleImageError} className="h-full w-full object-cover" />
      </figure>
    </div>
  </section>
);
