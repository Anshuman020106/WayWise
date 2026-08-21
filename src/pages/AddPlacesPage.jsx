import { useState } from 'react'
import './AddPlacesPage.css'

const CATEGORIES = ['All Recommendations', 'Historical Forts', 'Local Cuisine', 'Markets', 'Museums']

const PLACES = [
  {
    id: 1,
    name: 'Amber Fort',
    description: 'A magnificent 16th-century fort built from pale yellow and pink sandstone, offering stunning views and intricate mirror work.',
    rating: 4.9,
    duration: '2-3 Hours',
    tags: ['Historical', 'Must See'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCLGS0K4R4IcJtb0u6XHdH8uOKXdx-k_S_oKhv34pGj7Pim_V5sNE3BuzmQ2creAmF8J-f3CGU_cMUNjoJlGfGGM6onmqyoJ58_qYuidH7HWEQ3HTXA-dLV4wqXrtTjkbb3wYr8LtjyU0sP_kt3rKQKBFqP7nlrIANFZo54Z_TIu_Kb9jwVdp-MS57UcXqMz_kEgD5gpU6KUr15Jk8nnjg6AjZIjK1Yx0R4shCmSEgNSjBj3YUqHt_U',
    large: true,
  },
  {
    id: 2,
    name: 'City Palace',
    description: 'A sprawling complex of courtyards, gardens, and buildings right in the center of the Old City.',
    rating: 4.8,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDWHneksz3Gq2bWQl_aZigEOPLcY1be_LPyZsUoxJgRoWZuOT_wvEyBqFrCTOD8MV9R53zjz7IwhnF11kGcA2q826O4I5TVL5uqKPf1DHYxnL0TxdPDwjBVgDiOdwX3FLNKPHSgTijLXSwltaeOjEoowZN8Qmsk_f5M7LuYNYRfkcYQLJhL-C0vuSmXjRXpdQITSZVlTPiCleXbv-R-udNVDVCEBR2cSemToZec1ZQ4Y53FthdkLtf_',
  },
  {
    id: 3,
    name: 'Hawa Mahal',
    description: 'The Palace of Winds, known for its iconic honeycomb-like facade built from red and pink sandstone.',
    rating: 4.7,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCJWfUQAYg5cINRbKQvF5wceecX22G80UVuKIo2PqleTT4ruCQvY-So3cuLcYw0pOOQ3C0uUZFppnFA0Xj8D-yd7yd1DChLGcHS7Cq8ohvMIgIPoXT5zNW4TYXrHI_F-eLFtyryZxmTksG0Vtv7zqMPQJmEpfs2tW1aIbFvKi0aOVuKUN4n9OWr9-VHgdIRYI7-w71TBWmL_2F9oG5UCsqrYzyclKnCsnMNCCxnUUP6PimSsHMqXYcU',
  },
]

const INITIAL_SELECTED = [
  { id: 's1', name: 'Jantar Mantar', category: 'Historical', duration: '1-2 Hours', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD4cHn9qNMBSGHCKCd1b3NS1nkuCf-PEcCMqcI5PTN7mNnZniwXXB72RWq0G4luwVwAMxezVShO2uFT9XRnDvKLwTct5r1JDH9pP0n7zOfImENmF9UxEFbz_eEOMqidUOC29O69ONiNJ2Pq_jsROa6Z4CR0ziwYQg_DbCKDmAmPsBqbbEHvnI4rThASJaBiBJRp_UjUUuSWUvFj3t60WUqlseDlMaamMiWGXM_PU4LThQ05IHIcsvyj' },
  { id: 's2', name: 'Albert Hall Museum', category: 'Museum', duration: '2-3 Hours', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCigOvPwJQs1AJkgVs3RAj449ImPgClum5m0Bds44Pm128sMe4_siut0eRHSH-ijeMvy3NDnhZ43H5y_uUozj9ngyVADb-Q4Z5jlvbzHj865NgWvszSIPSjJFQNQJcoAGw1hFbb_9TdNhOXPTwi-E2MCNHY5ksMwOjSWTL9MzR2lYWTeNwB4yR6Wjn2HzeMAziLWLK7AHQ6594N39gFNf_FIWG0VUU8FmuiGi8BMYoouxMuANXzZcoE' },
]

function AddPlacesPage({ onNavigate }) {
  const [activeCategory, setActiveCategory] = useState('All Recommendations')
  const [selected, setSelected] = useState(INITIAL_SELECTED)

  const [toastMessage, setToastMessage] = useState('')

  const removeSelected = (id) => {
    setSelected((prev) => prev.filter((p) => p.id !== id))
  }

  const addPlace = (place) => {
    if (!selected.find((s) => s.name === place.name)) {
      setSelected((prev) => [...prev, { id: `s${Date.now()}`, name: place.name, category: place.tags?.[0] || 'Place', duration: place.duration || '1-2 Hours', image: place.image }])
      setToastMessage(`✓ Added ${place.name} to trip`)
      setTimeout(() => setToastMessage(''), 2500)
    }
  }

  return (
    <div className="addplaces">
      {toastMessage && (
        <div className="addplaces__toast text-label-md">
          {toastMessage}
        </div>
      )}
      <div className="addplaces__container">
        {/* Left: Discovery */}
        <div className="addplaces__discovery">
          <div className="addplaces__discovery-header">
            <h1 className="text-headline-lg">Curate Your Journey</h1>
            <p className="text-body-lg" style={{ color: 'var(--on-surface-variant)' }}>Discover and add extraordinary places to your itinerary.</p>
          </div>

          {/* Search */}
          <div className="addplaces__search">
            <span className="material-symbols-outlined addplaces__search-icon">search</span>
            <input type="text" className="addplaces__search-input text-body-md" placeholder="Search for places (e.g., 'Amber Fort', 'City Palace')..." />
            <button className="addplaces__filter-btn text-label-md">
              <span className="material-symbols-outlined" style={{ fontSize: 16 }}>tune</span>
              Filters
            </button>
          </div>

          {/* Categories */}
          <div className="addplaces__categories hide-scrollbar">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                className={`addplaces__cat-chip text-label-md ${activeCategory === cat ? 'addplaces__cat-chip--active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Place Cards */}
          <div className="addplaces__cards">
            {PLACES.map((place) => (
              <div key={place.id} className={`addplaces__card ${place.large ? 'addplaces__card--large' : ''}`}>
                <div className="addplaces__card-img-wrap">
                  <img src={place.image} alt={place.name} className="addplaces__card-img" />
                  {place.large && (
                    <div className="addplaces__card-rating-badge">
                      <span className="material-symbols-outlined fill" style={{ fontSize: 14, color: 'var(--primary)' }}>star</span>
                      <span className="text-label-sm" style={{ fontWeight: 600 }}>{place.rating}</span>
                    </div>
                  )}
                </div>
                <div className="addplaces__card-body">
                  <div>
                    <div className="addplaces__card-title-row">
                      <h3 className="text-headline-sm">{place.name}</h3>
                      {place.large && (
                        <button className="addplaces__fav-btn">
                          <span className="material-symbols-outlined" style={{ fontSize: 20 }}>favorite</span>
                        </button>
                      )}
                    </div>
                    <p className="text-body-sm addplaces__card-desc">{place.description}</p>
                    {place.tags && (
                      <div className="addplaces__card-tags">
                        {place.tags.map((tag) => (
                          <span key={tag} className="addplaces__tag text-label-sm">{tag}</span>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="addplaces__card-footer">
                    {place.duration && (
                      <span className="text-label-sm addplaces__duration">
                        <span className="material-symbols-outlined" style={{ fontSize: 14 }}>schedule</span>
                        {place.duration}
                      </span>
                    )}
                    {!place.large && place.rating && (
                      <div className="addplaces__inline-rating">
                        <span className="material-symbols-outlined fill" style={{ fontSize: 14, color: 'var(--primary)' }}>star</span>
                        <span className="text-label-sm" style={{ fontWeight: 600 }}>{place.rating}</span>
                      </div>
                    )}
                    <button className="addplaces__add-btn text-label-md" onClick={() => addPlace(place)}>
                      <span className="material-symbols-outlined" style={{ fontSize: 18 }}>add</span> Add
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button className="addplaces__load-more text-label-md">Load More Recommendations</button>
        </div>

        {/* Right: Your Selection */}
        <div className="addplaces__selection">
          <div className="addplaces__selection-panel">
            <div className="addplaces__selection-header">
              <div>
                <h2 className="text-headline-md">Your Selection</h2>
                <p className="text-body-sm" style={{ color: 'var(--on-surface-variant)', marginTop: 4 }}>{selected.length} places added</p>
              </div>
              <button className="text-label-sm" style={{ color: 'var(--primary)' }} onClick={() => setSelected([])}>Clear all</button>
            </div>

            <div className="addplaces__selected-list hide-scrollbar">
              {selected.map((item) => (
                <div key={item.id} className="addplaces__selected-item">
                  <span className="material-symbols-outlined addplaces__drag-handle" style={{ fontSize: 24 }}>drag_indicator</span>
                  <div className="addplaces__selected-thumb">
                    <img src={item.image} alt={item.name} />
                  </div>
                  <div className="addplaces__selected-info">
                    <h4 className="text-body-md truncate" style={{ fontWeight: 600 }}>{item.name}</h4>
                    <p className="text-body-sm truncate" style={{ color: 'var(--on-surface-variant)' }}>{item.category} • {item.duration}</p>
                  </div>
                  <button className="addplaces__remove-btn" onClick={() => removeSelected(item.id)}>
                    <span className="material-symbols-outlined" style={{ fontSize: 20 }}>close</span>
                  </button>
                </div>
              ))}

              {/* Drop zone hint */}
              <div className="addplaces__drop-zone">
                <span className="material-symbols-outlined" style={{ fontSize: 28, color: 'var(--outline-variant)', marginBottom: 8 }}>add_circle</span>
                <p className="text-body-sm" style={{ color: 'var(--on-surface-variant)' }}>Add more places to optimize your route</p>
              </div>
            </div>

            <div className="addplaces__selection-cta">
              <button className="addplaces__optimize-btn text-label-md" onClick={() => onNavigate('current')}>
                <span className="material-symbols-outlined" style={{ fontSize: 20 }}>auto_awesome</span>
                Optimize &amp; Plan Trip
              </button>
              <p className="text-body-sm addplaces__optimize-note">WayWise will automatically map the best route.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AddPlacesPage
