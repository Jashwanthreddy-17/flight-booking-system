import { useNavigate } from "react-router-dom";

export default function Results() {
  const navigate = useNavigate();

  const flights = [
    {
      airline: "Emirates",
      logo: "🇦🇪",
      from: "HYD",
      to: "DXB",
      departure: "09:20",
      arrival: "13:30",
      duration: "4h 10m",
      stops: "Non-stop",
      price: "₹18,999",
    },
    {
      airline: "IndiGo",
      logo: "🔵",
      from: "HYD",
      to: "DXB",
      departure: "10:15",
      arrival: "14:40",
      duration: "4h 25m",
      stops: "Non-stop",
      price: "₹17,450",
    },
    {
      airline: "Air India",
      logo: "🇮🇳",
      from: "HYD",
      to: "DXB",
      departure: "11:00",
      arrival: "15:40",
      duration: "4h 40m",
      stops: "Non-stop",
      price: "₹19,500",
    },
  ];

  return (
    <div className="results-page">
      <div className="container">

        <h1 className="results-title">
          Available Flights
        </h1>

        <p className="results-subtitle">
          Compare prices and choose your preferred flight
        </p>

        {flights.map((flight, index) => (
          <div
            key={index}
            className="flight-card"
          >

            <div className="airline-info">
              <div className="airline-logo">
                {flight.logo}
              </div>

              <div>
                <h3>{flight.airline}</h3>
                <small>
                  Direct Flight
                </small>
              </div>
            </div>

            <div className="time-info">
              <strong>
                {flight.departure}
              </strong>
              <p>{flight.from}</p>
            </div>

            <div className="duration-info">
              <div className="flight-line">
                ─────✈─────
              </div>

              <p>
                {flight.duration}
              </p>

              <small>
                {flight.stops}
              </small>
            </div>

            <div className="time-info">
              <strong>
                {flight.arrival}
              </strong>
              <p>{flight.to}</p>
            </div>

            <div className="price-info">
              {flight.price}
            </div>

            <button
              className="book-btn"
              onClick={() =>
                navigate("/booking", {
                  state: flight,
                })
              }
            >
              Book Now
            </button>

          </div>
        ))}

      </div>
    </div>
  );
}