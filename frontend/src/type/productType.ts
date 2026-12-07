export interface StateType {
  productItems: ProductType[];
  loading: boolean;
  error:any;
}

export interface ProductType{
    id:number;
    title:string;
    img:string;
    price:number;
}

export interface ProductResponse{
    products:ProductType[];
}