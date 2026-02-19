import TreeWrapper from "@/providers/tree-wrapper";
import ProductContainer from "./_components/product-container";
import ProductHeader from "./_components/product-header";
import Sidebar from "./_components/sidebar";
import FaqComponent from "@/components/shared/section/Faq/FAQComponent";

const Page = () => {
  return (
    <TreeWrapper>
      <div className="container mt-[20px] md:mt-[40px]">
        <ProductHeader />

        <div>
          <div className="flex flex-col md:flex-row gap-4">
            <div className=" md:w-[365px]">
              <div className="sticky top-[100px]">
                <Sidebar />
              </div>
            </div>

            <div className="flex-1 ">
              <ProductContainer />
            </div>
          </div>
        </div>
      </div>

      <div>
        <div className="mb-24">
          <FaqComponent />
        </div>
      </div>
    </TreeWrapper>
  );
};

export default Page;
