import {Cart,CartItem} from '../../domain/entities/Cart';
import {productFromDto} from '../../../products/data/models/ProductDto';
export function cartFromDto(dto:any):Cart{return {id:dto._id,items:(dto.products||[]).map((x:any):CartItem=>({id:x._id,product:productFromDto({...x.product, price: x.price ?? x.product?.price}),count:x.count})),total:dto.totalCartPrice||0};}
