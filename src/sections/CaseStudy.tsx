import { motion } from 'framer-motion';
import { Clapperboard, Eye, HeartHandshake, ArrowUpRight } from 'lucide-react';
import { X_URL } from '@/lib/links';
import cakeWallet from '@/assets/brands/cake-wallet.webp';
import fhenix from '@/assets/brands/fhenix.webp';
import tangem from '@/assets/brands/tangem.webp';
import base from '@/assets/brands/base.webp';
import fluton from '@/assets/brands/fluton.webp';
import polymarket from '@/assets/brands/polymarket.webp';
import flap from '@/assets/brands/flapdotsh.webp';
import bullpen from '@/assets/brands/bullpen.webp';
import reroll from '@/assets/brands/reroll.webp';
import amical from '@/assets/brands/amical.webp';
import senpi from '@/assets/brands/senpi.webp';
import truenorth from '@/assets/brands/truenorth.webp';
import okara from '@/assets/brands/okara.webp';
import epochal from '@/assets/brands/epochal.webp';
import tinyQuant from '@/assets/brands/tiny-quant.webp';

const videos = [
  { id: '2033939146675556733', client: 'Cake Wallet', logo: cakeWallet, note: 'wallet promo', views: '27.6K', engagement: '414' },
  { id: '2049729795521663236', client: 'Fhenix Vault', logo: fhenix, note: 'vibe coded using fhenix coFHE tech and claude', views: '15.6K', engagement: '289' },
  { id: '2077419536329154699', client: 'Tangem Ring', logo: tangem, note: 'hardware wallet', views: '12.6K', engagement: '205' },
  { id: '2075816718228918417', client: 'Fhenix Unboxing', logo: fhenix, note: 'merch unboxing video', views: '11.4K', engagement: '239' },
  { id: '2073742340645421497', client: 'Base App', logo: base, note: 'how base is an all in one app', views: '10.4K', engagement: '227' },
  { id: '2088145273705173120', client: 'Flap.sh', logo: flap, note: 'how memecoin pairing and dividend mechanics work on flap', views: '13.1K', engagement: '261' },
  { id: '2026264585968439367', client: 'Fluton', logo: fluton, note: 'brand promo', views: '8,950', engagement: '200' },
  { id: '2072946638734459047', client: 'Bullpen', logo: bullpen, note: 'how to get eligible for the $ANSEM airdrop', views: '86.6K', engagement: '443' },
  { id: '1984248043999277164', client: 'Polymarket', logo: polymarket, note: 'polymarket airdrop unboxing', views: '30K', engagement: '337' },
  { id: '2110745325942276475', client: 'Polymarket Singapore', logo: polymarket, note: 'event coverage', views: '40K', engagement: '306' },
  { id: '2133467158395162830', client: 'Reroll', logo: reroll, note: 'trying the new HyperEVM packs', views: '4,678', engagement: '99' },
];

const posts = [
  { client: 'Tiny Quant', logo: tinyQuant, note: 'the AI that trained its own model', views: '11.2K', url: `${X_URL}/status/2127849522407899344` },
  { client: 'Epochal', logo: epochal, note: 'live search for AI agents', views: '9,649', url: `${X_URL}/status/2128837087466238210` },
  { client: 'Senpi', logo: senpi, note: 'AI quant that scores any Hyperliquid wallet', views: '7,435', url: `${X_URL}/status/2103028576786227270` },
  { client: 'TrueNorth', logo: truenorth, note: 'Lighter trading launch and $50K $LIT competition', views: '6,962', url: `${X_URL}/status/2108016953113936042` },
  { client: 'Okara', logo: okara, note: 'Okara MCP launch', views: '4,150', url: `${X_URL}/status/2122354226831708632` },
  { client: 'Amical', logo: amical, note: 'typing vs talking, side by side', views: '4,067', url: `${X_URL}/status/2130673560880558362` },
];

const totals = [
  { icon: Clapperboard, value: '11', label: 'featured videos' },
  { icon: Eye, value: '260K+', label: 'total views generated' },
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
              Here is what i pulled in for the brands behind them.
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
              <div className="mt-2 text-[0.6875rem] font-semibold uppercase tracking-widest text-neutral-500">
                {t.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* per-video breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-10 overflow-hidden rounded-2xl border-2 border-black"
        >
          {videos.map((v, i) => (
            <a
              key={v.client}
              href={`${X_URL}/status/${v.id}`}
              target="_blank"
              rel="noreferrer"
              className={`flex flex-wrap items-center justify-between gap-3 px-6 py-5 transition-colors hover:bg-[#fdf0f6] ${
                i !== videos.length - 1 ? 'border-b border-black/10' : ''
              }`}
            >
              <div className="flex items-center gap-4">
                <img
                  src={v.logo}
                  alt={`${v.client} logo`}
                  loading="lazy"
                  width={44}
                  height={44}
                  className="h-11 w-11 rounded-full border border-black/10 object-cover"
                />
                <div>
                  <div className="font-display text-xl tracking-wide">{v.client}</div>
                  <div className="text-xs text-neutral-500">{v.note}</div>
                </div>
              </div>
              <div className="flex items-center gap-6 text-xs font-semibold text-neutral-600">
                <span className="flex items-center gap-1.5">
                  <Eye size={14} className="text-[#f5a3c7]" /> {v.views} views
                </span>
                <span className="flex items-center gap-1.5">
                  <HeartHandshake size={14} className="text-[#f5a3c7]" /> {v.engagement} engagement
                </span>
              </div>
            </a>
          ))}
        </motion.div>

        {/* sponsored posts */}
        <h3 className="font-display mt-16 text-3xl text-black sm:text-4xl">SPONSORED POSTS</h3>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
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
                <div className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-neutral-600">
                  <Eye size={14} className="text-[#f5a3c7]" /> {p.views} views
                </div>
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
