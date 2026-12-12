import { useState } from 'react';
import { Arrow } from '../../components/Icons.jsx';

// Day mode, one uninterrupted problem in the bundled Calcura web app.
const STEPS = [
  'Find the inner function in the integral of 2 cosine of 5t with respect to t. Set u equal to 5t.',
  'Find the differential. du equals 5 dt.',
  'Rewrite the integral as two fifths times the integral of cosine of u with respect to u.',
  'Integrate with respect to u to get two fifths times sine of u.',
  'Substitute back to get two fifths times sine of 5t, plus C.',
];

export function AppPreview() {
  const [index, setIndex] = useState(0);
  const step = index + 1;

  return (
    <figure className="example" aria-label="Guided example in Calcura">
      <div className="device" aria-live="polite" aria-atomic="true">
        <img
          src={`/practice/guided-${step}.webp`}
          width="780"
          height="1560"
          fetchPriority="high"
          alt={`Step ${step} of ${STEPS.length}. ${STEPS[index]}`}
        />
      </div>
      <figcaption className="example-controls">
        <button type="button" aria-label="Previous step" aria-disabled={index === 0} onClick={() => setIndex(Math.max(0, index - 1))}>
          <Arrow />
        </button>
        <span aria-hidden="true">Guided example <span>{step} / {STEPS.length}</span></span>
        <button type="button" aria-label="Next step" aria-disabled={step === STEPS.length} onClick={() => setIndex(Math.min(STEPS.length - 1, index + 1))}>
          <Arrow />
        </button>
      </figcaption>
    </figure>
  );
}
