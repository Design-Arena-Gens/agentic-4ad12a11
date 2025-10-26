'use client';

import { useMemo, useState } from 'react';

const bikes = [
  {
    name: 'Apex Trail 900',
    category: 'Trail',
    price: 3699,
    description: '29" carbon trail bike with 140mm travel and progressive geometry.',
    image: '/images/apex-trail-900.jpg',
  },
  {
    name: 'Velocity SL 7',
    category: 'Road',
    price: 5499,
    description: 'Race-focused aero road bike tuned for all-day speed.',
    image: '/images/velocity-sl-7.jpg',
  },
  {
    name: 'MetroFlow E2',
    category: 'Urban',
    price: 2899,
    description: 'Lightweight city e-bike with belt drive and integrated lights.',
    image: '/images/metroflow-e2.jpg',
  },
  {
    name: 'SummitHard 10',
    category: 'Hardtail',
    price: 1899,
    description: 'Responsive aluminum hardtail perfect for fast XC adventures.',
    image: '/images/summithard-10.jpg',
  },
];

const rides = [
  {
    title: 'Coastal Sunrise Cruise',
    distance: '34 km',
    difficulty: 'Easy',
    highlight: 'Panoramic ocean views and gentle rolling hills.',
  },
  {
    title: 'Highland Switchback Sprint',
    distance: '58 km',
    difficulty: 'Challenging',
    highlight: 'High-altitude climbs, technical descents, and alpine vistas.',
  },
  {
    title: 'City Twilight Loop',
    distance: '22 km',
    difficulty: 'Moderate',
    highlight: 'Explore hidden murals, cafés, and riverside paths after dusk.',
  },
];

const components = [
  {
    name: 'FeatherLite Carbon Wheelset',
    benefit: 'Slash rotational weight for instant acceleration and nimble handling.',
  },
  {
    name: 'PrecisionShift Wireless Drivetrain',
    benefit: 'Effortless, silent shifting with adaptive gear mapping.',
  },
  {
    name: 'CloudForm Ergo Saddle',
    benefit: 'Pressure relief channels mold to your sit bones for century-ready comfort.',
  },
];

const categories = ['All', ...new Set(bikes.map((bike) => bike.category))];

export default function Page() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [budget, setBudget] = useState(6000);

  const filteredBikes = useMemo(() => {
    return bikes.filter((bike) => {
      const inCategory = selectedCategory === 'All' || bike.category === selectedCategory;
      const inBudget = bike.price <= budget;
      return inCategory && inBudget;
    });
  }, [selectedCategory, budget]);

  return (
    <main className="page">
      <header className="hero">
        <div className="hero-content">
          <p className="eyebrow">Ride Further</p>
          <h1>Find your next bike, component, and ride.</h1>
          <p className="lede">
            Curated builds, tailored recommendations, and routes that invite you to explore.
            Dial in your style and budget, then roll out with confidence.
          </p>
          <div className="cta-row">
            <a className="cta primary" href="#bikes">
              Explore bikes
            </a>
            <a className="cta secondary" href="#rides">
              Plan a ride
            </a>
          </div>
        </div>
        <div className="hero-grad" aria-hidden />
      </header>

      <section id="bikes" className="section">
        <div className="section-header">
          <h2>Featured builds</h2>
          <p>Filter by riding style and budget to surface your perfect match.</p>
        </div>
        <div className="controls">
          <div className="chip-row" role="tablist" aria-label="Bike categories">
            {categories.map((category) => (
              <button
                key={category}
                role="tab"
                className={category === selectedCategory ? 'chip active' : 'chip'}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
          <label className="range">
            <span>Budget: up to ${budget.toLocaleString()}</span>
            <input
              aria-label="Budget filter"
              type="range"
              min="1500"
              max="6000"
              step="100"
              value={budget}
              onChange={(event) => setBudget(Number(event.target.value))}
            />
          </label>
        </div>
        <div className="grid">
          {filteredBikes.map((bike) => (
            <article key={bike.name} className="card">
              <div className="card-media" role="img" aria-label={bike.name}>
                <span className="placeholder">Image coming soon</span>
              </div>
              <h3>{bike.name}</h3>
              <p className="muted">{bike.category} • ${bike.price.toLocaleString()}</p>
              <p>{bike.description}</p>
              <button className="cta tertiary">See build sheet</button>
            </article>
          ))}
          {filteredBikes.length === 0 && (
            <div className="empty">
              <h3>No bikes match those filters yet.</h3>
              <p>Try nudging the budget slider or picking a different style.</p>
            </div>
          )}
        </div>
      </section>

      <section className="section alt">
        <div className="section-header">
          <h2>Component spotlight</h2>
          <p>Upgrade any build with tech-forward parts that amplify your ride.</p>
        </div>
        <ul className="list">
          {components.map((component) => (
            <li key={component.name} className="list-item">
              <div>
                <h3>{component.name}</h3>
                <p>{component.benefit}</p>
              </div>
              <button className="cta tertiary">Add to wishlist</button>
            </li>
          ))}
        </ul>
      </section>

      <section id="rides" className="section">
        <div className="section-header">
          <h2>Ride blueprints</h2>
          <p>Pick a curated loop or adapt the inspiration to your local roads.</p>
        </div>
        <div className="grid rides">
          {rides.map((ride) => (
            <article key={ride.title} className="card ride">
              <h3>{ride.title}</h3>
              <dl>
                <div>
                  <dt>Distance</dt>
                  <dd>{ride.distance}</dd>
                </div>
                <div>
                  <dt>Difficulty</dt>
                  <dd>{ride.difficulty}</dd>
                </div>
              </dl>
              <p>{ride.highlight}</p>
              <button className="cta tertiary">Download GPX</button>
            </article>
          ))}
        </div>
      </section>

      <footer className="footer">
        <p>
          Built for riders who love gear, stories, and the thrill of the next adventure.
        </p>
        <nav>
          <a href="#bikes">Bikes</a>
          <a href="#rides">Rides</a>
          <a href="mailto:hello@ridefurther.cc">Contact</a>
        </nav>
      </footer>
    </main>
  );
}
