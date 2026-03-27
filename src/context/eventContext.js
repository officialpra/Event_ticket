import { createContext, useState } from "react";
import { events } from "../data/eventsData";

export const EventContext = createContext();
export const EventProvider = ({ children }) => {
  const [eventData, setEventData] = useState(events);
  return (
    <EventContext.Provider value={{ eventData, setEventData }}>
      {children}
    </EventContext.Provider>
  );
};
