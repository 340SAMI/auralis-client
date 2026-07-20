import { Destination } from "./destination";

export interface ItineraryActivity {
  id: string;
  time?: string;
  title: string;
  description?: string;
  cost?: number;
  location?: string;
}

export interface ItineraryDay {
  dayNumber: number;
  date: string;
  activities: ItineraryActivity[];
}

export interface Trip {
  _id: string;
  userId: string;
  title: string;
  destinationIds: string[];
  destinations?: Destination[];
  startDate: string;
  endDate: string;
  budget: number;
  status: "planning" | "confirmed" | "completed";
  itinerary: ItineraryDay[];
  createdAt: string;
  updatedAt: string;
}
