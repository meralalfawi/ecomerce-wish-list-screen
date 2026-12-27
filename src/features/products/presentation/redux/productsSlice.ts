import {createAsyncThunk,createSlice} from '@reduxjs/toolkit';
import {ProductRepositoryImpl} from '../../data/repositories/ProductRepositoryImpl';
import {GetProducts} from '../../domain/usecases/GetProducts';
import {Product} from '../../domain/entities/Product';
import {readableApiError} from '../../../../core/network/apiError';
export const fetchProducts=createAsyncThunk<Product[]>('products/fetch',async(_,api)=>{try{return await new GetProducts(new ProductRepositoryImpl()).execute();}catch(e){return api.rejectWithValue(readableApiError(e)) as never;}});
const slice=createSlice({name:'products',initialState:{items:[] as Product[],loading:false,error:null as string|null},reducers:{},extraReducers:b=>b.addCase(fetchProducts.pending,s=>{s.loading=true;s.error=null;}).addCase(fetchProducts.fulfilled,(s,a)=>{s.loading=false;s.items=a.payload;}).addCase(fetchProducts.rejected,(s,a)=>{s.loading=false;s.error=(a.payload as string)||a.error.message||'Products request failed';})});
export default slice.reducer;
