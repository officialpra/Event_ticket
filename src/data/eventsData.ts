export const events = [
  {
    id: "event1",
    category: "Hotel",
    name: "Luxury Dinner Night",
    date: "2026-04-10",
    description: "Enjoy a premium dinner experience at a 5-star hotel.",
    pricing: { premium: 2000, general: 1000 },
    seats: [
      { seatId: "A1", type: "premium", isBooked: false },
      { seatId: "A2", type: "premium", isBooked: true },
      { seatId: "A3", type: "premium", isBooked: false },
      { seatId: "A4", type: "premium", isBooked: false },

      { seatId: "B1", type: "general", isBooked: false },
      { seatId: "B2", type: "general", isBooked: true },
      { seatId: "B3", type: "general", isBooked: false },
      { seatId: "B4", type: "general", isBooked: false },

      { seatId: "C1", type: "general", isBooked: false },
      { seatId: "C2", type: "general", isBooked: false },
      { seatId: "C3", type: "general", isBooked: true },
      { seatId: "C4", type: "general", isBooked: false },
    ],
  },

  {
    id: "event2",
    category: "stand-up comedy",
    name: "Comedy Night",
    date: "2026-05-15",
    description: "Laugh out loud with the best comedians in town.",
    pricing: { premium: 1500, general: 800 },
    seats: [
      { seatId: "A1", type: "premium", isBooked: false },
      { seatId: "A2", type: "premium", isBooked: false },
      { seatId: "A3", type: "premium", isBooked: true },

      { seatId: "B1", type: "general", isBooked: false },
      { seatId: "B2", type: "general", isBooked: false },
      { seatId: "B3", type: "general", isBooked: true },

      { seatId: "C1", type: "general", isBooked: false },
      { seatId: "C2", type: "general", isBooked: false },
    ],
  },
  {
    id: "event3",
    category: "Hotel",

    name: "Corporate Networking Event",
    date: "2026-04-20",
    description: "Expand your network with professionals.",
    pricing: { premium: 2000, general: 1000 },
    seats: [
      { seatId: "A1", type: "premium", isBooked: true },
      { seatId: "A2", type: "premium", isBooked: false },

      { seatId: "B1", type: "general", isBooked: false },
      { seatId: "B2", type: "general", isBooked: false },
      { seatId: "B3", type: "general", isBooked: false },

      { seatId: "C1", type: "general", isBooked: false },
    ],
  },
  {
    id: "event4",
    name: "Food Festival",
    category: "Hotel",

    date: "2026-04-25",
    description: "Taste cuisines from around the world.",
    pricing: { premium: 2000, general: 1000 },
    seats: [
      { seatId: "A1", type: "premium", isBooked: false },
      { seatId: "A2", type: "premium", isBooked: false },
      { seatId: "A3", type: "premium", isBooked: false },

      { seatId: "B1", type: "general", isBooked: true },
      { seatId: "B2", type: "general", isBooked: false },
      { seatId: "B3", type: "general", isBooked: false },

      { seatId: "C1", type: "general", isBooked: false },
      { seatId: "C2", type: "general", isBooked: true },
    ],
  },
  {
    id: "event5",
    name: "DJ Night Party",
    category: "Hotel",

    date: "2026-05-01",
    description: "Dance all night with top DJs.",
    pricing: { premium: 2000, general: 1000 },
    seats: [
      { seatId: "A1", type: "premium", isBooked: true },
      { seatId: "A2", type: "premium", isBooked: false },

      { seatId: "B1", type: "general", isBooked: false },
      { seatId: "B2", type: "general", isBooked: false },
      { seatId: "B3", type: "general", isBooked: false },

      { seatId: "C1", type: "general", isBooked: true },
      { seatId: "C2", type: "general", isBooked: false },
    ],
  },
  {
    id: "event6",
    name: "Tech Conference",
    category: "Hotel",

    date: "2026-05-10",
    description: "Learn about latest trends in technology.",
    pricing: { premium: 2000, general: 1000 },
    seats: [
      { seatId: "A1", type: "premium", isBooked: false },
      { seatId: "A2", type: "premium", isBooked: false },
      { seatId: "A3", type: "premium", isBooked: true },

      { seatId: "B1", type: "general", isBooked: false },
      { seatId: "B2", type: "general", isBooked: true },
      { seatId: "B3", type: "general", isBooked: false },

      { seatId: "C1", type: "general", isBooked: false },
      { seatId: "C2", type: "general", isBooked: false },
    ],
  },
];
