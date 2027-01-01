import { Activity, Cpu, Sparkles } from "lucide-react";
import Reveal from "./Reveal";

const PILLARS = [
  {
    no: "01",
    name: "Market Intelligence",
    headline: "Understanding the Markets.",
    icon: Activity,
    text: "Exploring financial markets through technical analysis, strategic execution, and disciplined risk management.",
    skills: ["Forex Trading", "Gold (XAUUSD)", "Market Analysis", "Technical Strategy", "Risk Management"],
  },
  {
    no: "02",
    name: "Trading Systems",
    headline: "Engineering the Edge.",
    icon: Cpu,
    text: "Designing intelligent trading systems and automation solutions to improve trading workflows through technology.",
    skills: ["MetaTrader 5", "MQL5 Development", "Expert Advisor (EA)", "Custom Indicators", "Trading Automation"],
  },
  {
    no: "03",
    name: "Digital Innovation",
    headline: "Building What's Next.",
    icon: Sparkles,
    text: "Transforming ideas into functional digital products through modern software engineering and creative problem-solving.",
    skills: ["Next.js", "Web Applications", "Android Applications", "Dashboard Development", "Digital Products"],
  },
];

export default function Stack() {
  return (
    <section id="stack" className="section overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-24 h-[340px] w-[640px] max-w-full -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(198,166,107,.12),transparent)]" />
      <div className="wrap relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow mb-5">Core Expertise</p>
          <h2 className="font-display text-[1.7rem] font-medium uppercase leading-[1.2] tracking-[.1em] sm:text-4xl md:text-6xl md:tracking-[.14em]">
            Three Pillars.<span className="block text-gold">One Vision.</span>
          </h2>
        </Reveal>

        {/* rel emas: tiga pilar menyatu dalam satu visi (desktop) */}
        <div aria-hidden className="relative mt-14 hidden h-3 md:block">
          <div className="absolute inset-x-[16.6%] top-1/2 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
          <div className="grid h-full grid-cols-3">
            {[0, 1, 2].map((i) => <span key={i} className="mx-auto h-2.5 w-2.5 rotate-45 bg-gold shadow-[0_0_14px_#C6A66B]" />)}
          </div>
        </div>

        <div className="mt-10 grid gap-4 md:mt-6 md:grid-cols-3 md:gap-5">
          {PILLARS.map(({ no, name, headline, icon: Icon, text, skills }, i) => (
            <Reveal key={no} delay={i * 0.12} className="h-full">
              <article className="group relative flex h-full flex-col overflow-hidden rounded-[22px] border border-white/10 bg-gradient-to-b from-[#141923] to-panel p-7 transition duration-500 hover:-translate-y-2 hover:border-gold/60 hover:shadow-[0_0_70px_rgba(198,166,107,.14)] md:p-8">
                <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(198,166,107,.16),transparent_62%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div aria-hidden className="absolute inset-x-0 top-0 h-px origin-left scale-x-[.25] bg-gradient-to-r from-gold to-transparent transition-transform duration-700 group-hover:scale-x-100" />

                <div className="relative flex items-start justify-between">
                  <span className="font-display text-6xl font-medium leading-none text-gold/40 transition-colors duration-500 group-hover:text-gold md:text-7xl">{no}</span>
                  <span className="grid h-12 w-12 place-items-center rounded-full border border-gold/30 bg-ink/60 text-gold transition duration-500 group-hover:border-gold group-hover:shadow-[0_0_24px_rgba(198,166,107,.35)]">
                    <Icon size={22} strokeWidth={1.5} />
                  </span>
                </div>

                <p className="relative mt-7 text-xs font-semibold uppercase tracking-[.28em] text-gold">{name}</p>
                <h3 className="relative mt-3 font-display text-[1.8rem] font-medium leading-[1.1] md:text-[2rem]">{headline}</h3>
                <p className="relative mt-4 text-[.95rem] text-muted">{text}</p>

                <ul className="relative mt-7 flex flex-1 flex-wrap content-start gap-2 border-t border-white/10 pt-6">
                  {skills.map((s) => (
                    <li key={s} className="rounded-full border border-gold/25 bg-ink/40 px-3.5 py-1.5 text-[.8rem] text-paper/90">{s}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-14 text-center md:mt-16">
          <div aria-hidden className="mx-auto mb-6 h-px w-16 bg-gradient-to-r from-transparent via-gold to-transparent" />
          <p className="mx-auto max-w-[760px] font-display text-2xl italic leading-snug text-gold md:text-4xl">Analyze Markets. Engineer Systems. Build Innovation.</p>
        </Reveal>
      </div>
    </section>
  );
}
