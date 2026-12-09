import { BUSINESS } from '../data/business';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#080809] py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <p className="font-display text-lg font-bold text-[#F5F5F7]">
            {BUSINESS.shortName} <span className="text-[#D4AF37]">| Lava Car</span>
          </p>
          <p className="mt-1 text-xs text-[#A1A1AA]">
            {BUSINESS.slogan} · {BUSINESS.address}
          </p>
          <p className="mt-1 font-mono text-xs tabular-nums text-[#B5B5C0]">
            WhatsApp: {BUSINESS.phoneDisplay}
          </p>
        </div>

        <nav aria-label="Links do rodapé" className="flex flex-wrap items-center gap-6 text-xs text-[#A1A1AA]">
          <a href="#inicio" className="hover:text-[#F5F5F7] transition-colors whitespace-nowrap">
            Início
          </a>
          <a href="#simulador" className="hover:text-[#F5F5F7] transition-colors whitespace-nowrap">
            Serviços
          </a>
          <a href="#galeria" className="hover:text-[#F5F5F7] transition-colors whitespace-nowrap">
            Galeria
          </a>
          <a href="#depoimentos" className="hover:text-[#F5F5F7] transition-colors whitespace-nowrap">
            Depoimentos
          </a>
          <a href="#faq" className="hover:text-[#F5F5F7] transition-colors whitespace-nowrap">
            FAQ
          </a>
          <a href="#contato" className="hover:text-[#F5F5F7] transition-colors whitespace-nowrap">
            Contato
          </a>
        </nav>

        <p className="text-xs text-[#71717A]">
          © {new Date().getFullYear()} {BUSINESS.name}
        </p>
      </div>
    </footer>
  );
}
