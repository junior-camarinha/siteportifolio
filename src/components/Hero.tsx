import { ChevronDown } from 'lucide-react';
import { PROFILE } from '../data/profile';

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col items-center justify-center px-6 pt-16 text-center overflow-hidden"
    >
      <div
        className="pointer-events-none absolute top-1/3 right-1/4 h-[420px] w-[420px] rounded-full bg-indigo-500/10 blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-3xl mx-auto space-y-5">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-indigo-400">
          OLÁ, EU SOU
        </p>

        <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white leading-[1.08]">
          {PROFILE.name}
        </h1>

        <p className="text-2xl sm:text-3xl md:text-4xl font-light text-slate-200 tracking-tight">
          {PROFILE.role}
        </p>

        <p className="text-sm sm:text-base text-slate-400 tracking-wide">
          Integrações • Automação • IA
        </p>

        <div className="pt-6">
          <a
            href="#projects"
            className="inline-block rounded-full bg-white px-9 py-3.5 text-sm font-semibold text-[#0b0e17] shadow-lg shadow-white/10 transition-transform hover:-translate-y-0.5 hover:bg-slate-200"
          >
            Ver Projetos
          </a>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Rolar para Sobre"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-400 hover:text-cyan-300 transition-colors animate-bounce"
      >
        <ChevronDown className="h-6 w-6" />
      </a>
    </section>
  );
}
