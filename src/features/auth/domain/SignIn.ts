import {AuthRepository} from './AuthRepository';
export class SignIn{constructor(private repo:AuthRepository){}execute(email:string,password:string){return this.repo.signIn(email,password);}}
