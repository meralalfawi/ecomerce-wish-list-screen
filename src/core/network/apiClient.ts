import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
export const apiClient = axios.create({baseURL:'https://ecommerce.routemisr.com/api/v1',timeout:20000});
apiClient.interceptors.request.use(async config=>{
 const token=await AsyncStorage.getItem('route_token');
 if(token) config.headers.token=token;
 return config;
});
