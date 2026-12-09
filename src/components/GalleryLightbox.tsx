import { useEffect, useState, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_PHOTOS } from '../data/business';
import { ResilientImage } from './ResilientImage';

export function GalleryLightbox() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
    );
  }, []);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length));
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowLeft') showPrev();
      if (event.key === 'ArrowRight') showNext();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  const activePhoto = activeIndex !== null ? GALLERY_PHOTOS[activeIndex] : null;

  return (
    <section id="galeria" className="border-b border-white/10 py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#D4AF37]">
              Galeria Real · Unidade Vila Oeste
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F5F5F7] sm:text-4xl text-balance">
              Nossa estrutura e padrão de acabamento
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A1A1AA]">
            Clique em qualquer imagem para ampliar em tela cheia e explorar os detalhes do nosso
            espaço em Paraíso do Tocantins.
          </p>
        </div>

        {/* Responsive Asymmetric Photo Grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-12">
          {GALLERY_PHOTOS.map((photo, index) => {
            const colSpanClass =
              photo.span === 'wide' ? 'md:col-span-7' : 'md:col-span-5';

            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Ampliar foto: ${photo.title}`}
                className={`group relative overflow-hidden rounded-xl border border-white/10 bg-[#131316] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] ${colSpanClass}`}
              >
                <div className="relative h-64 sm:h-72 lg:h-80 w-full overflow-hidden">
                  <ResilientImage
                    src={photo.url}
                    alt={photo.title}
                    fallbackTitle={photo.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />

                  {/* Contrast Scrim */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0B]/90 via-[#0A0A0B]/25 to-transparent"
                  />

                  {/* Subtle expand indicator */}
                  <span className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#0A0A0B]/75 text-[#F5F5F7] opacity-90 transition-colors duration-150 group-hover:border-[#D4AF37] group-hover:text-[#D4AF37]">
                    <Expand className="h-4 w-4" aria-hidden="true" />
                  </span>

                  {/* Clean unboxed metadata + title */}
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <div className="flex items-center gap-2 text-xs text-[#D4AF37]">
                      <span className="font-mono tabular-nums">0{index + 1}</span>
                      <span aria-hidden="true">·</span>
                      <span>{photo.category}</span>
                    </div>
                    <h3 className="mt-1 font-display text-lg font-semibold text-[#F5F5F7]">
                      {photo.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#D4D4DC]">
                      {photo.caption}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Accessible Fullscreen Lightbox */}
      {activePhoto && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Visualizador de imagem: ${activePhoto.title}`}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#0A0A0B]/95 backdrop-blur-md p-4 sm:p-6"
          onClick={closeLightbox}
        >
          {/* Top Bar inside Lightbox */}
          <div
            className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 text-xs text-[#B5B5C0]">
              <span className="font-mono tabular-nums text-[#D4AF37]">
                0{activeIndex + 1} / 0{GALLERY_PHOTOS.length}
              </span>
              <span aria-hidden="true">·</span>
              <span>{activePhoto.category}</span>
            </div>

            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Fechar galeria"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-[#131316] text-[#F5F5F7] transition-colors hover:border-[#E63946] hover:text-[#E63946] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Center Image Stage */}
          <div
            className="relative mx-auto my-4 flex w-full max-w-5xl flex-1 items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={showPrev}
              aria-label="Foto anterior"
              className="absolute left-2 z-10 inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-[#0A0A0B]/85 text-[#F5F5F7] transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37] sm:left-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="max-h-[68vh] w-full overflow-hidden rounded-xl border border-white/10 bg-[#131316]">
              <ResilientImage
                src={activePhoto.url}
                alt={activePhoto.title}
                fallbackTitle={activePhoto.title}
                className="mx-auto max-h-[68vh] w-full object-contain bg-[#0A0A0B]"
              />
            </div>

            <button
              type="button"
              onClick={showNext}
              aria-label="Próxima foto"
              className="absolute right-2 z-10 inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-[#0A0A0B]/85 text-[#F5F5F7] transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37] sm:right-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Bottom Caption & Thumbnail Strip */}
          <div
            className="mx-auto flex w-full max-w-5xl flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <h3 className="font-display text-lg font-semibold text-[#F5F5F7]">
                {activePhoto.title}
              </h3>
              <p className="mt-1 text-sm text-[#A1A1AA]">{activePhoto.caption}</p>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {GALLERY_PHOTOS.map((thumb, idx) => (
                <button
                  key={thumb.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Ver foto ${idx + 1}: ${thumb.title}`}
                  className={`h-12 w-16 shrink-0 overflow-hidden rounded-md border transition-opacity ${
                    idx === activeIndex
                      ? 'border-[#D4AF37] opacity-100'
                      : 'border-white/15 opacity-55 hover:opacity-90'
                  }`}
                >
                  <ResilientImage
                    src={thumb.url}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
