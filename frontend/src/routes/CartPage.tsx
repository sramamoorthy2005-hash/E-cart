import AddCartBtn from "../components/AddCartBtn";
import Button from "../components/Button";
import { useAppSelector } from "../store/hooks";

function CartPage() {
  const { cart, total_price, total_items } = useAppSelector(
    (state) => state.cart,
  );
  return (
    <>
      <div className="p-5 flex gap-5 items-start justify-between">
        <div className=" bg-white shadow-2xl shadow-black/30 w-full max-h-[100vh] overflow-y-auto p-5">
          <p className="text-xl  font-medium pb-5 border-b-2 border-gray-300">
            Shopping Cart
          </p>
          <div className="grid mt-5 gap-5 ">
            {cart.map((item) => (
              <>
                <div
                  className="border-b flex   gap-10 pb-5 border-gray-200"
                  key={item.id}
                >
                  <div className="flex gap-2 ">
                    <input type="checkbox" />{" "}
                    <div className="w-50 h-50 ">
                      <img
                        src={item.img}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  <div className="flex-1 flex flex-col justify-between mt-2">
                    <div className="flex justify-between">
                      <div>
                        <p className="text-lg font-medium">{item.title}</p>
                        <p>Rs.{item.price}</p>
                      </div>

                      <div>
                        <p>
                          Subtotal :{" "}
                          <span className="font-bold text-lg">
                            ₹{item.subtotal}
                          </span>
                        </p>
                      </div>
                    </div>

                 
                    <div className="w-44">
                      <AddCartBtn product_id={item.id} />
                    </div>
                  </div>
                </div>
              </>
            ))}
          </div>
        </div>
        <div className=" shrink-0 bg-white min-h-32 p-5 shadow-2xl shadow-black/30 w-sm flex flex-col items-center justify-center">
            <p className="text-lg font-medium text-gray-700">Subtotal({total_items}): <span className=" text-black font-bold text-lg">₹{total_price}</span></p>
            <Button className="mt-3 w-full" varient="yellow" value="Proceed to Buy"/>
        </div>
      </div>
    </>
  );
}
export default CartPage;
