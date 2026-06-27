import { Link } from 'react-router-dom'

export default function CtaBox({
  eyebrow = "Let's begin",
  heading = null,
  email = 'hello@lerdit.com',
  ctaLabel = 'Book an intro call',
  ctaTo = '/contact',
}) {
  return (
    <section>
      <div className="wrap">
        <div className="cta-box rv">
          <span className="eyebrow" style={{ marginBottom: '24px' }}>{eyebrow}</span>
          <h2>
            {heading ?? (
              <>
                Have something to build?{' '}
                Let's find your <span className="em">fixed point.</span>
              </>
            )}
          </h2>
          <div className="cta-foot">
            <a href={`mailto:${email}`} className="cta-mail">{email}</a>
            <Link to={ctaTo} className="btn-primary">
              {ctaLabel} <span className="arr">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
