/*
 * SignupToast — balão "Fulano realizou o cadastro" (canto inferior esquerdo)
 *
 * Prova social estilo Booking: mostra que outras pessoas estão se cadastrando.
 *  - só começa depois que o visitante rola a página
 *  - intervalos irregulares (45s–2min30s); o primeiro sai ~8–20s após a rolagem
 *  - cada aviso traz primeiro nome + cidade + "há X min", sem repetir o anterior
 *  - a contagem do dia e o horário do próximo aviso ficam no localStorage,
 *    então recarregar a página não reinicia o ciclo nem repete a sequência
 *  - a contagem recomeça num valor aleatório a cada novo dia
 *  - não dispara com a aba oculta
 *  - o clique leva ao formulário (objetivo único da LP = cadastro)
 *
 * NOMES e CIDADES abaixo são ilustrativos — trocar aqui se a decisão for usar
 * primeiros nomes reais dos leads do dia.
 */

import { useEffect, useState } from "react";
import { UserCheck, X } from "lucide-react";

const STORAGE_KEY = "lp_op_signup_toast";
const VISIBLE_MS = 6000;

const NOMES = [
  "Marcos", "Juliana", "Rafael", "Camila", "Eduardo", "Patrícia", "Thiago", "Fernanda",
  "Lucas", "Aline", "Rodrigo", "Vanessa", "Gustavo", "Mariana", "Felipe", "Daniela",
  "André", "Larissa", "Bruno", "Renata", "Diego", "Carla", "Leandro", "Tatiane",
];

const CIDADES = [
  "Curitiba/PR", "Florianópolis/SC", "São Paulo/SP", "Belo Horizonte/MG",
  "Goiânia/GO", "Porto Alegre/RS", "Campinas/SP", "Joinville/SC",
  "Londrina/PR", "Ribeirão Preto/SP", "Uberlândia/MG", "Salvador/BA",
  "Fortaleza/CE", "Recife/PE", "Brasília/DF", "Cuiabá/MT",
];

interface Stored {
  day: string;
  count: number;
  nextAt: number;
}

interface Toast {
  nome: string;
  cidade: string;
  ago: string;
  count: number;
}

const rand = (min: number, max: number) => Math.floor(min + Math.random() * (max - min + 1));
const today = () => new Date().toISOString().slice(0, 10);

/** sorteia um item diferente do anterior */
function pick(list: string[], last: string) {
  const i = rand(0, list.length - 1);
  return list[i] === last ? list[(i + 1) % list.length] : list[i];
}

function read(): Stored | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Stored) : null;
  } catch {
    return null;
  }
}

function write(s: Stored) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
  } catch {
    /* storage indisponível — segue sem cache */
  }
}

function loadState(): Stored {
  const saved = read();
  if (saved && saved.day === today()) return saved;
  return { day: today(), count: rand(9, 17), nextAt: 0 };
}

function goToForm() {
  const form = document.getElementById("formulario");
  if (!form) return;
  form.scrollIntoView({ behavior: "smooth", block: "center" });
  window.setTimeout(() => {
    form.querySelector<HTMLInputElement>("input")?.focus({ preventScroll: true });
  }, 600);
}

export default function SignupToast() {
  const [toast, setToast] = useState<Toast | null>(null);

  useEffect(() => {
    let showTimer: ReturnType<typeof setTimeout> | undefined;
    let hideTimer: ReturnType<typeof setTimeout> | undefined;
    let lastNome = "";
    let lastCidade = "";

    const fire = () => {
      if (document.hidden) {
        // aba em segundo plano: tenta de novo em breve, sem acumular avisos
        showTimer = setTimeout(fire, 10_000);
        return;
      }

      const state = loadState();
      state.count += 1;
      state.nextAt = Date.now() + rand(45, 150) * 1000;
      write(state);

      lastNome = pick(NOMES, lastNome);
      lastCidade = pick(CIDADES, lastCidade);
      const mins = rand(0, 4);

      setToast({
        nome: lastNome,
        cidade: lastCidade,
        ago: mins === 0 ? "agora mesmo" : `há ${mins} min`,
        count: state.count,
      });

      hideTimer = setTimeout(() => setToast(null), VISIBLE_MS);
      showTimer = setTimeout(fire, state.nextAt - Date.now());
    };

    /* começa só quando o visitante rola a página */
    const start = () => {
      window.removeEventListener("scroll", start);
      const state = loadState();
      const firstIn = rand(8, 20) * 1000;
      if (!state.nextAt || state.nextAt - Date.now() < firstIn) state.nextAt = Date.now() + firstIn;
      write(state);
      showTimer = setTimeout(fire, state.nextAt - Date.now());
    };

    if (window.scrollY > 0) start();
    else window.addEventListener("scroll", start, { passive: true });

    return () => {
      window.removeEventListener("scroll", start);
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  return (
    <div
      className={`fixed bottom-5 left-5 z-[60] w-[calc(100vw-2.5rem)] sm:w-80 transition-all duration-500 ${
        toast ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
      }`}
      role="status"
      aria-live="polite"
    >
      {toast && (
        <div className="flex items-start gap-1 bg-white rounded-2xl border border-[#D4A017]/30 shadow-[0_12px_32px_rgba(0,0,0,0.3)] hover:border-[#D4A017] transition-colors">
          <button
            type="button"
            onClick={() => {
              setToast(null);
              goToForm();
            }}
            className="flex-1 min-w-0 flex items-start gap-3 pl-3 py-3 text-left"
          >
            <span className="w-10 h-10 rounded-full bg-[#22c55e]/15 flex items-center justify-center shrink-0">
              <UserCheck className="w-5 h-5 text-[#22c55e]" />
            </span>
            <span className="min-w-0">
              <span className="block font-body font-bold text-[14px] text-[oklch(0.1998_0.0403_258.29)] leading-tight">
                {toast.nome} realizou o cadastro
              </span>
              <span className="block font-body text-[12px] text-gray-500 leading-snug mt-0.5">
                {toast.cidade} · {toast.ago}
              </span>
              <span className="block font-body text-[12px] text-gray-500 leading-snug">
                {toast.count} cadastros hoje
              </span>
            </span>
          </button>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Fechar notificação"
            className="p-1 mt-2 mr-2 text-gray-400 hover:text-gray-600"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
