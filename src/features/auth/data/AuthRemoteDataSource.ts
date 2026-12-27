import {apiClient} from '../../../core/network/apiClient';
export class AuthRemoteDataSource{async signIn(email:string,password:string){return (await apiClient.post('/auth/signin',{email,password})).data;}}
