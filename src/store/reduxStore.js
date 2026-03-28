import { configureStore } from "@reduxjs/toolkit";
import eventSeatSelectionReducer from "../Slice/eventSlice";

export const store = configureStore({
  reducer: {
    EventDataStore: eventSeatSelectionReducer,
  },
});
