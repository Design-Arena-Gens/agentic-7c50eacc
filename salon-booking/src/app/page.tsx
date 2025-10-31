'use client';

import { useMemo } from "react";

import { BookingForm } from "@/components/BookingForm";
import { BookingList } from "@/components/BookingList";
import { ClientDirectory } from "@/components/ClientDirectory";
import { ReminderBoard } from "@/components/ReminderBoard";
import { StatsBar } from "@/components/StatsBar";
import { useBookings } from "@/context/BookingContext";

export default function Home() {
  const { bookings, resetDemoData } = useBookings();

  const upcoming = useMemo(() => {
    const now = new Date();
    const nowTime = now.getTime();
    return bookings.filter(
      (booking) => new Date(booking.appointmentStart).getTime() >= nowTime,
    );
  }, [bookings]);

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-8 px-4 pb-16 pt-10 md:px-10 lg:px-16">
      <header className="flex flex-col gap-6 rounded-3xl border border-white/60 bg-white/80 p-10 shadow-lg shadow-rose-100 backdrop-blur">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-rose-400">
              Salone di Bellezza · Agenda Smart
            </p>
            <h1 className="mt-1 text-3xl font-semibold text-zinc-900 md:text-4xl">
              Coordina prenotazioni, clienti e promemoria in un unico posto
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-zinc-500 md:text-base">
              Gestisci con facilità appuntamenti per donne e uomini, rimani in contatto con la tua clientela e invia promemoria puntuali sui canali preferiti.
            </p>
          </div>
          <button
            type="button"
            onClick={resetDemoData}
            className="self-start rounded-full border border-rose-200 bg-white px-5 py-2 text-sm font-semibold text-rose-500 shadow-sm transition hover:bg-rose-50"
          >
            Ripristina dati demo
          </button>
        </div>
        <StatsBar bookings={bookings} />
      </header>

      <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr] xl:grid-cols-[1.4fr_1fr]">
        <div className="flex flex-col gap-6">
          <BookingForm />
          <BookingList bookings={upcoming} />
        </div>
        <div className="flex flex-col gap-6">
          <ReminderBoard bookings={bookings} />
          <ClientDirectory bookings={bookings} />
        </div>
      </div>
    </main>
  );
}
