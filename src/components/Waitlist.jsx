import { useState } from 'react'
import content from '../content.js'

const STORAGE_KEY = 'parkly-waitlist'
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function normalizeEmail(email) {
  return email.trim().toLowerCase()
}

function readStoredEmails() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (!stored) {
      return { emails: [], failed: false }
    }

    const parsed = JSON.parse(stored)
    if (!Array.isArray(parsed)) {
      return { emails: [], failed: true }
    }

    return {
      emails: [
        ...new Set(
          parsed
            .filter((email) => typeof email === 'string')
            .map(normalizeEmail)
            .filter(Boolean),
        ),
      ],
      failed: false,
    }
  } catch {
    return { emails: [], failed: true }
  }
}

function Waitlist() {
  const [storedState, setStoredState] = useState(readStoredEmails)
  const [email, setEmail] = useState('')
  const [feedback, setFeedback] = useState(
    storedState.failed
      ? { type: 'error', message: content.waitlist.readError }
      : null,
  )

  function handleSubmit(event) {
    event.preventDefault()

    const normalizedEmail = normalizeEmail(email)
    if (!EMAIL_PATTERN.test(normalizedEmail)) {
      setFeedback({ type: 'error', message: content.waitlist.error })
      return
    }

    try {
      const currentEmails = readStoredEmails().emails
      const nextEmails = currentEmails.includes(normalizedEmail)
        ? currentEmails
        : [...currentEmails, normalizedEmail]

      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextEmails))
      setStoredState({ emails: nextEmails, failed: false })
      setEmail('')
      setFeedback({ type: 'success', message: content.waitlist.done })
    } catch {
      setFeedback({ type: 'error', message: content.waitlist.storageError })
    }
  }

  return (
    <section
      className="waitlist-section section-shell"
      id={content.waitlist.id}
      aria-labelledby="waitlist-title"
    >
      <div className="waitlist-card">
        <span className="waitlist-card__decoration" aria-hidden="true">P</span>
        <p className="eyebrow eyebrow--light">{content.waitlist.eyebrow}</p>
        <h2 id="waitlist-title">{content.waitlist.title}</h2>
        <p className="waitlist-card__description">{content.waitlist.description}</p>
        <form className="waitlist-form" onSubmit={handleSubmit} noValidate>
          <label className="waitlist-form__label" htmlFor="waitlist-email">
            {content.waitlist.emailLabel}
          </label>
          <div className="waitlist-form__controls">
            <input
              id="waitlist-email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder={content.waitlist.emailPlaceholder}
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              aria-invalid={feedback?.type === 'error'}
              aria-describedby={feedback ? 'waitlist-feedback' : undefined}
              required
            />
            <button className="button waitlist-form__submit" type="submit">
              {content.waitlist.submitLabel}
            </button>
          </div>
          {feedback && (
            <p
              className={`waitlist-form__feedback waitlist-form__feedback--${feedback.type}`}
              id="waitlist-feedback"
              role={feedback.type === 'error' ? 'alert' : 'status'}
            >
              {feedback.message}
            </p>
          )}
          <p className="waitlist-form__count" aria-live="polite">
            {content.waitlist.countLabel.replace('{count}', storedState.emails.length)}
          </p>
        </form>
      </div>
    </section>
  )
}

export default Waitlist
