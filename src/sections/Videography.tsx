import { motion } from 'framer-motion';
import { ArrowUpRight, Eye } from 'lucide-react';
import VideoPlayer from '@/components/VideoPlayer';
import { X_URL } from '@/lib/links';

const videos: { id: string; client: string; views?: string; note: string; ratio: string; thumb?: string }[] = [
  { id: '2072946638734459047', client: 'BULLPEN', views: '86.6K', note: 'how to get eligible for the $ANSEM airdrop', ratio: 'aspect-video', thumb: 'https://pbs.twimg.com/amplify_video_thumb/2072944947318439936/img/XZyOXKJQi1daSPH1.jpg' },
  { id: '2110745325942276475', client: 'POLYMARKET SINGAPORE', views: '40K', note: 'event coverage', ratio: 'aspect-video' },
  { id: '1984248043999277164', client: 'POLYMARKET', views: '30K', note: 'polymarket airdrop unboxing', ratio: 'aspect-[9/16]', thumb: 'https://pbs.twimg.com/media/G4l0gvNbwAAV0I9.jpg' },
  { id: '2033939146675556733', client: 'CAKE WALLET', views: '27.6K', note: 'wallet promo', ratio: 'aspect-video', thumb: 'https://pbs.twimg.com/amplify_video_thumb/2033939037141311488/img/U-XKylWRvzN_Z_VQ.jpg' },
  { id: '2049729795521663236', client: 'FHENIX VAULT', views: '15.6K', note: 'vibe coded using fhenix coFHE tech and claude', ratio: 'aspect-video', thumb: 'https://pbs.twimg.com/amplify_video_thumb/2049727811167100928/img/o1CG5wuDXy_uQAUc.jpg' },
  { id: '2088145273705173120', client: 'FLAP.SH', views: '13.1K', note: 'how memecoin pairing and dividend mechanics work on flap', ratio: 'aspect-video', thumb: 'https://pbs.twimg.com/amplify_video_thumb/2088140121019400193/img/v-ZDosb_WxZMt36g.jpg' },
  { id: '2077419536329154699', client: 'TANGEM RING', views: '12.6K', note: 'hardware wallet', ratio: 'aspect-video', thumb: 'https://pbs.twimg.com/amplify_video_thumb/2077414535942787072/img/GkZXVKXJJhH6WOnn.jpg' },
  { id: '2075816718228918417', client: 'FHENIX UNBOXING', views: '11.4K', note: 'merch unboxing video', ratio: 'aspect-video', thumb: 'https://pbs.twimg.com/amplify_video_thumb/2075782900579254272/img/zZmz2Igq5ph-N55T.jpg' },
  { id: '2073742340645421497', client: 'BASE APP', views: '10.4K', note: 'how base is an all in one app', ratio: 'aspect-video', thumb: 'https://pbs.twimg.com/amplify_video_thumb/2073740738878406656/img/N51oZoJC6rbBaD5r.jpg' },
  { id: '2026264585968439367', client: 'FLUTON', note: 'brand promo', ratio: 'aspect-[9/16]', thumb: 'https://pbs.twimg.com/amplify_video_thumb/2026264044689412097/img/HPygeQPG5VH7mUJd.jpg' },
  { id: '2133467158395162830', client: 'REROLL', note: 'trying the new HyperEVM packs', ratio: 'aspect-video' },
  { id: '2130673560880558362', client: 'AMICAL', note: 'typing vs talking, side by side', ratio: 'aspect-video' },
];

export default function Videography() {
  return (
    <section id="videos" className="bg-black py-24 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <h2 className="font-display text-5xl text-[#f5a3c7] sm:text-7xl">VIDEO CONTENT</h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-neutral-400">
            Press play and watch them right here.
          </p>
        </motion.div>

        {/* three stacked columns on desktop so tall videos leave no gaps; original order on phones */}
        <div className="grid items-start gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((col) => (
            <div key={col} className="contents lg:flex lg:min-w-0 lg:flex-col lg:gap-8">
              {videos.map((v, i) => i % 3 === col && (
            <motion.div
              key={v.id}
              style={{ order: i }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.12 }}
              className="min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-neutral-950 p-3"
            >
              <div className="px-2 pb-4 pt-1">
                <div className="font-display text-xl tracking-wide text-white">{v.client}</div>
                <div className="mt-1 text-xs text-neutral-500">{v.note}</div>
                <div className="mt-3 flex items-center justify-between gap-3 text-xs font-semibold text-neutral-400">
                  {v.views && (
                    <span className="flex items-center gap-1.5">
                      <Eye size={13} className="text-[#f5a3c7]" /> {v.views} views
                    </span>
                  )}
                  <a
                    href={`${X_URL}/status/${v.id}`}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Watch ${v.client} on X`}
                    className="flex items-center gap-1 text-[#f5a3c7] hover:underline"
                  >
                    Watch on X <ArrowUpRight size={13} />
                  </a>
                </div>
              </div>
              <div className="overflow-hidden rounded-xl">
                <VideoPlayer id={v.id} ratio={v.ratio} thumb={v.thumb} client={v.client} />
              </div>
            </motion.div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
