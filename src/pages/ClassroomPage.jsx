import { Arrow, Check, PlusIcon } from '../components/Icons.jsx';
import PageShell from '../components/PageShell.jsx';
import { PRO_BILLING_URL, TEACHER_SIGN_IN_URL, TEACHER_SIGN_UP_URL, WEB_APP_URL } from '../site/links.js';

const FLOW = [
  ['Share a class code', 'Create a class and give students the code. They join from the free Calcura app.'],
  ['Choose the problems', 'Pick a technique and difficulty. Mix Guided and Free Play problems, preview the assignment, then publish.'],
  ['Review the work', 'See who finished and which problems students solved or surrendered. Missing results never count as wrong answers.'],
];

function Questions() {
  return (
    <section className="section classroom-faq" aria-labelledby="classroom-faq-title">
      <div className="shell faq-layout">
        <div>
          <h2 id="classroom-faq-title">Common questions</h2>
          <a className="text-link" href="/contact/">Contact us <Arrow /></a>
        </div>
        <div className="faq-list">
          <details name="classroom-faq">
            <summary>How do I create a teacher account?<PlusIcon /></summary>
            <p>Choose Create free teacher account and enter your email. We’ll send you a six-digit code. Your Teacher Free workspace is created when you verify the code.</p>
          </details>
          <details name="classroom-faq">
            <summary>How do I publish my first assignment?<PlusIcon /></summary>
            <p>Open Classes, create a class and share its join code. Choose New assignment, enter a title and optional due date, then choose Create draft. Add a Guided block, a Free Play block or both. Pick techniques and problem counts, check Preview questions, then publish.</p>
            <p>Students open Classroom assignments in Calcura, join with your code and start the assignment.</p>
          </details>
          <details name="classroom-faq">
            <summary>Will every student get the same questions?<PlusIcon /></summary>
            <p>Individualized assignments generate different versions, so the preview shows an example. With Pro, you can save exact configured questions for everyone. You can edit supported mathematical parameters, not arbitrary integrals.</p>
          </details>
          <details name="classroom-faq">
            <summary>How are results counted?<PlusIcon /></summary>
            <p>Completion includes problems solved or surrendered. Correctness is the share of those results solved correctly. A missing result counts as neither. Guided steps and whole Free Play answers are measured separately.</p>
          </details>
          <details name="classroom-faq">
            <summary>What work can teachers see?<PlusIcon /></summary>
            <p>Authorized class staff can see assigned results. Pro also shows compatible Guided step diagnostics and explicitly saved Free Play work attached to submitted assignments. Guided diagnostics exclude raw answers and keystrokes. Personal practice and unsaved drafts stay private.</p>
            <p>Read the <a href="/privacy/">privacy policy</a> or <a href="/contact/">ask about your account</a>. Please omit sign-in codes, tokens, card details and unnecessary student records.</p>
          </details>
          <details name="classroom-faq">
            <summary>What do Pro comparisons tell me?<PlusIcon /></summary>
            <p>Guided/Free Play comparisons match related skills or problem families. The questions can differ. Individual review signals need at least five comparable results in each mode. These observations don’t establish mastery or explain why results changed.</p>
            <p>Step diagnostics require compatible assigned Guided results. Some steps are specific to a problem and older results may have no diagnostic evidence. Review any suggested remediation drafts before choosing whether to publish them.</p>
          </details>
          <details name="classroom-faq">
            <summary>How do I upgrade or cancel?<PlusIcon /></summary>
            <p>Purchase availability is confirmed in workspace Billing. Owners and admins can check plan status there after checkout and use Manage billing to cancel through Stripe. Returning from checkout alone doesn’t confirm payment.</p>
            <p>Pro renews monthly or annually. Scheduled cancellation keeps Pro through the paid period. Teacher Free tools and existing student coursework remain available afterward.</p>
          </details>
        </div>
      </div>
    </section>
  );
}

export default function ClassroomPage() {
  return (
    <PageShell active="classroom" pageClass="page-classroom">
      <section className="page-hero" aria-labelledby="classroom-title">
        <div className="shell page-hero-inner">
          <div className="page-hero-copy">
            <p className="eyebrow">For teachers and tutors</p>
            <h1 id="classroom-title">Calcura <em>Classroom</em></h1>
            <p className="page-hero-text">
              Assign calculus practice, preview the problems and follow each student’s progress.
            </p>
            <div className="page-hero-actions">
              <a className="button" href={TEACHER_SIGN_UP_URL}>Create free teacher account <Arrow /></a>
              <a className="text-link" href={TEACHER_SIGN_IN_URL}>Teacher sign in</a>
            </div>
            <p className="classroom-account-note">No credit card required. <a href="#pricing">Compare plans</a></p>
          </div>
          <figure className="workspace-authentic">
            <a href="/classroom-demonstration.png" aria-label="Open the full-size Teacher Free dashboard screenshot">
              <img src="/classroom-demonstration.png" width="1200" height="750" alt="Teacher Free dashboard with a sample class and recorded results for a mixed assignment." fetchPriority="high" />
            </a>
            <figcaption>Teacher Free dashboard with sample coursework</figcaption>
          </figure>
        </div>
      </section>

      <section className="section classroom-flow" aria-labelledby="classroom-flow-title">
        <div className="shell">
          <h2 id="classroom-flow-title">Your first assignment</h2>
          <dl className="tools-grid">
            {FLOW.map(([name, detail], index) => (
              <div key={name}>
                <dt><span aria-hidden="true">0{index + 1}</span>{name}</dt>
                <dd>{detail}</dd>
              </div>
            ))}
          </dl>
          <p className="join-note">Joining a class? <a className="text-link" href={WEB_APP_URL}>Open the free student app <Arrow /></a></p>
        </div>
      </section>

      <section className="section classroom-tiers" id="pricing" aria-labelledby="classroom-tiers-title">
        <div className="shell">
          <h2 id="classroom-tiers-title">Teacher plans</h2>
          <div className="tier-grid">
            <article className="classroom-tier" data-tier="Teacher" aria-labelledby="teacher-tier-title">
              <div className="tier-heading"><h3 id="teacher-tier-title">Teacher Free</h3></div>
              <p className="classroom-tier-price">Free</p>
              <p className="tier-detail">Teacher Free is available now. No credit card required.</p>
              <ul className="tier-features">
                <li><Check />Classes, rosters and join codes</li>
                <li><Check />Guided, Free Play and mixed-mode assignments</li>
                <li><Check />Interactive previews before you publish</li>
                <li><Check />Class results and individual coursework progress</li>
              </ul>
              <a className="button button-secondary" href={TEACHER_SIGN_UP_URL}>Create free teacher account</a>
            </article>
            <article className="classroom-tier is-featured" data-tier="Pro" aria-labelledby="pro-tier-title">
              <div className="tier-heading"><h3 id="pro-tier-title">Pro</h3></div>
              <p className="classroom-tier-price">$19 <span>/ month</span> <span>or $149 / year · USD</span></p>
              <p className="tier-detail">Recurring. Save $79 (34.65%) with annual billing.</p>
              <ul className="tier-features">
                <li><Check />Everything in Teacher Free</li>
                <li><Check />Edit, regenerate, lock and reorder questions</li>
                <li><Check />Assignment templates and worked answer keys</li>
                <li><Check />Student-by-skill results and submitted Free Play work</li>
                <li><Check />Guided step diagnostics, review drafts and CSV export</li>
              </ul>
              <a className="button" href={PRO_BILLING_URL}>View Pro billing <Arrow /></a>
            </article>
          </div>
          <div className="future-tiers" role="group" aria-label="Planned organizational tiers">
            <div>
              <h3>Schools and organizations</h3>
              <p>Online purchase isn’t available. <a href="/contact/">Discuss your needs</a></p>
            </div>
            <article data-tier="Team"><h3>Team</h3><p>Planned</p></article>
            <article data-tier="School"><h3>School</h3><p>Planned</p></article>
            <article data-tier="University"><h3>University</h3><p>Quote-only · planned</p></article>
          </div>
        </div>
      </section>

      <Questions />

      <section className="classroom-start" aria-labelledby="classroom-start-title">
        <div className="shell start-panel">
          <div>
            <h2 id="classroom-start-title">Calcura stays free for students.</h2>
            <p>Students can <a href={WEB_APP_URL}>practice on their own</a> or join your class without buying Pro.</p>
          </div>
          <div className="start-actions">
            <a className="button button-white" href={TEACHER_SIGN_UP_URL}>Create free teacher account <Arrow /></a>
            <a className="text-link" href={TEACHER_SIGN_IN_URL}>Teacher sign in</a>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
