import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { fetchProduct } from "../store/slices/productSlice";

import AddCartBtn from "../components/AddCartBtn";
import Button from "../components/Button";
import { FaArrowRight } from "react-icons/fa";
import HeroBanner from "../components/HeroBanner";

function Home() {
  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(fetchProduct());
  }, [dispatch]);

  const { productItems, loading, error } = useAppSelector(
    (state) => state.product,
  );

  if (loading) {
    <div>
      <div>
        <p>Loading Products ... </p>
      </div>
    </div>;
  }

  if (error) {
    <div>
      <p>Some thing is error : {error}</p>
    </div>;
  }
  return (
    <>
    <HeroBanner/>
      {/* <section className="py-5 px-15">
        <div className="grid">
          <div className="">
                <p className="text-xs font-bold tracking-[0.25em]">NEW SEASON COLLECTION</p>
                <h1 className="text-5xl  font-medium">Style That Fits Your <span className="font-['Allura'] text-pink-500 text-7xl">Vibe</span></h1>
                <p className="mt-3">Fashion | Electronics | Games | Beauty | More</p>
                <Button className="mt-5 flex items-center gap-2 px-3 rounded-2xl text-white" varient="black" value="Shop Now" icon={<FaArrowRight />}/>
          </div>
        </div>
      </section> */}
      <section className="p-5">
        <h1 className="text-xl font-bold text-center">Products</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-5 ">
          {productItems.map((item) => (
            <div key={item.id} className="border rounded-lg">
                <div className=" h-80 rounded-lg ">
                    <img src={item.img} alt={item.title} className="w-full  h-full object-cover rounded-lg" />
                </div>
                <div className="p-3">
                    <h1 className="text-lg font-medium">{item.title}</h1>
                    <p> Price : {item.price}</p>
                    <AddCartBtn product_id={item.id} />
                </div>
                
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
export default Home;
