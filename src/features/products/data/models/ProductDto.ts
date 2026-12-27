import {Product} from '../../domain/entities/Product';
export function productFromDto(dto:any):Product{return {id:dto._id,title:dto.title,image:dto.imageCover,price:dto.price,discountPrice:dto.priceAfterDiscount,rating:dto.ratingsAverage||0,category:dto.category?.name||'Product'};}
