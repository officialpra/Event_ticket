import React from "react";
import { useLocation } from "react-router-dom";
import { events } from "../data/eventsData";

const ConfirmBookingPage = () => {
  const { state } = useLocation();
  const selectedtedSeats = state?.selectedSeats || [];
  const eventId = state.eventId;
  const eventdata = events.find((event) => (event.id = eventId));
  const totalAmount = selectedtedSeats.reduce((sum, seat) => {
    return sum + eventdata.pricing[seat.type];
  }, 0);

  return (
    <div>
      ConfirmBookingPage
      {selectedtedSeats.map((s) => (
        <p>{s.seatId}</p>
      ))}
      {totalAmount}
    </div>
  );
};

export default ConfirmBookingPage;
