import {apiClient} from '../../../../core/network/apiClient';
export class ProductRemoteDataSource{async getProducts(){const response=await apiClient.get('/products');return response.data.data;}}
