import RegionalDachView from "@/components/archetypes/RegionalDachView";
import { REGIONAL_PAGES } from "@/data/regional-pages";
import { buildDachMetadata } from "@/lib/page-metadata";

const data = REGIONAL_PAGES["oesterreich-passfoto"];
export const metadata = buildDachMetadata({ ...data, locale: "de_AT" });

export default function OesterreichPassfotoPage() {
  return <RegionalDachView data={data} />;
}
