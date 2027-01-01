import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, HeartHandshake, Play } from 'lucide-react';

const videos = [
  { id: '2033939146675556733', client: 'CAKE WALLET', views: '27.3K', engagement: '419', note: 'wallet promo', ratio: 'aspect-video', thumb: 'https://pbs.twimg.com/amplify_video_thumb/2033939037141311488/img/U-XKylWRvzN_Z_VQ.jpg' },
  { id: '2049729795521663236', client: 'FHENIX VAULT', views: '15.2K', engagement: '297', note: 'vibe coded using fhenix coFHE tech and claude', ratio: 'aspect-video', thumb: 'https://pbs.twimg.com/amplify_video_thumb/2049727811167100928/img/o1CG5wuDXy_uQAUc.jpg' },
  { id: '2077419536329154699', client: 'TANGEM RING', views: '11.4K', engagement: '211', note: 'hardware wallet', ratio: 'aspect-video', thumb: 'https://pbs.twimg.com/amplify_video_thumb/2077414535942787072/img/GkZXVKXJJhH6WOnn.jpg' },
  { id: '2075816718228918417', client: 'FHENIX UNBOXING', views: '10.5K', engagement: '240', note: 'merch unboxing video', ratio: 'aspect-video', thumb: 'https://pbs.twimg.com/amplify_video_thumb/2075782900579254272/img/zZmz2Igq5ph-N55T.jpg' },
  { id: '2073742340645421497', client: 'BASE APP', views: '9.6K', engagement: '228', note: 'how base is an all in one app', ratio: 'aspect-video', thumb: 'https://pbs.twimg.com/amplify_video_thumb/2073740738878406656/img/N51oZoJC6rbBaD5r.jpg' },
  { id: '2088145273705173120', client: 'FLAP.SH', views: '10.7K', engagement: '237', note: 'how memecoin pairing and dividend mechanics work on flap', ratio: 'aspect-video', thumb: 'https://pbs.twimg.com/amplify_video_thumb/2088140121019400193/img/v-ZDosb_WxZMt36g.jpg' },
  { id: '2026264585968439367', client: 'FLUTON', views: '8.7K', engagement: '201', note: 'brand promo', ratio: 'aspect-[9/16]', thumb: 'https://pbs.twimg.com/amplify_video_thumb/2026264044689412097/img/HPygeQPG5VH7mUJd.jpg' },
  { id: '2072946638734459047', client: 'BULLPEN', views: '85.5K', engagement: '448', note: 'how to get eligible for the $ANSEM airdrop', ratio: 'aspect-video', thumb: 'https://pbs.twimg.com/amplify_video_thumb/2072944947318439936/img/XZyOXKJQi1daSPH1.jpg' },
  { id: '1984248043999277164', client: 'POLYMARKET', views: '29.9K', engagement: '339', note: 'polymarket airdrop unboxing', ratio: 'aspect-[9/16]', thumb: 'https://pbs.twimg.com/media/G4l0gvNbwAAV0I9.jpg' },
];

// X's embed ignores autoplay, so it is loaded before the click. Our poster sits on
// top without catching clicks, which means the first click lands on X's own play button.
function VideoPlayer({ id, ratio, thumb, client }: { id: string; ratio: string; thumb: string; client: string }) {
  const box = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const [near, setNear] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [started, setStarted] = useState(false);
  const [thumbError, setThumbError] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        io.disconnect();
      },
      { rootMargin: '400px' },
    );
    io.observe(box.current!);
    return () => io.disconnect();
  }, []);

  // A click inside another site's iframe is only visible to us as focus moving into it.
  useEffect(() => {
    if (!loaded || started) return;
    const check = () => {
      if (document.activeElement === frame.current) setStarted(true);
    };
    const timer = window.setInterval(check, 150);
    return () => window.clearInterval(timer);
  }, [loaded, started]);

  const onLoad = () => {
    setLoaded(true);
    // Phones don't report that focus reliably, so show X's player straight away there.
    if (window.matchMedia('(pointer: coarse)').matches) setStarted(true);
  };

  return (
    <div ref={box} className={`group relative ${ratio} w-full overflow-hidden rounded-xl bg-neutral-900`}>
      {near && (
        <iframe
          ref={frame}
          src={`https://platform.twitter.com/embed/Video.html?id=${id}`}
          title={`${client} video`}
          onLoad={onLoad}
          className="absolute inset-0 h-full w-full border-0"
          allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      )}
      {!started && (
        <div
          aria-hidden
          onClick={() => setStarted(true)}
          className={`absolute inset-0 cursor-pointer ${loaded ? 'pointer-events-none' : ''}`}
        >
          {thumbError ? (
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-neutral-800 to-neutral-950">
              <span className="font-display text-2xl tracking-wide text-neutral-600">{client}</span>
            </div>
          ) : (
            <img
              src={thumb}
              alt=""
              loading="lazy"
              onError={() => setThumbError(true)}
              className="absolute inset-0 h-full w-full object-cover"
            />
          )}
          <div className="absolute inset-0 bg-black/25 transition-colors group-hover:bg-black/10" />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-black text-white shadow-[0_4px_0_rgba(245,163,199,0.9)] ring-2 ring-white/80 transition-transform group-hover:scale-110">
              <Play size={28} fill="currentColor" className="ml-1" />
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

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

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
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
