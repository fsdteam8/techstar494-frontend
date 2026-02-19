import { Banner } from '@/components/shared/legalSection/Banner'
import { RichText } from '@/components/shared/legalSection/RichText'
import FaqComponent from '@/components/shared/section/Faq/FAQComponent'
// import TreeWrapper from "@/providers/tree-wrapper";

export default function page() {
  return (
    <div
      className="bg-[#F9FAFC
]"
    >
      {/* banner section */}
      <Banner
        title="Grand Purp Labs"
        description="Your Data, Your Rights - Learn How We Protect Your Information at Grand Purp"
        image="/conditionOne.png"
      />

      {/* Rich Text Section */}
      <div className="py-10 md:py-16 lg:py-[94px]">
        <h2 className="leading-[120%] text-center text-[20px] md:text-[36px] font-semibold mb-5 md:mb-8 text-[#6B46C1]">
          Grand Purp Labs
        </h2>

        {/* line  */}
        {/* tree wrapper */}
        <div className="flex items-center justify-center gap-2 mb-10">
          {/* Left bar */}
          <div className="w-[12px] h-[4px] bg-[#D1C6EC] opacity-30" />

          {/* Center bar */}
          <div className="w-[40px] h-[4px] bg-[#6B46C1]" />

          {/* Right bar */}
          <div className="w-[12px] h-[4px] bg-[#D1C6EC] opacity-30" />
        </div>

        <RichText type="labs" />
      </div>

      {/* FAQ secition */}
      <FaqComponent />
    </div>
  )
}
