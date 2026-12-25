import type { Metadata } from "next";
import { clinicPage } from "@/content/clinic";
import { ClinicView } from "@/views/clinic/ClinicView";

export const metadata: Metadata = {
  title: clinicPage.meta.title,
  description: clinicPage.meta.description,
  alternates: { canonical: "/clinic/" },
};

export default function Page() {
  return <ClinicView />;
}
