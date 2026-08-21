import { useState } from 'react'
import './TripSetupPage.css'

const INTERESTS = ['Forts', 'Food', 'Shopping', 'Photography', 'Nature', 'History', 'Culture']

function TripSetupPage({ onNavigate }) {
  const [selectedInterests, setSelectedInterests] = useState(['Forts', 'Food', 'Nature'])

  const toggleInterest = (interest) => {
    setSelectedInterests((prev) =>
      prev.includes(interest) ? prev.filter((i) => i !== interest) : [...prev, interest]
    )
  }

  return (
    <div className="setup">
      <div className="setup__container">
        <div className="setup__header">
          <h1 className="text-headline-xl setup__title">Design Your Journey</h1>
          <p className="text-body-lg setup__subtitle">Set your parameters to craft the perfect effortless exploration.</p>
        </div>

        <div className="setup__grid">
          {/* Left: Setup Form */}
          <div className="setup__form">
            {/* Starting Point */}
            <div className="setup__card">
              <label className="text-label-md setup__label">Starting Point</label>
              <div className="setup__input-wrap">
                <span className="material-symbols-outlined setup__input-icon">location_on</span>
                <input type="text" className="setup__input text-body-md" placeholder="Enter city or address" />
              </div>
              <button className="setup__location-btn text-label-md">
                <span className="material-symbols-outlined" style={{ fontSize: 18 }}>my_location</span>
                Use Current Location
              </button>
            </div>

            {/* Available Time */}
            <div className="setup__card">
              <label className="text-label-md setup__label" style={{ marginBottom: 16 }}>Available Time</label>
              <div className="setup__time-row">
                <div className="setup__time-field">
                  <label className="text-label-sm" style={{ color: 'var(--on-surface-variant)', marginBottom: 4, display: 'block' }}>Start Time</label>
                  <input type="time" className="setup__time-input text-body-md" defaultValue="10:00" />
                </div>
                <div className="setup__time-field">
                  <label className="text-label-sm" style={{ color: 'var(--on-surface-variant)', marginBottom: 4, display: 'block' }}>End Time</label>
                  <input type="time" className="setup__time-input text-body-md" defaultValue="20:00" />
                </div>
              </div>
            </div>

            {/* Interests */}
            <div className="setup__card">
              <div className="setup__interests-header">
                <label className="text-label-md setup__label">Interests</label>
                <span className="text-label-sm" style={{ color: 'var(--on-surface-variant)' }}>Select multiple</span>
              </div>
              <div className="setup__chips">
                {INTERESTS.map((interest) => (
                  <button
                    key={interest}
                    className={`setup__chip text-label-md ${selectedInterests.includes(interest) ? 'setup__chip--selected' : ''}`}
                    onClick={() => toggleInterest(interest)}
                  >
                    {interest}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Planning Options */}
          <div className="setup__options">
            <h2 className="text-headline-sm setup__options-title">Planning Options</h2>

            {/* Recommend Places */}
            <div className="setup__option-card" onClick={() => onNavigate('add-places')}>
              <div className="setup__option-decoration" />
              <div className="setup__option-content">
                <div className="setup__option-icon setup__option-icon--primary">
                  <span className="material-symbols-outlined fill">explore</span>
                </div>
                <h3 className="text-headline-md" style={{ color: 'var(--primary)', marginBottom: 12 }}>Recommend Places</h3>
                <p className="text-body-md" style={{ color: 'var(--on-surface-variant)', maxWidth: 400 }}>
                  Suggest suitable places based on my interests and available time. Let WayWise craft the perfect serene itinerary for you.
                </p>
              </div>
              <div className="setup__option-action">
                <button className="setup__btn-primary text-label-md" onClick={(e) => { e.stopPropagation(); onNavigate('add-places') }}>
                  Recommend Places
                  <span className="material-symbols-outlined" style={{ fontSize: 18 }}>arrow_forward</span>
                </button>
              </div>
            </div>

            {/* I Have Places */}
            <div className="setup__option-card" onClick={() => onNavigate('add-places')}>
              <div className="setup__option-decoration setup__option-decoration--secondary" />
              <div className="setup__option-content">
                <div className="setup__option-icon setup__option-icon--neutral">
                  <span className="material-symbols-outlined fill">map</span>
                </div>
                <h3 className="text-headline-md" style={{ color: 'var(--primary)', marginBottom: 12 }}>I Have Places</h3>
                <p className="text-body-md" style={{ color: 'var(--on-surface-variant)', maxWidth: 400 }}>
                  I already know the places I want to visit. Optimize the order and timing for me to ensure a stress-free journey.
                </p>
              </div>
              <div className="setup__option-action">
                <button className="setup__btn-outline text-label-md" onClick={(e) => { e.stopPropagation(); onNavigate('add-places') }}>
                  Add Places
                  <span className="material-symbols-outlined" style={{ fontSize: 18 }}>add</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TripSetupPage
