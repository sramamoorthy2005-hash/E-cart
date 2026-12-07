import type { LoginResponse, LoginType, MeResponse, RegisterResponse, RegisterType } from "../type/authType";
import { api } from "./axiosApi";

export  const getRegister = (user_register: RegisterType) =>
  api.post<RegisterResponse>("/auth/register", user_register);

export const getLogin = (user_login:LoginType)=>api.post<LoginResponse>("/auth/login",user_login);
export const getMe = ()=>api.get<MeResponse>("/auth/me");