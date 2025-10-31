'use client';

import { useMemo, useState } from "react";

import { useBookings } from "@/context/BookingContext";
import { formatDateTime, minutesToHours } from "@/lib/date";
import { Booking } from "@/types/booking";

interface BookingCardProps {
  booking: Booking;
}

const reminderLabel: Record<Booking["reminderStatus"], string> = {
  pending: "Da inviare",
  scheduled: "Programmato",
  sent: "Inviato",
};

const reminderColors: Record<Booking["reminderStatus"], string> = {
  pending: "bg-amber-100 text-amber-700",
  scheduled: "bg-blue-100 text-blue-700",
  sent: "bg-emerald-100 text-emerald-700",
};

export const BookingCard = ({ booking }: BookingCardProps) => {
  const { markReminder, removeBooking } = useBookings();
  const [expanded, setExpanded] = useState(false);

  const actions = useMemo(() => {
    const results = [];
    if (booking.phone) {
      results.push({
        label: "Chiama",
        href: `tel:${booking.phone}`,
      });
      if (booking.preferredChannel === "whatsapp") {
        const message = encodeURIComponent(
          `Ciao ${booking.clientName}, ti ricordiamo l'appuntamento per ${booking.service} il ${formatDateTime(
            booking.appointmentStart,
          )}. Ti aspettiamo in salone!`,
        );
        results.push({
          label: "WhatsApp",
          href: `https://wa.me/${booking.phone.replace(/\D/g, "")}?text=${message}`,
        });
      }
    }
    if (booking.email) {
      const subject = encodeURIComponent("Promemoria appuntamento dal salone");
      const body = encodeURIComponent(
        `Ciao ${booking.clientName},\n\nTi aspettiamo per ${booking.service} il ${formatDateTime(
          booking.appointmentStart,
        )}.\n\nA presto!`,
      );
      results.push({
        label: "Email",
        href: `mailto:${booking.email}?subject=${subject}&body=${body}`,
      });
    }
    return results;
  }, [booking]);

  return (
    <article className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-lg font-semibold text-zinc-900">{booking.clientName}</h3>
            <span className="rounded-full bg-rose-100 px-3 py-1 text-xs font-medium text-rose-600">
              {booking.service}
            </span>
            <span
              className={`rounded-full px-3 py-1 text-xs font-medium ${reminderColors[booking.reminderStatus]}`}
            >
              {reminderLabel[booking.reminderStatus]}
            </span>
          </div>
          <p className="mt-1 text-sm text-zinc-600">
            {formatDateTime(booking.appointmentStart)} · Durata {minutesToHours(booking.durationMinutes)}
          </p>
          <p className="text-sm text-zinc-500">
            Stilista: <span className="font-medium text-zinc-700">{booking.stylist}</span> · Categoria{" "}
            {booking.gender}
          </p>
          {booking.notes && (
            <div className="mt-2 rounded-lg bg-rose-50 p-3 text-sm text-rose-600">
              {expanded ? booking.notes : `${booking.notes.slice(0, 140)}${booking.notes.length > 140 ? "…" : ""}`}
              {booking.notes.length > 140 && (
                <button
                  type="button"
                  onClick={() => setExpanded((value) => !value)}
                  className="ml-2 text-xs font-medium text-rose-500 underline"
                >
                  {expanded ? "Mostra meno" : "Leggi tutto"}
                </button>
              )}
            </div>
          )}
        </div>
        <div className="flex flex-col items-stretch gap-2 text-sm">
          {actions.map((action) => (
            <a
              key={action.label}
              href={action.href}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-zinc-200 px-3 py-2 text-center font-medium text-zinc-600 transition hover:bg-zinc-100"
            >
              {action.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => markReminder(booking.id, "sent")}
            className="rounded-lg bg-emerald-500 px-3 py-2 font-medium text-white transition hover:bg-emerald-600"
          >
            Segna reminder inviato
          </button>
          <button
            type="button"
            onClick={() => markReminder(booking.id, "pending")}
            className="rounded-lg border border-amber-300 px-3 py-2 font-medium text-amber-600 transition hover:bg-amber-100"
          >
            Programma reminder
          </button>
          <button
            type="button"
            onClick={() => removeBooking(booking.id)}
            className="rounded-lg border border-red-200 px-3 py-2 font-medium text-red-500 transition hover:bg-red-50"
          >
            Elimina
          </button>
        </div>
      </div>
    </article>
  );
};
