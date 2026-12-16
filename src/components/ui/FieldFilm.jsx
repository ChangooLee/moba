import { useEffect, useRef, useState } from 'react';
import { useCopy } from '../../i18n';
import { Icon, source } from './primitives';
import pohang from '../../assets/pohang.mp4';
import habitat from '../../assets/habitat.mp4';

export default function FieldFilm({ illustration = false }) {
  const { news, about } = useCopy();
  const caption = illustration ? about.film : news.film;
  const player = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [available, setAvailable] = useState(true);
  useEffect(() => {
    const video = player.current;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    const change = () => {
      if (!visible || preference.matches || video.dataset.paused) {
        video.pause();
        return;
      }
      video.play().catch(() => {});
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      change();
    });
    observer.observe(video);
    preference.addEventListener('change', change);
    return () => {
      observer.disconnect();
      preference.removeEventListener('change', change);
    };
  }, []);
  const toggle = () => {
    const video = player.current;
    if (video.paused) {
      delete video.dataset.paused;
      video.play().catch(() => setAvailable(false));
    } else {
      video.dataset.paused = 'true';
      video.pause();
    }
  };
  return (
    <figure className={illustration ? 'film habitat' : 'film'}>
      <div>
        <video
          ref={player}
          muted
          loop
          playsInline
          preload="none"
          src={illustration ? habitat : pohang}
          poster={source(illustration ? 'habitat-poster' : 'letters')}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onError={() => setAvailable(false)}
          aria-label={caption}
        />
        {available && (
          <button
            type="button"
            onClick={toggle}
            aria-label={playing ? news.pause : news.play}
          >
            <Icon name={playing ? 'pause' : 'play'} />
          </button>
        )}
      </div>
      <figcaption className="frame">{caption}</figcaption>
    </figure>
  );
}
