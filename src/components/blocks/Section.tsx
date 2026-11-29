import type { LoadedSection } from "@/lib/content";
import { SectionShell } from "@/components/ui/SectionShell";
import { Feature } from "./layouts/Feature";
import { Grid } from "./layouts/Grid";
import { List } from "./layouts/List";

const layouts = { feature: Feature, grid: Grid, list: List };

export function Section({ section, index = 0 }: { section: LoadedSection; index?: number }) {
  const { config, items } = section;
  if (items.length === 0) return null;
  const Layout = layouts[config.layout];
  return (
    <SectionShell id={config.id} title={`${config.title}.`} offset={index % 2 === 1}>
      <Layout items={items} />
    </SectionShell>
  );
}
