import {WishlistItem} from '../../domain/entities/WishlistItem';
import {productFromDto} from '../../../products/data/models/ProductDto';
export function wishlistFromDto(dto: any): WishlistItem {
  // The API can return a product directly or within a wishlist entry.
  return {id: dto._id, product: productFromDto(dto.product ?? dto)};
}
