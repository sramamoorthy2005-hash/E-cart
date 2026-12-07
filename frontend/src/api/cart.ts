import type { addCartResponse, CartType } from "../type/cartType";
import { api } from "./axiosApi";

export const addCartApi = (addCart_data:CartType)=> api.post<addCartResponse>("/cart/add_cart",addCart_data);
export const updateCartApi = (updateCartApi_data:CartType)=>api.patch<addCartResponse>('/cart/update_cart',updateCartApi_data)