import { type FormEvent, useState } from 'react';
import { CREDENTIALS, PROFILE } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import { AmMonogram } from './AmMonogram';
import './ColophonContact.css';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mkjbzrar';

type SubmitState = 'idle' | 'submitting' | 'success' | 'error';

export function ColophonContact() {
  const [copied, setCopied] = useState(false);
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [formValues, setFormValues] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    _gotcha: '',
  });

  const { ref, visible } = useReveal<HTMLElement>();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitState === 'submitting') return;

    setSubmitState('submitting');
    setErrorMessage('');

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formValues.name.trim(),
          email: formValues.email.trim(),
          subject: formValues.subject.trim() || 'Portfolio Inquiry',
          message: formValues.message.trim(),
          _gotcha: formValues._gotcha,
        }),
      });

      if (response.ok) {
        setSubmitState('success');
        setFormValues({
          name: '',
          email: '',
          subject: '',
          message: '',
          _gotcha: '',
        });
      } else {
        const data = (await response.json().catch(() => null)) as {
          errors?: Array<{ message?: string }>;
        } | null;
        const msg =
          data?.errors?.map((err) => err.message).filter(Boolean).join(' ') ||
          'Unable to send right now. Please try emailing directly.';
        setErrorMessage(msg);
        setSubmitState('error');
      }
    } catch {
      setErrorMessage('Network error while sending. Please email directly below.');
      setSubmitState('error');
    }
  };

  return (
    <footer className="closing">
      <section
        id="academic-record"
        ref={ref}
        className={`record reveal-group ${visible ? 'is-visible' : ''}`}
        aria-labelledby="record-heading"
      >
        <div className="container record__grid">
          <div className="record__column">
            <span className="kicker">Academic Foundation</span>
            <h2 id="record-heading" className="record__heading font-editorial">
              Education &amp; Credentials
            </h2>

            <div className="record__edu">
              <div className="record__edu-head">
                <h3 className="record__degree">{CREDENTIALS.education.degree}</h3>
                <span className="font-mono record__period">{CREDENTIALS.education.period}</span>
              </div>
              <p className="record__college">{CREDENTIALS.education.college}</p>
              <p className="font-mono record__cgpa">CGPA: {CREDENTIALS.education.cgpa}</p>
            </div>
          </div>

          <div className="record__column">
            <span className="kicker">Programs &amp; Recognition</span>
            <div className="record__creds">
              <div className="record__cred-group">
                <h3 className="record__sublabel font-mono">Certifications</h3>
                <ul>
                  {CREDENTIALS.certifications.map((cert) => (
                    <li key={cert}>{cert}</li>
                  ))}
                </ul>
              </div>

              <div className="record__cred-group">
                <h3 className="record__sublabel font-mono">Achievement</h3>
                <p>{CREDENTIALS.achievement}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="correspondence" className="correspondence" aria-labelledby="contact-heading">
        <div className="container correspondence__inner">
          <div className="correspondence__left">
            <div className="correspondence__statement">
              <span className="kicker">Contact &amp; Correspondence</span>
              <h2 id="contact-heading" className="correspondence__title font-editorial">
                Open to AI, data analytics, and backend engineering roles.
              </h2>
              <p className="correspondence__location font-mono">
                Based in {PROFILE.location} · Available for internships, collaborations, and engineering teams
              </p>
            </div>

            <div className="correspondence__channels">
              <div className="correspondence__email-row">
                <a href={`mailto:${PROFILE.email}`} className="correspondence__email font-editorial">
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  className="correspondence__copy font-mono"
                  onClick={handleCopyEmail}
                  aria-live="polite"
                >
                  {copied ? 'Copied' : 'Copy Address'}
                </button>
              </div>

              <div className="correspondence__links font-mono">
                <a href={PROFILE.github} target="_blank" rel="noreferrer">
                  {PROFILE.githubLabel} ↗
                </a>
                <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
                  {PROFILE.linkedinLabel} ↗
                </a>
              </div>
            </div>
          </div>

          <div className="correspondence__form-panel">
            <div className="contact-form__head">
              <span className="kicker">Send a Message</span>
              <span className="font-mono contact-form__relay">Direct Inbox Dispatch</span>
            </div>

            <form
              className="contact-form"
              action={FORMSPREE_ENDPOINT}
              method="POST"
              onSubmit={handleSubmit}
            >
              <input
                type="text"
                name="_gotcha"
                value={formValues._gotcha}
                onChange={(e) => setFormValues((prev) => ({ ...prev, _gotcha: e.target.value }))}
                tabIndex={-1}
                autoComplete="off"
                className="contact-form__honeypot"
                aria-hidden="true"
              />

              <div className="contact-form__row">
                <label className="contact-form__field">
                  <span className="contact-form__label font-mono">Name *</span>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Your name"
                    value={formValues.name}
                    onChange={(e) => setFormValues((prev) => ({ ...prev, name: e.target.value }))}
                  />
                </label>

                <label className="contact-form__field">
                  <span className="contact-form__label font-mono">Email *</span>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="you@company.com"
                    value={formValues.email}
                    onChange={(e) => setFormValues((prev) => ({ ...prev, email: e.target.value }))}
                  />
                </label>
              </div>

              <label className="contact-form__field">
                <span className="contact-form__label font-mono">Subject / Role</span>
                <input
                  type="text"
                  name="subject"
                  placeholder="Backend Engineering / Applied AI Inquiry"
                  value={formValues.subject}
                  onChange={(e) => setFormValues((prev) => ({ ...prev, subject: e.target.value }))}
                />
              </label>

              <label className="contact-form__field">
                <span className="contact-form__label font-mono">Message *</span>
                <textarea
                  name="message"
                  rows={4}
                  required
                  placeholder="Share details about the role, project, or collaboration..."
                  value={formValues.message}
                  onChange={(e) => setFormValues((prev) => ({ ...prev, message: e.target.value }))}
                />
              </label>

              {submitState === 'success' && (
                <div className="contact-form__status contact-form__status--ok font-mono" role="status">
                  Message delivered. Thank you for reaching out — I will respond shortly.
                </div>
              )}

              {submitState === 'error' && (
                <div className="contact-form__status contact-form__status--err font-mono" role="alert">
                  {errorMessage}
                </div>
              )}

              <div className="contact-form__actions">
                <button
                  type="submit"
                  className="contact-form__submit font-mono"
                  disabled={submitState === 'submitting'}
                >
                  {submitState === 'submitting' ? 'Sending Dispatch…' : 'Send Message →'}
                </button>
                <span className="contact-form__note font-mono">
                  Delivered to {PROFILE.email}
                </span>
              </div>
            </form>
          </div>
        </div>
      </section>

      <div className="colophon">
        <div className="container colophon__inner font-mono">
          <span className="colophon__brand">
            <AmMonogram size={18} variant="dark" />
            <span>{PROFILE.name}</span>
          </span>
          <span>Typeset in Newsreader, IBM Plex Sans &amp; IBM Plex Mono</span>
          <a href="#top">Return to Top ↑</a>
        </div>
      </div>
    </footer>
  );
}
