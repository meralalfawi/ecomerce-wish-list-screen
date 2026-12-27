import {ProductRepository} from '../../domain/repositories/ProductRepository';
import {Product} from '../../domain/entities/Product';
import {ProductRemoteDataSource} from '../datasources/ProductRemoteDataSource';
import {productFromDto} from '../models/ProductDto';
export class ProductRepositoryImpl implements ProductRepository{constructor(private remote=new ProductRemoteDataSource()){} async getProducts():Promise<Product[]>{return (await this.remote.getProducts()).map(productFromDto);}}
