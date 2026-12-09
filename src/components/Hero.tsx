import { useState, useRef } from 'react';
import { ArrowRight, MapPin, MessageCircle, SlidersHorizontal } from 'lucide-react';
import { BUSINESS, GALLERY_PHOTOS, buildWhatsAppUrl } from '../data/business';
import { ResilientImage } from './ResilientImage';

const HERO_PILLARS = [
  {
    code: '01',
    title: 'Lavagem sem atrito',
    text: 'Pré-lavagem e shampoo neutro para soltar terra e poeira sem riscar o verniz.',
  },
  {
    code: '02',
    title: 'Atenção aos detalhes',
    text: 'Rodas, caixas de roda, emblemas, batentes e painel tratados um a um.',
  },
  {
    code: '03',
    title: 'Proteção de pintura',
    text: 'Ceras e selantes que intensificam a cor e facilitam as próximas lavagens.',
  },
  {
    code: '04',
    title: 'Agilidade na Vila Oeste',
    text: 'Atendimento prático e agendamento direto pelo WhatsApp (63) 99120-7950.',
  },
];

export function Hero() {
  const [glossPosition, setGlossPosition] = useState(58);
  const containerRef = useRef<HTMLDivElement>(null);
  const heroPhoto = GALLERY_PHOTOS[0];

  const handlePointerMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const percent = ((clientX - rect.left) / rect.width) * 100;
    setGlossPosition(Math.min(92, Math.max(8, Math.round(percent))));
  };

  const quickWhatsAppUrl = buildWhatsAppUrl(
    'Olá! Gostaria de agendar uma lavagem no Jato Mágico | Lava Car.'
  );

  return (
    <section id="inicio" className="relative overflow-hidden border-b border-white/10 pt-10 pb-14 lg:pt-14 lg:pb-20">
      {/* Subtle architectural radial glow in gold & pepperoni */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-[#D4AF37]/8 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 h-[320px] w-[320px] rounded-full bg-[#E63946]/8 blur-[120px]"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Brand Proposition */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="flex items-center gap-2 text-xs font-medium tracking-wide text-[#B5B5C0]">
                <MapPin className="h-3.5 w-3.5 text-[#E63946]" aria-hidden="true" />
                <span>Vila Oeste · Paraíso do Tocantins - TO</span>
              </p>

              <h1
                className="mt-4 font-display font-bold tracking-tight text-[#F5F5F7] text-balance"
                style={{ fontSize: 'clamp(2.35rem, 4.3vw, 3.85rem)', lineHeight: 1.06 }}
              >
                {BUSINESS.name}
                <span className="mt-2 block text-[#D4AF37]">{BUSINESS.slogan}.</span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#B5B5C0] sm:text-lg">
                Cuidado técnico para carroceria, rodas e interior na{' '}
                <span className="text-[#F5F5F7] font-medium">R. Bernardino Maciel, 2136</span>.
                Removemos poeira e barro sem agredir o verniz, devolvendo profundidade de cor e
                acabamento limpo em cada detalhe.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10">
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={quickWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-lg bg-[#D4AF37] px-6 py-3 text-sm font-semibold text-[#0A0A0B] transition-colors duration-150 hover:bg-[#E3C152] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Agendar pelo WhatsApp
                </a>

                <a
                  href="#simulador"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-white/15 bg-[#131316] px-5 py-3 text-sm font-semibold text-[#F5F5F7] transition-colors duration-150 hover:border-[#E63946]/70 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E63946]"
                >
                  <span>Montar minha lavagem</span>
                  <ArrowRight className="h-4 w-4 text-[#E63946]" aria-hidden="true" />
                </a>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#A1A1AA]">
                <span className="font-mono tabular-nums text-[#D4D4DC]">{BUSINESS.phoneDisplay}</span>
                <span aria-hidden="true">·</span>
                <span>Carros de passeio, SUVs e picapes</span>
              </div>
            </div>
          </div>

          {/* Right Column: Real Establishment Visual + Interactive Finish Slider */}
          <div className="lg:col-span-6">
            <div
              ref={containerRef}
              onPointerMove={(e) => {
                if (e.buttons === 1 || e.pointerType === 'touch') {
                  handlePointerMove(e.clientX);
                }
              }}
              className="group relative h-[340px] sm:h-[420px] lg:h-full lg:min-h-[450px] w-full overflow-hidden rounded-xl border border-white/10 bg-[#131316] select-none touch-pan-y"
            >
              {/* Base layer: raw / standard tone */}
              <ResilientImage
                src={heroPhoto.url}
                alt={heroPhoto.title}
                fallbackTitle={heroPhoto.title}
                className="h-full w-full object-cover brightness-75 saturate-75"
              />

              {/* Clipped layer: enhanced studio gloss tone */}
              <div
                className="pointer-events-none absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - glossPosition}% 0 0)` }}
              >
                <ResilientImage
                  src={heroPhoto.url}
                  alt=""
                  className="h-full w-full object-cover brightness-105 contrast-110 saturate-125"
                />
              </div>

              {/* Scrim for guaranteed 4.5:1 legibility */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0B]/90 via-[#0A0A0B]/20 to-transparent"
              />

              {/* Interactive Divider Handle */}
              <div
                className="pointer-events-none absolute inset-y-0 w-[2px] bg-[#D4AF37]"
                style={{ left: `${glossPosition}%` }}
              >
                <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF37] bg-[#0A0A0B]/90 text-[#D4AF37] shadow-lg">
                  <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                </div>
              </div>

              {/* Accessible Range Input overlaid for smooth drag & keyboard control */}
              <input
                type="range"
                min={8}
                max={92}
                value={glossPosition}
                onChange={(e) => setGlossPosition(Number(e.target.value))}
                aria-label="Comparar brilho e contraste da pintura"
                className="absolute inset-0 z-10 h-full w-full cursor-ew-resize opacity-0"
              />

              {/* Bottom Editorial Caption */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-end justify-between gap-4 p-5">
                <div>
                  <p className="text-xs font-medium text-[#D4AF37]">
                    Arraste para comparar o acabamento de brilho
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#F5F5F7]">
                    Unidade Vila Oeste · R. Bernardino Maciel, 2136
                  </p>
                </div>
                <span className="hidden sm:inline font-mono text-xs tabular-nums text-[#D4D4DC]">
                  {glossPosition}%
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Capability Strip */}
        <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {HERO_PILLARS.map((pillar) => (
            <div key={pillar.code} className="bg-[#111114] p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-medium tabular-nums text-[#D4AF37]">
                  {pillar.code}
                </span>
                <span className="h-px w-5 bg-[#E63946]/75" aria-hidden="true" />
              </div>
              <h2 className="mt-3 font-display text-base font-semibold text-[#F5F5F7]">
                {pillar.title}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#A1A1AA]">{pillar.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
