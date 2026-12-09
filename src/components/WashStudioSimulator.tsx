import { useState } from 'react';
import { Check, Clock, MessageCircle, Plus, Sparkles } from 'lucide-react';
import {
  VEHICLE_OPTIONS,
  WASH_PACKAGES,
  WASH_ADDONS,
  buildWhatsAppUrl,
  type VehicleOption,
} from '../data/business';

function VehicleBlueprintSvg({ type }: { type: VehicleOption['id'] }) {
  return (
    <svg
      viewBox="0 0 360 130"
      className="h-28 w-full text-[#D4AF37]"
      fill="none"
      aria-hidden="true"
    >
      {/* Studio floor line */}
      <line x1="16" y1="108" x2="344" y2="108" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
      <line x1="70" y1="108" x2="290" y2="108" stroke="#D4AF37" strokeOpacity="0.45" strokeWidth="1.5" />

      {type === 'hatch' && (
        <g>
          <path
            d="M52 92 L52 72 Q54 58 76 54 L122 36 Q146 28 192 28 L244 30 Q268 34 286 58 L308 66 Q316 70 316 84 L316 92 Z"
            stroke="currentColor"
            strokeWidth="2"
            fill="rgba(212,175,55,0.06)"
          />
          <path
            d="M126 52 L144 36 L224 36 L258 54 Z"
            stroke="rgba(255,255,255,0.35)"
            strokeWidth="1.5"
          />
          <circle cx="102" cy="92" r="16" fill="#0A0A0B" stroke="currentColor" strokeWidth="2" />
          <circle cx="102" cy="92" r="7" stroke="#E63946" strokeWidth="1.5" />
          <circle cx="264" cy="92" r="16" fill="#0A0A0B" stroke="currentColor" strokeWidth="2" />
          <circle cx="264" cy="92" r="7" stroke="#E63946" strokeWidth="1.5" />
        </g>
      )}

      {type === 'suv' && (
        <g>
          <path
            d="M44 92 L44 68 Q46 52 72 48 L112 28 Q138 22 228 22 L274 26 Q292 30 298 56 L316 64 Q322 68 322 84 L322 92 Z"
            stroke="currentColor"
            strokeWidth="2"
            fill="rgba(212,175,55,0.06)"
          />
          <path
            d="M116 48 L136 30 L262 30 L282 50 Z"
            stroke="rgba(255,255,255,0.35)"
            strokeWidth="1.5"
          />
          <circle cx="96" cy="92" r="18" fill="#0A0A0B" stroke="currentColor" strokeWidth="2" />
          <circle cx="96" cy="92" r="8" stroke="#E63946" strokeWidth="1.5" />
          <circle cx="268" cy="92" r="18" fill="#0A0A0B" stroke="currentColor" strokeWidth="2" />
          <circle cx="268" cy="92" r="8" stroke="#E63946" strokeWidth="1.5" />
        </g>
      )}

      {type === 'pickup' && (
        <g>
          <path
            d="M34 92 L34 62 L134 60 L138 26 L236 26 Q260 28 274 52 L316 62 Q326 66 326 84 L326 92 Z"
            stroke="currentColor"
            strokeWidth="2"
            fill="rgba(212,175,55,0.06)"
          />
          <path
            d="M148 54 L152 34 L232 34 L256 54 Z"
            stroke="rgba(255,255,255,0.35)"
            strokeWidth="1.5"
          />
          <circle cx="92" cy="92" r="19" fill="#0A0A0B" stroke="currentColor" strokeWidth="2" />
          <circle cx="92" cy="92" r="8.5" stroke="#E63946" strokeWidth="1.5" />
          <circle cx="270" cy="92" r="19" fill="#0A0A0B" stroke="currentColor" strokeWidth="2" />
          <circle cx="270" cy="92" r="8.5" stroke="#E63946" strokeWidth="1.5" />
        </g>
      )}
    </svg>
  );
}

export function WashStudioSimulator() {
  const [selectedVehicleId, setSelectedVehicleId] = useState<VehicleOption['id']>('suv');
  const [selectedPackageId, setSelectedPackageId] = useState<'tecnica' | 'completa' | 'premium'>(
    'completa'
  );
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>(['plasticos']);

  const vehicle = VEHICLE_OPTIONS.find((v) => v.id === selectedVehicleId) ?? VEHICLE_OPTIONS[0];
  const washPackage =
    WASH_PACKAGES.find((p) => p.id === selectedPackageId) ?? WASH_PACKAGES[0];
  const activeAddons = WASH_ADDONS.filter((addon) => selectedAddonIds.includes(addon.id));

  const totalMinutes =
    washPackage.baseMinutes +
    vehicle.durationOffsetMin +
    activeAddons.reduce((acc, item) => acc + item.extraMinutes, 0);

  const toggleAddon = (id: string) => {
    setSelectedAddonIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const whatsappSummary = [
    'Olá, Jato Mágico | Lava Car! Montei minha configuração no site:',
    `• Veículo: ${vehicle.label}`,
    `• Serviço principal: ${washPackage.name}`,
    activeAddons.length > 0
      ? `• Adicionais: ${activeAddons.map((a) => a.name).join(', ')}`
      : '• Adicionais: Nenhum selecionado',
    `• Tempo médio estimado: ~${totalMinutes} min`,
    'Gostaria de consultar valores e horários disponíveis.',
  ].join('\n');

  return (
    <section id="simulador" className="border-b border-white/10 py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#D4AF37]">
              Configurador Interativo · Estética Automotiva
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F5F5F7] sm:text-4xl text-balance">
              Monte o cuidado ideal para o seu veículo
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A1A1AA]">
            Escolha o porte do carro, o nível de lavagem e os tratamentos extras para ver cada etapa
            aplicada e enviar sua solicitação pronta no WhatsApp.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Controls: 7 Columns */}
          <div className="space-y-8 lg:col-span-7">
            {/* Step 1: Vehicle Size */}
            <div>
              <h3 className="font-display text-base font-semibold text-[#F5F5F7]">
                01. Porte do veículo
              </h3>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {VEHICLE_OPTIONS.map((option) => {
                  const active = option.id === selectedVehicleId;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setSelectedVehicleId(option.id)}
                      className={`flex flex-col items-start rounded-xl border p-4 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] ${
                        active
                          ? 'border-[#D4AF37] bg-[#D4AF37]/10 text-[#F5F5F7]'
                          : 'border-white/10 bg-[#131316] text-[#B5B5C0] hover:border-white/25 hover:text-[#F5F5F7]'
                      }`}
                    >
                      <span className="font-display text-sm font-semibold">{option.label}</span>
                      <span className="mt-1 text-xs leading-snug text-[#A1A1AA]">
                        {option.subtitle}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Base Package */}
            <div>
              <h3 className="font-display text-base font-semibold text-[#F5F5F7]">
                02. Protocolo de lavagem
              </h3>
              <div className="mt-3 space-y-3">
                {WASH_PACKAGES.map((pkg) => {
                  const active = pkg.id === selectedPackageId;
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => setSelectedPackageId(pkg.id)}
                      className={`w-full rounded-xl border p-4 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] ${
                        active
                          ? 'border-[#D4AF37] bg-[#181611]'
                          : 'border-white/10 bg-[#131316] hover:border-white/25'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-baseline gap-3">
                          <span className="font-mono text-xs font-medium tabular-nums text-[#D4AF37]">
                            {pkg.code}.
                          </span>
                          <span className="font-display text-base font-semibold text-[#F5F5F7]">
                            {pkg.name}
                          </span>
                        </div>
                        <span className="font-mono text-xs tabular-nums text-[#A1A1AA]">
                          ~{pkg.baseMinutes + vehicle.durationOffsetMin} min
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#A1A1AA]">{pkg.summary}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Optional Add-ons */}
            <div>
              <h3 className="font-display text-base font-semibold text-[#F5F5F7]">
                03. Tratamentos complementares
              </h3>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {WASH_ADDONS.map((addon) => {
                  const selected = selectedAddonIds.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      aria-pressed={selected}
                      className={`flex items-start justify-between gap-3 rounded-xl border p-4 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E63946] ${
                        selected
                          ? 'border-[#E63946]/80 bg-[#E63946]/10'
                          : 'border-white/10 bg-[#131316] hover:border-white/25'
                      }`}
                    >
                      <div>
                        <p className="font-display text-sm font-semibold text-[#F5F5F7]">
                          {addon.name}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                          {addon.description}
                        </p>
                      </div>
                      <span
                        className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border transition-colors ${
                          selected
                            ? 'border-[#E63946] bg-[#E63946] text-white'
                            : 'border-white/20 text-[#A1A1AA]'
                        }`}
                      >
                        {selected ? (
                          <Check className="h-3.5 w-3.5" />
                        ) : (
                          <Plus className="h-3.5 w-3.5" />
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Blueprint & Execution Summary: 5 Columns */}
          <div className="lg:col-span-5">
            <div className="sticky top-22 rounded-xl border border-white/10 bg-[#131316] p-6 sm:p-7">
              <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <p className="text-xs font-medium text-[#D4AF37]">Resumo da configuração</p>
                  <h3 className="mt-0.5 font-display text-xl font-bold text-[#F5F5F7]">
                    {washPackage.name}
                  </h3>
                </div>
                <div className="flex items-center gap-1.5 text-sm font-mono tabular-nums text-[#F5F5F7]">
                  <Clock className="h-4 w-4 text-[#E63946]" aria-hidden="true" />
                  <span>~{totalMinutes} min</span>
                </div>
              </div>

              {/* Technical Vehicle Blueprint Preview */}
              <div className="my-5 border-b border-white/10 pb-5">
                <VehicleBlueprintSvg type={vehicle.id} />
                <div className="mt-2 flex items-center justify-between text-xs text-[#A1A1AA]">
                  <span>Porte selecionado: {vehicle.label}</span>
                  <span>{washPackage.stages.length + activeAddons.length} etapas</span>
                </div>
              </div>

              {/* Numbered Process Stages */}
              <div>
                <p className="text-xs font-medium text-[#A1A1AA]">
                  Etapas executadas neste atendimento:
                </p>
                <ol className="mt-3 space-y-2.5">
                  {washPackage.stages.map((stage, idx) => (
                    <li key={stage} className="flex items-start gap-3 text-sm text-[#D4D4DC]">
                      <span className="font-mono text-xs font-medium tabular-nums text-[#D4AF37] pt-0.5">
                        0{idx + 1}.
                      </span>
                      <span className="leading-snug">{stage}</span>
                    </li>
                  ))}
                  {activeAddons.map((addon) => (
                    <li key={addon.id} className="flex items-start gap-3 text-sm text-[#F5F5F7]">
                      <Sparkles
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E63946]"
                        aria-hidden="true"
                      />
                      <span className="leading-snug font-medium">{addon.name}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-7 border-t border-white/10 pt-5">
                <a
                  href={buildWhatsAppUrl(whatsappSummary)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-lg bg-[#D4AF37] px-5 py-3 text-sm font-semibold text-[#0A0A0B] transition-colors duration-150 hover:bg-[#E3C152] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Consultar valor e horário no WhatsApp
                </a>
                <p className="mt-3 text-center text-xs text-[#A1A1AA]">
                  Sua configuração vai preenchida direto para o nosso atendimento.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
