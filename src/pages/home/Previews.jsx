import { useEffect, useRef, useState } from 'react';

// Day mode, one uninterrupted problem in the bundled Calcura web app.
const STEPS = [
  'Find the inner function in the integral of 2 cosine of 5t with respect to t. Set u equal to 5t.',
  'Find the differential. du equals 5 dt.',
  'Rewrite the integral as two fifths times the integral of cosine of u with respect to u.',
  'Integrate with respect to u to get two fifths times sine of u.',
  'Substitute back to get two fifths times sine of 5t, plus C.',
];

const READING_TIME = 6500;

export function AppPreview() {
  const example = useRef(null);
  const image = useRef(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [inView, setInView] = useState(false);
  const [held, setHeld] = useState(false);
  const step = index + 1;

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pause = () => setPlaying(false);
    setPlaying(!motion.matches);
    motion.addEventListener('change', pause);

    let visible = false;
    const update = () => setInView(visible && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= 0.3;
      update();
    }, { threshold: 0.3 });
    observer.observe(example.current);
    document.addEventListener('visibilitychange', update);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', update);
      motion.removeEventListener('change', pause);
    };
  }, []);

  useEffect(() => {
    if (!playing || !inView || held) return;
    // Give each step its full reading time, even on a slow connection.
    const img = image.current;
    let timer;
    const start = () => {
      timer = window.setTimeout(() => setIndex((index + 1) % STEPS.length), READING_TIME);
    };
    if (img.complete && img.naturalWidth) start();
    else img.addEventListener('load', start, { once: true });
    return () => {
      window.clearTimeout(timer);
      img.removeEventListener('load', start);
    };
  }, [index, playing, inView, held]);

  function select(next) {
    setPlaying(false);
    setIndex(next);
  }

  function navigate(event, current) {
    const last = STEPS.length - 1;
    const target = {
      ArrowLeft: current === 0 ? last : current - 1,
      ArrowRight: current === last ? 0 : current + 1,
      Home: 0,
      End: last,
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    select(target);
    event.currentTarget.parentElement.children[target].focus();
  }

  return (
    <figure
      className="example"
      aria-label="Guided example in Calcura"
      ref={example}
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onPointerCancel={() => setHeld(false)}
      onFocus={event => {
        if (event.target.matches(':focus-visible')) setPlaying(false);
      }}
    >
      <div className="device" aria-live={playing ? 'off' : 'polite'} aria-atomic="true">
        <img
          ref={image}
          src={`/practice/guided-${step}.webp`}
          width="780"
          height="1560"
          fetchPriority={index === 0 ? 'high' : 'auto'}
          alt={`Step ${step} of ${STEPS.length}. ${STEPS[index]}`}
        />
      </div>
      <figcaption className="example-controls">
        <button
          type="button"
          aria-label={playing ? 'Pause Guided example' : 'Play Guided example'}
          onClick={() => {
            setHeld(false);
            setPlaying(!playing);
          }}
        >
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
            {playing ? <path d="M3 2h3.5v12H3zM9.5 2H13v12H9.5z" /> : <path d="M4 1.5 14 8 4 14.5z" />}
          </svg>
        </button>
        <div className="example-steps">
          {STEPS.map((description, i) => (
            <button
              key={description}
              type="button"
              aria-label={`Show step ${i + 1} of ${STEPS.length}`}
              aria-current={index === i ? 'step' : undefined}
              onClick={() => select(i)}
              onKeyDown={event => navigate(event, i)}
            />
          ))}
        </div>
      </figcaption>
    </figure>
  );
}
