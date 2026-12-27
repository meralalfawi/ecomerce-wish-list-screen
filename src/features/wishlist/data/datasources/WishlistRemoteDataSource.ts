import {apiClient} from '../../../../core/network/apiClient';
export class WishlistRemoteDataSource{async get(){return (await apiClient.get('/wishlist')).data.data;}async add(id:string){await apiClient.post('/wishlist',{productId:id});}async remove(id:string){await apiClient.delete(`/wishlist/${id}`);}}
