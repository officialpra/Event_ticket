import React, {  useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
// import { events } from "../data/eventsData";
import { useDispatch, useSelector } from "react-redux";
// import { EventContext } from "../context/eventContext";
import { updateSeatSelectedIsbooked } from "../Slice/eventSlice";
import { Event, seat } from "../types";
import { RootState } from "../store/reduxStore";

const SeatSelectionpage = () => {
  const { id } = useParams();
  const [eventDatas, seteventDatas] = useState<Event>({} as Event);
  const [selectedSeats, setSelectedSeats] = useState<seat[]>([]);
  // const { eventData, setEventData } = useContext(EventContext);
  const eventData = useSelector((state:RootState) => state.EventDataStore.eventData);
  const dispatch = useDispatch();

  const navigate = useNavigate();
  const primiumSeats = eventDatas.seats?.filter(
    (seat) => seat.type === "premium",
  );

  const generalSeat = eventDatas.seats?.filter(
    (seat) => seat.type === "general",
  );
  const handleSeatSelected = (seat:seat) => {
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
    // const updatedEvents = eventData.map((event) => {
    //   if (event.id != id) return event;
    //   return {
    //     ...event,
    //     seats: event.seats.map((seat) => {
    //       const isSelected = selectedSeats.some(
    //         (s) => s.seatId === seat.seatId,
    //       );

    //       return isSelected ? { ...seat, isBooked: true } : seat;
    //     }),
    //   };
    // });
    // setEventData(updatedEvents);
    dispatch(
      updateSeatSelectedIsbooked({
        eventId: id,
        selectedSeats: selectedSeats,
      }),
    );

    navigate("/ConfimBooking", {
      state: {
        selectedSeats,
        eventId: id,
      },
    });
  };

  useEffect(() => {
    seteventDatas(eventData.find((event:Event) => event.id === id) || {} as Event );
  }, [id,eventData]);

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

      {!selectedSeats.length ? (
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
