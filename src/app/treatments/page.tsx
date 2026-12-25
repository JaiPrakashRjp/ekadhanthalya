import type { Metadata } from "next";
import { treatmentsPage } from "@/content/treatments";
import { TreatmentsView } from "@/views/treatments/TreatmentsView";

export const metadata: Metadata = {
  title: treatmentsPage.meta.title,
  description: treatmentsPage.meta.description,
  alternates: { canonical: "/treatments/" },
};

export default function Page() {
  return <TreatmentsView />;
}
