import { useLocation, useNavigate } from "react-router-dom";

export default function Booking() {
  const location = useLocation();
  const navigate = useNavigate();

  const flight = location.state;

  return (
    <div className="booking-page">

      <div className="container">

        <h1>Passenger Details</h1>

        <div className="booking-card">

          <h2>
            {flight?.airline}
          </h2>

          <p>
            {flight?.from} → {flight?.to}
          </p>

          <p>
            {flight?.departure}
            {" - "}
            {flight?.arrival}
          </p>

          <h3>
            {flight?.price}
          </h3>

        </div>

        <div className="booking-form">

          <input
            placeholder="Full Name"
          />

          <input
            placeholder="Email Address"
          />

          <input
            placeholder="Phone Number"
          />

          <button
            onClick={() =>
              navigate("/payment", {
                state: flight,
              })
            }
          >
            Continue to Payment
          </button>

        </div>

      </div>

    </div>
  );
}