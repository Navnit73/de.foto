import DachDocumentView from "@/components/archetypes/DachDocumentView";
import { DACH_DOC_PAGES } from "@/data/dach-doc-pages";
import { buildDachMetadata } from "@/lib/page-metadata";

const data = DACH_DOC_PAGES["fuehrerschein-foto"];
export const metadata = buildDachMetadata(data);

export default function FuehrerscheinFotoPage() {
  return <DachDocumentView data={data} />;
}
