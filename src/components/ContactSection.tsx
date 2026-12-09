import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import { BUSINESS, buildWhatsAppUrl } from '../data/business';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [sentChannel, setSentChannel] = useState<'whatsapp' | 'email' | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Informe seu nome completo para identificarmos o atendimento.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      nextErrors.email = 'Digite um endereço de e-mail válido (ex.: nome@dominio.com).';
    }
    if (message.trim().length < 8) {
      nextErrors.message = 'Escreva sua dúvida ou o serviço desejado (mínimo 8 caracteres).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const formattedMessage = `Olá, ${BUSINESS.name}!\nNome: ${name.trim()}\nE-mail: ${email.trim()}\nMensagem: ${message.trim()}`;

  const handleWhatsAppSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!validate()) return;

    setSentChannel('whatsapp');
    const url = buildWhatsAppUrl(formattedMessage);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.click();
  };

  const handleEmailSubmit = () => {
    if (!validate()) return;

    setSentChannel('email');
    const subject = `Contato via site - ${BUSINESS.name} (${name.trim()})`;
    const mailtoUrl = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      formattedMessage
    )}`;
    const anchor = document.createElement('a');
    anchor.href = mailtoUrl;
    anchor.click();
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contato" className="py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#D4AF37]">
              Contato & Localização · Paraíso do Tocantins
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F5F5F7] sm:text-4xl text-balance">
              Fale com a equipe ou trace sua rota
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A1A1AA]">
            Envie sua mensagem diretamente pelo WhatsApp ou prepare o envio por e-mail sem precisar
            de cadastro.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Contact Form: 7 Columns */}
          <div className="rounded-xl border border-white/10 bg-[#131316] p-6 sm:p-8 lg:col-span-7">
            <h3 className="font-display text-xl font-semibold text-[#F5F5F7]">
              Envie sua mensagem
            </h3>
            <p className="mt-1 text-sm text-[#A1A1AA]">
              Preencha seus dados e escolha como prefere enviar seu contato.
            </p>

            <form onSubmit={handleWhatsAppSubmit} noValidate className="mt-6 space-y-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-medium text-[#E4E4E9]"
                >
                  Nome
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  placeholder="Seu nome"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  className={`mt-2 w-full rounded-lg border bg-[#0A0A0B] px-4 py-3 text-sm text-[#F5F5F7] placeholder:text-[#71717A] focus:outline-none transition-colors ${
                    errors.name
                      ? 'border-[#E63946] focus:border-[#E63946]'
                      : 'border-white/15 focus:border-[#D4AF37]'
                  }`}
                />
                {errors.name && (
                  <p
                    id="contact-name-error"
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-[#F26B76]"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.name}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-medium text-[#E4E4E9]"
                >
                  E-mail
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  placeholder="voce@exemplo.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  className={`mt-2 w-full rounded-lg border bg-[#0A0A0B] px-4 py-3 text-sm text-[#F5F5F7] placeholder:text-[#71717A] focus:outline-none transition-colors ${
                    errors.email
                      ? 'border-[#E63946] focus:border-[#E63946]'
                      : 'border-white/15 focus:border-[#D4AF37]'
                  }`}
                />
                {errors.email && (
                  <p
                    id="contact-email-error"
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-[#F26B76]"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.email}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-[#E4E4E9]"
                >
                  Mensagem
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  placeholder="Informe o modelo do veículo, serviço desejado ou dúvida..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className={`mt-2 w-full rounded-lg border bg-[#0A0A0B] px-4 py-3 text-sm text-[#F5F5F7] placeholder:text-[#71717A] focus:outline-none transition-colors ${
                    errors.message
                      ? 'border-[#E63946] focus:border-[#E63946]'
                      : 'border-white/15 focus:border-[#D4AF37]'
                  }`}
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-[#F26B76]"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              {sentChannel && (
                <div
                  role="status"
                  className="flex flex-col gap-3 rounded-lg border border-[#D4AF37]/40 bg-[#D4AF37]/10 p-4 text-sm text-[#F5F5F7] sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]"
                      aria-hidden="true"
                    />
                    <span>
                      {sentChannel === 'whatsapp'
                        ? 'Atendimento preparado para o WhatsApp (63) 99120-7950.'
                        : 'Mensagem formatada aberta no seu aplicativo de e-mail.'}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex items-center gap-1.5 self-start rounded-md border border-white/15 bg-[#0A0A0B] px-3 py-1.5 text-xs font-medium text-[#F5F5F7] hover:border-[#D4AF37] whitespace-nowrap shrink-0"
                  >
                    <Copy className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
                    <span>{copied ? 'Copiado' : 'Copiar texto'}</span>
                  </button>
                </div>
              )}

              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                <button
                  type="submit"
                  className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#D4AF37] px-5 py-3 text-sm font-semibold text-[#0A0A0B] transition-colors duration-150 hover:bg-[#E3C152] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Enviar via WhatsApp
                </button>

                <button
                  type="button"
                  onClick={handleEmailSubmit}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-[#E63946]/70 bg-[#E63946]/10 px-5 py-3 text-sm font-semibold text-[#F5F5F7] transition-colors duration-150 hover:bg-[#E63946] hover:text-white whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E63946]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Enviar por E-mail
                </button>
              </div>
            </form>
          </div>

          {/* Location & Direct Details: 5 Columns */}
          <div className="flex flex-col justify-between gap-6 rounded-xl border border-white/10 bg-[#131316] p-6 sm:p-8 lg:col-span-5">
            <div className="space-y-6">
              <div>
                <h3 className="font-display text-xl font-semibold text-[#F5F5F7]">
                  Onde estamos
                </h3>
                <p className="mt-1 text-sm text-[#A1A1AA]">{BUSINESS.name}</p>
              </div>

              <div className="space-y-4 border-t border-white/10 pt-5">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#E63946]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-medium text-[#A1A1AA]">Endereço</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-[#F5F5F7]">
                      {BUSINESS.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-medium text-[#A1A1AA]">Telefone / WhatsApp</p>
                    <a
                      href={BUSINESS.whatsappBaseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-block font-mono text-base font-medium tabular-nums text-[#F5F5F7] hover:text-[#D4AF37] transition-colors"
                    >
                      {BUSINESS.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>

              {/* Embedded Map */}
              <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0A0A0B]">
                <iframe
                  title="Mapa de localização Jato Mágico | Lava Car"
                  src="https://maps.google.com/maps?q=R.+Bernardino+Maciel,+2136+-+Vila+Oeste,+Para%C3%ADso+do+Tocantins+-+TO,+77600-000&t=&z=16&ie=UTF8&iwloc=&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-52 w-full border-0 grayscale contrast-110 invert-[0.9] hue-rotate-180"
                />
              </div>
            </div>

            <a
              href={BUSINESS.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg border border-white/15 bg-[#0A0A0B] px-5 py-3 text-sm font-semibold text-[#F5F5F7] transition-colors duration-150 hover:border-[#D4AF37] hover:text-[#D4AF37] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
            >
              <Navigation className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
              Abrir rota no Google Maps
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
