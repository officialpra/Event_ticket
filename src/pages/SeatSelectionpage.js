import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { events } from "../data/eventsData";
import { type } from "@testing-library/user-event/dist/type";

const SeatSelectionpage = () => {
  const { id } = useParams();
  const [eventData, seteventData] = useState({});
  const navigate = useNavigate();
  const primiumSeats = eventData.seats?.filter(
    (seat) => seat.type == "premium",
  );

  const [selectedSeats, setSelectedSeats] = useState([]);
  const generalSeat = eventData.seats?.filter((seat) => seat.type == "general");
  const handleSeatSelected = (seat) => {
    // setSeatSelected({
    //   id: idSeat,
    //   isSlected: true,
    // });
    // seatSelected(...Prev, seatSelected);
    setSelectedSeats((prev) => {
      const alredySelected = prev.find((s) => s.seatId === seat.seatId);
      if (alredySelected) {
        return prev.filter((s) => s.seatId !== seat.seatId);
      } else {
        return [...prev, { seatId: seat.seatId, type: seat.type }];
      }
    });
  };
  const handleBookingConfirm = () => {
    navigate("/ConfimBooking", {
      state: {
        selectedSeats,
        eventId: id,
      },
    });
  };

  useEffect(() => {
    seteventData(events.find((event) => event.id == id));
  }, [id]);

  return (
    <>
      <div>
        <h1>seat selection Preimium:</h1>
        <div className="flex  gap-4 bg-blue-400">
          {primiumSeats?.map((preseat) => (
            <button onClick={() => handleSeatSelected(preseat)}>
              <p
                className={`bg-gray-200  m-[10px] ${preseat.isBooked ? "bg-red-500 cursor-not-allowed" : "bg-green-400"} ${selectedSeats.find((s) => s.seatId === preseat.seatId) ? "bg-pink-500" : ""}`}
              >
                {" "}
                {preseat.seatId}
              </p>
            </button>
          ))}
        </div>

        <h1>seat selection General:</h1>
        <div className="flex gap-4">
          {generalSeat?.map((preseat) => (
            <button onClick={() => handleSeatSelected(preseat)}>
              <p
                className={`bg-gray-200  m-[10px] ${preseat.isBooked ? "bg-red-500 cursor-not-allowed" : "bg-green-400"} ${selectedSeats.find((s) => s.seatId === preseat.seatId) ? "bg-pink-500" : ""}`}
              >
                {" "}
                {preseat.seatId}
              </p>
            </button>
          ))}
        </div>

        <button
          className={`flex justify-center  ${selectedSeats.length > 0 ? "bg-green-500" : "bg-gray-600 cursor-not-allowed"}`}
          onClick={() => handleBookingConfirm()}
        >
          Book Confirm
        </button>
      </div>

      {!selectedSeats.length > 0 ? (
        <div> Please select the seat</div>
      ) : (
        <div>
          Total seats: {selectedSeats.length}
          {selectedSeats.map((s) => (
            <p>
              {" "}
              seat: {s.seatId}
              <br></br>
              Amount : {s.type === "premium" ? "2000  " : "1000  "}
              {s.type}
            </p>
          ))}
        </div>
      )}
    </>
  );
};

export default SeatSelectionpage;
