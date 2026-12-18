import { Hero } from "@/components/home/Hero";
import { Positioning } from "@/components/home/Positioning";
import { Process } from "@/components/home/Process";
import { ServicesOverview } from "@/components/home/ServicesOverview";
import { WhyMe } from "@/components/home/WhyMe";
import { CtaBlock } from "@/components/ui/CtaBlock";

/** Homepage. Section order follows Docs/sitemap.md §3. Selected work is hidden until the real projects are ready. */
export default function Home() {
  return (
    <>
      <Hero />
      <Positioning />
      <ServicesOverview />
      <WhyMe />
      <Process />
      <CtaBlock />
    </>
  );
}
