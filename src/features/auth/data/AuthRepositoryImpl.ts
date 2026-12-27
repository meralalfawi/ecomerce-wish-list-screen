import {AuthRepository} from '../domain/AuthRepository';
import {AuthRemoteDataSource} from './AuthRemoteDataSource';
import {tokenStorage} from '../../../core/network/tokenStorage';
export class AuthRepositoryImpl implements AuthRepository{constructor(private remote=new AuthRemoteDataSource()){}async signIn(email:string,password:string){const result=await this.remote.signIn(email,password);const token=result.token;if(!token)throw new Error(result.message||'Token was not returned');await tokenStorage.save(token);return token;}}
