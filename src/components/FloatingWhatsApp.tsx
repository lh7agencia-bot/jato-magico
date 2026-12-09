import { MessageCircle } from 'lucide-react';
import { BUSINESS, buildWhatsAppUrl } from '../data/business';

export function FloatingWhatsApp() {
  const url = buildWhatsAppUrl(
    'Olá! Vim pelo site do Jato Mágico | Lava Car e gostaria de agendar um horário.'
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Falar pelo WhatsApp ${BUSINESS.phoneDisplay}`}
      className="fixed right-4 bottom-4 z-30 inline-flex h-12 items-center gap-2.5 rounded-full border border-[#D4AF37]/40 bg-[#D4AF37] px-4 text-sm font-semibold text-[#0A0A0B] shadow-lg transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#E3C152] sm:right-6 sm:bottom-6 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
