import {WishlistRepository} from '../../domain/repositories/WishlistRepository';
import {WishlistItem} from '../../domain/entities/WishlistItem';
import {WishlistRemoteDataSource} from '../datasources/WishlistRemoteDataSource';
import {wishlistFromDto} from '../models/WishlistDto';
export class WishlistRepositoryImpl implements WishlistRepository{constructor(private remote=new WishlistRemoteDataSource()){}async get():Promise<WishlistItem[]>{return (await this.remote.get()).map(wishlistFromDto);}add(id:string){return this.remote.add(id);}remove(id:string){return this.remote.remove(id);}}
