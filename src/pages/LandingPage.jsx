import { useEffect, useRef } from 'react'
import './LandingPage.css'

function LandingPage({ onNavigate }) {
  const handleExplore = () => {
    document.getElementById('explore-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  const observerRef = useRef(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
          observerRef.current.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -50px 0px" });

    const sections = document.querySelectorAll('.reveal-section');
    sections.forEach(section => observerRef.current.observe(section));

    return () => {
      if (observerRef.current) observerRef.current.disconnect();
    };
  }, []);

  return (
    <div className="landing-page">
      {/* 1. HERO SECTION */}
      <section className="landing-hero">
        <div className="landing-hero__container">
          {/* Text Content */}
          <div className="landing-hero__text">
            <h1 className="text-headline-xl landing-hero__title">
              Plan Less. <br />
              <span className="landing-hero__title-accent">Explore More.</span>
            </h1>
            <p className="text-body-lg landing-hero__subtitle">
              WayWise helps you plan your perfect trip, adapt your itinerary as you travel, and turn every journey into a memory.
            </p>
            <div className="landing-hero__actions">
              <button className="landing-hero__btn-primary text-label-md" onClick={() => onNavigate('plan')}>
                Start Planning
                <span className="material-symbols-outlined" style={{ fontSize: 18 }}>arrow_forward</span>
              </button>
              <button className="landing-hero__btn-secondary text-label-md" onClick={handleExplore}>
                Explore WayWise
              </button>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="landing-hero__visual">
            {/* Visual concept: PLAN -> ROUTE -> EXPLORE */}
            <div className="landing-hero__map-illustration">
              <div className="route-line" />
              
              <div className="route-pin pin-paris">
                <span className="material-symbols-outlined fill">location_on</span>
                <span className="pin-label text-label-sm">Paris</span>
              </div>
              
              <div className="route-pin pin-london">
                <span className="material-symbols-outlined fill">location_on</span>
                <span className="pin-label text-label-sm">London</span>
              </div>
              
              <div className="route-pin pin-delhi">
                <span className="material-symbols-outlined fill">location_on</span>
                <span className="pin-label text-label-sm">Delhi</span>
              </div>
            </div>

            {/* Glass Card 1 */}
            <div className="landing__glass-card landing__glass-card--1 float-animation-1">
              <p className="text-label-sm card-caption">NEXT STOP</p>
              <div className="card-row">
                <span className="material-symbols-outlined" style={{ color: 'var(--primary)', fontSize: 18 }}>location_on</span>
                <p className="text-label-md" style={{ color: 'var(--on-surface)' }}>India Gate</p>
              </div>
              <p className="text-body-sm" style={{ color: 'var(--on-surface-variant)', marginLeft: 26 }}>10 min away</p>
            </div>

            {/* Glass Card 2 */}
            <div className="landing__glass-card landing__glass-card--2 float-animation-2">
              <p className="text-label-sm card-caption">TRIP STATUS</p>
              <div className="card-row">
                <span className="status-dot-green"></span>
                <p className="text-label-md" style={{ color: 'var(--on-surface)' }}>On Schedule</p>
              </div>
            </div>

            {/* Glass Card 3 */}
            <div className="landing__glass-card landing__glass-card--3 float-animation-3">
              <p className="text-label-sm card-caption">TODAY</p>
              <div className="stats-row">
                <div className="stat-item">
                  <span className="text-headline-sm" style={{ color: 'var(--primary)' }}>8</span>
                  <span className="text-label-sm">Places</span>
                </div>
                <div className="stat-item">
                  <span className="text-headline-sm" style={{ color: 'var(--primary)' }}>32</span>
                  <span className="text-label-sm">km</span>
                </div>
                <div className="stat-item">
                  <span className="text-headline-sm" style={{ color: 'var(--primary)' }}>7h</span>
                  <span className="text-label-sm">42m</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. HOW WAYWISE WORKS */}
      <section className="how-it-works reveal-section" id="explore-section">
        <div className="section-container">
          <h2 className="text-headline-lg section-title">How WayWise Works</h2>
          <div className="how-grid">
            <div className="how-card">
              <div className="how-icon-wrapper">
                <span className="material-symbols-outlined">edit_location_alt</span>
              </div>
              <h3 className="text-headline-sm">01. PLAN</h3>
              <p className="text-body-md text-muted">Create your trip and choose the places you want to visit.</p>
            </div>
            <div className="how-card">
              <div className="how-icon-wrapper">
                <span className="material-symbols-outlined">sync</span>
              </div>
              <h3 className="text-headline-sm">02. ADAPT</h3>
              <p className="text-body-md text-muted">WayWise helps you adjust your plan as your journey changes.</p>
            </div>
            <div className="how-card">
              <div className="how-icon-wrapper">
                <span className="material-symbols-outlined">explore</span>
              </div>
              <h3 className="text-headline-sm">03. EXPLORE</h3>
              <p className="text-body-md text-muted">Follow your route and enjoy your trip without the planning stress.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURE HIGHLIGHTS */}
      <section className="features-section reveal-section">
        <div className="section-container">
          <h2 className="text-headline-lg section-title">Everything You Need for a Better Trip</h2>
          <div className="features-grid">
            <div className="feature-card">
              <span className="material-symbols-outlined feature-icon">map</span>
              <h3 className="text-headline-sm">Live Navigation</h3>
              <p className="text-body-md text-muted">Follow your trip with an interactive live map.</p>
            </div>
            <div className="feature-card">
              <span className="material-symbols-outlined feature-icon">psychology</span>
              <h3 className="text-headline-sm">Smart Planning</h3>
              <p className="text-body-md text-muted">Build an itinerary around your time and places.</p>
            </div>
            <div className="feature-card">
              <span className="material-symbols-outlined feature-icon">bolt</span>
              <h3 className="text-headline-sm">Adaptive Trips</h3>
              <p className="text-body-md text-muted">Adjust your plan when your journey changes.</p>
            </div>
            <div className="feature-card">
              <span className="material-symbols-outlined feature-icon">photo_camera</span>
              <h3 className="text-headline-sm">Trip Memories</h3>
              <p className="text-body-md text-muted">Keep a visual record of your journey.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. TRAVEL STATS / TRUST SECTION */}
      <section className="stats-section reveal-section">
        <div className="section-container stats-container">
          <div className="stat-block">
            <span className="stat-number">8</span>
            <span className="stat-label">Places Planned</span>
          </div>
          <div className="stat-block">
            <span className="stat-number">32 <small>km</small></span>
            <span className="stat-label">Journey</span>
          </div>
          <div className="stat-block">
            <span className="stat-number">7<small>h</small> 42<small>m</small></span>
            <span className="stat-label">Exploration</span>
          </div>
          <div className="stat-block">
            <span className="stat-number">1</span>
            <span className="stat-label">Smart Itinerary</span>
          </div>
        </div>
      </section>

      {/* 5. DESTINATION PREVIEW */}
      <section className="destinations-section reveal-section">
        <div className="section-container">
          <h2 className="text-headline-lg section-title">Where Will You Go Next?</h2>
          <div className="destinations-grid">
            
            <div className="destination-card">
              <div className="destination-img" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&q=80&w=800')" }}></div>
              <div className="destination-content">
                <div className="destination-header">
                  <h3 className="text-headline-sm">Delhi</h3>
                  <span className="material-symbols-outlined" style={{ fontSize: 20 }}>location_on</span>
                </div>
                <p className="text-body-sm text-muted">History • Food • Culture</p>
              </div>
            </div>

            <div className="destination-card">
              <div className="destination-img" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&q=80&w=800')" }}></div>
              <div className="destination-content">
                <div className="destination-header">
                  <h3 className="text-headline-sm">Jaipur</h3>
                  <span className="material-symbols-outlined" style={{ fontSize: 20 }}>location_on</span>
                </div>
                <p className="text-body-sm text-muted">Heritage • Architecture</p>
              </div>
            </div>

            <div className="destination-card">
              <div className="destination-img" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&q=80&w=800')" }}></div>
              <div className="destination-content">
                <div className="destination-header">
                  <h3 className="text-headline-sm">Goa</h3>
                  <span className="material-symbols-outlined" style={{ fontSize: 20 }}>location_on</span>
                </div>
                <p className="text-body-sm text-muted">Beaches • Adventure</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 6. CTA SECTION */}
      <section className="cta-section reveal-section">
        <div className="section-container cta-container">
          <h2 className="text-headline-lg" style={{ color: 'var(--on-primary)' }}>Your next adventure starts here.</h2>
          <p className="text-body-lg" style={{ color: 'var(--on-primary-container)', maxWidth: 600, margin: '0 auto' }}>
            Plan your journey with WayWise and spend less time organizing and more time exploring.
          </p>
          <button className="cta-btn text-label-md" onClick={() => onNavigate('plan')}>
            Start Planning
          </button>
        </div>
      </section>

    </div>
  )
}

export default LandingPage
