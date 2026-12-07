export interface SellerProfile {
  shop_name: string;
  phone: string;
  address: string;
}

export interface SellerRegisterResponse {
  message: string;
  user: UserType;
}

export interface UserType {
  id: number;
  name: string;
  email: string;
  role: "admin" | "user" | "seller";
  seller_status: "none" | "pending" | "approved" | "rejected";
  seller_profile: SellerProfile | null;
}

export interface RegisterType {
  user_name: string;
  user_email: string;
  user_password: string;
  user_role?: "admin" | "user" | "seller";
}

export interface RegisterResponse {
  message: string;
  user: UserType;
}

export interface AuthState {
  user: UserType | null;
  loading: boolean;
  authLoading: boolean;
  fielderrors: FieldErrors;
  token: string | null;
  message: string | null;
}

export interface FieldErrors {
  user_name?: string;
  user_email?: string;
  user_password?: string;
  user_role?: string;
  general?: string;
}

export interface LoginType {
  user_email: string;
  user_password: string;
}

export interface LoginResponse {
  message: string;
  token: string;
  user: UserType;
}

export interface MeResponse {
  user: UserType;
  message: string;
}

export interface ProtectedRole {
  allowedRoles?: UserType["role"][];
}
