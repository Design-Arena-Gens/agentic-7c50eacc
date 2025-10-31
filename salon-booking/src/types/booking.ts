export type GenderCategory = "Donna" | "Uomo" | "Altro";

export type ReminderStatus = "pending" | "scheduled" | "sent";

export interface Booking {
  id: string;
  clientName: string;
  gender: GenderCategory;
  service: string;
  stylist: string;
  appointmentStart: string; // ISO string
  durationMinutes: number;
  phone?: string;
  email?: string;
  preferredChannel: "telefono" | "whatsapp" | "email";
  notes?: string;
  reminderLeadHours: number;
  reminderStatus: ReminderStatus;
  createdAt: string;
  updatedAt: string;
}

export type BookingInput = Omit<
  Booking,
  "id" | "createdAt" | "updatedAt" | "reminderStatus"
>;
