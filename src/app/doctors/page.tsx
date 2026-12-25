import type { Metadata } from "next";
import { doctorsPage } from "@/content/doctors";
import { DoctorsView } from "@/views/doctors/DoctorsView";

export const metadata: Metadata = {
  title: doctorsPage.meta.title,
  description: doctorsPage.meta.description,
  alternates: { canonical: "/doctors/" },
};

export default function Page() {
  return <DoctorsView />;
}
