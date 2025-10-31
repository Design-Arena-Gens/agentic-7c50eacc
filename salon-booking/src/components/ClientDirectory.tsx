'use client';

import { useMemo } from "react";

import { formatDate } from "@/lib/date";
import { Booking } from "@/types/booking";

const buildKey = (booking: Booking) =>
  [booking.clientName, booking.phone ?? "", booking.email ?? ""].join("|").toLowerCase();

export const ClientDirectory = ({ bookings }: { bookings: Booking[] }) => {
  const clients = useMemo(() => {
    const map = new Map<
      string,
      {
        name: string;
        phone?: string;
        email?: string;
        preferredChannel: Booking["preferredChannel"];
        lastService: string;
        nextAppointment?: string;
      }
    >();

    bookings.forEach((booking) => {
      const key = buildKey(booking);
      const existing = map.get(key);
      if (!existing) {
        map.set(key, {
          name: booking.clientName,
          phone: booking.phone,
          email: booking.email,
          preferredChannel: booking.preferredChannel,
          lastService: booking.service,
          nextAppointment: booking.appointmentStart,
        });
      } else {
        const bookingTime = new Date(booking.appointmentStart).getTime();
        const storedTime = existing.nextAppointment
          ? new Date(existing.nextAppointment).getTime()
          : 0;
        if (bookingTime > storedTime) {
          existing.nextAppointment = booking.appointmentStart;
        }
        existing.lastService = booking.service;
      }
    });

    return Array.from(map.values()).sort((a, b) =>
      a.name.localeCompare(b.name, "it"),
    );
  }, [bookings]);

  return (
    <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-2">
        <h2 className="text-lg font-semibold text-zinc-900">Clienti</h2>
        <p className="text-sm text-zinc-500">
          Panoramica rapida per restare in contatto con i tuoi clienti.
        </p>
      </div>
      <div className="mt-6 space-y-3">
        {clients.length === 0 ? (
          <p className="rounded-xl border border-dashed border-zinc-200 bg-zinc-50 p-4 text-center text-sm text-zinc-500">
            Ancora nessun cliente registrato.
          </p>
        ) : (
          clients.map((client) => (
            <div
              key={client.name + client.phone}
              className="flex flex-col gap-3 rounded-xl border border-zinc-200 p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="text-sm font-semibold text-zinc-800">{client.name}</p>
                <p className="text-xs text-zinc-500">
                  Ultimo servizio: {client.lastService}
                </p>
                {client.nextAppointment && (
                  <p className="text-xs text-zinc-500">
                    Prossimo appuntamento: {formatDate(client.nextAppointment)}
                  </p>
                )}
                <p className="mt-1 text-xs font-medium uppercase text-rose-500">
                  Canale preferito: {client.preferredChannel}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
                {client.phone && (
                  <a
                    href={`tel:${client.phone}`}
                    className="rounded-lg border border-zinc-200 px-3 py-1.5 text-zinc-600 hover:bg-zinc-100"
                  >
                    Chiama
                  </a>
                )}
                {client.phone && (
                  <a
                    href={`https://wa.me/${client.phone.replace(/\D/g, "")}`}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-lg border border-zinc-200 px-3 py-1.5 text-zinc-600 hover:bg-zinc-100"
                  >
                    WhatsApp
                  </a>
                )}
                {client.email && (
                  <a
                    href={`mailto:${client.email}`}
                    className="rounded-lg border border-zinc-200 px-3 py-1.5 text-zinc-600 hover:bg-zinc-100"
                  >
                    Email
                  </a>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
};
