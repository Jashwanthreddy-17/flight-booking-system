import { useLocation, useNavigate } from "react-router-dom";

export default function Payment() {
  const location = useLocation();
  const navigate = useNavigate();

  const flight = location.state;

  return (
    <div className="booking-page">

      <div className="container">

        <h1>Payment</h1>

        <div className="booking-card">

          <h2>
            Total Amount
          </h2>

          <h1>
            {flight?.price}
          </h1>

        </div>

        <div className="booking-form">

          <input
            placeholder="Card Number"
          />

          <input
            placeholder="Card Holder Name"
          />

          <input
            placeholder="CVV"
          />

          <button
            onClick={() =>
              navigate(
                "/confirmation",
                {
                  state: flight,
                }
              )
            }
          >
            Pay Now
          </button>

        </div>

      </div>

    </div>
  );
}