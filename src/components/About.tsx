import { Workflow } from 'lucide-react';
import { PROFILE, TECH_STACK } from '../data/profile';

export function About() {
  return (
    <section id="about" className="bg-[#0c0f18] border-t border-[#1e2436] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 space-y-14">
        <div className="grid gap-8 md:grid-cols-12 items-center">
          <div className="md:col-span-8 space-y-5">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Sobre Mim
            </h2>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-3xl">
              {PROFILE.aboutParagraphs[0]} {PROFILE.aboutParagraphs[2]}
            </p>
          </div>

          <div className="md:col-span-4 flex md:justify-end">
            <div className="flex items-center gap-4 rounded-2xl border border-[#1e2436] bg-[#111522] p-4">
              <img
                src={PROFILE.avatarUrl}
                alt={`Foto de perfil de ${PROFILE.name}`}
                width={64}
                height={64}
                className="h-16 w-16 rounded-xl border border-cyan-400/40 object-cover"
              />
              <div>
                <p className="text-sm font-bold text-white">{PROFILE.name}</p>
                <p className="text-xs text-cyan-300">{PROFILE.handle}</p>
                <p className="text-xs text-slate-400 mt-0.5">
                  {PROFILE.location} • Desde {PROFILE.since}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-indigo-400/20 bg-gradient-to-br from-indigo-500/10 via-[#111522] to-transparent p-8 sm:p-10">
          <div className="flex items-center gap-4 mb-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500/20 border border-indigo-400/30 text-indigo-300">
              <Workflow className="h-5 w-5" />
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              Integrações, Automação & Vibecoding
            </h3>
          </div>
          <p className="text-slate-300 text-base leading-relaxed">
            {PROFILE.aboutParagraphs[1]}
          </p>
        </div>

        <div className="space-y-6">
          <h3 className="text-xl font-bold text-white">Stack & Tecnologias</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5">
            {TECH_STACK.map((tech) => (
              <div
                key={tech.name}
                className="flex flex-col items-center justify-center gap-3 rounded-xl border border-[#1e2436] bg-[#111522]/80 p-5 text-center transition-all hover:-translate-y-1 hover:border-cyan-400/40 hover:bg-[#111522]"
              >
                <img
                  src={tech.icon}
                  alt={tech.name}
                  width={28}
                  height={28}
                  loading="lazy"
                  className="h-7 w-7 object-contain"
                />
                <span className="text-sm font-medium text-slate-200">{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
