import LiveMap from '../components/LiveMap'
import { useState } from 'react'
import './LiveTripPage.css'

const TIMELINE_ITEMS = [
  { id: 1, time: '10:00 AM', name: 'Jantar Mantar', description: 'Astronomical observation site.', status: 'completed', coords: [26.9239, 75.8267], type: 'Attraction', icon: 'account_balance' },
  { id: 2, time: '11:15 AM', name: 'City Palace', description: 'Royal residence and museum complex.', status: 'current', coords: [26.9255, 75.8236], type: 'Attraction', icon: 'museum' },
  { id: 3, time: '1:00 PM', name: 'Lunch', description: 'Local Rajasthani cuisine.', status: 'planned', coords: [26.9200, 75.8270], type: 'Restaurant', icon: 'restaurant' },
  { id: 4, time: '2:00 PM', name: 'Hawa Mahal', description: 'Palace of Winds.', status: 'next', coords: [26.9230, 75.8275], type: 'Attraction', icon: 'fort' },
]

function LiveTripPage({ onNavigate }) {
  const [showBanner, setShowBanner] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [isLiveMapActive, setIsLiveMapActive] = useState(false)

  const handleSkip = () => setShowBanner(true)
  const handleAddPlace = () => setShowModal(true)

  return (
    <div className="livetrip">
      {/* Timeline Panel */}
      <section className="livetrip__timeline-panel">
        {/* Top bar */}
        <div className="livetrip__timeline-header">
          <div>
            <h1 className="text-headline-md" style={{ marginBottom: 4 }}>Trip to Jaipur</h1>
            <p className="text-body-sm" style={{ color: 'var(--on-surface-variant)' }}>October 24, 2024</p>
          </div>
          <button className="livetrip__end-btn text-label-md">End Trip</button>
        </div>

        {/* Update banner */}
        {showBanner && (
          <div className="livetrip__banner">
            <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span className="material-symbols-outlined" style={{ fontSize: 18 }}>info</span>
              Itinerary updated automatically
            </span>
            <button onClick={() => setShowBanner(false)} style={{ color: 'var(--on-primary-container)' }}>
              <span className="material-symbols-outlined" style={{ fontSize: 18 }}>close</span>
            </button>
          </div>
        )}

        {/* Timeline */}
        <div className="livetrip__timeline timeline-scroll">
          <div className="livetrip__rail" />

          {TIMELINE_ITEMS.map((item) => (
            <div key={item.id} className={`livetrip__item livetrip__item--${item.status}`}>
              {/* Time node */}
              <div className="livetrip__node-col">
                <div className={`livetrip__node livetrip__node--${item.status}`}>
                  {item.status === 'completed' && (
                    <span className="material-symbols-outlined" style={{ fontSize: 14, fontWeight: 'bold' }}>check</span>
                  )}
                  {item.status === 'current' && <div className="livetrip__node-dot" />}
                  {(item.status === 'planned' || item.status === 'next') && <div className="livetrip__node-dot livetrip__node-dot--muted" />}
                </div>
                <span className={`text-label-sm ${item.status === 'current' ? 'livetrip__time--current' : ''}`}>
                  {item.time}
                </span>
              </div>

              {/* Card */}
              <div className="livetrip__card-col">
                <div className={`livetrip__card livetrip__card--${item.status}`}>
                  {item.status === 'current' && <div className="livetrip__card-accent" />}
                  <div className="livetrip__card-header">
                    <h3 className={`text-headline-sm ${item.status === 'completed' ? 'line-through' : ''}`}
                        style={{ color: item.status === 'current' ? 'var(--primary)' : item.status === 'completed' ? 'var(--on-surface-variant)' : 'var(--on-background)' }}>
                      {item.name}
                    </h3>
                    {item.status === 'completed' && <span className="livetrip__badge livetrip__badge--muted text-label-sm">Completed</span>}
                    {item.status === 'current' && <span className="livetrip__badge livetrip__badge--active text-label-sm animate-pulse">Current</span>}
                    {item.status === 'next' && <span className="livetrip__badge livetrip__badge--next text-label-sm">Next</span>}
                  </div>
                  <p className="text-body-sm" style={{ color: 'var(--on-surface-variant)', marginBottom: 16 }}>{item.description}</p>

                  {item.status === 'current' && (
                    <div className="livetrip__card-actions">
                      <button className="livetrip__btn-visit text-label-md" onClick={() => onNavigate('memory')}>
                        <span className="material-symbols-outlined" style={{ fontSize: 18 }}>check</span> Mark Visited
                      </button>
                      <button className="livetrip__btn-skip text-label-md" onClick={handleSkip} title="Skip">
                        <span className="material-symbols-outlined" style={{ fontSize: 18 }}>close</span>
                      </button>
                    </div>
                  )}

                  {item.status === 'planned' && (
                    <div className="livetrip__card-actions livetrip__card-actions--hover">
                      <button className="livetrip__btn-edit text-label-md">
                        <span className="material-symbols-outlined" style={{ fontSize: 16 }}>edit</span> Edit
                      </button>
                      <button className="livetrip__btn-skip text-label-md" onClick={handleSkip} title="Skip">
                        <span className="material-symbols-outlined" style={{ fontSize: 16 }}>close</span>
                      </button>
                    </div>
                  )}

                  {item.status === 'next' && (
                    <div className="livetrip__card-actions livetrip__card-actions--hover">
                      <button className="livetrip__btn-skip-text text-label-md" onClick={handleSkip}>
                        <span className="material-symbols-outlined" style={{ fontSize: 16 }}>close</span> Skip
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}

          {/* + Add Place */}
          <div className="livetrip__item">
            <div className="livetrip__node-col">
              <div className="livetrip__node livetrip__node--add" />
            </div>
            <div className="livetrip__card-col">
              <button className="livetrip__add-place-btn text-label-md" onClick={handleAddPlace}>
                <span className="material-symbols-outlined">add_location</span> Add Place
              </button>
            </div>
          </div>
        </div>
      </section>

      {isLiveMapActive ? (
        <section className="livetrip__map-panel">
          <LiveMap timelineItems={TIMELINE_ITEMS} />
        </section>
      ) : (
      <section className="livetrip__map-panel" onClick={() => setIsLiveMapActive(true)} style={{ cursor: 'pointer' }}>
        {/* Map Panel */}
        <div
          className="livetrip__map-bg"
          style={{
            backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuC4_c7UbsZ37cR_pOCZTpOqXi8Rnch6SkAkEOtZvcAWrnPy-bySrbNza-pGnGW0EBBi59W-_o6Gj4I_57Y3ZXY3wQ7sfFKh2iHiQUKUC14Mo3JF46vZL_HFQ0RF3y9xhRxJkrIh3aqR8sDnRVhPwyBCND5SLVy4YEEvNae4P1Q0XCwHwERQioJ8iHJXqPpuXlAvr1ndMXTyFWm8l3oFdyJGKMZ-sOozJaXWnwn34-iQZoMFCPqic5Rq')`
          }}
        />

        {/* SVG route overlay */}
        <svg className="livetrip__route-svg" xmlns="http://www.w3.org/2000/svg">
          <path d="M 150 100 Q 180 120, 200 150" fill="none" stroke="#004550" strokeWidth="4" />
          <path d="M 200 150 Q 250 250, 300 350 T 450 450 T 600 300" fill="none" stroke="#004550" strokeWidth="4" strokeDasharray="8 8" opacity="0.6" />
        </svg>

        {/* Markers */}
        <div className="livetrip__marker livetrip__marker--completed" style={{ top: 100, left: 150 }}>1</div>
        <div className="livetrip__marker livetrip__marker--current" style={{ top: 150, left: 200 }}>
          2
          <span className="livetrip__marker-tooltip text-label-sm">City Palace (Current)</span>
        </div>
        <div className="livetrip__marker livetrip__marker--planned" style={{ top: 350, left: 300 }}>3</div>
        <div className="livetrip__marker livetrip__marker--planned" style={{ top: 450, left: 450 }}>4</div>

        {/* Map controls */}
        <div className="livetrip__map-controls-top">
          <div className="livetrip__zoom-controls">
            <button className="livetrip__zoom-btn"><span className="material-symbols-outlined" style={{ fontSize: 20 }}>add</span></button>
            <button className="livetrip__zoom-btn"><span className="material-symbols-outlined" style={{ fontSize: 20 }}>remove</span></button>
          </div>
        </div>
        <div className="livetrip__map-controls-bottom">
          <button className="livetrip__location-btn">
            <span className="material-symbols-outlined fill" style={{ color: 'var(--primary)' }}>my_location</span>
          </button>
        </div>
      </section>
      )}

      {/* Add Place Modal */}
      {showModal && (
        <div className="livetrip__modal-overlay" onClick={() => setShowModal(false)}>
          <div className="livetrip__modal" onClick={(e) => e.stopPropagation()}>
            <div className="livetrip__modal-header">
              <div>
                <h2 className="text-headline-sm">Add a Place</h2>
                <p className="text-body-sm" style={{ color: 'var(--on-surface-variant)' }}>Add another stop to your current trip.</p>
              </div>
              <button onClick={() => setShowModal(false)} style={{ color: 'var(--on-surface-variant)' }}>
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="livetrip__modal-body">
              <div className="livetrip__modal-search">
                <span className="material-symbols-outlined" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--on-surface-variant)' }}>search</span>
                <input type="text" className="text-body-md" placeholder="Search for Amber Fort, museum, restaurant..." style={{ width: '100%', padding: '8px 16px 8px 40px', background: 'var(--surface-container-low)', border: '1px solid var(--outline-variant)', borderRadius: 'var(--radius-default)' }} />
              </div>
              <div className="livetrip__modal-results">
                {[
                  { icon: 'museum', name: 'Amber Fort', type: 'Fortress | Jaipur' },
                  { icon: 'restaurant', name: 'Laxmi Mishthan Bhandar', type: 'Restaurant | Jaipur' },
                ].map((item) => (
                  <div key={item.name} className="livetrip__modal-result">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <span className="material-symbols-outlined" style={{ color: 'var(--primary)' }}>{item.icon}</span>
                      <div>
                        <p className="text-label-md">{item.name}</p>
                        <p className="text-label-sm" style={{ color: 'var(--on-surface-variant)' }}>{item.type}</p>
                      </div>
                    </div>
                    <button className="livetrip__modal-add-btn text-label-sm" onClick={() => { setShowModal(false); setShowBanner(true) }}>+ Add</button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default LiveTripPage
