import { motion } from 'framer-motion';
import { ArrowUpRight, Eye } from 'lucide-react';
import VideoPlayer from '@/components/VideoPlayer';
import { X_URL } from '@/lib/links';
import front from '@/assets/dress_front.webp';
import back from '@/assets/dress_back.webp';

const stats = [
  { value: '$9,200', label: 'raised in under 48 hours' },
  { value: '1.7M', label: 'views on the launch post' },
  { value: '1M', label: 'views on the dress reveal' },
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

const coverage = [
  { id: '2110745325942276475', client: 'POLYMARKET SINGAPORE', views: '40K', note: "who got invited to polymarket's first exclusive event" },
  { id: '2108788766920032712', client: 'DRESS REACTIONS', views: '33.1K', note: 'what people at TOKEN2049 said about the dress' },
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
            <p className="text-[11px] font-semibold uppercase tracking-[0.35em]">case study</p>
            <h2 className="font-display mt-4 text-5xl leading-[1.05] sm:text-7xl">
              I TURNED MY DRESS INTO A BILLBOARD
            </h2>
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-black/80 sm:text-base">
              I sold 13 ad spots on one dress, printed the logos on it and wore it to TOKEN2049 Singapore.
              Every spot sold out. I come from a non-tech background, so i taught myself how to build the
              auction website too, payments and all.
            </p>

            <dl className="mt-8 grid grid-cols-2 gap-4">
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse justify-end rounded-2xl bg-black p-5">
                  <dt className="mt-1 text-[11px] font-semibold uppercase tracking-widest text-neutral-400">{s.label}</dt>
                  <dd className="font-display text-3xl text-[#f5a3c7] sm:text-4xl">{s.value}</dd>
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

          <motion.div {...reveal} className="grid grid-cols-2 gap-4">
            <img
              src={front}
              alt="Vanshika at TOKEN2049 Singapore wearing the sponsored dress, front view with sponsor logos"
              loading="lazy"
              width={895}
              height={1342}
              className="w-full -rotate-1 rounded-2xl border-2 border-black"
            />
            <img
              src={back}
              alt="Back of the sponsored dress with more sponsor logos"
              loading="lazy"
              width={895}
              height={1342}
              className="mt-8 w-full rotate-1 rounded-2xl border-2 border-black"
            />
          </motion.div>
        </div>

        <motion.div {...reveal} className="mt-16">
          <h3 className="font-display text-2xl sm:text-3xl">DRESS SPONSORS</h3>
          <ul className="mt-5 flex flex-wrap gap-2.5">
            {sponsors.map((s) => (
              <li key={s.name}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block rounded-full border-2 border-black px-4 py-2 text-xs font-bold transition-colors hover:bg-black hover:text-white"
                >
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </motion.div>

        <div className="mt-16">
          <h3 className="font-display text-2xl sm:text-3xl">EVENT COVERAGE</h3>
          <div className="mt-5 grid items-start gap-8 md:grid-cols-2">
            {coverage.map((v) => (
              <div key={v.id} className="overflow-hidden rounded-2xl bg-neutral-950 p-3 text-white">
                <div className="px-2 pb-4 pt-1">
                  <div className="font-display text-xl tracking-wide">{v.client}</div>
                  <div className="mt-1 text-xs text-neutral-400">{v.note}</div>
                  <div className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-neutral-400">
                    <Eye size={13} className="text-[#f5a3c7]" /> {v.views} views
                  </div>
                </div>
                <VideoPlayer id={v.id} ratio="aspect-video" client={v.client} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
