import Image from "next/image";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="wrap grid items-center gap-14 md:grid-cols-[1.05fr_.95fr]">
        {/* Dua foto ditampilkan utuh (rasio asli 3:4), tidak dipotong */}
        <div className="mx-auto grid w-full max-w-[540px] grid-cols-2 gap-3 sm:gap-4">
          <Reveal>
            <Image src="/images/about.jpg" alt="Potret Riski Al Julian mengenakan setelan hitam" width={665} height={887} sizes="(max-width:768px) 45vw, 260px"
              className="h-auto w-full rounded-2xl border border-gold/25 shadow-[0_30px_90px_rgba(198,166,107,.12)]" />
          </Reveal>
          <Reveal delay={0.12} className="md:mt-12">
            <Image src="/images/about-2.jpg" alt="Riski Al Julian menoleh ke samping di depan dinding abu-abu" width={675} height={900} sizes="(max-width:768px) 45vw, 260px"
              className="h-auto w-full rounded-2xl border border-gold/25 shadow-[0_30px_90px_rgba(198,166,107,.12)]" />
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <p className="eyebrow mb-5">About Me</p>
          <h2 className="h2">Beyond Trading. Beyond Technology.</h2>
          <p className="mt-7 max-w-[600px] text-muted">Saya tidak hanya berfokus pada trading. Pasar keuangan membuat saya tertarik pada disiplin dan pengambilan keputusan, sementara software development membuat saya ingin membangun sendiri alat yang saya butuhkan.</p>
          <p className="mt-4 max-w-[600px] text-muted">Dari sana, minat saya berkembang ke financial markets, automation, software development, dan inovasi digital. Semuanya saya gabungkan dalam satu ekosistem: trading, teknologi, dan bisnis.</p>
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-gold">
            {["Financial markets", "Automation", "Software development", "Digital innovation"].map((t) => <li key={t} className="border-b border-gold/25">{t}</li>)}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
