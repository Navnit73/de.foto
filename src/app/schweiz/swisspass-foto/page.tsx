import RegionalDachView from "@/components/archetypes/RegionalDachView";
import { REGIONAL_PAGES } from "@/data/regional-pages";
import { buildDachMetadata } from "@/lib/page-metadata";

const data = REGIONAL_PAGES["schweiz-swisspass"];
export const metadata = buildDachMetadata({ ...data, locale: "de_CH" });

export default function SchweizSwissPassPage() {
  return <RegionalDachView data={data} />;
}
