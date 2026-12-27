import {WishlistItem} from '../entities/WishlistItem';
export interface WishlistRepository{get():Promise<WishlistItem[]>;add(productId:string):Promise<void>;remove(itemId:string):Promise<void>;}
