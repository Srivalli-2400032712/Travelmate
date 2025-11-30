export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1.5rem",
          maxWidth: "1200px",
          margin: "2rem auto",
          padding: "1rem",
          flexWrap: "wrap",
        }}
      >
        {/* Left Content */}
        <div
          style={{
            flex: "1 1 450px",
            background: "#ffffffff",
            padding: "2rem",
            borderRadius: "14px",
            boxShadow: "0 6px 16px rgba(0,0,0,0.08)",
          }}
        >
          <span
            style={{
              fontSize: "0.9rem",
              background: "#dbeafe",
              color: "#1e40af",
              padding: "0.3rem 0.8rem",
              borderRadius: "6px",
              fontWeight: 600,
            }}
          >
            Smart Travel Platform
          </span>

          <h1
            style={{
              fontSize: "2.4rem",
              fontWeight: 800,
              marginTop: "1rem",
              color: "#0f172a",
            }}
          >
            Travel Mate – Connect, Stay & Explore.
          </h1>

          <p
            style={{
              marginTop: "1rem",
              fontSize: "1.1rem",
              color: "#334155",
              lineHeight: 1.6,
            }}
          >
            A platform connecting{" "}
            <strong>tourists, homestay hosts, local guides</strong> &{" "}
            <strong>admins</strong> for amazing personalized travel experiences.
          </p>
        </div>

        {/* Hero Image */}
        <div style={{ flex: "1 1 450px" }}>
          <img
            src="https://images.unsplash.com/photo-1503220317375-aaad61436b1b?auto=format&fit=crop&w=1000&q=80"
            alt="Travel Experience"
            style={{
              width: "100%",
              borderRadius: "16px",
              boxShadow: "0 8px 24px rgba(0,0,0,0.18)",
            }}
          />
        </div>
      </section>

      {/* Why Travel Mate Section */}
      <section
        style={{
          maxWidth: "1200px",
          margin: "2rem auto",
          padding: "1rem",
        }}
      >
        <div
          style={{
            background:
              "linear-gradient(135deg, #2563eb 0%, #10b981 100%)",
            color: "white",
            padding: "1.8rem 2rem",
            borderRadius: "14px",
            boxShadow: "0 8px 20px rgba(0, 0, 0, 1)",
          }}
        >
          <h2 style={{ marginBottom: "1rem" }}>What does Travel Mate do?</h2>
          <ul style={{ fontSize: "1rem", lineHeight: 1.7 }}>
            <li>Helps travellers find verified homestays.</li>
            <li>Shows nearby attractions and hidden gems.</li>
            <li>Connects tourists with trusted local guides.</li>
            <li>Admins monitor and maintain the platform.</li>
          </ul>
        </div>
      </section>

      {/* Feature Cards */}
      <section
        style={{
          maxWidth: "1200px",
          margin: "2.5rem auto",
          padding: "1rem",
        }}
      >
        <h2 style={{ fontSize: "2rem", fontWeight: 700, marginBottom: "1rem" }}>
          Features of Travel Mate
        </h2>
        <p style={{ marginBottom: "2rem", color: "#475569" }}>
          Core modules implemented for this hackathon.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {[
            {
              title: "Homestay Listings",
              desc: "Hosts can register and showcase their stays with photos and facilities.",
              img: "https://cdn-icons-png.flaticon.com/512/6634/6634336.png",
            },
            {
              title: "Search & Booking System",
              desc: "Travellers search and book instantly based on their preference.",
              img: "https://cdn-icons-png.flaticon.com/512/684/684908.png",
            },
            {
              title: "Tourist Attraction Guide",
              desc: "Shows attractions, activities & hidden spots near each homestay.",
              img: "https://cdn-icons-png.flaticon.com/512/854/854878.png",
            },
            {
              title: "Local Guide Support",
              desc: "Guides share tips, cultural insights & offer travel services.",
              img: "https://cdn-icons-png.flaticon.com/512/3448/3448618.png",
            },
          ].map((f, i) => (
            <div
              key={i}
              style={{
                background: "#ffffff",
                padding: "1.5rem",
                borderRadius: "12px",
                boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
                textAlign: "center",
              }}
            >
              <img
                src={f.img}
                alt="icon"
                style={{ width: "60px", marginBottom: "1rem" }}
              />
              <h3 style={{ fontSize: "1.2rem", fontWeight: 700 }}>{f.title}</h3>
              <p style={{ fontSize: "0.95rem", color: "#475569", marginTop: "0.5rem" }}>
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
