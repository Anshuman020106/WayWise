import './TripMemoryPage.css'

const TIMELINE = [
  {
    id: 1,
    planned: 'Planned: 10:00 AM',
    actual: 'Actual: 10:05 AM - 11:00 AM',
    name: 'Jantar Mantar',
    note: 'Arrived slightly late due to traffic, but had a fascinating time exploring the astronomical instruments.',
    status: 'visited',
    strikeThrough: true,
  },
  {
    id: 2,
    planned: 'Planned: 11:30 AM',
    name: 'City Palace Walk',
    note: 'Decided to skip to save energy for the afternoon market run.',
    status: 'skipped',
  },
  {
    id: 3,
    planned: 'Planned: 1:00 PM',
    actual: 'Actual: 2:15 PM - 3:30 PM',
    name: 'Lunch at Johari Bazaar',
    note: 'Pushed lunch back after spending extra time shopping. Worth the wait.',
    status: 'visited',
    delayed: true,
    strikeThrough: true,
  },
]

function TripMemoryPage({ onNavigate }) {
  return (
    <div className="memory">
      <div className="memory__container">
        {/* Header */}
        <header className="memory__header">
          <div>
            <p className="text-label-md memory__tag">TRIP MEMORY</p>
            <h1 className="text-headline-xl">Jaipur Explorer</h1>
            <p className="text-body-lg" style={{ color: 'var(--on-surface-variant)', marginTop: 8 }}>October 12, 2024 • 1 Day Itinerary</p>
          </div>
          <div className="memory__header-actions">
            <button className="memory__icon-btn">
              <span className="material-symbols-outlined">share</span>
            </button>
            <button className="memory__icon-btn">
              <span className="material-symbols-outlined">download</span>
            </button>
          </div>
        </header>

        {/* Bento Grid */}
        <div className="memory__bento">
          {/* Day Summary + Map */}
          <div className="memory__summary-card">
            <div className="memory__summary-text">
              <div className="memory__summary-title-row">
                <span className="material-symbols-outlined fill" style={{ color: 'var(--primary)' }}>auto_awesome</span>
                <h2 className="text-headline-md">Your Day Summary</h2>
              </div>
              <p className="text-body-lg" style={{ color: 'var(--on-surface-variant)', lineHeight: 1.7 }}>
                You explored the heart of Jaipur, visiting 4 historical sites and enjoying a local lunch. The morning started briskly at Jantar Mantar, and despite a slight delay mid-day, you successfully captured the essence of the Pink City. You traveled 12km total, taking mostly scenic walking routes.
              </p>
              <div className="memory__stats">
                <div className="memory__stat">
                  <p className="text-label-sm memory__stat-label">TOTAL DISTANCE</p>
                  <p className="text-headline-sm">12 km</p>
                </div>
                <div className="memory__stat">
                  <p className="text-label-sm memory__stat-label">PLACES VISITED</p>
                  <p className="text-headline-sm">4 / 5</p>
                </div>
              </div>
            </div>
            <div className="memory__summary-map">
              <div
                className="memory__map-img"
                style={{
                  backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuC4_c7UbsZ37cR_pOCZTpOqXi8Rnch6SkAkEOtZvcAWrnPy-bySrbNza-pGnGW0EBBi59W-_o6Gj4I_57Y3ZXY3wQ7sfFKh2iHiQUKUC14Mo3JF46vZL_HFQ0RF3y9xhRxJkrIh3aqR8sDnRVhPwyBCND5SLVy4YEEvNae4P1Q0XCwHwERQioJ8iHJXqPpuXlAvr1ndMXTyFWm8l3oFdyJGKMZ-sOozJaXWnwn34-iQZoMFCPqic5Rq')`
                }}
              />
              <div className="memory__map-gradient" />
              <div className="memory__map-badge">
                <span className="material-symbols-outlined fill" style={{ fontSize: 16, color: 'var(--primary)' }}>route</span>
                <span className="text-label-sm">Actual Route</span>
              </div>
            </div>
          </div>

          {/* Photos & Notes */}
          <div className="memory__photos-card">
            <div className="memory__photos-header">
              <h2 className="text-headline-sm" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span className="material-symbols-outlined" style={{ color: 'var(--primary)' }}>photo_library</span>
                Photos &amp; Notes
              </h2>
              <span className="text-label-sm" style={{ color: 'var(--primary)', cursor: 'pointer' }}>View All</span>
            </div>
            <div className="memory__photos-stack">
              <div className="memory__photo memory__photo--1">
                <div
                  className="memory__photo-img"
                  style={{
                    backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuDwo-ACFFCaBtxRFPXIu5wQJ-Z9_4KVO2uLiA7rHh06nPJ2qQH7YFUkMLgh66vZhOgL-f15ic7dKdw-CgJZgKDyO7k2gQHWK-KOIQEmHjBuavfTiVD5BYSePJodd3k4CqIGtXkDaZTVaNNkx0xjSEMgmoR8knR-xnkQG4aKyVA-qO8ESBPDu7vLy8fKk252PUO_qabC6HN6txrWM2YHaAKMF97q-578-9yOJGAscpa6PZuWeFEkow3l')`
                  }}
                />
                <p className="text-label-sm memory__photo-caption">Morning light at Hawa Mahal.</p>
              </div>
              <div className="memory__photo memory__photo--2">
                <div
                  className="memory__photo-img memory__photo-img--landscape"
                  style={{
                    backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuD6-GokFa9WobZZ8Hv3prONEPNOdcKnZGY4YnM40SKU3iXExiHTQmCqg-x08WipPkTowMN4vnOH3lxOboPTNBn0GaAXpJBvFc7QO72b404MPg8Vl4Y8e4sittFPHqHrccxPQmLF8wqiszfkPFjAhHHRxh8wgjDWujW4icWD84eMbHRPaQR04Oj0nEFu4ibo0F1ovlJofo5JfsuLN9iSh92KLrdteTwmc_MADmNosVOXFMeMJGxBDla8')`
                  }}
                />
                <p className="text-label-sm memory__photo-caption">Best thali in town!</p>
              </div>
            </div>
          </div>

          {/* Planned vs Actual Timeline */}
          <div className="memory__timeline-section">
            <div className="memory__timeline-title-row">
              <span className="material-symbols-outlined fill" style={{ color: 'var(--primary)' }}>compare_arrows</span>
              <h2 className="text-headline-md">Planned vs Actual Journey</h2>
            </div>

            <div className="memory__timeline">
              <div className="memory__timeline-rail" />

              {TIMELINE.map((item) => (
                <div key={item.id} className={`memory__tl-item ${item.status === 'skipped' ? 'memory__tl-item--skipped' : ''}`}>
                  {/* Planned side */}
                  <div className="memory__tl-planned">
                    <p className={`text-body-sm ${item.strikeThrough ? 'line-through' : ''}`} style={{ color: 'var(--on-surface-variant)', opacity: item.strikeThrough ? 0.6 : 1 }}>
                      {item.planned}
                    </p>
                  </div>

                  {/* Node */}
                  <div className={`memory__tl-node ${item.status === 'skipped' ? 'memory__tl-node--skipped' : 'memory__tl-node--visited'}`} />

                  {/* Card */}
                  <div className={`memory__tl-card ${item.status === 'skipped' ? 'memory__tl-card--skipped' : ''} ${item.delayed ? 'memory__tl-card--delayed' : ''}`}>
                    <div className="memory__tl-card-header">
                      <h3 className={`text-headline-sm ${item.status === 'skipped' ? 'line-through' : ''}`}
                          style={{ color: item.status === 'skipped' ? 'var(--on-surface-variant)' : 'var(--on-background)' }}>
                        {item.name}
                      </h3>
                      {item.status === 'visited' && (
                        <span className="memory__tl-badge memory__tl-badge--visited text-label-sm">
                          <span className="material-symbols-outlined" style={{ fontSize: 14 }}>check_circle</span> Visited
                        </span>
                      )}
                      {item.status === 'skipped' && (
                        <span className="memory__tl-badge memory__tl-badge--skipped text-label-sm">
                          <span className="material-symbols-outlined" style={{ fontSize: 14 }}>cancel</span> Skipped
                        </span>
                      )}
                    </div>
                    {item.actual && (
                      <div className="memory__tl-actual text-label-md">
                        <span className="material-symbols-outlined" style={{ fontSize: 16 }}>{item.delayed ? 'update' : 'schedule'}</span>
                        {item.actual}
                      </div>
                    )}
                    <p className="text-body-sm" style={{ color: 'var(--on-surface-variant)', marginTop: 8 }}>{item.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="memory__cta">
          <button className="memory__cta-btn text-label-md" onClick={() => onNavigate('plan')}>
            <span className="material-symbols-outlined fill">add_circle</span>
            Start a New Trip
          </button>
        </div>
      </div>
    </div>
  )
}

export default TripMemoryPage
