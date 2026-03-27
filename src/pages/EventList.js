import { useContext, useEffect, useState } from "react";
import { events } from "../data/eventsData";
import EvetListCard from "../components/EventListCard";
import { EventContext } from "../context/eventContext";

function EventList() {
  const [hotelEvent, setHotelEvents] = useState([]);
  const { eventData, setEventData } = useContext(EventContext);
  useEffect(() => {
    setHotelEvents(eventData.filter((event) => event.category === "Hotel"));
  }, []);

  return (
    <div>
      <h1>Events data page</h1>
      <h1 className=" justify-center flex"> Hotel Events</h1>
      <div className="grid md:grid-cols-3 gap-3  bg-gray-300 justify-center  grid-cols-2 ">
        {hotelEvent.map((event) => (
          <EvetListCard key={event.id} event={event} />
        ))}
      </div>
    </div>
  );
}
export default EventList;
