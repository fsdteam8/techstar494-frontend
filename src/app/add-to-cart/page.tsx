import TreeWrapper from "@/providers/tree-wrapper";
import CartPage from "./_components/CartPage";

const page = () => {
  return (
    <div>
      <TreeWrapper>
        <CartPage />
      </TreeWrapper>
    </div>
  );
};

export default page;
