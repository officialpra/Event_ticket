import { configureStore } from "@reduxjs/toolkit";
import eventSeatSelectionReducer from "../Slice/eventSlice";
import {Event} from "../types/event"

 interface RootState {
 EventDataStore: {
 eventData: Event[];
 }
 
}

 const store = configureStore({
  reducer: {
    EventDataStore: eventSeatSelectionReducer,
  },
});

export {RootState,store}
