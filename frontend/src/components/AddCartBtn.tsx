import { FaMinus, FaPlus } from "react-icons/fa";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { addCart, updateCart } from "../store/slices/cartSlice";
import type { CartType } from "../type/cartType";
import Button from "./Button";
import { MdDelete } from "react-icons/md";

function AddCartBtn({ product_id }: CartType) {
  const dispatch = useAppDispatch();
  const { cart } = useAppSelector((state) => state.cart);
const isCart = cart.find((item) => item.id === product_id);
  const handleAddCart = () => {
    
    dispatch(addCart({ product_id }));
  };

  const handleDecrease = ()=>{
    if(!isCart) return;
    dispatch(updateCart({product_id,quantity:isCart.quantity - 1}))
  }
  
  const handleIncrease = ()=>{
    if(!isCart) return;
    dispatch(updateCart({product_id,quantity:isCart.quantity + 1}))
  }
  const handleDelete = ()=>{
    if(!isCart) return;
    dispatch(updateCart({product_id,quantity:0}))
  }
  return (
    <>
      {isCart ? (
        <div className="mt-3 flex justify-center items-center gap-3">
          <div className=" w-full ring-2 ring-yellow-400 rounded-xl py-1 px-3 flex items-center justify-between bg-gray-400/10">
            <Button onClick={handleDecrease} icon={<FaMinus size={15} />} /> {isCart.quantity}{" "}
            <Button onClick={handleIncrease} icon={<FaPlus  size={15} />} />
          </div>{" "}
          <Button onClick={handleDelete} icon={<MdDelete className="text-red-500" size={22} />} />
        </div>
      ) : (
        <Button
          onClick={handleAddCart}
          className="mt-3 w-full "
          varient="yellow"
          value="Add to Cart"
        />
      )}
    </>
  );
}
export default AddCartBtn;
