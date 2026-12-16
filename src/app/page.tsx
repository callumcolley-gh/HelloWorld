import { Hero } from "@/components/home/Hero";
import { Positioning } from "@/components/home/Positioning";
import { Process } from "@/components/home/Process";
import { SelectedWork } from "@/components/home/SelectedWork";
import { ServicesOverview } from "@/components/home/ServicesOverview";
import { WhyMe } from "@/components/home/WhyMe";
import { CtaBlock } from "@/components/ui/CtaBlock";

/** Homepage. Section order follows Docs/sitemap.md §3. */
export default function Home() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <Positioning />
      <ServicesOverview />
      <WhyMe />
      <Process />
      <CtaBlock />
    </>
  );
}
