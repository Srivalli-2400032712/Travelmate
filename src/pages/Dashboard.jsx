import { useAuth } from "../context/AuthContext.jsx";
import { Link } from "react-router-dom";

const QUICK_LINKS = [
  { label: "Browse all homestays", to: "/homestays" },
  { label: "Explore attractions", to: "/attractions" },
  { label: "Read reviews", to: "/reviews" },
];

const SAMPLE_STATS = [
  { label: "Trips planned", value: 3 },
  { label: "Homestays saved", value: 8 },
  { label: "Places explored", value: 15 },
];

const RECOMMENDED = [
  {
    id: 1,
    name: "Cozy Hillview Homestay",
    location: "Ooty, Tamil Nadu",
    price: 2500,
    tag: "Mountain view",
  },
  {
    id: 2,
    name: "Beachside Retreat",
    location: "Goa",
    price: 3200,
    tag: "Near beach • Sunset views",
  },
  {
    id: 3,
    name: "Backwater Cottage",
    location: "Alleppey, Kerala",
    price: 2800,
    tag: "Quiet & scenic • Backwaters",
  },
];

export default function Dashboard() {
  const { user } = useAuth();
  const firstName = user?.name?.split(" ")[0] || "Traveller";

  return (
    <section className="dashboard-page">
      {/* Top greeting section */}
      <div className="dash-hero card">
        <div>
          <p className="dash-subtitle">
            {user?.role ? user.role.toUpperCase() + " PORTAL" : "TOURIST PORTAL"}
          </p>
          <h1 className="dash-title">Welcome back, {firstName} 👋</h1>
          <p className="dash-text">
            Plan your next trip, discover homestays and explore attractions
            across India – all in one place.
          </p>

          <div className="dash-chip-row">
            {SAMPLE_STATS.map((s) => (
              <div key={s.label} className="dash-chip">
                <span className="dash-chip-value">{s.value}</span>
                <span className="dash-chip-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="dash-hero-right">
          <p className="dash-highlight-title">Next steps</p>
          <ul className="dash-highlight-list">
            <li>🔍 Search homestays in your favourite hill station.</li>
            <li>📍 Shortlist attractions you don&apos;t want to miss.</li>
            <li>⭐ Add reviews after each stay for other travellers.</li>
          </ul>
        </div>
      </div>

      {/* Main grid */}
      <div className="dashboard-grid">
        {/* Quick links */}
        <div className="card dash-panel">
          <h2>Quick actions</h2>
          <p className="dash-text">
            Jump directly to the main sections of TravelMate.
          </p>
          <div className="dash-quick-links">
            {QUICK_LINKS.map((link) => (
              <Link key={link.to} to={link.to}>
                <button type="button" className="dash-btn-secondary">
                  {link.label}
                </button>
              </Link>
            ))}
          </div>
        </div>

        {/* Recommended homestays */}
        <div className="card dash-panel">
          <h2>Recommended homestays for you</h2>
          <p className="dash-text">
            Based on popular destinations chosen by tourists.
          </p>
          <div className="dash-homestay-list">
            {RECOMMENDED.map((h) => (
              <div key={h.id} className="dash-homestay-card">
                <div className="dash-homestay-main">
                  <h3>{h.name}</h3>
                  <p className="dash-homestay-location">{h.location}</p>
                  <p className="dash-homestay-tag">{h.tag}</p>
                </div>
                <div className="dash-homestay-side">
                  <p className="dash-price">₹{h.price}</p>
                  <p className="dash-price-sub">per night</p>
                  <Link to="/homestays">
                    <button type="button" className="dash-btn-primary">
                      View options
                    </button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Trip notes / upcoming trips */}
        <div className="card dash-panel">
          <h2>Trip notes</h2>
          <p className="dash-text">
            Keep a quick note of where you want to go next. This can later be
            wired to your backend.
          </p>
          <ul className="dash-note-list">
            <li>✅ Weekend trip to Coorg with friends.</li>
            <li>✅ Monsoon visit to Munnar tea estates.</li>
            <li>🕐 Plan Andaman trip for winter break.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}