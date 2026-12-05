import { PROFILE } from '../data/profile';
import { GitHubIcon } from './GitHubIcon';

export function Footer() {
  return (
    <footer className="border-t border-[#1e2436] bg-[#080a11] py-8">
      <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-4 px-6">
        <p className="text-sm text-slate-400">
          © {new Date().getFullYear()} {PROFILE.name}. Todos os direitos reservados.
        </p>

        <div className="flex items-center gap-5 text-sm text-slate-400">
          <a href="#home" className="hover:text-cyan-300 transition-colors">
            Início
          </a>
          <a href="#about" className="hover:text-cyan-300 transition-colors">
            Sobre
          </a>
          <a href="#projects" className="hover:text-cyan-300 transition-colors">
            Projetos
          </a>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-cyan-300 transition-colors"
          >
            <GitHubIcon className="h-4 w-4" />
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
