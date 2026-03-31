import {  useNavigate } from "react-router-dom";
import { Event } from "../types";

function EvetListCard({ event }:{event:Event}) {
  const navigate = useNavigate();
  const handleviewDetails = (eventId:string) => {
    navigate(`/eventDetails/${eventId}`);
  };

  const availableSeats = event.seats.filter((seat) => !seat.isBooked).length;
  return (
    <div className=" md:w-[40%]  bg-blue-200 p-[20px]  w-[70%]">
      <h1>{event.name}</h1>
      <h2>{event.date}</h2>
      <h2> Available seats:{availableSeats}</h2>

      <button
        className="bg-blue-400  p-[10px] m-[10px]"
        onClick={() => handleviewDetails(event.id)}
      >
        View Detilas
      </button>
    </div> 
  );
}
export default EvetListCard;
