import { ArrowUpRight, FolderGit2, Terminal } from 'lucide-react';
import { PROJECTS } from '../data/profile';
import { GitHubIcon } from './GitHubIcon';

export function Portfolio() {
  return (
    <section id="projects" className="max-w-6xl mx-auto px-6 py-20 md:py-28 space-y-16">
      <div className="text-center space-y-3">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
          Projetos em Destaque
        </h2>
        <p className="text-slate-400 text-sm md:text-base">
          Repositórios, automações e aplicações publicadas no GitHub.
        </p>
      </div>

      <div className="flex flex-col gap-16">
        {PROJECTS.map((project, index) => {
          const isEven = index % 2 === 0;
          return (
            <article
              key={project.id}
              className="grid gap-8 md:gap-10 items-center md:grid-cols-12"
            >
              <div
                className={`md:col-span-7 ${
                  isEven ? 'md:order-1' : 'md:order-2'
                }`}
              >
                <div className="group relative h-[300px] sm:h-[360px] rounded-[20px] border border-[#1e2436] bg-gradient-to-br from-[#111522] via-[#0c0f18] to-[#161b2e] overflow-hidden shadow-2xl shadow-black/50 flex items-center justify-center p-6 sm:p-8">
                  <div
                    className="pointer-events-none absolute -inset-10 bg-gradient-to-tr from-indigo-500/15 via-cyan-400/10 to-transparent blur-2xl opacity-80"
                    aria-hidden="true"
                  />

                  <div className="relative w-full h-full rounded-2xl border border-[#1e2436] bg-[#080a11]/90 p-5 sm:p-6 flex flex-col justify-between transition-transform duration-500 group-hover:scale-[1.03]">
                    <div className="flex items-center justify-between border-b border-[#1e2436] pb-3">
                      <div className="flex items-center gap-2">
                        <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
                        <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
                        <span className="h-2.5 w-2.5 rounded-full bg-cyan-400/80" />
                      </div>
                      <span className="text-xs font-mono text-slate-400">
                        {project.name}
                      </span>
                    </div>

                    <div className="my-auto py-4 space-y-3">
                      <div className="inline-flex items-center gap-2 rounded-lg border border-cyan-400/25 bg-cyan-500/10 px-3 py-1.5 text-xs font-mono text-cyan-300">
                        <Terminal className="h-3.5 w-3.5" />
                        <span>{project.language}</span>
                      </div>
                      <p className="text-lg sm:text-2xl font-bold text-white tracking-tight">
                        {project.title}
                      </p>
                      <p className="text-xs sm:text-sm text-slate-400 line-clamp-2">
                        {project.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-[#1e2436] pt-3 text-xs text-slate-400">
                      <span className="inline-flex items-center gap-1.5">
                        <FolderGit2 className="h-3.5 w-3.5 text-indigo-400" />
                        {project.category}
                      </span>
                      <span className="font-mono">{project.updatedAt}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div
                className={`md:col-span-5 space-y-5 ${
                  isEven ? 'md:order-2 md:pl-4' : 'md:order-1 md:pr-4'
                }`}
              >
                <span className="inline-block text-xs font-semibold uppercase tracking-widest text-indigo-400">
                  {project.category}
                </span>

                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  {project.title}
                </h3>

                <p className="text-slate-300 text-base leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2.5 pt-1">
                  {project.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-indigo-500/10 border border-indigo-400/25 px-3.5 py-1.5 text-xs font-medium text-indigo-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-6 pt-2">
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 hover:text-white transition-colors"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>Ver no GitHub</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#0b0e17] hover:bg-slate-200 transition-colors"
                    >
                      <span>Abrir Demo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
