'use client';

import { FormEvent, useState } from "react";

import { useBookings } from "@/context/BookingContext";
import { GenderCategory } from "@/types/booking";

const defaultDatetimeLocal = () => {
  const now = new Date();
  now.setMinutes(0, 0, 0);
  now.setHours(now.getHours() + 2);
  return now.toISOString().slice(0, 16);
};

export const BookingForm = () => {
  const { addBooking } = useBookings();
  const [clientName, setClientName] = useState("");
  const [gender, setGender] = useState<GenderCategory>("Donna");
  const [service, setService] = useState("Taglio & Piega");
  const [stylist, setStylist] = useState("Elena");
  const [appointment, setAppointment] = useState(defaultDatetimeLocal);
  const [duration, setDuration] = useState(60);
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [preferredChannel, setPreferredChannel] = useState<
    "telefono" | "whatsapp" | "email"
  >("whatsapp");
  const [notes, setNotes] = useState("");
  const [reminderLeadHours, setReminderLeadHours] = useState(24);

  const resetForm = () => {
    setClientName("");
    setGender("Donna");
    setService("Taglio & Piega");
    setStylist("Elena");
    setAppointment(defaultDatetimeLocal());
    setDuration(60);
    setPhone("");
    setEmail("");
    setPreferredChannel("whatsapp");
    setNotes("");
    setReminderLeadHours(24);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!clientName || !appointment) return;
    addBooking({
      clientName: clientName.trim(),
      gender,
      service: service.trim(),
      stylist: stylist.trim(),
      appointmentStart: new Date(appointment).toISOString(),
      durationMinutes: Number(duration),
      phone: phone.trim() || undefined,
      email: email.trim() || undefined,
      preferredChannel,
      notes: notes.trim() || undefined,
      reminderLeadHours: Number(reminderLeadHours),
    });
    resetForm();
  };

  return (
    <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-zinc-900">
            Nuovo appuntamento
          </h2>
          <p className="text-sm text-zinc-500">
            Registra velocemente le informazioni essenziali del cliente.
          </p>
        </div>
      </div>
      <form className="mt-6 grid gap-4 md:grid-cols-2" onSubmit={handleSubmit}>
        <div className="md:col-span-2">
          <label className="text-sm font-medium text-zinc-700" htmlFor="clientName">
            Nome e cognome *
          </label>
          <input
            id="clientName"
            value={clientName}
            onChange={(event) => setClientName(event.target.value)}
            required
            placeholder="Es. Maria Verdi"
            className="mt-2 w-full rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm shadow-sm focus:border-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-200"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-zinc-700" htmlFor="gender">
            Categoria
          </label>
          <select
            id="gender"
            value={gender}
            onChange={(event) => setGender(event.target.value as GenderCategory)}
            className="mt-2 w-full rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm shadow-sm focus:border-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-200"
          >
            <option value="Donna">Donna</option>
            <option value="Uomo">Uomo</option>
            <option value="Altro">Altro</option>
          </select>
        </div>
        <div>
          <label className="text-sm font-medium text-zinc-700" htmlFor="service">
            Servizio
          </label>
          <input
            id="service"
            value={service}
            onChange={(event) => setService(event.target.value)}
            placeholder="Es. Taglio, Colore, Piega"
            className="mt-2 w-full rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm shadow-sm focus:border-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-200"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-zinc-700" htmlFor="stylist">
            Stilista
          </label>
          <input
            id="stylist"
            value={stylist}
            onChange={(event) => setStylist(event.target.value)}
            placeholder="Es. Luca"
            className="mt-2 w-full rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm shadow-sm focus:border-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-200"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-zinc-700" htmlFor="appointment">
            Data e ora *
          </label>
          <input
            id="appointment"
            type="datetime-local"
            value={appointment}
            onChange={(event) => setAppointment(event.target.value)}
            required
            className="mt-2 w-full rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm shadow-sm focus:border-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-200"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-zinc-700" htmlFor="duration">
            Durata (minuti)
          </label>
          <input
            id="duration"
            type="number"
            min={15}
            step={15}
            value={duration}
            onChange={(event) => setDuration(Number(event.target.value))}
            className="mt-2 w-full rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm shadow-sm focus:border-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-200"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-zinc-700" htmlFor="phone">
            Telefono
          </label>
          <input
            id="phone"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            placeholder="Es. +39 333 1234567"
            className="mt-2 w-full rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm shadow-sm focus:border-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-200"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-zinc-700" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="cliente@email.it"
            className="mt-2 w-full rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm shadow-sm focus:border-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-200"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-zinc-700" htmlFor="channel">
            Canale preferito
          </label>
          <select
            id="channel"
            value={preferredChannel}
            onChange={(event) =>
              setPreferredChannel(
                event.target.value as "telefono" | "whatsapp" | "email",
              )
            }
            className="mt-2 w-full rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm shadow-sm focus:border-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-200"
          >
            <option value="telefono">Telefonata</option>
            <option value="whatsapp">WhatsApp</option>
            <option value="email">Email</option>
          </select>
        </div>
        <div>
          <label className="text-sm font-medium text-zinc-700" htmlFor="reminder">
            Promemoria (ore prima)
          </label>
          <input
            id="reminder"
            type="number"
            min={1}
            max={72}
            value={reminderLeadHours}
            onChange={(event) => setReminderLeadHours(Number(event.target.value))}
            className="mt-2 w-full rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm shadow-sm focus:border-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-200"
          />
        </div>
        <div className="md:col-span-2">
          <label className="text-sm font-medium text-zinc-700" htmlFor="notes">
            Note
          </label>
          <textarea
            id="notes"
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            rows={3}
            placeholder="Allergie, preferenze di stile, prodotti da utilizzare..."
            className="mt-2 w-full rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm shadow-sm focus:border-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-200"
          />
        </div>
        <div className="md:col-span-2 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={resetForm}
            className="rounded-lg border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-600 transition hover:bg-zinc-100"
          >
            Cancella
          </button>
          <button
            type="submit"
            className="rounded-lg bg-rose-500 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-rose-600 focus:outline-none focus:ring-2 focus:ring-rose-200"
          >
            Aggiungi
          </button>
        </div>
      </form>
    </section>
  );
};
