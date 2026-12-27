import {Cart} from '../entities/Cart';
export interface CartRepository{get():Promise<Cart>;add(productId:string):Promise<Cart>;update(itemId:string,count:number):Promise<Cart>;remove(itemId:string):Promise<Cart>;}
