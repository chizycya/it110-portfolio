
import React, { useState } from 'react';
import { profile } from '../data';
import Links from '../components/Links';

export default function Contact() {
  const [status, setStatus] = useState('');
  const [statusType, setStatusType] = useState('');
  const [sending, setSending] = useState(false);

  async function submit(event) {
    event.preventDefault();

    if (sending) return;

    const form = event.currentTarget;
    const data = new FormData(form);

    const name = String(data.get('name')).trim();
    const email = String(data.get('email')).trim();
    const message = String(data.get('message')).trim();

    if (!name || !email || !message) {
      setStatus('Please complete all fields.');
      setStatusType('error');
      return;
    }

    data.set('name', name);
    data.set('email', email);
    data.set('message', message);

    setSending(true);
    setStatus('');
    setStatusType('');

    try {
      const response = await fetch(
        'https://formspree.io/f/mqpbbppe',
        {
          method: 'POST',
          body: data,
          headers: {
            Accept: 'application/json',
          },
        }
      );

      if (response.ok) {
        setStatus(
          'Message sent successfully. Thank you for reaching out!'
        );
        setStatusType('success');
        form.reset();
      } else {
        setStatus(
          'Unable to send your message. Please try again.'
        );
        setStatusType('error');
      }
    } catch (error) {
      setStatus(
        'Connection error. Please check your internet and try again.'
      );
      setStatusType('error');
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="contact" className="wrap section">
      <p className="eyebrow">04 / CONTACT</p>

      <h2>Let's connect.</h2>

      <div className="two">
        <div>
          <p>
            I am open to learning opportunities, academic
            collaborations, and meaningful connections.
            Feel free to reach out through email or my
            social media accounts.
          </p>

          <p>
            <a href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
          </p>

          <Links />
        </div>

        <form className="card" onSubmit={submit}>
          <label htmlFor="name">Name</label>

          <input
            id="name"
            name="name"
            placeholder="Your name"
            autoComplete="name"
            maxLength={100}
            disabled={sending}
            required
          />

          <label htmlFor="email">Email</label>

          <input
            id="email"
            name="email"
            type="email"
            placeholder="Your email address"
            autoComplete="email"
            disabled={sending}
            required
          />

          <label htmlFor="message">Message</label>

          <textarea
            id="message"
            name="message"
            placeholder="Write your message here..."
            rows={5}
            maxLength={2000}
            disabled={sending}
            required
          />

          <button
            className="btn primary"
            type="submit"
            disabled={sending}
          >
            {sending ? 'Sending...' : 'Send Message ↗'}
          </button>

          <p className="small">
            Your message will be sent through Formspree
            directly to my email.
          </p>

          {status && (
            <p
              role="status"
              className={`form-status ${statusType}`}
            >
              {status}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
