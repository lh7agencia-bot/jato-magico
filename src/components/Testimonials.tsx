import { useState } from 'react';
import { Star } from 'lucide-react';
import { TESTIMONIALS, type TestimonialItem } from '../data/business';

type FilterCategory = 'Todos' | TestimonialItem['category'];

const FILTER_OPTIONS: FilterCategory[] = [
  'Todos',
  'Lavagem Técnica',
  'Higienização',
  'Proteção',
];

export function Testimonials() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('Todos');

  const filtered =
    activeFilter === 'Todos'
      ? TESTIMONIALS
      : TESTIMONIALS.filter((item) => item.category === activeFilter);

  return (
    <section id="depoimentos" className="border-b border-white/10 py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#D4AF37]">
              Avaliações de Clientes · Paraíso do Tocantins
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F5F5F7] sm:text-4xl text-balance">
              Quem cuida do carro aqui recomenda
            </h2>
          </div>

          {/* Interactive Filter Segmented Control */}
          <div
            role="group"
            aria-label="Filtrar depoimentos por serviço"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-white/10 bg-[#131316] p-1"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setActiveFilter(option)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] ${
                    isActive
                      ? 'bg-[#D4AF37] text-[#0A0A0B] font-semibold'
                      : 'text-[#B5B5C0] hover:text-[#F5F5F7]'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#131316] p-6 sm:p-7"
            >
              <div>
                <div
                  className="flex items-center gap-1"
                  aria-label={`Avaliação: ${item.rating} de 5 estrelas`}
                >
                  {Array.from({ length: item.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-4 w-4 fill-[#D4AF37] text-[#D4AF37]"
                      aria-hidden="true"
                    />
                  ))}
                  <span className="ml-2 font-mono text-xs tabular-nums text-[#A1A1AA]">
                    {item.rating}.0
                  </span>
                </div>

                <p className="mt-4 text-base leading-relaxed text-[#E4E4E9]">“{item.text}”</p>
              </div>

              <div className="mt-6 border-t border-white/10 pt-4">
                <p className="font-display text-sm font-semibold text-[#F5F5F7]">{item.name}</p>
                <p className="mt-0.5 text-xs text-[#A1A1AA]">{item.context}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
