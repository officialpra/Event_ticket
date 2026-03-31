import {  useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { Event } from "../types";
import { EventDetails } from "../types/event";
import { RootState } from "../store/reduxStore";
// import { EventContext } from "../context/eventContext";
// import { events } from "../data/eventsData";

function EventDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  //   const { eventData, setEventData } = useContext(EventContext);
  const eventData = useSelector((state:RootState) => state.EventDataStore.eventData);
  const [eventdetails, setEventDetails] = useState<EventDetails >({} as EventDetails);
// const [eventdetails, setEventDetails] = useState<EventDetails  | null>(null); use check in the eventdetisl ?
//     const [eventdetails, setEventDetails] = useState<EventDetails>({
//   id: '',
//   category: '',
//   name: '',
//   date: '',
//   description: '',
//   pricing: { premium: 0, general: 0 }
// });



  const handleSeatSelection = () => {
    navigate(`/seatSelection/${id}`);
  };

  useEffect(() => {
    const findEventDetails = (eventId:string) => {
    const details = eventData.find((event:Event) => event.id === eventId);
    return details;
  };
    if(id){
      const found =findEventDetails(id)
      if(found){
              setEventDetails(found);


      }

    }
    // setEventDetails(findEventDetails(id || ''));
  }, [id,eventData]);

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
