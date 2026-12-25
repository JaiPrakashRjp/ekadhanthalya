"use client";

import { createContext, useCallback, useContext, useState } from "react";
import type { DoctorId, NeedId } from "@/content/site";
import { BookingSheet } from "./BookingSheet";

export type BookingPreset = { need?: NeedId; doctor?: DoctorId | "either"; source?: string };

const Ctx = createContext<(preset?: BookingPreset) => void>(() => {});

/** Any component can open the booking picker with `useBooking()(preset)`. */
export function useBooking() {
  return useContext(Ctx);
}

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [preset, setPreset] = useState<BookingPreset | null>(null);
  const open = useCallback((p: BookingPreset = {}) => setPreset(p), []);
  return (
    <Ctx.Provider value={open}>
      {children}
      <BookingSheet preset={preset} onClose={() => setPreset(null)} />
    </Ctx.Provider>
  );
}
