import { useEffect, useRef, useState } from 'react';

// Day mode, one uninterrupted problem in the bundled Calcura web app.
const STEPS = [
  'Find the inner function in the integral of 2 cosine of 5t with respect to t. Set u equal to 5t.',
  'Find the differential. du equals 5 dt.',
  'Rewrite the integral as two fifths times the integral of cosine of u with respect to u.',
  'Integrate with respect to u to get two fifths times sine of u.',
  'Substitute back to get two fifths times sine of 5t, plus C.',
];

const READING_TIME = 3700;

export function AppPreview() {
  const example = useRef(null);
  const image = useRef(null);
  const incoming = useRef(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [inView, setInView] = useState(false);
  const [pending, setPending] = useState(null);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pause = () => {
      setPlaying(false);
      setPending(null);
    };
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
    if (!playing || !inView || pending !== null) return;
    // Give each step its full reading time, even on a slow connection.
    const img = image.current;
    let timer;
    const start = () => {
      timer = window.setTimeout(() => setPending((index + 1) % STEPS.length), READING_TIME);
    };
    if (img.complete && img.naturalWidth) start();
    else img.addEventListener('load', start, { once: true });
    return () => {
      window.clearTimeout(timer);
      img.removeEventListener('load', start);
    };
  }, [index, playing, inView, pending]);

  useEffect(() => {
    if (pending === null || (playing && !inView)) return;
    // Decode the actual next screen, then fade it over an opaque current
    // screen. Its key keeps the same decoded node in place after the fade.
    const img = incoming.current;
    let cancelled = false;
    let fade;
    const show = () => {
      if (cancelled) return;
      setIndex(pending);
      setPending(null);
    };
    img.decode().then(() => {
      if (cancelled) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return show();
      fade = img.animate({ opacity: [0, 1] }, {
        duration: 300, easing: 'ease-in-out', fill: 'forwards',
      });
      fade.onfinish = show;
    }, () => {
      if (!cancelled) setPending(null);
    });
    return () => {
      cancelled = true;
      fade?.cancel();
    };
  }, [index, pending, playing, inView]);

  function select(next) {
    setPlaying(false);
    setPending(next === index ? null : next);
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
      onFocus={event => {
        if (event.target.matches(':focus-visible') && playing) select(index);
      }}
    >
      <div className="device" aria-live={playing ? 'off' : 'polite'} aria-atomic="true">
        {[index, pending].map(i => i !== null && (
          <img
            key={i}
            ref={i === index ? image : incoming}
            src={`/practice/guided-${i + 1}.webp`}
            width="780"
            height="1560"
            fetchPriority={i === 0 && i === index ? 'high' : 'auto'}
            aria-hidden={i !== index || undefined}
            alt={i === index ? `Step ${i + 1} of ${STEPS.length}. ${STEPS[i]}` : ''}
          />
        ))}
      </div>
      <figcaption className="example-controls">
        <span className="sr-only" id="guided-help">
          {playing ? 'Choose any dot, including the current step, to stop autoplay.' : 'Autoplay off. Choose a step to view it.'}
        </span>
        <div className="example-steps">
          {STEPS.map((description, i) => (
            <button
              key={description}
              type="button"
              aria-label={`Show step ${i + 1} of ${STEPS.length}`}
              aria-describedby="guided-help"
              title={playing ? (i === index ? 'Stop autoplay' : `Show step ${i + 1} and stop autoplay`) : `Show step ${i + 1}`}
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
