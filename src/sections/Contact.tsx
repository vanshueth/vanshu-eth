import { motion } from 'framer-motion';
import { Twitter, ArrowUpRight, Mail, Send } from 'lucide-react';
import { EMAIL, TG_URL, X_URL } from '@/lib/links';

const services = ['sponsored tweets', 'unboxings', 'walkthroughs', 'event coverage', 'monthly packages'];

export default function Contact() {
  return (
    <section id="contact" className="border-t-2 border-black bg-pink-brand py-24">
      <motion.div
        initial={{ y: 40 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="mx-auto max-w-4xl px-6 text-center"
      >
        <p className="font-script text-5xl text-black sm:text-6xl">let&apos;s work together</p>
        <h2 className="font-display mt-4 text-5xl leading-[1.05] text-black sm:text-8xl">
          READY TO TAKE
          <br className="sm:hidden" /> OVER
          <br /> THE TIMELINE?
        </h2>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
          {services.map((s) => (
            <span
              key={s}
              className="inline-flex items-center justify-center rounded-full border-2 border-black px-5 py-2 text-[11px] font-bold tracking-widest text-black"
            >
              {s.toUpperCase()}
            </span>
          ))}
        </div>

        <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-black/70 sm:text-base">
          Plus an explainer series breaking your project down from basics to advanced, one video at a time.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href={X_URL}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-full bg-black px-8 py-4 text-xs font-bold tracking-widest text-white transition-transform hover:scale-105"
          >
            <Twitter size={15} /> DM ME ON X <ArrowUpRight size={14} />
          </a>
          <a
            href={TG_URL}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-full bg-black px-8 py-4 text-xs font-bold tracking-widest text-white transition-transform hover:scale-105"
          >
            <Send size={15} /> DM ON TG <ArrowUpRight size={14} />
          </a>
          <a
            href={`mailto:${EMAIL}?subject=${encodeURIComponent('Collab with Vanshika')}`}
            className="flex items-center gap-2 rounded-full bg-black px-8 py-4 text-xs font-bold tracking-widest text-white transition-transform hover:scale-105"
          >
            <Mail size={15} /> EMAIL ME <ArrowUpRight size={14} />
          </a>
        </div>
        <p className="mt-5 text-sm font-semibold text-black">
          <a href={`mailto:${EMAIL}`} className="underline underline-offset-4">{EMAIL}</a>
        </p>
      </motion.div>
    </section>
  );
}
