import { Reveal } from "@/components/reveal"

const steps = [
  {
    num: "01",
    title: "Konsultacija i ideja",
    desc: "Razgovaramo o vašim željama, lokaciji i budžetu te zajedno definišemo izgled i veličinu vašeg budućeg doma.",
  },
  {
    num: "02",
    title: "Projekat i ponuda",
    desc: "Izrađujemo nacrt i detaljnu ponudu sa jasnim rokovima — bez skrivenih troškova i iznenađenja.",
  },
  {
    num: "03",
    title: "Izrada i montaža",
    desc: "Elementi se izrađuju u kontrolisanim uslovima, a zatim brzo i precizno montiraju na vašoj lokaciji.",
  },
  {
    num: "04",
    title: "Predaja ključeva",
    desc: "Predajemo vam useljiv, topao dom uz garanciju i punu podršku nakon završetka radova.",
  },
]

export function Process() {
  return (
    <section id="proces" className="bg-background py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Kako radimo</p>
          <h2 className="mt-3 text-balance font-serif text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Od ideje do <span className="text-gradient">useljenja</span>
          </h2>
        </Reveal>

        <div className="relative mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-border to-transparent lg:block" />
          {steps.map((s, i) => (
            <Reveal key={s.num} delay={i * 140}>
              <div className="group relative">
                <div className="flex size-14 items-center justify-center rounded-2xl border border-border bg-card font-serif text-xl font-semibold text-primary shadow-sm transition-all duration-300 group-hover:-translate-y-1 group-hover:bg-primary group-hover:text-primary-foreground">
                  {s.num}
                </div>
                <h3 className="mt-5 font-serif text-xl font-semibold text-foreground">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
