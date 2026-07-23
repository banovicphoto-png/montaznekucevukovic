import { Phone, MapPin, Clock } from "lucide-react"

export function Contact() {
  return (
    <section id="kontakt" className="relative overflow-hidden py-28">
      <img
        src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-06-04%20at%2015.34.13%20%287%29-MMOXc9mFizVxt0jTIo9DItL3yRXHIR.jpeg"
        alt="Montažna kuća Vuković"
        className="absolute inset-0 size-full object-cover"
      />
      <div className="absolute inset-0 bg-primary/90" />
      <div className="hero-vignette absolute inset-0 opacity-60" />

      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
        <h2 className="text-balance font-serif text-4xl font-semibold tracking-tight text-primary-foreground sm:text-5xl">
          Spremni da izgradimo vaš dom?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-pretty leading-relaxed text-primary-foreground/90">
          Pozovite nas i dogovorite besplatnu konsultaciju. Rado ćemo odgovoriti na sva vaša pitanja i pomoći vam da
          ostvarite svoj san o prirodnom domu.
        </p>

        <a
          href="tel:+38766084444"
          className="glow-hover mt-8 inline-flex items-center gap-3 rounded-full bg-background px-8 py-4 text-lg font-bold text-primary shadow-xl"
        >
          <Phone className="size-5" />
          +387 66 084 444
        </a>

        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          <div className="flex flex-col items-center gap-2 text-primary-foreground/90">
            <Phone className="size-6" />
            <p className="text-sm font-medium">+387 66 084 444</p>
          </div>
          <div className="flex flex-col items-center gap-2 text-primary-foreground/90">
            <MapPin className="size-6" />
            <p className="text-sm font-medium">Bosna i Hercegovina</p>
          </div>
          <div className="flex flex-col items-center gap-2 text-primary-foreground/90">
            <Clock className="size-6" />
            <p className="text-sm font-medium">Pon — Sub: 08—18h</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-background py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-center sm:flex-row sm:text-left">
        <div>
          <p className="font-serif text-base font-bold text-foreground">
            Montažne kuće <span className="text-primary">Vuković</span>
          </p>
          <p className="mt-1 text-sm text-muted-foreground">Potpuno prirodno, brzo i kvalitetno.</p>
        </div>
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Montažne kuće Vuković. Sva prava zadržana.
        </p>
      </div>
    </footer>
  )
}
