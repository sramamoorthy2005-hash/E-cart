export interface addCartResponse{
    cart:CartItem[];
    total_price:number;
    total_items:number;
    message:string;
}
export interface CartType{
    product_id:number;
    quantity?:number;
}
export interface CartItem{
    id:number;
    title:string;
    img:string;
    price:number;
    quantity:number;
    subtotal:number;
}
export interface CartStateType{
    cart:CartItem[];
    total_items:number;
    total_price:number;
    loading:boolean;
    message:string|null;
    error:any;
}