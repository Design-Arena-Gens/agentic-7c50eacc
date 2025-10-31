'use client';

import { useMemo, useState } from "react";

import { Booking } from "@/types/booking";
import { BookingCard } from "./BookingCard";

type FilterOption = "tutti" | "oggi" | "settimana";

const filterBookings = (bookings: Booking[], filter: FilterOption) => {
  const now = new Date();
  const endOfWeek = new Date();
  endOfWeek.setDate(now.getDate() + 7);
  switch (filter) {
    case "oggi":
      return bookings.filter((booking) => {
        const date = new Date(booking.appointmentStart);
        return (
          date.getDate() === now.getDate() &&
          date.getMonth() === now.getMonth() &&
          date.getFullYear() === now.getFullYear()
        );
      });
    case "settimana":
      return bookings.filter((booking) => {
        const date = new Date(booking.appointmentStart);
        return date >= now && date <= endOfWeek;
      });
    default:
      return bookings;
  }
};

const sortByDate = (bookings: Booking[]) =>
  [...bookings].sort(
    (a, b) =>
      new Date(a.appointmentStart).getTime() - new Date(b.appointmentStart).getTime(),
  );

export const BookingList = ({ bookings }: { bookings: Booking[] }) => {
  const [filter, setFilter] = useState<FilterOption>("tutti");

  const visibleBookings = useMemo(() => {
    const filtered = filterBookings(bookings, filter);
    return sortByDate(filtered);
  }, [bookings, filter]);

  return (
    <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-zinc-900">Agenda appuntamenti</h2>
          <p className="text-sm text-zinc-500">
            Gestisci la tua giornata e tieni traccia delle prenotazioni.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {(["tutti", "oggi", "settimana"] as FilterOption[]).map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setFilter(option)}
              className={`rounded-lg px-3 py-1.5 text-sm font-medium capitalize transition ${
                filter === option
                  ? "bg-rose-500 text-white shadow-sm"
                  : "border border-zinc-200 text-zinc-600 hover:bg-zinc-100"
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-6 space-y-4">
        {visibleBookings.length === 0 ? (
          <p className="rounded-xl border border-dashed border-zinc-200 bg-zinc-50 p-6 text-center text-sm text-zinc-500">
            Nessun appuntamento in questa vista. Aggiungi una nuova prenotazione o modifica il filtro.
          </p>
        ) : (
          visibleBookings.map((booking) => <BookingCard key={booking.id} booking={booking} />)
        )}
      </div>
    </section>
  );
};
