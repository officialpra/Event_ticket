import { useEffect, useState } from "react";
import EvetListCard from "../components/EventListCard";
import { useSelector } from "react-redux";
import { Event } from "../types";
import { RootState } from "../store/reduxStore";

function EventList() {
  const [hotelEvent, setHotelEvents] = useState<Event[]>([]);

  const dataFromReduxStore = useSelector(
    (state:RootState) => state.EventDataStore.eventData,
  );
  useEffect(() => {
    setHotelEvents(
      dataFromReduxStore.filter((event:Event) => event.category === "Hotel"),
    );
  }, [dataFromReduxStore]);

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
