import { useState } from 'react';
export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  function handleSubmit(event) { event.preventDefault(); setSubmitted(true); event.currentTarget.reset(); }
  return <div className="page-wrap subpage contact-page"><p className="eyebrow">GET IN TOUCH</p><h1>We’d love to<br /><em>hear from you.</em></h1><p className="intro">Have feedback or an idea for SkyCast? Send a message using the form below.</p><form className="panel contact-form" onSubmit={handleSubmit}>
    <div className="form-field"><label htmlFor="name">Name</label>
    <input id="name" name="name" type="text" autoComplete="name" placeholder="Your name" required />
    </div>
    <div className="form-field">
      <label htmlFor="email">Email</label>
      <input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
      </div>
    <div className="form-field">
      <label htmlFor="message">Message</label>
    <textarea id="message" name="message" rows="5" placeholder="Write your message…" required />
    </div>
    <button className="submit-button" type="submit">Send message</button>
    {submitted && <p className="success" role="status">Thanks! Your message has been received in this demo.</p>}
  </form>
  <p className="data-note">
      Demo form only: messages are not sent to a server.
      </p>
      </div>;
}
