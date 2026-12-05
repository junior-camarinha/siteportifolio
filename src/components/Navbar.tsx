import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { PROFILE } from '../data/profile';
import { GitHubIcon } from './GitHubIcon';

const NAV_ITEMS = [
  { href: '#home', label: 'Início' },
  { href: '#about', label: 'Sobre' },
  { href: '#projects', label: 'Projetos' },
  { href: '#contact', label: 'Contato' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-[#080a11]/90 backdrop-blur-md border-b border-[#1e2436]">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#home" className="group flex items-center gap-2.5">
          <span className="text-lg font-extrabold tracking-wider text-cyan-300 drop-shadow-[0_0_10px_rgba(34,211,238,0.45)]">
            JC.
          </span>
          <span className="hidden sm:inline text-sm font-semibold text-slate-200 group-hover:text-white transition-colors">
            {PROFILE.name}
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8" aria-label="Navegação principal">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-semibold uppercase tracking-widest text-slate-300 transition-colors hover:text-cyan-300"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#1e2436] bg-[#111522] px-4 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
          >
            <GitHubIcon className="h-3.5 w-3.5 text-cyan-300" />
            <span>{PROFILE.handle}</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center justify-center rounded-lg border border-[#1e2436] bg-[#111522] p-2 text-slate-200 hover:border-cyan-400/50"
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-[#1e2436] bg-[#0c0f18]/95 backdrop-blur-md px-6 py-4">
          <nav className="flex flex-col gap-3" aria-label="Navegação mobile">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-xs font-semibold uppercase tracking-widest text-slate-300 hover:bg-[#111522] hover:text-cyan-300"
              >
                {item.label}
              </a>
            ))}
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-xl border border-[#1e2436] bg-[#111522] px-4 py-2.5 text-xs font-medium text-slate-200"
            >
              <GitHubIcon className="h-4 w-4 text-cyan-300" />
              {PROFILE.handle}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
