import { useContext, useEffect, useState } from "react";
// import { events } from "../data/eventsData";
import EvetListCard from "../components/EventListCard";
// import { EventContext } from "../context/eventContext";
import { useSelector } from "react-redux";

function EventList() {
  const [hotelEvent, setHotelEvents] = useState([]);
  // const { eventData, setEventData } = useContext(EventContext);

  // redux data
  const dataFromReduxStore = useSelector(
    (state) => state.EventDataStore.eventData,
  );
  useEffect(() => {
    setHotelEvents(
      dataFromReduxStore.filter((event) => event.category === "Hotel"),
    );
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
