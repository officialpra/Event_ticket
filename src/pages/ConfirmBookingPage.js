import React, { useContext } from "react";
import { useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
// import { events } from "../data/eventsData";
// import { EventContext } from "../context/eventContext";

const ConfirmBookingPage = () => {
  // const { eventData, setEventData } = useContext(EventContext);
  const eventData = useSelector((state) => state.EventDataStore.eventData);
  const { state } = useLocation();
  // const selectedtedSeats = state?.selectedSeats || [];
  const eventId = state.eventId;
  const eventdata = eventData.find((event) => event.id === eventId).seats;
  // const totalAmount = selectedtedSeats.reduce((sum, seat) => {
  //   return sum + eventdata.pricing[seat.type];
  // }, 0);
  const totalAmount = eventdata.reduce((sum, seat) => {
    if (!seat.isBooked) return sum;
    return sum + (seat.type === "premium" ? 2000 : 1000);
  }, 0);

  return (
    <div>
      ConfirmBookingPage
      {eventdata?.map((s) => (
        <p> {s.isBooked ? s.seatId : ""}</p>
      ))}
      {totalAmount}
    </div>
  );
};

export default ConfirmBookingPage;
