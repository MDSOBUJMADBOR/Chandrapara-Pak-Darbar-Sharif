import Hero from "@/components/Hero";
import DarbarAboutSection from "@/components/DarbarAboutSection";
import AwliyaQuranHadithSection from "@/components/AwliyaQuranHadithSection";
import ServicesSection from "@/components/ServicesSection";
import AnsarShowcaseSection from "@/components/AnsarShowcaseSection";
import NoticeSection from "@/components/NoticeSection";

export default function Home() {
  return (
    <div>
      <Hero />
      <DarbarAboutSection />
      <AwliyaQuranHadithSection />
      <ServicesSection />
      <AnsarShowcaseSection />
      <NoticeSection />
    </div>
  );
}
