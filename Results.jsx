import { useNavigate, useLocation } from "react-router-dom";

export default function Results() {
  const navigate = useNavigate();
  const location = useLocation();

  const searchData = location.state || {};
  const fromCity = searchData.from || "";
  const toCity = searchData.to || "";

  const allFlights = [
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
      to: "DEL",
      departure: "08:00",
      arrival: "10:15",
      duration: "2h 15m",
      stops: "Non-stop",
      price: "₹5,500",
    },
    {
      airline: "Air India",
      logo: "🇮🇳",
      from: "HYD",
      to: "BOM",
      departure: "09:30",
      arrival: "11:00",
      duration: "1h 30m",
      stops: "Non-stop",
      price: "₹4,800",
    },
    {
      airline: "Vistara",
      logo: "🟣",
      from: "DEL",
      to: "BLR",
      departure: "11:00",
      arrival: "13:45",
      duration: "2h 45m",
      stops: "Non-stop",
      price: "₹6,200",
    },
    {
      airline: "SpiceJet",
      logo: "🔴",
      from: "MAA",
      to: "GOI",
      departure: "14:00",
      arrival: "15:40",
      duration: "1h 40m",
      stops: "Non-stop",
      price: "₹4,500",
    },
    {
      airline: "Akasa Air",
      logo: "🟠",
      from: "BOM",
      to: "DEL",
      departure: "16:30",
      arrival: "18:40",
      duration: "2h 10m",
      stops: "Non-stop",
      price: "₹5,900",
    },
    {
      airline: "Qatar Airways",
      logo: "🇶🇦",
      from: "DEL",
      to: "DOH",
      departure: "03:10",
      arrival: "05:20",
      duration: "4h 40m",
      stops: "Non-stop",
      price: "₹28,500",
    },
    {
      airline: "Singapore Airlines",
      logo: "🇸🇬",
      from: "MAA",
      to: "SIN",
      departure: "23:00",
      arrival: "05:45",
      duration: "4h 15m",
      stops: "Non-stop",
      price: "₹24,999",
    },
  ];

  const flights =
    fromCity && toCity
      ? allFlights.filter(
          (flight) =>
            flight.from.toLowerCase() === fromCity.toLowerCase() &&
            flight.to.toLowerCase() === toCity.toLowerCase()
        )
      : allFlights;

  return (
    <div className="results-page">
      <div className="container">
        <h1 className="results-title">Available Flights</h1>

        {fromCity && toCity && (
          <h3>
            {fromCity} → {toCity}
          </h3>
        )}

        {flights.length === 0 ? (
          <h2>No Flights Found</h2>
        ) : (
          flights.map((flight, index) => (
            <div key={index} className="flight-card">
              <div className="airline-info">
                <div className="airline-logo">
                  {flight.logo}
                </div>

                <div>
                  <h3>{flight.airline}</h3>
                  <small>Direct Flight</small>
                </div>
              </div>

              <div className="time-info">
                <strong>{flight.departure}</strong>
                <p>{flight.from}</p>
              </div>

              <div className="duration-info">
                <div>─────✈─────</div>
                <p>{flight.duration}</p>
                <small>{flight.stops}</small>
              </div>

              <div className="time-info">
                <strong>{flight.arrival}</strong>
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
          ))
        )}
      </div>
    </div>
  );
}