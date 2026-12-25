import type { Metadata } from "next";
import { contactPage } from "@/content/contact";
import { ContactView } from "@/views/contact/ContactView";

export const metadata: Metadata = {
  title: contactPage.meta.title,
  description: contactPage.meta.description,
  alternates: { canonical: "/contact/" },
};

export default function Page() {
  return <ContactView />;
}
