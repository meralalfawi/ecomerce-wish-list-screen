import {wishlistFromDto} from '../src/features/wishlist/data/models/WishlistDto';
import {cartFromDto} from '../src/features/cart/data/models/CartDto';

const product = {
  _id: 'product-1',
  title: 'Example product',
  imageCover: 'https://example.com/product.png',
  price: 100,
  ratingsAverage: 4,
  category: {name: 'Examples'},
};

describe('Route API response mapping', () => {
  it('maps a wishlist item returned as a product', () => {
    const item = wishlistFromDto(product);
    expect(item.id).toBe('product-1');
    expect(item.product.title).toBe('Example product');
  });

  it('maps a wrapped wishlist item', () => {
    const item = wishlistFromDto({_id: 'wishlist-1', product});
    expect(item.id).toBe('wishlist-1');
    expect(item.product.id).toBe('product-1');
  });

  it('maps cart pricing supplied on the line item', () => {
    const cart = cartFromDto({_id: 'cart-1', totalCartPrice: 200, products: [
      {_id: 'item-1', product: {...product, price: undefined}, count: 2, price: 100},
    ]});
    expect(cart.items[0].product.price).toBe(100);
    expect(cart.total).toBe(200);
  });
});
