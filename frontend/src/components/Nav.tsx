import { useNavigate } from "react-router";
import Input from "./Input";
import { CgProfile } from "react-icons/cg";
import ProfileDropDown from "../routes/ProfileDropDown";
import { useAppSelector } from "../store/hooks";
import { BsCart4 } from "react-icons/bs";
import { IoMdHeartEmpty } from "react-icons/io";
import { IoCartOutline } from "react-icons/io5";
import Button from "./Button";
import { CiSearch } from "react-icons/ci";
import type { NavType } from "../type/navType";

function Nav() {
  const nav = useNavigate();
  const { user } = useAppSelector((state) => state.auth);
  const { cart } = useAppSelector((state) => state.cart);
  const NavHead: NavType[] = [
    { name: "Home" },
    { name: "Shop" },
    { name: "Categories" },
    { name: "Deals" },
    { name: "About Us" },
    { name: "Contact" },
  ];
  return (
    <>
      <header className="py-5 px-15 bg-white flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-18 w-18">
            <img
              src="/Glossy Heart Shopping Bags Icon.png"
              alt=""
              className="w-full h-full shrink-0"
            />
          </div>
          <div>
            <h1 className="text-3xl font-bold">
              TAMIL <span className="text-pink-500">MART</span>
            </h1>
            <p className="text-xs font-medium text-gray-500">
              Better Shoping Better Living
            </p>
          </div>
        </div>
        <div>
          <div className="relative flex items-center ">
            <span className="absolute left-2">
              <CiSearch size={20} />
            </span>
            <Input
              className="w-155 ring ring-gray-300 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-gray-400  rounded-3xl py-2 px-10"
              placeholder="Search for products, brands and more..."
            />
            <Button
              className="absolute flex items-center justify-center right-0 top-0 h-full w-14 text-white rounded-r-3xl bg-black/80 hover:bg-black/70"
              icon={<CiSearch size={25} />}
            />
          </div>
          <ul className="flex gap-8 mt-4 ml-2 absolute">
            {NavHead.map((item) => (
              <li
                className="font-medium hover:underline hover:underline-offset-8 hover:text-pink-500 cursor-pointer"
                key={item.name}
              >
                {item.name}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex items-center gap-10">
          <div className="flex items-center gap-2">
            <IoMdHeartEmpty size={25} />{" "}
            <div>
              <p className="text-xs font-medium">Wishlist</p>
              <p>(0)</p>
            </div>
          </div>
          <div onClick={()=>nav('/cartPage')} className="flex cursor-pointer items-center gap-2">
            <IoCartOutline className={`${cart.length ? "text-pink-500":""}`} size={25} />
            <div>
              <p className={`text-xs font-medium ${cart.length ? "text-pink-500":""}`}>Cart</p>
              <p>(<span className="text-pink-500 font-bold">{cart.length}</span>)</p>
            </div>
          </div>
          {user ? (
            <div  className="flex  items-center">
              <div className="w-12 h-12 rounded-full"><img src="/profile.jpg" alt="" className="w-full h-full object-cover rounded-full" /></div>
              <ProfileDropDown/>
            </div>
          ) : (
            <Button
              onClick={() => nav("/login")}
              className="text-white py-2 px-5 rounded-2xl"
              varient="black"
              value="Login/Register"
            />
          )}
        </div>
      </header>
    </>
  );
}
export default Nav;
