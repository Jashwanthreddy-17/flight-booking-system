import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Results from "../pages/Results";
import Booking from "../pages/Booking";
import Payment from "../pages/Payment";
import Confirmation from "../pages/Confirmation";
import Deals from "../pages/Deals";
import Checkin from "../pages/Checkin";
import MyTrips from "../pages/MyTrips";
import NotFound from "../pages/NotFound";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/results" element={<Results />} />

      <Route path="/booking" element={<Booking />} />

      <Route path="/payment" element={<Payment />} />

      <Route
        path="/confirmation"
        element={<Confirmation />}
      />

      <Route path="/deals" element={<Deals />} />

      <Route path="/checkin" element={<Checkin />} />

      <Route path="/trips" element={<MyTrips />} />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}