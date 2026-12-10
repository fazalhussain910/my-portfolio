import { useEffect, useRef, useState } from "react";
import { canHover, prefersReducedMotion } from "../lib/motion";

/**
 * Short muted preview of a live site.
 * Desktop: loads lazily and plays only while on screen.
 * Touch / reduced motion: poster with a play button, nothing downloads until tapped.
 */
export default function PreviewVideo({ video, title }) {
  const ref = useRef(null);
  const [auto] = useState(() => canHover() && !prefersReducedMotion());
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!auto || !el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [auto]);

  const start = () => {
    setStarted(true);
    ref.current?.play().catch(() => {});
  };

  return (
    <figure className="pvideo">
      <video
        ref={ref}
        className="pvideo__el"
        poster={video.poster}
        width="960"
        height="600"
        muted
        loop
        playsInline
        preload="none"
        controls={!auto && started}
        aria-label={`Muted preview of the ${title} website`}
      >
        <source src={video.webm} type="video/webm" />
        <source src={video.mp4} type="video/mp4" />
      </video>
      {!auto && !started && (
        <button type="button" className="pvideo__play" onClick={start}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M8 5.5v13l10.5-6.5z" />
          </svg>
          <span className="sr-only">Play the {title} preview</span>
        </button>
      )}
    </figure>
  );
}
