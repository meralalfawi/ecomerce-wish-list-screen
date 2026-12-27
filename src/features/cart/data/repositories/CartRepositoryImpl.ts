import {CartRepository} from '../../domain/repositories/CartRepository';
import {Cart} from '../../domain/entities/Cart';
import {CartRemoteDataSource} from '../datasources/CartRemoteDataSource';
import {cartFromDto} from '../models/CartDto';
export class CartRepositoryImpl implements CartRepository{constructor(private remote=new CartRemoteDataSource()){}async get():Promise<Cart>{return cartFromDto(await this.remote.get());}async add(id:string):Promise<Cart>{return cartFromDto(await this.remote.add(id));}async update(id:string,count:number):Promise<Cart>{return cartFromDto(await this.remote.update(id,count));}async remove(id:string):Promise<Cart>{return cartFromDto(await this.remote.remove(id));}}
