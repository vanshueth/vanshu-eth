import { motion } from 'framer-motion';
import { Clapperboard, Eye, HeartHandshake, ArrowUpRight } from 'lucide-react';
import { X_URL } from '@/lib/links';
import senpi from '@/assets/brands/senpi.webp';
import truenorth from '@/assets/brands/truenorth.webp';
import okara from '@/assets/brands/okara.webp';

const posts = [
  { client: 'Senpi', logo: senpi, note: 'AI quant that scores any Hyperliquid wallet', url: `${X_URL}/status/2103028576786227270` },
  { client: 'TrueNorth', logo: truenorth, note: 'Lighter trading launch and $50K $LIT competition', url: `${X_URL}/status/2108016953113936042` },
  { client: 'Okara', logo: okara, note: 'Okara MCP launch', url: `${X_URL}/status/2122354226831708632` },
];

const totals = [
  { icon: Clapperboard, value: '12', label: 'featured videos' },
  { icon: Eye, value: '265K+', label: 'total views generated' },
  { icon: HeartHandshake, value: '3K+', label: 'total engagement' },
];

export default function CaseStudy() {
  return (
    <section id="case" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 flex flex-wrap items-end justify-between gap-4"
        >
          <div>
            <h2 className="font-display text-5xl text-[#f5a3c7] sm:text-7xl">PROOF OF WORK</h2>
            <p className="mt-3 max-w-lg text-sm text-neutral-600 sm:text-base">
              Every video is written, shot and edited by me.
            </p>
          </div>
        </motion.div>

        {/* totals */}
        <div className="grid gap-6 md:grid-cols-3">
          {totals.map((t, i) => (
            <motion.div
              key={t.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="rounded-2xl border-2 border-black bg-black p-8 text-center transition-all hover:-translate-y-1 hover:shadow-[8px_8px_0_#f5a3c7]"
            >
              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-pink-brand text-black">
                <t.icon size={24} />
              </div>
              <div className="font-display text-5xl text-[#f5a3c7]">{t.value}</div>
              <div className="mt-2 text-[11px] font-semibold uppercase tracking-widest text-neutral-500">
                {t.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* sponsored posts */}
        <h3 className="font-display mt-16 text-3xl text-black sm:text-4xl">SPONSORED POSTS</h3>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {posts.map((p) => (
            <a
              key={p.client}
              href={p.url}
              target="_blank"
              rel="noreferrer"
              className="flex items-start gap-4 rounded-2xl border-2 border-black p-5 transition-all hover:-translate-y-1 hover:shadow-[8px_8px_0_#f5a3c7]"
            >
              <img src={p.logo} alt={`${p.client} logo`} loading="lazy" width={44} height={44} className="h-11 w-11 shrink-0 rounded-full border border-black/10 object-cover" />
              <div>
                <div className="font-display text-xl tracking-wide">{p.client}</div>
                <div className="mt-0.5 text-xs text-neutral-500">{p.note}</div>
              </div>
            </a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-8 text-center"
        >
          <a
            href={X_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-black px-6 py-3 text-xs font-bold tracking-widest text-white transition-transform hover:scale-105"
          >
            SEE THEM ON X <ArrowUpRight size={14} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
