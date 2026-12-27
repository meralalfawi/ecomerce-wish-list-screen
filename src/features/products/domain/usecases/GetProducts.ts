import {ProductRepository} from '../repositories/ProductRepository';
export class GetProducts{constructor(private repository:ProductRepository){} execute(){return this.repository.getProducts();}}
