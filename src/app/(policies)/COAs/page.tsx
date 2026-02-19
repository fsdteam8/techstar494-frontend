import { Banner } from "@/components/shared/legalSection/Banner";
// import { RichText } from '@/components/shared/legalSection/RichText'
import FaqComponent from "@/components/shared/section/Faq/FAQComponent";
import TopPicks from "./_components/TopPicks";
import { CoasComponent } from "./_components/CoasComponent";
// import TreeWrapper from "@/providers/tree-wrapper";

export default function page() {
  return (
    <div
      className="bg-[#F9FAFC
]"
    >
      {/* banner section */}
      <Banner
        title="Certification of Analysis"
        description="Certified for your confidence - backed by lab-tested analysis."
        image="/certification.jpg"
      />

      <CoasComponent />

      <TopPicks />

      {/* FAQ secition */}
      <FaqComponent />
    </div>
  );
}
