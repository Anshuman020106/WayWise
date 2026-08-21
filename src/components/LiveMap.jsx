import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet'
import { useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import './LiveMap.css'

function LiveMap({ timelineItems = [] }) {
  const mapRef = useRef(null)
  
  // Use mock current location (e.g., somewhere near City Palace in Jaipur)
  const currentLocation = [26.9250, 75.8240]

  // Filter items that have coordinates
  const markers = timelineItems.filter(item => item.coords)
  const routeCoords = markers.map(item => item.coords)

  // Find next stop
  const nextStop = markers.find(item => item.status === 'next') || markers.find(item => item.status === 'planned')

  // Calculate some fake summary stats based on planned/next items
  const remainingStops = markers.filter(item => item.status === 'next' || item.status === 'planned').length

  // Create custom icons based on status
  const createCustomIcon = (item) => {
    return L.divIcon({
      className: '',
      html: `
        <div class="custom-marker custom-marker--${item.status}" style="width: 32px; height: 32px;">
          <span class="material-symbols-outlined">${item.icon || 'location_on'}</span>
        </div>
      `,
      iconSize: [32, 32],
      iconAnchor: [16, 16],
      popupAnchor: [0, -16]
    })
  }

  // Live pulsing dot icon
  const liveIcon = L.divIcon({
    className: '',
    html: `<div class="live-location-dot"></div>`,
    iconSize: [16, 16],
    iconAnchor: [8, 8]
  })

  const handleLocate = () => {
    if (mapRef.current) {
      mapRef.current.flyTo(currentLocation, 15, { animate: true, duration: 1.5 })
    }
  }

  return (
    <div className="live-map-container">
      {/* Floating Overlays */}
      <div className="live-map__overlay" style={{ inset: 0 }}>
        
        {/* Live Status Indicator */}
        <div className="live-map__status-card">
          <div className="live-map__status-dot"></div>
          LIVE
        </div>

        {/* Next Destination Card */}
        {nextStop && (
          <div className="live-map__next-stop">
            <div className="live-map__next-stop-label">Next Stop</div>
            <div className="live-map__next-stop-name">{nextStop.name}</div>
            <div className="live-map__next-stop-meta">
              2.1 km • 8 min
            </div>
            <button className="live-map__popup-btn" style={{ background: 'var(--surface-variant)', color: 'var(--on-surface-variant)' }}>Navigate</button>
          </div>
        )}

        {/* Trip Summary Card */}
        {remainingStops > 0 && (
          <div className="live-map__summary-card">
            <span><span className="material-symbols-outlined">flag</span> {remainingStops} stops left</span>
            <span><span className="material-symbols-outlined">route</span> 12.4 km</span>
            <span><span className="material-symbols-outlined">schedule</span> 2h 15m</span>
          </div>
        )}

        {/* Recenter Control */}
        <div className="live-map__controls-right">
          <button 
            className="live-map__locate-btn"
            onClick={handleLocate}
            title="Recenter on My Location"
          >
            <span className="material-symbols-outlined">my_location</span>
          </button>
        </div>
      </div>

      <MapContainer
        center={currentLocation}
        zoom={14}
        scrollWheelZoom={true}
        zoomControl={true}
        ref={mapRef}
        style={{ width: '100%', height: '100%', zIndex: 1 }}
      >
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Route Line */}
        {routeCoords.length > 1 && (
          <Polyline 
            positions={routeCoords} 
            pathOptions={{ color: 'var(--primary)', weight: 4, dashArray: '8 8', opacity: 0.6 }} 
          />
        )}

        {/* User Current Location */}
        <Marker position={currentLocation} icon={liveIcon} zIndexOffset={1000} />

        {/* Destination Markers */}
        {markers.map((item) => (
          <Marker 
            key={item.id} 
            position={item.coords} 
            icon={createCustomIcon(item)}
            zIndexOffset={item.status === 'current' ? 500 : 100}
          >
            <Popup className="live-map__popup">
              <div className="live-map__popup-content">
                <h4>{item.name}</h4>
                <p>{item.type || 'Destination'}</p>
                <button className="live-map__popup-btn">View Details</button>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  )
}

export default LiveMap