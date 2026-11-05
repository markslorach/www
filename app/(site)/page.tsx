import HeroSection from "./_home/hero-section";
import ProjectSection from "./_home/project-section";
import ArticleList from "@/components/article-list";
import SectionHeading from "@/components/section-heading";
import Stack from "@/components/layout/stack";
import ContactSection from "./_home/contact-section";
import SproutSVG from "./_home/sprout-svg";
import NowSection from "./_home/now-section";

export default function Home() {
  return (
    <div className="flex flex-col">
      <HeroSection />

      <div className="py-13 md:py-19">
        <SproutSVG />
      </div>

      <ProjectSection limit={2} />

      <div className="pt-22 md:pt-26">
        <NowSection />
      </div>

      {/* <Stack as="section" gap="md" className="pt-26">
        <SectionHeading>Notes</SectionHeading>
        <ArticleList limit={5} />
      </Stack> */}

      <div className="pt-22 md:pt-26">
        <ContactSection />
      </div>
    </div>
  );
}
