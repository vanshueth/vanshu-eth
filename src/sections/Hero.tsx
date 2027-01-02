import { motion } from 'framer-motion';
import cutout from '@/assets/vanshika_cutout.webp';
import { X_URL } from '@/lib/links';
import photo from '@/assets/vanshika_photo.webp';

const stickers = [
  { text: 'growth', className: 'left-[2%] top-[30%] -rotate-6 sm:left-[8%]' },
  { text: 'video creator', className: 'right-[2%] top-[26%] rotate-3 sm:right-[9%]' },
  { text: 'marketing', className: 'left-[3%] top-[52%] rotate-3 sm:left-[5%]' },
  { text: 'social media', className: 'right-[3%] top-[44%] -rotate-3 sm:right-[12%]' },
];

function DuotonePanel({ className }: { className: string }) {
  return (
    <div className={`relative overflow-hidden bg-red-900 ${className}`}>
      <img
        src={photo}
        alt=""
        loading="lazy"
        className="h-full w-full object-cover object-top opacity-90 grayscale mix-blend-luminosity"
      />
      <div className="pointer-events-none absolute inset-0 bg-red-600/30 mix-blend-multiply" />
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-black pt-16">
      <div className="relative mx-auto flex min-h-[92vh] max-w-7xl items-center justify-center px-6">
        {/* red duotone background panels */}
        <div className="absolute inset-0 hidden grid-cols-3 gap-1 opacity-80 md:grid">
          <div className="relative"><DuotonePanel className="h-full w-full" /></div>
          <div className="relative"><DuotonePanel className="h-full w-full" /></div>
          <div className="relative"><DuotonePanel className="h-full w-full" /></div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40" />

        {/* giant name behind */}
        <motion.p
          aria-hidden
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="font-display pointer-events-none absolute inset-x-0 top-[9%] z-0 select-none sm:top-[33%] text-center leading-none text-[#f5a3c7]"
          style={{ fontSize: 'clamp(7.5rem, 17vw, 15rem)' }}
        >
          vanshu
        </motion.p>

        {/* cutout */}
        <motion.div
          initial={{ y: 60 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.9, delay: 0.35 }}
          className="relative z-10 mt-24"
        >
          {/* white sticker outline */}
          <img
            src={cutout}
            alt=""
            aria-hidden
            className="absolute inset-0 h-[62vh] w-auto origin-bottom scale-[1.04] object-contain object-bottom brightness-0 invert sm:h-[74vh]"
          />
          <img
            src={cutout}
            alt="Vanshika — crypto content creator"
            width={820}
            height={1649}
            fetchPriority="high"
            className="relative h-[62vh] w-auto object-contain object-bottom sm:h-[74vh]"
          />
        </motion.div>

        {/* stickers */}
        {stickers.map((s, i) => (
          <motion.span
            key={s.text}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.8 + i * 0.12 }}
            className={`absolute z-20 rounded-xl bg-white px-4 py-2 font-display text-sm tracking-wide text-red-800 shadow-[4px_4px_0_rgba(0,0,0,0.6)] sm:text-lg ${s.className}`}
          >
            {s.text}
          </motion.span>
        ))}

        {/* who + what + next step, readable without scrolling */}
        <div className="absolute inset-x-0 bottom-0 z-30 bg-gradient-to-t from-black via-black/85 to-transparent px-6 pb-8 pt-24 text-center text-white">
          <h1 className="font-display text-3xl leading-tight sm:text-4xl">
            Vanshika, crypto video creator for web3 brands
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-neutral-200 sm:text-base">
            I write, shoot and edit videos and tweets that get your project real visibility. 11 brand
            videos, 225K+ views.
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <a
              href={X_URL}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-pink-brand px-6 py-3 text-xs font-bold tracking-widest text-black transition-transform hover:scale-105"
            >
              DM ME ON X
            </a>
            <a
              href="#videos"
              className="rounded-full border-2 border-white px-6 py-3 text-xs font-bold tracking-widest text-white transition-transform hover:scale-105"
            >
              WATCH MY VIDEOS
            </a>
          </div>
        </div>
      </div>

      {/* marquee strip */}
      <div className="overflow-hidden border-y-2 border-black bg-pink-brand py-3">
        <div className="flex w-full items-center justify-center">
          <span className="whitespace-nowrap font-display text-lg tracking-wide text-black">
            Your brand needs to tell a story &amp; i can make it happen
          </span>
        </div>
      </div>
    </section>
  );
}
