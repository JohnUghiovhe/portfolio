import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
// components
import Iconify from '../components/Iconify';
import HeadingAnimate from '../components/animate/HeadingAnimate';
import LoadAnimate from '../components/animate/LoadAnimate';
// mock
import { contactEmail, FOOTER_SOCIAL_LINKS } from '../mock/profile';

// ----------------------------------------------------------------------

export default function Contact() {
  const [isSending, setIsSending] = useState(false);
  const [sendStatus, setSendStatus] = useState({ type: '', message: '' });

  const formRef = useRef();

  const sendEmail = async (e) => {
    e.preventDefault();

    const serviceId = process.env.NEXT_PUBLIC_EMAIL_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAIL_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAIL_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setSendStatus({
        type: 'error',
        message:
          'Email service is not configured. Set NEXT_PUBLIC_EMAIL_SERVICE_ID, NEXT_PUBLIC_EMAIL_TEMPLATE_ID, and NEXT_PUBLIC_EMAIL_PUBLIC_KEY in .env.local, then restart the dev server.',
      });
      return;
    }

    try {
      setIsSending(true);
      setSendStatus({ type: '', message: '' });

      await emailjs.sendForm(
        serviceId,
        templateId,
        formRef.current,
        publicKey
      );

      e.target.reset();
      setSendStatus({ type: 'success', message: 'Message sent successfully.' });
    } catch (error) {
      setSendStatus({ type: 'error', message: 'Failed to send message. Please try again.' });
    } finally {
      setIsSending(false);
    }
  };
  return (
    <section id="contact" className="portfolio-section relative mx-auto mt-12 w-full max-w-6xl px-4 py-12 sm:px-6">
      {/* Neon ambient glow */}
      <div className="neon-section-ambient pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,107,0,0.07),transparent_55%)]" />
      <HeadingAnimate>
        <h2 className="mb-12 text-center font-lato text-2xl font-bold text-[var(--accent)] sm:text-3xl md:text-4xl">
          Get In Touch
        </h2>
      </HeadingAnimate>

      <LoadAnimate amount={0}>
        <div className="mx-auto grid grid-cols-1 gap-8 md:grid-cols-2 lg:max-w-4xl">
          {/* Left Column - Contact Info */}
          <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-8">
            <h3 className="mb-3 font-lato text-xl font-bold text-[var(--foreground)] sm:text-2xl">
              Let's Connect
            </h3>
            <p className="mb-8 text-sm font-medium leading-relaxed text-[var(--foreground)]">
              I’m currently open to backend or full-stack engineering opportunities where I can contribute to building scalable applications and reliable systems. If you have a project idea, collaboration, or opportunity in mind, feel free to reach out.
            </p>

            {/* Contact Details */}
            <div className="space-y-6">
              {/* Email */}
              <div className="flex items-start space-x-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[var(--accent-soft)]">
                  <Iconify
                    classes="text-xl text-[var(--accent)]"
                    icon="clarity:email-solid"
                  />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
                    Email
                  </p>
                  <a
                    href={`mailto:${contactEmail}`}
                    className="text-sm font-semibold text-[var(--foreground)] hover:text-[var(--accent)]"
                  >
                    {contactEmail}
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start space-x-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[var(--accent-soft)]">
                  <Iconify
                    classes="text-xl text-[var(--accent)]"
                    icon="bytesize:location"
                  />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
                    Location
                  </p>
                  <p className="text-sm font-semibold text-[var(--foreground)]">
                    Lagos, Nigeria
                  </p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-8 border-t border-[var(--border)] pt-8">
              <p className="mb-4 text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
                Follow me
              </p>
              <div className="flex space-x-4">
                {FOOTER_SOCIAL_LINKS.slice(0, 3).map(({ icon, link }, index) => (
                  <a
                    key={`contact-social-${index}`}
                    href={link}
                    rel="noreferrer"
                    target="_blank"
                    className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)] transition hover:bg-[var(--accent)] hover:text-[var(--page)]"
                  >
                    <Iconify classes="text-lg" icon={icon} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-8">
            <form ref={formRef} onSubmit={sendEmail} className="space-y-6">
              {/* Name and Email Row */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    placeholder="John Doe"
                    name="user_name"
                    className="w-full rounded-lg border border-[var(--border)] bg-white px-4 py-3 text-sm font-medium text-[var(--foreground)] transition placeholder:text-[var(--subtle)] focus:border-[var(--accent)] focus:outline-none focus:ring-1 focus:ring-[var(--accent)] dark:bg-[#0a1929]"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    placeholder="john@example.com"
                    name="user_email"
                    className="w-full rounded-lg border border-[var(--border)] bg-white px-4 py-3 text-sm font-medium text-[var(--foreground)] transition placeholder:text-[var(--subtle)] focus:border-[var(--accent)] focus:outline-none focus:ring-1 focus:ring-[var(--accent)] dark:bg-[#0a1929]"
                  />
                </div>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="mb-2 block text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  placeholder="Tell me about your project or just say hello..."
                  rows="5"
                  className="w-full rounded-lg border border-[var(--border)] bg-white px-4 py-3 text-sm font-medium text-[var(--foreground)] transition placeholder:text-[var(--subtle)] focus:border-[var(--accent)] focus:outline-none focus:ring-1 focus:ring-[var(--accent)] dark:bg-[#0a1929]"
                  defaultValue={''}
                />
              </div>

              {/* Status Message */}
              {sendStatus.message ? (
                <p
                  className={`rounded-lg p-3 text-sm ${sendStatus.type === 'success'
                      ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
                      : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300'
                    }`}
                >
                  {sendStatus.message}
                </p>
              ) : null}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSending}
                className="w-full cursor-pointer rounded-lg bg-[var(--accent)] px-6 py-3 font-bold text-[var(--page)] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:opacity-90 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--page)] active:translate-y-0 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none disabled:hover:translate-y-0"
              >
                {isSending ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </LoadAnimate>
    </section>
  );
}
