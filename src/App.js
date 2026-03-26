import logo from "./logo.svg";
import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import EventList from "./pages/EventList";
import EventDetailsPage from "./pages/EventDetailsPage";
import SeatSelectionpage from "./pages/SeatSelectionpage";
import ConfirmBookingPage from "./pages/ConfirmBookingPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<EventList />} />
        <Route path="/eventDetails/:id" element={<EventDetailsPage />} />
        <Route path="/seatSelection/:id" element={<SeatSelectionpage />} />
        <Route path="/ConfimBooking" element={<ConfirmBookingPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
