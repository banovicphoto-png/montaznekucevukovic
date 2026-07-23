"use client"

import { useState } from "react"
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react"
import { Reveal } from "@/components/reveal"

const images = [
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-06-04%20at%2015.34.13%20%281%29-hxXrsh0tRiKoGjWyETKCP4EvdSxXot.jpeg",
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-06-04%20at%2015.34.14%20%281%29-LqyDBe8lU2APLVcYcOvDGDSJ0oQLnf.jpeg",
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-06-04%20at%2015.34.14%20%282%29-1NwnJNZqoaz8TPHiHLUNJerj4bKu15.jpeg",
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-06-04%20at%2015.34.13%20%289%29-9muozWiT2N1hEkgqlO9cN6L6Hf29dq.jpeg",
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-06-04%20at%2015.34.13%20%287%29-MMOXc9mFizVxt0jTIo9DItL3yRXHIR.jpeg",
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-06-04%20at%2015.34.13%20%285%29-iVHlpL1IyQR6PtjxaqCTqgKh31aj8d.jpeg",
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-06-04%20at%2015.34.14%20%286%29-oJHBhatmKOi1HOK9rCTPIAHjcdlhsw.jpeg",
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-06-04%20at%2015.34.14%20%287%29-fSsHfzeR6LVdN9oL1ZRwzRmBpmnpgN.jpeg",
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-06-04%20at%2015.34.15-UUcHL9S4fJ8SetIpWKFmIRn9xJosQM.jpeg",
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-06-04%20at%2015.34.12%20%286%29-S5nMgyC9Id6s38iJ0hQUyM9eJ1gTZs.jpeg",
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-06-04%20at%2015.34.13-B8gll16aAsndoDsBMo05MY1BXMiouS.jpeg",
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-06-04%20at%2015.34.13%20%288%29-tAmIUlcwSfXqj5HxZte2cQ45GGcysE.jpeg",
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-06-04%20at%2015.34.12%20%285%29-gzEMpthA30IEPah2TQXwGVsKrWTI2X.jpeg",
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-06-04%20at%2015.34.13%20%282%29-xxNgO9yrTCvo98pda6iklLol8oRt6i.jpeg",
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-06-04%20at%2015.34.14%20%283%29-8cEBTXdYpUOdODUXMu6hsnmKmGJ3An.jpeg",
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-06-04%20at%2015.34.13%20%283%29-PpLCT1y6YKTogJCvcmbRsSSMYHJAso.jpeg",
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-06-04%20at%2015.34.12%20%281%29-7oWjJWqxXhUgMnnWrDVU1ZTZoup3df.jpeg",
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-06-04%20at%2015.34.14%20%284%29-plDPuNI3w83yJx5MKrYIhiWqSIzkkP.jpeg",
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-06-04%20at%2015.34.13%20%286%29-y2pLiOgIkeqILA7n9XcjUoqDiWwQGr.jpeg",
]

export function Gallery() {
  const [active, setActive] = useState<number | null>(null)

  const close = () => setActive(null)
  const prev = () => setActive((i) => (i === null ? i : (i - 1 + images.length) % images.length))
  const next = () => setActive((i) => (i === null ? i : (i + 1) % images.length))

  return (
    <section id="galerija" className="bg-secondary py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Galerija</p>
          <h2 className="mt-3 text-balance font-serif text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Naši izgrađeni <span className="text-gradient">objekti</span>
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Pogledajte izbor montažnih kuća koje smo izgradili — od modernih A-frame vikendica do prostranih
            porodičnih domova.
          </p>
        </Reveal>

        <div className="mt-16 columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setActive(i)}
              className="image-hover group relative block w-full overflow-hidden rounded-2xl border border-border bg-card focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <img
                src={src || "/placeholder.svg"}
                alt={`Montažna kuća Vuković — projekat ${i + 1}`}
                className="w-full"
                loading="lazy"
              />
              <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-primary/0 opacity-0 transition-all duration-300 group-hover:bg-primary/30 group-hover:opacity-100">
                <span className="flex size-12 items-center justify-center rounded-full bg-background/90 text-primary">
                  <Maximize2 className="size-5" />
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {active !== null && (
        <div
          className="lightbox-overlay animate-fade-in fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-4"
          onClick={close}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            onClick={close}
            className="absolute right-5 top-5 text-white/80 transition-colors hover:text-white"
            aria-label="Zatvori"
          >
            <X className="size-8" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              prev()
            }}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-white/80 transition-colors hover:text-white sm:left-6"
            aria-label="Prethodna slika"
          >
            <ChevronLeft className="size-9" />
          </button>
          <img
            src={images[active] || "/placeholder.svg"}
            alt={`Montažna kuća Vuković — projekat ${active + 1}`}
            className="max-h-[85vh] max-w-full rounded-lg object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              next()
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-white/80 transition-colors hover:text-white sm:right-6"
            aria-label="Sljedeća slika"
          >
            <ChevronRight className="size-9" />
          </button>
        </div>
      )}
    </section>
  )
}
