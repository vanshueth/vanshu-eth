import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import VideoPlayer from '@/components/VideoPlayer';
import { X_URL } from '@/lib/links';

const stats = [
  { value: '3.8M+', label: 'total views from the dress and TOKEN2049', big: true },
  { value: '$9,200', label: 'raised in under 48 hours' },
  { value: '25K+', label: 'website visitors' },
];

const sponsors = [
  { name: 'Variational', url: 'https://x.com/variational_io' },
  { name: 'LeverUp', url: 'https://x.com/LeverUp_xyz' },
  { name: 'Bagel', url: 'https://x.com/bagel_win' },
  { name: 'TipTop', url: 'https://x.com/usetiptop' },
  { name: 'Central Command', url: 'https://x.com/CCTradeTerminal' },
  { name: 'Cryptopolitan', url: 'https://x.com/CPOfficialtx' },
  { name: 'ZVZZT', url: 'https://x.com/ZVZZT_QQQ' },
  { name: 'ImmortalXelf', url: 'https://x.com/ImmortalXelf' },
  { name: 'Froglabs', url: 'https://x.com/froglabsio' },
  { name: 'TrustMRR', url: 'https://trustmrr.com' },
  { name: '0xhypebae', url: 'https://x.com/0xhypebae' },
  { name: 'RIV', url: 'https://x.com/rivcapitalgroup' },
];

const reveal = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

export default function Token2049() {
  return (
    <section id="token2049" className="border-y-2 border-black bg-pink-brand py-24 text-black">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_1fr]">
          <motion.div {...reveal}>
            <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.35em]">case study</p>
            <h2 className="font-display mt-4 text-5xl leading-[1.05] sm:text-7xl">
              I TURNED MY DRESS INTO A BILLBOARD
            </h2>
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-black/80 sm:text-base">
              I sold 13 ad spots on my dress and wore the logos to TOKEN2049 Singapore. Sold out.
            </p>

            <dl className="mt-8 grid grid-cols-2 gap-4">
              {stats.map((s) => (
                <div key={s.label} className={`flex flex-col-reverse justify-end rounded-2xl bg-black p-5 ${s.big ? 'col-span-2' : ''}`}>
                  <dt className="mt-1 text-[0.6875rem] font-semibold uppercase tracking-widest text-neutral-400">{s.label}</dt>
                  <dd className={`font-display text-[#f5a3c7] ${s.big ? 'text-6xl sm:text-8xl' : 'text-3xl sm:text-4xl'}`}>{s.value}</dd>
                </div>
              ))}
            </dl>

            <a
              href={`${X_URL}/status/2098766183726227823`}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-black px-6 py-3 text-xs font-bold tracking-widest text-white transition-transform hover:scale-105"
            >
              SEE THE LAUNCH POST <ArrowUpRight size={14} />
            </a>
          </motion.div>

          <div className="mx-auto w-full max-w-[560px] overflow-hidden rounded-2xl border-2 border-black bg-black">
            <VideoPlayer id="2108788766920032712" ratio="aspect-video" client="TOKEN2049" />
          </div>
        </div>

        <motion.div {...reveal} className="mt-14">
          <h3 className="font-display text-2xl">DRESS SPONSORS</h3>
          <div className="-mx-6 mt-4 overflow-x-auto px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <ul className="flex w-max min-w-full justify-between gap-2">
              {sponsors.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className="block whitespace-nowrap rounded-full border-2 border-black px-3.5 py-2 text-xs font-bold transition-colors hover:bg-black hover:text-white"
                  >
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
