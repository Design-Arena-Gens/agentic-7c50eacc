'use client';

import { formatDate } from "@/lib/date";
import { Booking } from "@/types/booking";

interface StatsBarProps {
  bookings: Booking[];
}

const isToday = (dateString: string, reference: Date) => {
  const target = new Date(dateString);
  return (
    target.getDate() === reference.getDate() &&
    target.getMonth() === reference.getMonth() &&
    target.getFullYear() === reference.getFullYear()
  );
};

const getNextAppointment = (bookings: Booking[], referenceTime: number) => {
  const future = bookings
    .filter((booking) => new Date(booking.appointmentStart).getTime() >= referenceTime)
    .sort(
      (a, b) =>
        new Date(a.appointmentStart).getTime() - new Date(b.appointmentStart).getTime(),
    );
  return future[0];
};

export const StatsBar = ({ bookings }: StatsBarProps) => {
  const referenceDate = new Date();
  const referenceTime = referenceDate.getTime();
  const next = getNextAppointment(bookings, referenceTime);
  const totalToday = bookings.filter((booking) => isToday(booking.appointmentStart, referenceDate)).length;
  const pendingReminders = bookings.filter(
    (booking) => booking.reminderStatus !== "sent",
  ).length;

  return (
    <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm">
        <p className="text-sm font-medium text-zinc-500">Appuntamenti di oggi</p>
        <p className="mt-2 text-3xl font-semibold text-zinc-900">{totalToday}</p>
        <p className="mt-1 text-sm text-zinc-500">
          Aggiorna gli slot liberi nel calendario
        </p>
      </div>
      <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm">
        <p className="text-sm font-medium text-zinc-500">Promemoria da inviare</p>
        <p className="mt-2 text-3xl font-semibold text-zinc-900">{pendingReminders}</p>
        <p className="mt-1 text-sm text-zinc-500">
          Ricontatta i clienti sui canali preferiti
        </p>
      </div>
      <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 shadow-sm">
        <p className="text-sm font-medium text-rose-500">Prossimo appuntamento</p>
        {next ? (
          <>
            <p className="mt-1 text-lg font-semibold text-rose-600">{next.clientName}</p>
            <p className="text-sm text-rose-500">
              {formatDate(next.appointmentStart)} · {next.service}
            </p>
          </>
        ) : (
          <p className="mt-2 text-sm text-rose-500">
            Nessun appuntamento pianificato, aggiungine uno nuovo.
          </p>
        )}
      </div>
    </section>
  );
};
