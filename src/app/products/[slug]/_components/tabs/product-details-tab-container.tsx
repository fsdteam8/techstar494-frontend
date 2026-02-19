import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Product } from "@/types/products";
import ReviewContainer from "./reviews-container";

interface Props {
  product: Product;
}

const ProductDetailsTabContainer = ({ product }: Props) => {
  return (
    <Tabs className="mt-5" defaultValue="description">
      <TabsList variant="outline">
        <TabsTrigger value="description" variant="outline">
          Description
        </TabsTrigger>
        <TabsTrigger value="desclaimer" variant="outline">
          Disclaimers and Disclosures
        </TabsTrigger>
        <TabsTrigger value="reviews" variant="outline">
          Reviews
        </TabsTrigger>
      </TabsList>

      <TabsContent value="description">{product.description}</TabsContent>
      <TabsContent value="desclaimer">{product.disclaimers}</TabsContent>
      <TabsContent value="reviews">
        <ReviewContainer />
      </TabsContent>
    </Tabs>
  );
};

export default ProductDetailsTabContainer;
