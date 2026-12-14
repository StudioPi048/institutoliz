import { ArrowUpRight } from "lucide-react";
import congressArtwork from "@/assets/entrelacos-2027.webp.asset.json";
import { handleImageError } from "@/lib/image-fallback";
import { lizDestinations } from "@/lib/liz-destinations";

export const CongressBanner = () => (
  <section id="congresso-2027" aria-labelledby="congresso-title" className="liz-congress bg-congress-jade py-12 text-congress-ivory md:py-16">
    <div className="mx-auto grid max-w-7xl px-6 md:px-8 lg:grid-cols-2 lg:px-12">
      <div className="flex min-w-0 flex-col justify-center border border-congress-copper/50 px-6 py-9 md:px-10 md:py-12">
        <p className="text-base font-semibold text-congress-ivory/90">IV Congresso de Psicogenealogia</p>
        <h2 id="congresso-title" className="mt-4 font-display text-3xl font-extrabold leading-tight md:text-4xl">Congresso EntreLaços 2027</h2>
        <p className="mt-6 border-y border-congress-copper/50 py-4 text-xl font-semibold leading-relaxed md:text-2xl">
          <time dateTime="2027-10-22">22</time> a <time dateTime="2027-10-24">24 de outubro de 2027</time>
        </p>
        <p className="mt-6 max-w-[48ch] text-lg leading-relaxed text-congress-ivory/90">Um encontro sobre relações de casal, vínculos entre pais e filhos e espiritualidade.</p>
        <a href={lizDestinations.congress} className="group mt-7 inline-flex min-h-14 items-center justify-between gap-4 rounded-lg bg-congress-ivory px-5 py-4 text-base font-semibold text-congress-jade transition-colors hover:bg-congress-copper hover:text-congress-jade focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-congress-ivory focus-visible:ring-offset-2 focus-visible:ring-offset-congress-jade active:bg-congress-ivory/80">
          Conhecer o Congresso 2027
          <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </a>
        <p className="mt-3 text-sm leading-relaxed text-congress-ivory/[0.85]">Informações e contato no site oficial.</p>
      </div>
      <figure className="flex min-w-0 items-center overflow-hidden border border-t-0 border-congress-copper/50 lg:border-l-0 lg:border-t">
        <img src={congressArtwork.url} alt="Escultura em jade e cobre com um coração botânico" width={1659} height={948} loading="lazy" onError={handleImageError} className="h-auto w-full object-contain" />
      </figure>
    </div>
  </section>
);