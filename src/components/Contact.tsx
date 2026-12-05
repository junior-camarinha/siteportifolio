import { MapPin, MessageCircle, Send } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { PROFILE } from '../data/profile';
import { GitHubIcon } from './GitHubIcon';

export function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSent(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section id="contact" className="bg-[#0c0f18] border-t border-[#1e2436] py-20 md:py-28">
      <div className="max-w-5xl mx-auto px-6 space-y-12">
        <div className="text-center space-y-3">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
            Vamos Conversar
          </h2>
          <p className="text-slate-400 text-sm md:text-base">
            Inicie um projeto ou envie sua mensagem pelos canais abaixo.
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-8 items-start">
          <div className="md:col-span-2 space-y-4">
            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 rounded-2xl bg-[#111522] p-5 border border-[#1e2436] hover:border-cyan-400/50 transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-300">
                <MessageCircle className="w-6 h-6" />
              </div>
              <div>
                <span className="block text-xs text-slate-400 font-semibold uppercase">
                  WhatsApp
                </span>
                <span className="text-white font-bold text-sm md:text-base">
                  {PROFILE.whatsappLabel}
                </span>
              </div>
            </a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 rounded-2xl bg-[#111522] p-5 border border-[#1e2436] hover:border-cyan-400/50 transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-300">
                <GitHubIcon className="w-6 h-6" />
              </div>
              <div>
                <span className="block text-xs text-slate-400 font-semibold uppercase">GitHub</span>
                <span className="text-white font-bold text-sm md:text-base">{PROFILE.handle}</span>
              </div>
            </a>

            <div className="flex items-center gap-4 rounded-2xl bg-[#111522] p-5 border border-[#1e2436]">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-400/30 flex items-center justify-center text-indigo-300">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <span className="block text-xs text-slate-400 font-semibold uppercase">
                  Localização
                </span>
                <span className="text-white font-bold text-sm md:text-base">
                  {PROFILE.location}
                </span>
              </div>
            </div>
          </div>

          <div className="md:col-span-3 rounded-3xl bg-[#111522] p-8 border border-[#1e2436]">
            <h3 className="text-xl font-bold text-white mb-6">Envie uma Mensagem</h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  className="block text-xs uppercase tracking-wider text-slate-400 font-semibold mb-2"
                  htmlFor="name"
                >
                  Nome
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#0c0f18] border border-[#1e2436] rounded-xl px-4 py-3 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-colors text-sm"
                  placeholder="Seu nome"
                />
              </div>

              <div>
                <label
                  className="block text-xs uppercase tracking-wider text-slate-400 font-semibold mb-2"
                  htmlFor="email"
                >
                  E-mail
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#0c0f18] border border-[#1e2436] rounded-xl px-4 py-3 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-colors text-sm"
                  placeholder="seu.email@exemplo.com"
                />
              </div>

              <div>
                <label
                  className="block text-xs uppercase tracking-wider text-slate-400 font-semibold mb-2"
                  htmlFor="message"
                >
                  Mensagem
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-[#0c0f18] border border-[#1e2436] rounded-xl px-4 py-3 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-colors text-sm resize-none"
                  placeholder="Detalhes sobre o seu projeto..."
                />
              </div>

              {sent && (
                <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 text-sm">
                  Mensagem registrada com sucesso!
                </div>
              )}

              <button
                type="submit"
                className="w-full px-6 py-3 rounded-xl bg-white hover:bg-slate-200 text-[#0b0e17] font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <span>Enviar Mensagem</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
