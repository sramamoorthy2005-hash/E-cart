import { RiArrowDropRightLine } from "react-icons/ri";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { useState } from "react";
import { FaRegUserCircle, FaOpencart, FaHeart, FaStore } from "react-icons/fa";
import { IoIosLogOut } from "react-icons/io";
import { LuPackageOpen } from "react-icons/lu";
import type { IconType } from "react-icons";
import { useNavigate } from "react-router";
import { logout } from "../store/slices/authSlice";
import Button from "../components/Button";
interface DropDownItem {
  name: string;
  icon: IconType;
  path?: string;
}
function ProfileDropDown() {
  const [open, setOpen] = useState(false);
  const nav = useNavigate();
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);
  const dropDown: DropDownItem[] = [
    { name: "My Profile", icon: FaRegUserCircle, path: "/profile" },
    { name: "Cart", icon: FaOpencart ,path:"/cartPage" },
    { name: "WishList", icon: FaHeart },
    { name: "Orders", icon: LuPackageOpen },
    { name: "Become a Seller", icon: FaStore },
  ];
  const handleNavigate = (path?: string) => {
    if (!path) return;
    setOpen(false);
    nav(path);
  };
  if (!user) return;
  return (
    <div className="   relative ">
      <Button
        className=" flex items-center cursor-pointer"
        onClick={() => setOpen((prev) => !prev)}
        value={`Hi,${user.name}`}
        icon={
          <RiArrowDropRightLine
            size={28}
            className={`transition-transform duration-200 ${
              open ? "rotate-90" : "rotate-0"
            }`}
          />
        }
      />

      <div
        className={`bg-white z-50 border-2 border-gray-300 w-xs rounded-xl shadow-xl shadow-black/30 absolute top-10 right-0  text-black transition-all duration-200 ease-out ${
          open
            ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
            : "opacity-0 scale-95 -translate-y-5 pointer-events-none"
        }`}
      >
        <p className="text-lg font-medium p-3">Your Account</p>

        <ul className="   ">
          {dropDown.map((item) => {
            const Icon = item.icon;
            return (
              <li
                key={item.name}
                onClick={() => handleNavigate(item.path)}
                className=" flex items-center gap-2 rounded-xl  cursor-pointer p-3 px-5 hover:bg-gray-200"
              >
                {" "}
                <Icon className="" size={22} /> {item.name}
              </li>
            );
          })}
        </ul>

        <Button
          onClick={() => dispatch(logout())}
          className="rounded-xl  cursor-pointer hover:bg-red-400 hover:text-white py-2 px-5 w-full text-start flex gap-2 items-center"
          icon={<IoIosLogOut size={22} />}
          value="Logout"
        />
      </div>
    </div>
  );
}
export default ProfileDropDown;
