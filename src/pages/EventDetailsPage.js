import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { events } from "../data/eventsData";

function EventDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [eventdetails, setEventDetails] = useState({});
  const findEventDetails = (eventId) => {
    const details = events.find((event) => event.id === eventId);
    return details;
  };

  const handleSeatSelection = () => {
    navigate(`/seatSelection/${id}`);
  };

  useEffect(() => {
    setEventDetails(findEventDetails(id));
  }, [id]);

  return (
    <div className="">
      <h1>Name:{eventdetails.name}</h1>
      <h1> Date:{eventdetails.date}</h1>
      <h1>Description:{eventdetails.description}</h1>
      <h1>Pricing primium :{eventdetails.pricing?.premium}</h1>
      <h1>Pricing General :{eventdetails.pricing?.general}</h1>
      <button
        className="bg-blue-200 m-[10px]"
        onClick={() => handleSeatSelection()}
      >
        Select seat
      </button>
    </div>
  );
}
export default EventDetailsPage;
