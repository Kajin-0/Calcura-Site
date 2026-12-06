import {
  Arrow,
  ChartIcon,
  ClipboardIcon,
  Check,
  PlusIcon,
  SlidersIcon,
  UsersIcon,
} from '../components/Icons.jsx';
import PageShell from '../components/PageShell.jsx';
import { PRO_BILLING_URL, TEACHER_SIGN_IN_URL, TEACHER_SIGN_UP_URL, WEB_APP_URL } from '../site/links.js';

const FLOW_STEPS = [
  {
    title: 'Create a class',
    body: 'Create your free teacher account, open your workspace, create a class, and share its join code.',
  },
  {
    title: 'Students join with a code',
    body: 'Students sign in to Calcura, open Classroom assignments, and enter your class code.',
  },
  {
    title: 'Assign practice. See progress.',
    body: 'Publish an assignment. Students work in Calcura, and recorded results appear in your dashboard and assignment analytics.',
  },
];

function WorkspaceIllustration() {
  return (
    <figure className="workspace-authentic">
      <a href="/classroom-demonstration.png" aria-label="Open the full-size Teacher Free dashboard screenshot">
        <img src="/classroom-demonstration.png" width="1200" height="750" alt="Actual Teacher Free dashboard with a demonstration class, a published mixed assignment and recorded completion." fetchPriority="high" />
      </a>
      <figcaption>Actual Teacher Free workspace · synthetic demonstration coursework. Open the image for a closer view.</figcaption>
    </figure>
  );
}

export default function ClassroomPage() {
  return (
    <PageShell active="classroom" pageClass="page-classroom">
      <section className="page-hero" aria-labelledby="classroom-title">
        <div className="shell page-hero-inner">
          <div className="page-hero-copy">
            <div className="classroom-overline">
              <span className="eyebrow">Calcura Classroom</span>
            </div>
            <h1 id="classroom-title">Calcura Classroom</h1>
            <p className="classroom-hero-lead">Your classes. Their practice. A clearer view.</p>
            <p className="page-hero-text">
              Assign interactive calculus practice and review recorded mathematical performance.
              Students work in the free Calcura app; you manage the teaching workflow here.
            </p>
            <div className="page-hero-actions">
              <a className="button" href={TEACHER_SIGN_UP_URL}>Create free teacher account <Arrow /></a>
              <a className="button button-secondary" href={TEACHER_SIGN_IN_URL}>Teacher sign in</a>
            </div>
            <p className="classroom-account-note">
              Teacher Free costs $0. No credit card required. Create your account with your email and a six-digit code.
            </p>
            <a className="text-link" href={WEB_APP_URL}>Here to practice? Open the free student app <Arrow /></a>
          </div>
          <WorkspaceIllustration />
        </div>
      </section>

      <section className="section classroom-flow" aria-labelledby="classroom-flow-title">
        <div className="shell">
          <div className="section-heading">
            <div className="eyebrow">How it works</div>
            <h2 id="classroom-flow-title">From class setup to student progress.</h2>
            <p>The teacher workspace and student app work together. No separate student Classroom account is needed.</p>
          </div>
          <ol className="flow-steps">
            {FLOW_STEPS.map((step, index) => (
              <li key={step.title}>
                <span className="flow-number" aria-hidden="true">{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section classroom-tools" aria-labelledby="classroom-tools-title">
        <div className="shell tools-layout">
          <div className="section-heading">
            <div className="eyebrow">In your teacher workspace</div>
            <h2 id="classroom-tools-title">Tools for the work of teaching.</h2>
            <p>Classroom handles the organization. Calcura remains the calculus practice engine.</p>
          </div>
          <dl className="tools-grid">
            <div>
              <dt><span className="tool-icon"><UsersIcon /></span>Classes and rosters</dt>
              <dd>Create classes, share student join codes, and view enrolled students in one place.</dd>
            </div>
            <div>
              <dt><span className="tool-icon"><ClipboardIcon /></span>Assignment authoring</dt>
              <dd>Assign Guided walkthroughs, independent Free Play problems, or mixed-mode coursework. Choose supported techniques and difficulty, preview the complete student experience, then publish.</dd>
            </div>
            <div>
              <dt><span className="tool-icon"><ChartIcon /></span>Dashboard and analytics</dt>
              <dd>Track completion and terminal outcomes across classes, assignments, and individual student coursework. Missing results are not incorrect answers; personal practice remains private.</dd>
            </div>
            <div>
              <dt><span className="tool-icon"><SlidersIcon /></span>Mathematical authoring <span className="status-chip">Pro</span></dt>
              <dd>Regenerate, lock, and reorder problems. Edit mathematical parameters for supported structures, save exact questions and reusable templates, and inspect worked answer keys.</dd>
            </div>
            <div>
              <dt><span className="tool-icon"><ChartIcon /></span>Instructional diagnostics <span className="status-chip">Pro</span></dt>
              <dd>Inspect observed skill performance, compare proven overlapping Guided and Free Play families, create review drafts, and export a gradebook. Every rate includes its evidence count.</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="section classroom-tiers" id="pricing" aria-labelledby="classroom-tiers-title">
        <div className="shell">
          <div className="section-heading">
            <div className="eyebrow">Product tiers</div>
            <h2 id="classroom-tiers-title">Start teaching. Add control when you need it.</h2>
            <p>Teacher Free is available now. Pro adds the capabilities below; check billing availability in your workspace. Organizational tiers remain planned, not self-service purchases.</p>
          </div>

          <div className="tier-grid">
            <article className="classroom-tier" data-tier="Teacher" aria-labelledby="teacher-tier-title">
              <div className="tier-heading"><h3 id="teacher-tier-title">Teacher Free</h3></div>
              <p className="classroom-tier-price">Free</p>
              <p className="tier-detail">Classes and join codes, Guided and Free Play assignments, mixed-mode practice, complete interactive previews, basic outcome analytics, and individual coursework progress.</p>
              <a className="button button-secondary" href={TEACHER_SIGN_UP_URL}>Create free teacher account</a>
            </article>
            <article className="classroom-tier is-featured" data-tier="Pro" aria-labelledby="pro-tier-title">
              <div className="tier-heading"><h3 id="pro-tier-title">Pro</h3></div>
              <p className="classroom-tier-price">$19<span> / month</span><span className="classroom-annual-price">or $149 / year · USD</span></p>
              <p className="tier-detail">Recurring billing. Save $79 a year (34.65%) versus twelve monthly payments.</p>
              <p className="tier-detail">Everything in Teacher Free, plus mathematical authoring and deeper instructional diagnostics.</p>
              <ul className="tier-features">
                <li>Regenerate, lock, and reorder individual questions.</li>
                <li>Edit supported mathematical parameters and save exact configured questions.</li>
                <li>Reuse assignment templates and inspect worked answer keys.</li>
                <li>Review student-by-skill matrices, validated Guided/Free Play comparisons, recorded Guided step diagnostics, and read-only submitted Free Play work.</li>
                <li>Create instructor-controlled remediation drafts and export gradebook CSV files.</li>
              </ul>
              <a className="button" href={PRO_BILLING_URL}>View Pro billing <Arrow /></a>
            </article>
          </div>

          <div className="future-tiers" role="group" aria-label="Planned organizational tiers">
            <article data-tier="Team"><div><h3>Team</h3><span className="status-chip muted">Planned</span></div><p>For future multi-instructor use. Pricing and availability are not announced.</p></article>
            <article data-tier="School"><div><h3>School</h3><span className="status-chip muted">Planned</span></div><p>For future school and department deployments. Pricing and availability are not announced.</p></article>
            <article data-tier="University"><div><h3>University</h3><span className="status-chip muted">Quote-only · planned</span></div><p>For institutional requirements. Discuss a future deployment through an individual inquiry.</p></article>
          </div>
          <p className="tier-note">
            Parameter editing covers supported structures, not arbitrary integrals. Mode comparisons describe validated family or skill correspondence, not identical questions. Step diagnostics require compatible assigned Guided results; some steps remain problem-specific, and older results may have no diagnostic evidence.
          </p>
          <p className="tier-note">
            Pro pricing is $19 USD/month or $149 USD/year, recurring. Purchase availability is confirmed in workspace Billing; a Checkout return alone does not confirm payment. Team, School, and University are not available to purchase online.{' '}
            <a className="text-link" href="/contact/">Discuss institutional requirements <Arrow /></a>
          </p>
        </div>
      </section>

      <section className="classroom-students" aria-labelledby="classroom-students-title">
        <div className="shell">
          <div className="students-panel">
            <div className="students-mark" aria-hidden="true"><Check /></div>
            <div className="students-copy">
              <div className="eyebrow">The student principle</div>
              <h2 id="classroom-students-title">Calcura stays free for students.</h2>
            </div>
            <div className="students-body">
              <p>
                Students can practice independently and join a class without buying Pro. Paid Classroom plans support
                teacher and organizational tools, not a paywall around student calculus practice.
              </p>
              <a className="text-link" href={WEB_APP_URL}>Open the free student app <Arrow /></a>
            </div>
          </div>
        </div>
      </section>

      <section className="section classroom-faq" aria-labelledby="classroom-faq-title">
        <div className="shell faq-layout">
          <div className="section-heading">
            <div className="eyebrow">Classroom FAQ</div>
            <h2 id="classroom-faq-title">A few practical details.</h2>
          </div>
          <div className="faq-list">
            <details name="classroom-faq" open>
              <summary>How do I create a teacher account?<PlusIcon /></summary>
              <p>Choose Create free teacher account, enter your email, and verify the six-digit code sent to you. Your Teacher Free workspace is created when you verify the code.</p>
            </details>
            <details name="classroom-faq">
              <summary>Do I need Pro to start teaching?<PlusIcon /></summary>
              <p>No. Teacher Free includes classes, join codes, assignments, student progress, and basic analytics. Pro adds supported mathematical authoring, answer keys, templates, instructional diagnostics, remediation drafts, and CSV export. Open workspace Billing to check upgrade availability.</p>
            </details>
            <details name="classroom-faq">
              <summary>What does the progress view measure?<PlusIcon /></summary>
              <p>Completion counts both correct and surrendered terminal results. Terminal correctness is correct results divided by all recorded terminal results. Missing results are not wrong answers. Guided step submissions and Free Play whole-answer submissions are separate; these measures do not prove mastery.</p>
            </details>
            <details name="classroom-faq">
              <summary>How do I publish my first assignment?<PlusIcon /></summary>
              <p>After verifying your email, open Classes, create a class, and share its join code. Open that class, choose New assignment, enter a title and optional due date, and choose Create draft. Add a Guided block and a Free Play block, select supported techniques and problem counts, inspect Preview questions, then publish. Students sign in to the free app, open Classroom assignments (or My Calcura → Coursework), join with the code, and launch the assignment.</p>
            </details>
            <details name="classroom-faq">
              <summary>How do Pro authoring and follow-up practice work?<PlusIcon /></summary>
              <p>In a draft, open an individual question to edit its supported parameters, inspect worked answers, or test the student preview. Configured questions are exact same-for-all questions; generated individualized previews are representative. Save a reusable template for later drafts. From eligible analytics review signals, create a class-level remediation draft, review its blocks and due date, and publish only when you choose.</p>
            </details>
            <details name="classroom-faq">
              <summary>What do comparisons and step diagnostics tell me?<PlusIcon /></summary>
              <p>They describe recorded assigned work, not learning causality or validated mastery. Individual review signals require at least five comparable terminal observations per mode. Guided step diagnostics report counted submissions and correct or surrendered outcomes where compatible evidence exists, without collecting raw answers or keystrokes. For assigned Free Play problems on compatible clients, authorized Pro instructors can also view explicitly saved scratchwork attached to submitted results; unsaved drafts and personal practice remain private. Export authorized class gradebooks from the analytics view; missing terminal correctness remains unavailable.</p>
            </details>
            <details name="classroom-faq">
              <summary>How do I manage or cancel Pro?<PlusIcon /></summary>
              <p>Workspace owners and admins manage billing. Open Billing to see the current plan, recurring interval, payment attention, and cancellation timing. Use Manage billing for the Stripe Customer Portal. Scheduled cancellation keeps Pro through the paid period; after expiry, ordinary Teacher Free tools and students’ existing coursework remain available. If a Checkout return is still pending, choose Check plan status or contact support.</p>
            </details>
            <details name="classroom-faq">
              <summary>What can teachers see, and where can I get help?<PlusIcon /></summary>
              <p>Authorized class staff can see assigned-work results, eligible minimal Guided step outcomes, and (on Pro) explicitly saved Free Play work attached to submitted assigned problems. Personal practice and unsaved drafts remain private. See the <a href="/privacy/">privacy policy</a>, or use <a href="/contact/">Contact</a> for sign-in, join-code, billing, synchronization, access, or deletion help. Never send one-time codes, tokens, card details, or unnecessary student records.</p>
            </details>
            <details name="classroom-faq">
              <summary>Can a school or university purchase online?<PlusIcon /></summary>
              <p>Not yet. Team and School are planned organizational tiers; University is quote-only and planned. Contact us to discuss requirements. No institutional pricing or seat allocation is currently advertised.</p>
            </details>
          </div>
        </div>
      </section>

      <section className="classroom-start" aria-labelledby="classroom-start-title">
        <div className="shell">
          <div className="start-panel">
            <div>
              <div className="eyebrow">Calcura Classroom</div>
              <h2 id="classroom-start-title">Your next class starts here.</h2>
              <p>Create your Teacher Free workspace. No credit card required.</p>
            </div>
            <div className="start-actions">
              <a className="button button-white" href={TEACHER_SIGN_UP_URL}>Create free teacher account <Arrow /></a>
              <a className="start-signin" href={TEACHER_SIGN_IN_URL}>Teacher sign in <Arrow /></a>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
