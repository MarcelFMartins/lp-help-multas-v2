/*
 * ObrigadoBlack — página de obrigado da LP /oportunidade
 * (o nome do arquivo ficou da campanha Black; a página não tem mais nada da Black)
 *
 * Objetivo principal: levar o lead, que já está quente, a falar com um
 * especialista no WhatsApp.
 *  1. Barra de progresso "Cadastro concluído 90%"
 *  2. Título "Cadastro concluído 90%" + vídeo (mesma capa da /obrigado)
 *  3. Botão verde "Falar com um especialista"
 *  4. Secundário: o que acontece no grupo das lives + link para entrar
 *
 * Link do grupo fica em src/lib/oportunidadeLive.ts; número do WhatsApp em
 * src/components/oportunidade/whatsapp.ts.
 * A conversão do Google Ads continua sendo disparada pelo index.html nesta rota.
 */

import { useState } from "react";
import { BellRing, CalendarDays, DoorOpen, Play } from "lucide-react";
import { LIVE_GROUP_URL } from "@/lib/oportunidadeLive";
import { WA_URL } from "@/components/oportunidade/whatsapp";
import { useHeavyMontserrat } from "@/lib/useHeavyMontserrat";
import { logEvent } from "@/lib/logger";
import "./ObrigadoBlack.css";

const WaIcon = ({ className }: { className: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" fill="currentColor" className={className} aria-hidden>
    <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
  </svg>
);

const PAGE = "/oportunidade/obrigado";

/** Vídeo da página (o mesmo que a /obrigado usava para a /oportunidade) e capa igual à da /obrigado */
const VIDEO_ID = "UfOancwMTv4";
const VIDEO_COVER = "/image/ThumbObrigado.png";

const BENEFITS = [
  { icon: CalendarDays, title: "Live a cada 15 dias", text: "Ao vivo com o time da Help Multas, sobre o modelo de franquia." },
  { icon: BellRing, title: "Você é avisado de cada live", text: "Data, horário e link chegam direto no grupo." },
  { icon: DoorOpen, title: "Só avisos, sem conversa", text: "Grupo de comunicados. Você sai quando quiser." },
];

export default function ObrigadoBlack() {
  useHeavyMontserrat();
  const [playing, setPlaying] = useState(false);

  const play = () => {
    setPlaying(true);
    logEvent(PAGE, "action", "Play no vídeo");
  };

  return (
    <div className="ob min-h-screen flex flex-col">
      {/* ── 1. Progresso ── */}
      <div className="ob-progress px-4 py-3 sm:py-4">
        <div className="mx-auto max-w-[760px]">
          <div className="flex items-center justify-between gap-3 text-[13px] sm:text-[14px] text-[#141a24]">
            <p>
              <strong className="font-extrabold">Cadastro concluído 90%</strong>
              <span className="font-medium"> · falta só falar com o especialista</span>
            </p>
            <strong className="font-extrabold">90%</strong>
          </div>
          <div
            className="ob-bar mt-2"
            role="progressbar"
            aria-valuenow={90}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Cadastro concluído 90%"
          >
            <div className="ob-bar-fill" style={{ width: "90%" }} />
          </div>
          <div className="mt-2 flex items-center justify-between text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.08em]">
            <span className="text-[#7a6418]">Dados enviados ✓</span>
            <span className="text-[#141a24]">Falar com o especialista</span>
          </div>
        </div>
      </div>

      {/* ── 2. Hero ── */}
      <main className="ob-hero relative flex-1 flex flex-col items-center px-4 pt-8 sm:pt-10 pb-10">
        <div className="ob-hero-bg" aria-hidden />
        <div className="ob-hero-overlay" aria-hidden />

        <div className="relative z-10 w-full max-w-[730px] flex flex-col items-center text-center">
          <img src="/image/H amarelo.png" alt="Help Multas" className="h-14 sm:h-16 w-auto ob-fade" />

          <span className="ob-badge mt-4 ob-fade" style={{ animationDelay: "0.08s" }}>Último passo</span>

          <h1
            className="mt-4 font-black uppercase text-white leading-[1.02] tracking-[-0.01em] text-[34px] sm:text-[48px] lg:text-[52px] ob-fade"
            style={{ animationDelay: "0.16s" }}
          >
            Cadastro concluído <span className="text-[#f5c518]">90%</span>
          </h1>

          <p
            className="mt-4 max-w-[560px] text-[15px] sm:text-[17px] leading-relaxed text-white/80 ob-fade"
            style={{ animationDelay: "0.24s" }}
          >
            Seus dados já chegaram ao nosso time. Para concluir,{" "}
            <strong className="text-white font-bold">fale com um especialista no WhatsApp</strong> e tire suas dúvidas
            sobre a franquia Help Multas.
          </p>

          {/* ── vídeo (capa igual à da /obrigado) ── */}
          <div className="ob-video mt-7 w-full ob-fade" style={{ animationDelay: "0.28s" }}>
            <div className="relative aspect-video group">
              {playing ? (
                <iframe
                  className="absolute inset-0 w-full h-full"
                  src={`https://www.youtube.com/embed/${VIDEO_ID}?autoplay=1&rel=0`}
                  title="Conheça a Help Multas"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              ) : (
                <button type="button" onClick={play} className="absolute inset-0 w-full h-full cursor-pointer" aria-label="Assistir ao vídeo">
                  <img src={VIDEO_COVER} alt="Conheça a Help Multas" className="w-full h-full object-cover" />
                  <span className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent transition-colors duration-300 group-hover:from-black/70" />
                  <span className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                    <span className="ob-play">
                      <Play className="w-[42%] h-[42%] fill-current ml-[8%]" />
                    </span>
                    <span className="text-white text-[11px] sm:text-[13px] font-bold uppercase tracking-[0.2em] bg-black/50 px-4 py-1.5 rounded-full border border-white/10">
                      Assistir
                    </span>
                  </span>
                </button>
              )}
            </div>
          </div>

          {/* ── 3. CTA: falar com o especialista ── */}
          <a
            href={WA_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => logEvent(PAGE, "action", "Clique em Falar com especialista no WhatsApp")}
            className="ob-cta mt-7 ob-fade"
            style={{ animationDelay: "0.32s" }}
          >
            <WaIcon className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" />
            Falar com um especialista
          </a>

          <p className="mt-4 max-w-[380px] text-[13px] leading-snug font-medium text-white/80">
            Atendimento pelo WhatsApp com o{" "}
            <strong className="text-[#f5c518] font-bold">time de expansão da Help Multas.</strong>
          </p>

          {/* ── 4. grupo das lives (secundário) ── */}
          <ul className="ob-card mt-9 w-full max-w-[520px] p-5 sm:p-6 flex flex-col gap-4 text-left ob-fade" style={{ animationDelay: "0.4s" }}>
            {BENEFITS.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex items-start gap-3.5">
                <span className="ob-card-icon">
                  <Icon className="w-5 h-5" />
                </span>
                <span>
                  <span className="block text-[15px] font-extrabold text-white leading-tight">{title}</span>
                  <span className="block mt-0.5 text-[13px] sm:text-[14px] leading-snug text-white/70">{text}</span>
                </span>
              </li>
            ))}
          </ul>

          <a
            href={LIVE_GROUP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => logEvent(PAGE, "action", "Clique em Entrar no grupo das lives")}
            className="ob-wa mt-5"
          >
            <WaIcon className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
            Entrar no grupo das lives
          </a>
        </div>

        <p className="relative z-10 mt-auto pt-12 text-[12px] text-white/45">
          © 2026 Help Multas · Todos os direitos reservados.
        </p>
      </main>
    </div>
  );
}
