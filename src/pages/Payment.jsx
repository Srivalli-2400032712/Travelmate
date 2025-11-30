// src/pages/Payment.jsx
import { useLocation, useNavigate } from "react-router-dom";

export default function Payment() {
  const location = useLocation();
  const navigate = useNavigate();

  // booking details passed from Homestays page (if any)
  const booking = location.state?.booking;

  // Fallback demo data if someone opens /payment directly
  const data =
    booking ||
    {
      homestay: "Sample Homestay",
      location: "Goa",
      checkIn: "2025-12-20",
      checkOut: "2025-12-23",
      days: 3,
      pricePerNight: 2800,
      totalAmount: 8400,
    };

  function handlePay(e) {
    e.preventDefault();
    alert(
      `Payment successful (demo)!\n\nHomestay: ${data.homestay}\nAmount: ₹${data.totalAmount}`
    );
    navigate("/dashboard");
  }

  return (
    <section className="payment-page">
      <div className="payment-card">
        <h1>Billing &amp; Payment</h1>
        <p className="payment-subtitle">
          Please review your booking details and enter payment information.
        </p>

        <div className="payment-summary card">
          <h2>Booking summary</h2>
          <p>
            <strong>{data.homestay}</strong>
          </p>
          <p>{data.location}</p>
          <p>
            Check-in: <strong>{data.checkIn}</strong>
          </p>
          <p>
            Check-out: <strong>{data.checkOut}</strong>
          </p>
          <p>
            No. of nights: <strong>{data.days}</strong>
          </p>
          <p>
            Price per night: <strong>₹{data.pricePerNight}</strong>
          </p>
          <p className="payment-total">
            Total amount: <span>₹{data.totalAmount}</span>
          </p>
        </div>

        <form onSubmit={handlePay} className="payment-form card">
          <h2>Payment details</h2>

          <label>
            Name on card
            <input type="text" required placeholder="Sree Valli" />
          </label>

          <label>
            Card number
            <input
              type="text"
              required
              maxLength={19}
              placeholder="1111 2222 3333 4444"
            />
          </label>

          <div className="payment-row">
            <label>
              Expiry (MM/YY)
              <input type="text" required placeholder="12/27" />
            </label>
            <label>
              CVV
              <input type="password" required maxLength={4} placeholder="123" />
            </label>
          </div>

          <label>
            Billing email
            <input
              type="email"
              required
              placeholder="you@example.com"
              defaultValue={booking?.email || ""}
            />
          </label>

          <button type="submit" className="dash-btn-primary">
            Pay ₹{data.totalAmount} (demo)
          </button>
        </form>
      </div>
    </section>
  );
}
