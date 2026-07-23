import { Phone, ArrowDown, Sparkles } from "lucide-react"

const stats = [
  { value: "100+", label: "Izgrađenih domova" },
  { value: "50–100", label: "Godina trajanja" },
  { value: "2 god.", label: "Garancija" },
]

export function Hero() {
  return (
    <section id="pocetna" className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <img
        src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-06-04%20at%2015.34.14%20%288%29-btHKAzu5JAzqOMUvJoUHLftXlkTaf9.jpeg"
        alt="Montažna drvena kuća u prirodnom okruženju"
        className="absolute inset-0 size-full scale-105 object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/50 to-black/85" />
      <div className="hero-vignette absolute inset-0" />

      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
        <div className="animate-fade-in mx-auto mb-6 flex w-fit items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-white/90 backdrop-blur-md">
          <Sparkles className="size-3.5" />
          Potpuno prirodno · brzo · kvalitetno
        </div>
        <h1 className="animate-fade-in-up animation-delay-100 text-balance font-serif text-5xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl md:text-7xl">
          Montažne kuće <span className="text-gradient">Vuković</span>
        </h1>
        <p className="animate-fade-in-up animation-delay-200 mx-auto mt-6 max-w-xl text-pretty text-base leading-relaxed text-white/85 sm:text-lg">
          Gradimo tople, ekološke domove od prirodnih materijala — spoj tradicionalnog zanata i modernog dizajna, sa
          garancijom i vijekom trajanja do 100 godina.
        </p>
        <div className="animate-fade-in-up animation-delay-300 mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="tel:+38766084444"
            className="glow-hover flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg"
          >
            <Phone className="size-4" />
            Pozovite nas
          </a>
          <a
            href="#galerija"
            className="flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/20"
          >
            Pogledajte radove
          </a>
        </div>

        <div className="animate-fade-in-up animation-delay-500 mx-auto mt-14 grid max-w-lg grid-cols-3 gap-3">
          {stats.map((s) => (
            <div key={s.label} className="glass rounded-2xl px-3 py-4 text-white">
              <p className="font-serif text-2xl font-semibold sm:text-3xl">{s.value}</p>
              <p className="mt-1 text-[11px] uppercase tracking-wide text-white/70">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      <a
        href="#prednosti"
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-white/70 transition-colors hover:text-white"
        aria-label="Skrolujte dole"
      >
        <ArrowDown className="size-6 animate-bounce" />
      </a>
    </section>
  )
}
