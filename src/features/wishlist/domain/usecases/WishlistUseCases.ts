import {WishlistRepository} from '../repositories/WishlistRepository';
export class GetWishlist{constructor(private repo:WishlistRepository){}execute(){return this.repo.get();}}
export class AddToWishlist{constructor(private repo:WishlistRepository){}execute(id:string){return this.repo.add(id);}}
export class RemoveFromWishlist{constructor(private repo:WishlistRepository){}execute(id:string){return this.repo.remove(id);}}
