import { LuPackageOpen } from "react-icons/lu";
import { useAppSelector } from "../store/hooks";
import { CgProfile } from "react-icons/cg";
import Button from "../components/Button";
import { VscAccount } from "react-icons/vsc";
function Profile() {
  const { user } = useAppSelector((state) => state.auth);
  return (
    <div className="p-5">
      <div className="flex items-center gap-3 shadow-xl w-xs p-3 shadow-black/20 border-2 rounded-lg border-gray-300">
        <CgProfile size={35} />{" "}
        <div>
          <p className="text-sm ">Hello,</p>
          <p className="font-medium">{user?.name}</p>
        </div>
      </div>

      <div className="mt-5   shadow-xl w-xs shadow-black/20 border-2 rounded-lg border-gray-300">
        <div className="flex p-3 hover:text-sky-400  border-b border-gray-200  w-full items-center">
          <LuPackageOpen size={22} className="text-orange-400" />{" "}
          <Button value="My orders" className=" cursor-pointer text-lg " />
        </div>

        <div className="">
          <div className="flex p-3 items-center gap-2">
            <VscAccount size={22} className="text-sky-500 shrink-0" />
            <p className="text-lg font-medium leading-6">Account Setting</p>
          </div>

          <div className="  text-sm text-gray-600">
            <p className="cursor-pointer py-2 pl-10 hover:bg-gray-100 hover:text-sky-500">
              Profile information
            </p>
            <p className="cursor-pointer py-2 pl-10 hover:bg-gray-100 hover:text-sky-500">Manage Address</p>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Profile;
