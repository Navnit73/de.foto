import DachDocumentView from "@/components/archetypes/DachDocumentView";
import { DACH_DOC_PAGES } from "@/data/dach-doc-pages";
import { buildDachMetadata } from "@/lib/page-metadata";

const data = DACH_DOC_PAGES["baby-passfoto"];
export const metadata = buildDachMetadata(data);

export default function BabyPassfotoPage() {
  return <DachDocumentView data={data} />;
}
