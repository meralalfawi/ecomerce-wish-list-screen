import {CartRepository} from '../repositories/CartRepository';
export class GetCart{constructor(private repo:CartRepository){}execute(){return this.repo.get();}}
export class AddToCart{constructor(private repo:CartRepository){}execute(id:string){return this.repo.add(id);}}
export class UpdateCartItem{constructor(private repo:CartRepository){}execute(id:string,count:number){return this.repo.update(id,count);}}
export class RemoveCartItem{constructor(private repo:CartRepository){}execute(id:string){return this.repo.remove(id);}}
