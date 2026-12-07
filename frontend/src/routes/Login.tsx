import { replace, useNavigate } from "react-router";
import Button from "../components/Button";
import Input from "../components/Input";
import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import {
  clearFieldError,
  clearStatus,
  fetchLogin,
} from "../store/slices/authSlice";
import type { FieldErrors } from "../type/authType";

function Login() {
  const nav = useNavigate();
  const { loading, fielderrors, message } = useAppSelector(
    (state) => state.auth,
  );
  const dispatch = useAppDispatch();
  const [details, setdetails] = useState({
    user_email: "",
    user_password: "",
  });
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setdetails((prev) => ({
      ...prev,
      [name]: value,
    }));

    const fieldName = name as keyof FieldErrors;
    if (fielderrors[fieldName]) {
      dispatch(clearFieldError(fieldName));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (loading) return;
    try {
      await dispatch(fetchLogin(details)).unwrap();
      setTimeout(()=>{
        nav('/' , {replace : true}); 
      },1000);
    } catch {}
  };

  useEffect(() => {
    return () => {
      dispatch(clearStatus());
    };
  }, [dispatch]);
  return (
    <>
      <section className="relative h-screen flex flex-col items-center justify-center max-md:p-5">
        <div onClick={() => nav("/")} className="absolute top-5 left-5">
          Logo
        </div>
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-4 min-h-80 max-md:min-w-full min-w-sm bg-white shadow-2xl shadow-sky-400/60 p-5 rounded-2xl animation-card-up transition-all duration-300 ease-in-out"
        >
          <h3 className="text-center font-medium text-xl">Login</h3>
          <div>
            
            <Input
              name="user_email"
              label="Email"
              type="email"
              id="Email"
              value={details.user_email}
              onChange={handleChange}
              className={` ${fielderrors.user_email ? "ring-2 ring-red-500" : ""} block mt-1 ring-1 w-full py-1 px-3 rounded-lg ring-gray-400 focus:ring-sky-400 focus:ring-2 focus:shadow-lg focus:shadow-sky-400/10 outline-none transition-all duration-300 ease-out`}
            />
            {fielderrors.user_email && (
              <p className="text-sm mt-1 text-red-500 font-medium">
               ! {fielderrors.user_email}
              </p>
            )}
          </div>

          <div>
           
            <Input
              name="user_password"
              label="Password"
              type="password"
              id="Password"
              value={details.user_password}
              onChange={handleChange}
              className={` ${fielderrors.user_password ? "ring-2 ring-red-500" : ""} block mt-1 ring-1 w-full py-1 px-3 rounded-lg ring-gray-400 focus:ring-sky-400 focus:ring-2 focus:shadow-lg focus:shadow-sky-400/10 outline-none transition-all duration-300 ease-out`}
            />
             {fielderrors.user_password && (
              <p className="mt-1 text-sm text-red-500 font-medium">
               ! {fielderrors.user_password}
              </p>
            )}
          </div>
          {fielderrors.general && <p>{fielderrors.general}</p>}
          {message && <p className="text-emerald-400 font-bold">{message}</p>}
          <Button value="Submit" varient="green" />
          <p className="text-center">
            You don't have account ?{" "}
            <span
              onClick={() => nav("/register")}
              className="text-sky-400 hover:underline cursor-pointer hover:underline-offset-4"
            >
              Register...
            </span>
          </p>
        </form>
      </section>
    </>
  );
}
export default Login;
