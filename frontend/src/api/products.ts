import type { ProductResponse } from "../type/productType";
import { api } from "./axiosApi";

export const getProducts = ()=>api.get<ProductResponse>('/products');

