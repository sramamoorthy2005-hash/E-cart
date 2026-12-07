import { useNavigate } from "react-router";
import Button from "../components/Button";
import Input from "../components/Input";
import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { clearFieldError, clearStatus, fetchRegister } from "../store/slices/authSlice";
import type { FieldErrors } from "../type/authType";

function Register() {
  const nav = useNavigate();
  const dispatch = useAppDispatch();
  const { loading, fielderrors, message } = useAppSelector(
    (state) => state.auth,
  );

  const [details, setdetails] = useState({
    user_name: "",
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
      await dispatch(fetchRegister(details)).unwrap();
      setTimeout(()=>{
        nav('/login' ,{replace : true});
      },1000);
      
    } catch {}
  };

  useEffect(()=>{
    return()=>{
      dispatch(clearStatus())
    }
  },[dispatch])

 

  return (
    <>
      <section className="relative h-screen flex flex-col items-center justify-center max-md:p-5">
        <div onClick={() => nav("/")} className="absolute top-5 left-5">
          Logo
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="flex flex-col gap-2 min-h-80 min-w-sm max-md:min-w-full bg-white shadow-2xl shadow-sky-400/60 p-5 rounded-2xl animation-card-down transition-all duration-300 ease-in-out"
        >
          <h3 className="text-center font-medium text-xl">Register</h3>
          <div>
            {fielderrors.user_name && (
              <p className="text-sm text-red-500 font-medium">{fielderrors.user_name}</p>
            )}
            <Input
              name="user_name"
              label="Name"
              type="text"
              id="Name"
              value={details.user_name}
              onChange={handleChange}
              className={`block  ring-1 w-full py-1 px-3 rounded-lg ${fielderrors.user_name ? 'ring-red-500 ring-2':''} ring-gray-400 focus:ring-sky-400 focus:ring-2 focus:shadow-lg focus:shadow-sky-400/10 outline-none transition-all duration-300 ease-out`}
            />
          </div>
          <div>
            {" "}
            {fielderrors.user_email && <p className="text-sm text-red-500 font-medium">{fielderrors.user_email}</p>}
            <Input
              name="user_email"
              label="Email"
              type="email"
              id="Email"
              value={details.user_email}
              onChange={handleChange}
              className={`block mt-1 ring-1 w-full py-1 px-3 ${fielderrors.user_email ? 'ring-red-500 ring-2':''} rounded-lg ring-gray-400 focus:ring-sky-400 focus:ring-2 focus:shadow-lg focus:shadow-sky-400/10 outline-none transition-all duration-300 ease-out`}
            />
          </div>
          <div>
            {fielderrors.user_password && <p className="text-sm text-red-500 font-medium">{fielderrors.user_password}</p>}
            <Input
              name="user_password"
              label="Password"
              type="password"
              id="Password"
              value={details.user_password}
              onChange={handleChange}
              className={`block mt-1 ring-1 w-full py-1 px-3 ${fielderrors.user_password ? 'ring-red-500 ring-2':''} rounded-lg ring-gray-400 focus:ring-sky-400 focus:ring-2 focus:shadow-lg focus:shadow-sky-400/10 outline-none transition-all duration-300 ease-out`}
            />
          </div>

          {fielderrors.general && <p>{fielderrors.general}</p>}

          {message && <p className="text-emerald-400 font-bold">{message}</p>}

          <Button type="submit" value={ loading ?  "Registering...." : "Register"} varient="sky" />
          <p className="text-center">
            You Already have an account ?{" "}
            <span
              onClick={() => nav("/login")}
              className="text-emerald-400 hover:underline cursor-pointer hover:underline-offset-4"
            >
              Login...
            </span>
          </p>
        </form>
      </section>
    </>
  );
}
export default Register;
