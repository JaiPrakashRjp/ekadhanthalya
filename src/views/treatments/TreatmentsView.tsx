import { treatmentsPage } from "@/content/treatments";
import { PageHeader } from "@/components/PageHeader";
import { IndexFigure } from "./IndexFigure";
import { RebuildFamily, SaveFamily } from "./Families";
import { Compare, Cost, Faq, Specialist, Close } from "./Guides";

export function TreatmentsView() {
  const c = treatmentsPage;
  return (
    <>
      <PageHeader plate={c.header.plate} title={c.header.title} lead={c.header.lead} image={{ src: "/photos/stock/family-2.webp", alt: "Three generations of a family smiling together outdoors", position: "object-[center_30%]" }} />
      <IndexFigure />
      <SaveFamily />
      <RebuildFamily />
      <Compare />
      <Specialist />
      <Cost />
      <Faq />
      <Close />
    </>
  );
}
