'use client';

import { ReactNode, createContext, useContext, useEffect, useReducer } from "react";

import { seedBookings } from "@/lib/sampleData";
import { Booking, BookingInput } from "@/types/booking";

type BookingAction =
  | { type: "INITIALISE"; payload: Booking[] }
  | { type: "ADD"; payload: Booking }
  | { type: "UPDATE"; payload: Booking }
  | { type: "REMOVE"; payload: string }
  | { type: "SET_REMINDER_STATUS"; payload: { id: string; status: Booking["reminderStatus"] } }
  | { type: "RESET" };

interface BookingState {
  bookings: Booking[];
  isInitialised: boolean;
}

interface BookingContextValue {
  bookings: Booking[];
  addBooking: (input: BookingInput) => void;
  updateBooking: (id: string, input: Partial<BookingInput>) => void;
  removeBooking: (id: string) => void;
  markReminder: (id: string, status: Booking["reminderStatus"]) => void;
  resetDemoData: () => void;
}

const STORAGE_KEY = "salon-booking-data";

const BookingContext = createContext<BookingContextValue | undefined>(undefined);

const reducer = (state: BookingState, action: BookingAction): BookingState => {
  switch (action.type) {
    case "INITIALISE":
      return { bookings: action.payload, isInitialised: true };
    case "ADD":
      return { ...state, bookings: [action.payload, ...state.bookings] };
    case "UPDATE":
      return {
        ...state,
        bookings: state.bookings.map((item) =>
          item.id === action.payload.id ? action.payload : item,
        ),
      };
    case "REMOVE":
      return {
        ...state,
        bookings: state.bookings.filter((item) => item.id !== action.payload),
      };
    case "SET_REMINDER_STATUS":
      return {
        ...state,
        bookings: state.bookings.map((item) =>
          item.id === action.payload.id
            ? { ...item, reminderStatus: action.payload.status, updatedAt: new Date().toISOString() }
            : item,
        ),
      };
    case "RESET":
      return { bookings: seedBookings, isInitialised: true };
    default:
      return state;
  }
};

export const BookingProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(reducer, {
    bookings: seedBookings,
    isInitialised: false,
  });

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as Booking[];
        dispatch({ type: "INITIALISE", payload: parsed });
        return;
      }
    } catch (error) {
      console.error("Impossibile caricare i dati salvati", error);
    }
    dispatch({ type: "INITIALISE", payload: seedBookings });
  }, []);

  useEffect(() => {
    if (!state.isInitialised) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.bookings));
    } catch (error) {
      console.error("Impossibile salvare i dati", error);
    }
  }, [state.bookings, state.isInitialised]);

  const addBooking = (input: BookingInput) => {
    const now = new Date().toISOString();
    const booking: Booking = {
      ...input,
      id: crypto.randomUUID(),
      reminderStatus: "scheduled",
      createdAt: now,
      updatedAt: now,
    };
    dispatch({ type: "ADD", payload: booking });
  };

  const updateBooking = (id: string, input: Partial<BookingInput>) => {
    const existing = state.bookings.find((item) => item.id === id);
    if (!existing) return;
    const updated: Booking = {
      ...existing,
      ...input,
      updatedAt: new Date().toISOString(),
    };
    dispatch({ type: "UPDATE", payload: updated });
  };

  const removeBooking = (id: string) => {
    dispatch({ type: "REMOVE", payload: id });
  };

  const markReminder = (id: string, status: Booking["reminderStatus"]) => {
    dispatch({ type: "SET_REMINDER_STATUS", payload: { id, status } });
  };

  const resetDemoData = () => {
    dispatch({ type: "RESET" });
  };

  const value: BookingContextValue = {
    bookings: state.bookings,
    addBooking,
    updateBooking,
    removeBooking,
    markReminder,
    resetDemoData,
  };

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
};

export const useBookings = () => {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error("useBookings deve essere utilizzato dentro BookingProvider");
  }
  return context;
};
