import { auth } from "@/auth";
import CertificateOfAnalysis from "@/components/shared/section/certificate of analysis/page";
import FaqComponent from "@/components/shared/section/Faq/FAQComponent";
import { fetchProductBySlug } from "@/lib/api/product";
import { decodeSlug } from "@/lib/utils";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import ProductDetailsContainer from "./_components/product-details-container";
import TopProductDetailsBar from "./_components/top-product-details-bar";
import WhereWeShip from "./_components/where-we-ship";
import RelatedProducts from "@/app/(blog)/blog/components/RelatedProducts";

const Page = async ({ params }: { params: { slug: string } }) => {
  const session = await auth();
  const decodedSlug = decodeSlug(params.slug);

  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["productDetails", decodedSlug],
    queryFn: () => fetchProductBySlug(decodedSlug),
  });

  return (
    <div>
      <HydrationBoundary state={dehydrate(queryClient)}>
        <div className="container">
          <TopProductDetailsBar decodedSlug={decodedSlug} />
        </div>
        <div className="mb-[100px] space-y-10">
          <div className="space-y-10 container">
            <ProductDetailsContainer
              decodedSlug={decodedSlug}
              token={session?.user.accessToken}
            />
            <CertificateOfAnalysis />
          </div>
          <div className="bg-white md:py-[50px]">
            <WhereWeShip />
          </div>

          <div className="pb-16">
            <RelatedProducts />
          </div>

          <FaqComponent />
        </div>
      </HydrationBoundary>
    </div>
  );
};

export default Page;
