interface seat {
    seatId: string;
    type?: string;
    isBooked?: boolean;

}

interface Event {
    id: string;
    category: string;
    name: string;
    date: string;
    description: string;
    pricing: {
        premium: number;
        general: number
    }
    seats: seat[]
}

interface EventDetails extends Omit<Event, "seats"> { }
export { Event, seat, EventDetails }