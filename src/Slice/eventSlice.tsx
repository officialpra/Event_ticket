import { createSlice } from "@reduxjs/toolkit";
import { events } from "../data/eventsData";
import { seat } from "../types";

const initialState = {
  eventData: events,
};

const eventSeatSelection = createSlice({
  name: "seatSelection",
  initialState,
  reducers: {
    updateSeatSelectedIsbooked: (state, action) => {
      const { eventId, selectedSeats } = action.payload;
      state.eventData = state.eventData.map((event) => {
        if (event.id !== eventId) return event;

        return {
          ...event,
          seats: event.seats.map((seat) => {
            const isSelected = selectedSeats.some(
              (s:seat) => s.seatId === seat.seatId,
            );

            if (isSelected) {
              return { ...seat, isBooked: true };
            }
            return seat;
          }),
        };
      });
    },
  },
});

export const { updateSeatSelectedIsbooked } = eventSeatSelection.actions;
export default eventSeatSelection.reducer;
