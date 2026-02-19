import { Banner } from '@/components/shared/legalSection/Banner'
import FaqComponent from '@/components/shared/section/Faq/FAQComponent'
import ContactForm from './components/ContactForm'
import TreeWrapper from '@/providers/tree-wrapper'

export default function page() {
  return (
    <>
      {/* banner section */}
      <div>
        <Banner
          title="Contact Us"
          description="Have questions or concerns? Get in touch with the Grand Purp team - your data and privacy matter to us."
          image="contactUsBanner.png"
        />
      </div>

      {/* Contact Form section */}
      <div>
        <div className="my-3">
          <div className=" py-10 md:py-16 lg:py-[94px] ">
            <h2 className="text-center text-primary text-xl md:text-[40px] font-semibold leading-[120%] mb-10 lg:mb-16">
              Contact Us
            </h2>
            <TreeWrapper>
              {/* contact form */}
              <div className="mt-5 container mx-auto">
                <ContactForm />
              </div>
            </TreeWrapper>
          </div>
        </div>
      </div>

      {/* FAQ section  */}
      <FaqComponent />
    </>
  )
}
