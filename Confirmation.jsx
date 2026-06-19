import { useLocation } from "react-router-dom";

export default function Confirmation() {

  const location = useLocation();

  const flight = location.state;

  return (
    <div className="booking-page">

      <div className="container">

        <div className="booking-card">

          <h1>
            🎉 Booking Confirmed
          </h1>

          <br />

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

          <h2>
            Ticket ID:
            SKY
            {Math.floor(
              Math.random() *
                100000
            )}
          </h2>

        </div>

      </div>

    </div>
  );
}