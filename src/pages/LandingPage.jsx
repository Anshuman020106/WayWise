import './LandingPage.css'

function LandingPage({ onNavigate }) {
  return (
    <section className="landing">
      <div className="landing__container">
        {/* Text Content */}
        <div className="landing__text">
          <h1 className="text-headline-xl landing__title">
            Plan Smarter. <br />
            <span className="landing__title-accent">Travel Better.</span>
          </h1>
          <p className="text-body-lg landing__subtitle">
            Create a realistic day itinerary and update it automatically when your plans change. Effortless exploration powered by Smart Scheduling.
          </p>
          <div className="landing__actions">
            <button className="landing__btn-primary text-label-md" onClick={() => onNavigate('plan')}>
              Plan My Trip
              <span className="material-symbols-outlined" style={{ fontSize: 18 }}>arrow_forward</span>
            </button>
            <button className="landing__btn-secondary text-label-md" onClick={() => onNavigate('current')}>
              View Current Trip
            </button>
          </div>
        </div>

        {/* Hero Visual */}
        <div className="landing__visual">
          <div
            className="landing__map-bg"
            style={{
              backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuAf03PlULe8OIlJdqnkMB-wtIk5eY6nnbqS6KTaSq1hwS1gv9RT3iIZGRXXWdrVXzp8r13wwn5UOim5U3I2pH5b7ArzjBOCSj0eJD0Pq3KYQlmrsMIabjA6Zj7pqHjTtfG6TJpMvaM--zOokyc8qjvOvKH242i_Hbk-YZPmEO-15xBA1HCUIL72DubKQAihJA_WL_tBGgeDb5N70BHaK_nX4cESmW0DA4C5o0wDNjl_tf7FeuSWpxR5')`
            }}
          />

          {/* Glass Card 1 */}
          <div className="landing__glass-card landing__glass-card--1">
            <div className="landing__glass-card-row">
              <div className="landing__glass-icon landing__glass-icon--subtle">
                <span className="material-symbols-outlined" style={{ fontSize: 16 }}>coffee</span>
              </div>
              <div>
                <p className="text-label-md" style={{ color: 'var(--on-surface)' }}>Morning Coffee</p>
                <p className="text-body-sm" style={{ color: 'var(--on-surface-variant)' }}>09:00 AM</p>
              </div>
            </div>
          </div>

          {/* Glass Card 2 */}
          <div className="landing__glass-card landing__glass-card--2">
            <div className="landing__glass-card-row" style={{ marginBottom: 12 }}>
              <div className="landing__glass-icon landing__glass-icon--filled">
                <span className="material-symbols-outlined" style={{ fontSize: 16 }}>museum</span>
              </div>
              <div>
                <p className="text-label-md" style={{ color: 'var(--on-surface)' }}>Modern Art Museum</p>
                <p className="text-body-sm" style={{ color: 'var(--primary)', fontWeight: 500 }}>Smart Scheduling Active</p>
              </div>
            </div>
            <div className="landing__progress-track">
              <div className="landing__progress-fill" style={{ width: '66%' }} />
            </div>
          </div>

          {/* Status Pill */}
          <div className="landing__status-pill">
            <span className="landing__status-dot" />
            <span className="text-label-sm" style={{ color: 'var(--on-secondary-container)' }}>Optimized Plan Ready</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default LandingPage
