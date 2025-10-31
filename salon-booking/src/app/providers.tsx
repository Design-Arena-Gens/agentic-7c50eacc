'use client';

import { ReactNode } from "react";

import { BookingProvider } from "@/context/BookingContext";

export const Providers = ({ children }: { children: ReactNode }) => {
  return <BookingProvider>{children}</BookingProvider>;
};
