'use client';

import { useMemo } from "react";

import { useBookings } from "@/context/BookingContext";
import { formatDateTime, getReminderWindow } from "@/lib/date";
import { Booking } from "@/types/booking";

const reminderStatusLabel: Record<Booking["reminderStatus"], string> = {
  pending: "Promemoria in ritardo",
  scheduled: "Promemoria programmato",
  sent: "Promemoria inviato",
};

export const ReminderBoard = ({ bookings }: { bookings: Booking[] }) => {
  const { markReminder } = useBookings();

  const reminders = useMemo(() => {
    const referenceTime = new Date().getTime();
    return bookings
      .filter((booking) => booking.reminderStatus !== "sent")
      .map((booking) => {
        const { reminderTime } = getReminderWindow(booking);
        return {
          booking,
          reminderTime,
          isLate: reminderTime < referenceTime,
        };
      })
      .sort((a, b) => a.reminderTime - b.reminderTime);
  }, [bookings]);

  return (
    <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-2">
        <h2 className="text-lg font-semibold text-zinc-900">Promemoria</h2>
        <p className="text-sm text-zinc-500">
          Invia un messaggio personalizzato ai clienti in base al canale preferito.
        </p>
      </div>
      <div className="mt-6 space-y-4">
        {reminders.length === 0 ? (
          <p className="rounded-xl border border-dashed border-emerald-200 bg-emerald-50 p-6 text-center text-sm text-emerald-600">
            Tutti i promemoria sono aggiornati. Continua così!
          </p>
        ) : (
          reminders.map(({ booking, reminderTime, isLate }) => (
            <div
              key={booking.id}
              className={`rounded-xl border p-4 shadow-sm transition ${
                isLate
                  ? "border-amber-300 bg-amber-50"
                  : "border-blue-200 bg-blue-50"
              }`}
            >
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-zinc-800">
                      {booking.clientName} · {booking.service}
                    </p>
                    <p className="text-xs text-zinc-500">
                      Appuntamento {formatDateTime(booking.appointmentStart)}
                    </p>
                  </div>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-zinc-600">
                    {reminderStatusLabel[booking.reminderStatus]}
                  </span>
                </div>
                <p className="text-sm text-zinc-600">
                  {isLate
                    ? "Invia subito il promemoria"
                    : `Promemoria da inviare alle ${formatDateTime(
                        new Date(reminderTime).toISOString(),
                      )}`}
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => markReminder(booking.id, "pending")}
                    className="rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-600 hover:bg-zinc-100"
                  >
                    Segna come da inviare
                  </button>
                  <button
                    type="button"
                    onClick={() => markReminder(booking.id, "sent")}
                    className="rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-600"
                  >
                    Segna inviato
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
};
