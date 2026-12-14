import banner from "@/assets/sala-visitas.webp";
import { MessageCircle, ArrowUpRight } from "lucide-react";
import { handleImageError } from "@/lib/image-fallback";

export const WelcomeBar = () => (
  <section id="sala-de-visitas" aria-labelledby="sala-title" className="liz-welcome bg-background">
    <div className="mx-auto grid max-w-7xl px-6 py-16 md:px-8 md:py-24 lg:grid-cols-[0.82fr_1.18fr] lg:px-12">
      <div className="liz-welcome-copy flex flex-col justify-center bg-primary text-primary-foreground">
        <MessageCircle className="h-7 w-7 text-gold" aria-hidden="true" />
        <h2 id="sala-title" className="mt-5 font-display text-4xl font-extrabold leading-tight md:text-5xl">Sala de Visitas</h2>
        <p className="mt-5 max-w-[50ch] text-lg leading-relaxed text-primary-foreground/85">A porta de entrada gratuita do Instituto Liz: uma comunidade no WhatsApp com conteúdo semanal e os primeiros passos na Psicogenealogia.</p>
        <a href="https://chat.whatsapp.com/J2xsMF9nqQTBKw1pc28uxG" target="_blank" rel="noopener noreferrer" className="liz-button liz-button-light mt-8 w-fit" aria-label="Entrar na Sala de Visitas pelo WhatsApp — abre em nova aba">
          Entrar na comunidade<ArrowUpRight aria-hidden="true" />
        </a>
      </div>
      <div className="liz-welcome-art relative overflow-hidden bg-deep">
        <img src={banner} alt="Letícia Baccin em uma conversa individual na Sala de Visitas" width={1600} height={2134} loading="lazy" decoding="async" onError={handleImageError} className="absolute inset-0 h-full w-full object-cover object-center" />
      </div>
    </div>
  </section>
);
