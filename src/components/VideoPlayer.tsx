import { useEffect, useRef, useState } from 'react';
import { X_URL } from '@/lib/links';

// X's official post embed: the video plays in place on the first click.
type Twttr = {
  ready: (cb: (t: Twttr) => void) => void;
  widgets: {
    createTweet: (id: string, el: HTMLElement, opts: Record<string, string | number | boolean>) => Promise<HTMLElement | undefined>;
  };
};

let twttr: Promise<Twttr> | undefined;
function loadTwttr() {
  twttr ??= new Promise<Twttr>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://platform.twitter.com/widgets.js';
    script.async = true;
    script.onload = () => (window as unknown as { twttr: Twttr }).twttr.ready(resolve);
    script.onerror = reject;
    document.head.appendChild(script);
  });
  return twttr;
}

export default function VideoPlayer({ id, ratio, thumb, client, videoOnly }: { id: string; ratio: string; thumb?: string; client: string; videoOnly?: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const slot = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<'loading' | 'ready' | 'failed'>('loading');
  const [thumbError, setThumbError] = useState(!thumb);

  useEffect(() => {
    const el = slot.current!;
    let live = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        loadTwttr()
          .then((t) => {
            if (!live) return undefined;
            el.replaceChildren();
            return t.widgets.createTweet(id, el, { theme: 'dark', conversation: 'none', dnt: true, align: 'center', ...(videoOnly && { mediaMaxWidth: 560 }) });
          })
          .then((tweet) => live && setState(tweet ? 'ready' : 'failed'))
          .catch(() => live && setState('failed'));
      },
      { rootMargin: '600px' },
    );
    io.observe(box.current!);
    return () => {
      live = false;
      io.disconnect();
    };
  }, [id, videoOnly]);

  const poster = (
    <>
      {thumbError ? (
        <span className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-neutral-800 to-neutral-950 font-display text-2xl tracking-wide text-neutral-600">
          {client}
        </span>
      ) : (
        <img
          src={thumb}
          alt={`${client} video thumbnail`}
          loading="lazy"
          onError={() => setThumbError(true)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
      <span className="absolute inset-0 flex items-center justify-center bg-black/50 text-xs font-bold tracking-widest text-white">
        {state === 'failed' ? 'WATCH ON X' : 'LOADING VIDEO'}
      </span>
    </>
  );
  const posterClass = `relative block ${ratio} w-full overflow-hidden rounded-xl bg-neutral-900`;

  return (
    <div ref={box}>
      {state === 'loading' && <div className={posterClass}>{poster}</div>}
      {state === 'failed' && (
        <a href={`${X_URL}/status/${id}`} target="_blank" rel="noreferrer" className={posterClass}>
          {poster}
        </a>
      )}
      <div ref={slot} className={state === 'ready' ? '[&>*]:!my-0' : 'h-0 overflow-hidden'} />
    </div>
  );
}
