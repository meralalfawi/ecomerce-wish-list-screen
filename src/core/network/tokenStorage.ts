import AsyncStorage from '@react-native-async-storage/async-storage';
export const tokenStorage={save:(token:string)=>AsyncStorage.setItem('route_token',token),get:()=>AsyncStorage.getItem('route_token'),clear:()=>AsyncStorage.removeItem('route_token')};
