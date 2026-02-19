import Image from "next/image";

interface Props {
  image: string;
  price: number;
  name: string;
  quantity: number;
}

const CartProduct = ({ image, price, name, quantity }: Props) => {
  return (
    <div className=" w-full flex items-start justify-between h-full">
      <div className="flex items-start h-full justify-start gap-4">
        <div className="w-[100px] h-[70px] relative">
          <Image src={image} alt={name} fill />
        </div>
        <div className="flex flex-col gap-y-4 justify-between h-full">
          <h3 className="text-[14px] text-primary font-semibold">{name}</h3>
          <p className="text-[12px] font-normal">Quantity: {quantity}</p>
        </div>
      </div>

      <div>${price}</div>
    </div>
  );
};

export default CartProduct;
