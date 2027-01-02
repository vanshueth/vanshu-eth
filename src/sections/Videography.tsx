import { motion } from 'framer-motion';
import { Eye, HeartHandshake } from 'lucide-react';
import VideoPlayer from '@/components/VideoPlayer';

const videos: { id: string; client: string; views: string; engagement: string; note: string; ratio: string; thumb?: string }[] = [
  { id: '2033939146675556733', client: 'CAKE WALLET', views: '27.6K', engagement: '414', note: 'wallet promo', ratio: 'aspect-video', thumb: 'https://pbs.twimg.com/amplify_video_thumb/2033939037141311488/img/U-XKylWRvzN_Z_VQ.jpg' },
  { id: '2049729795521663236', client: 'FHENIX VAULT', views: '15.6K', engagement: '289', note: 'vibe coded using fhenix coFHE tech and claude', ratio: 'aspect-video', thumb: 'https://pbs.twimg.com/amplify_video_thumb/2049727811167100928/img/o1CG5wuDXy_uQAUc.jpg' },
  { id: '2077419536329154699', client: 'TANGEM RING', views: '12.6K', engagement: '205', note: 'hardware wallet', ratio: 'aspect-video', thumb: 'https://pbs.twimg.com/amplify_video_thumb/2077414535942787072/img/GkZXVKXJJhH6WOnn.jpg' },
  { id: '2075816718228918417', client: 'FHENIX UNBOXING', views: '11.4K', engagement: '239', note: 'merch unboxing video', ratio: 'aspect-video', thumb: 'https://pbs.twimg.com/amplify_video_thumb/2075782900579254272/img/zZmz2Igq5ph-N55T.jpg' },
  { id: '2073742340645421497', client: 'BASE APP', views: '10.4K', engagement: '227', note: 'how base is an all in one app', ratio: 'aspect-video', thumb: 'https://pbs.twimg.com/amplify_video_thumb/2073740738878406656/img/N51oZoJC6rbBaD5r.jpg' },
  { id: '2088145273705173120', client: 'FLAP.SH', views: '13.1K', engagement: '261', note: 'how memecoin pairing and dividend mechanics work on flap', ratio: 'aspect-video', thumb: 'https://pbs.twimg.com/amplify_video_thumb/2088140121019400193/img/v-ZDosb_WxZMt36g.jpg' },
  { id: '2026264585968439367', client: 'FLUTON', views: '8,950', engagement: '200', note: 'brand promo', ratio: 'aspect-[9/16]', thumb: 'https://pbs.twimg.com/amplify_video_thumb/2026264044689412097/img/HPygeQPG5VH7mUJd.jpg' },
  { id: '2072946638734459047', client: 'BULLPEN', views: '86.6K', engagement: '443', note: 'how to get eligible for the $ANSEM airdrop', ratio: 'aspect-video', thumb: 'https://pbs.twimg.com/amplify_video_thumb/2072944947318439936/img/XZyOXKJQi1daSPH1.jpg' },
  { id: '1984248043999277164', client: 'POLYMARKET', views: '30K', engagement: '337', note: 'polymarket airdrop unboxing', ratio: 'aspect-[9/16]', thumb: 'https://pbs.twimg.com/media/G4l0gvNbwAAV0I9.jpg' },
  { id: '2133467158395162830', client: 'REROLL', views: '4,678', engagement: '99', note: 'trying the new HyperEVM packs', ratio: 'aspect-video' },
  { id: '2130673560880558362', client: 'AMICAL', views: '4,067', engagement: '56', note: 'typing vs talking, side by side', ratio: 'aspect-video' },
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
            Videos I made for projects I worked with. Press play and watch them right here.
          </p>
        </motion.div>

        <div className="grid items-start gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {videos.map((v, i) => (
            <motion.div
              key={v.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.12 }}
              className="overflow-hidden rounded-2xl border border-white/10 bg-neutral-950 p-3"
            >
              <div className="px-2 pb-4 pt-1">
                <div className="font-display text-xl tracking-wide text-white">{v.client}</div>
                <div className="mt-1 text-xs text-neutral-500">{v.note}</div>
                <div className="mt-3 flex items-center gap-5 text-xs font-semibold text-neutral-400">
                  <span className="flex items-center gap-1.5">
                    <Eye size={13} className="text-[#f5a3c7]" /> {v.views} views
                  </span>
                  <span className="flex items-center gap-1.5">
                    <HeartHandshake size={13} className="text-[#f5a3c7]" /> {v.engagement} engagement
                  </span>
                </div>
              </div>
              <VideoPlayer id={v.id} ratio={v.ratio} thumb={v.thumb} client={v.client} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
