import {Product} from '../../../products/domain/entities/Product';
export type CartItem={id:string;product:Product;count:number};
export type Cart={id:string;items:CartItem[];total:number};
