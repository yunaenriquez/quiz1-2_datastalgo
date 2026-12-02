import { useState } from 'react'
import PageIntro from '../components/PageIntro.js'

function ContactPage() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="page-wrap">
      <PageIntro
        description="A little note goes a long way. Leave a message in this frontend demo."
        eyebrow="The conversation starts here"
        title="Say hello."
      />
      <section className="container contact-layout">
        <div className="contact-aside">
          <p className="eyebrow">A note from the studio</p>
          <h2>Make room for what matters.</h2>
          <p>
            This demo form demonstrates a frontend interaction. It does not
            send your details or represent an official Richboyz contact channel.
          </p>
          <a href="https://richboyz.com/" rel="noreferrer" target="_blank">
            Visit the official Richboyz website <span aria-hidden="true">↗</span>
          </a>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label" htmlFor="contact-name">Your name</label>
            <input
              autoComplete="name"
              className="form-control"
              id="contact-name"
              name="name"
              placeholder="Name"
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label" htmlFor="contact-email">Email address</label>
            <input
              autoComplete="email"
              className="form-control"
              id="contact-email"
              name="email"
              placeholder="you@example.com"
              required
              type="email"
            />
          </div>
          <div className="mb-4">
            <label className="form-label" htmlFor="contact-message">Your message</label>
            <textarea
              className="form-control"
              id="contact-message"
              name="message"
              placeholder="What's on your mind?"
              required
              rows="5"
            />
          </div>
          <button className="btn btn-dark" type="submit">Send a message</button>
          {submitted && (
            <p className="form-confirmation" role="status">
              Thanks for trying the demo. No information has been sent.
            </p>
          )}
        </form>
      </section>
    </div>
  )
}

export default ContactPage
