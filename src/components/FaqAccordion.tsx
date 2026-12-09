import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/business';

export function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="border-b border-white/10 py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Sticky Intro */}
          <div className="lg:col-span-4">
            <p className="text-xs font-medium tracking-wide text-[#D4AF37]">
              Perguntas Frequentes
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F5F5F7] sm:text-4xl text-balance">
              Dúvidas comuns antes de trazer seu carro
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA]">
              Respostas diretas sobre prazos, produtos utilizados e cuidados para carros de passeio,
              SUVs e caminhonetes.
            </p>
          </div>

          {/* Right Accordion List */}
          <div className="space-y-3 lg:col-span-8">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              const buttonId = `faq-button-${item.id}`;

              return (
                <div
                  key={item.id}
                  className={`rounded-xl border transition-colors duration-150 ${
                    isOpen
                      ? 'border-[#D4AF37]/60 bg-[#151412]'
                      : 'border-white/10 bg-[#131316] hover:border-white/20'
                  }`}
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(item.id)}
                      className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                    >
                      <span className="flex items-baseline gap-3">
                        <span className="font-mono text-xs font-medium tabular-nums text-[#D4AF37]">
                          0{idx + 1}.
                        </span>
                        <span className="font-display text-base font-semibold text-[#F5F5F7]">
                          {item.question}
                        </span>
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#A1A1AA] transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#D4AF37]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="border-t border-white/10 px-5 py-4 pl-12 text-sm leading-relaxed text-[#B5B5C0]"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
