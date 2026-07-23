import { Leaf, Hammer, ShieldCheck, Clock } from "lucide-react"
import { Reveal } from "@/components/reveal"

const features = [
  {
    icon: Leaf,
    title: "Eko materijali",
    desc: "Gradimo od prirodnog drveta i zdravih, ekoloških materijala koji stvaraju toplu i zdravu klimu u vašem domu.",
  },
  {
    icon: Hammer,
    title: "Kvalitetna gradnja",
    desc: "Precizan zanat i pažnja prema svakom detalju — svaka kuća je izrađena da traje generacijama.",
  },
  {
    icon: ShieldCheck,
    title: "Garancija 2 godine",
    desc: "Na svaki izgrađeni objekat pružamo punu garanciju od dvije godine i podršku nakon useljenja.",
  },
  {
    icon: Clock,
    title: "Vijek trajanja 50–100 god.",
    desc: "Pravilnom gradnjom i kvalitetnim materijalima obezbjeđujemo dugovječnost objekta od 50 do 100 godina.",
  },
]

export function Features() {
  return (
    <section id="prednosti" className="bg-background py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Zašto baš mi</p>
          <h2 className="mt-3 text-balance font-serif text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Vaš dom — <span className="text-gradient">prirodno</span> i pouzdano
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Spajamo tradiciju montažne gradnje sa savremenim standardima kako bismo vam isporučili dom u koji ćete se
            odmah zaljubiti.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 120}>
              <div className="glow-hover group h-full rounded-3xl border border-border bg-card p-7">
                <div className="flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-all duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground">
                  <f.icon className="size-7" />
                </div>
                <h3 className="mt-5 font-serif text-xl font-semibold text-card-foreground">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
