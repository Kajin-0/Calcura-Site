import { useEffect, useRef, useState } from 'react';
import ClassroomScreenshot from '../components/ClassroomScreenshot.jsx';
import DownloadChooser from '../components/DownloadChooser.jsx';
import { Arrow, BookIcon, GraphIcon, ProgressIcon, StepsIcon } from '../components/Icons.jsx';
import PageShell from '../components/PageShell.jsx';
import { TEACHER_SIGN_IN_URL, WEB_APP_URL } from '../site/links.js';
import { GraphPreview, GuidedPreview, ProgressPreview, ReferencePreview } from './home/AppScreens.jsx';
import { AppPreview } from './home/Previews.jsx';

const FEATURES = [
  {
    id: 'graphing',
    title: 'Graphs',
    body: 'Pan and zoom the graph in Free Play to see how the function behaves.',
    Icon: GraphIcon,
    Preview: GraphPreview,
  },
  {
    id: 'guided',
    title: 'Guided',
    body: 'Choose a level. Work through the integral one step at a time with hints along the way.',
    Icon: StepsIcon,
    Preview: GuidedPreview,
  },
  {
    id: 'reference',
    title: 'Reference',
    body: 'Look up an identity or check the unit circle without leaving your problem.',
    Icon: BookIcon,
    Preview: ReferencePreview,
  },
  {
    id: 'progress',
    title: 'Progress',
    body: 'See how often you practice and what you solve on the first try. Personal practice stays private from teachers.',
    Icon: ProgressIcon,
    Preview: ProgressPreview,
  },
];

function FeatureTour() {
  return (
    <section className="section features" id="features" aria-labelledby="features-title">
      <div className="shell tour">
        <div className="tour-copy">
          <h2 id="features-title">Inside Calcura</h2>
          <div className="tour-list" role="group" aria-label="App previews">
            {FEATURES.map(({ id, title, Icon, body, Preview }, index) => (
              <div className="tour-item" key={id}>
                <input
                  className="sr-only"
                  type="radio"
                  name="preview"
                  id={`preview-${id}`}
                  defaultChecked={index === 0}
                  aria-describedby={`description-${id}`}
                />
                <label htmlFor={`preview-${id}`}><Icon />{title}<Arrow /></label>
                <div className="tour-example">
                  <p id={`description-${id}`}>{body}</p>
                  <div className="feature-stage"><Preview /></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// Browsers can request even lazy images several screens ahead. Wait until
// the promotion is approaching and keep a full picture for script-free visits.
function TeacherScreenshot() {
  const frame = useRef(null);
  const [nearby, setNearby] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      setNearby(true);
    }, { rootMargin: '800px 0px' });
    observer.observe(frame.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="promo-shot" ref={frame}>
      {nearby ? <ClassroomScreenshot lazy /> : <noscript><ClassroomScreenshot lazy /></noscript>}
    </div>
  );
}

export default function HomePage() {
  return (
    <PageShell active="home" pageClass="page-home">
      <section className="hero" aria-labelledby="hero-title">
        <div className="shell hero-inner">
          <div className="hero-copy">
            <h1 id="hero-title">Practice integrals.<br /><em>Step by step.</em></h1>
            <p className="hero-lead">
              Calcura is a free calculus app. Get hints and feedback in Guided, or solve on your own in Free Play.
            </p>
            <div className="hero-actions">
              <a className="button" href={WEB_APP_URL}>Start practicing <Arrow /></a>
              <a className="text-link" href="/classroom/">Explore Calcura Classroom <Arrow /></a>
            </div>
          </div>
          <AppPreview />
        </div>
      </section>

      <FeatureTour />

      <section className="classroom-promo" aria-labelledby="classroom-promo-title">
        <div className="shell promo-inner">
          <div className="promo-copy">
            <p className="eyebrow">For teachers and tutors</p>
            <h2 id="classroom-promo-title">Calcura Classroom</h2>
            <p>Assign practice and see how your students are doing. Start with a free teacher account.</p>
            <div className="promo-actions">
              <a className="button button-white" href={TEACHER_SIGN_IN_URL}>Teacher access</a>
              <a className="button button-ghost-light" href="/classroom/">Explore Classroom</a>
            </div>
          </div>
          <TeacherScreenshot />
        </div>
      </section>

      <section className="section free-section" id="free" aria-labelledby="free-title">
        <div className="shell">
          <h2 id="free-title">Free for students.</h2>
          <p>Practice on your phone, tablet or computer, even offline. Sign in with your email. No class or subscription required.</p>
          <div className="download-actions" id="download">
            <a className="button" href={WEB_APP_URL}>Open Calcura <Arrow /></a>
            <DownloadChooser align="end" />
          </div>
        </div>
      </section>
    </PageShell>
  );
}
