import { Arrow } from '../components/Icons.jsx';
import PageShell from '../components/PageShell.jsx';
import { WEB_APP_URL } from '../site/links.js';
import ContactForm from './contact/ContactForm.jsx';

export default function ContactPage() {
  return (
    <PageShell active="contact" pageClass="page-contact">
      <section className="contact-section" id="contact" aria-labelledby="contact-title">
        <div className="shell contact-layout">
          <div className="contact-copy">
            <p className="eyebrow">Contact Calcura</p>
            <h1 id="contact-title">Questions, support, or classroom inquiries.</h1>
            <p>Write to us about Calcura, your account, or using Classroom at your school.</p>
            <p>Please leave out sign-in codes, payment details and private student information.</p>
          </div>
          <ContactForm />
          <div className="contact-links">
            <a className="text-link" href="/classroom/">Explore Calcura Classroom <Arrow /></a>
            <a className="text-link" href={WEB_APP_URL}>Open the free student app <Arrow /></a>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
