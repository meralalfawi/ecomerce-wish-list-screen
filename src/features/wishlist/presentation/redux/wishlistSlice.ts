import {createAsyncThunk,createSlice} from '@reduxjs/toolkit';
import {WishlistRepositoryImpl} from '../../data/repositories/WishlistRepositoryImpl';
import {GetWishlist,AddToWishlist,RemoveFromWishlist} from '../../domain/usecases/WishlistUseCases';
import {WishlistItem} from '../../domain/entities/WishlistItem';
import {readableApiError} from '../../../../core/network/apiError';
const repo=()=>new WishlistRepositoryImpl();
export const fetchWishlist=createAsyncThunk<WishlistItem[]>('wishlist/fetch',async(_,api)=>{try{return await new GetWishlist(repo()).execute();}catch(e){return api.rejectWithValue(readableApiError(e)) as never;}});
export const addWishlist=createAsyncThunk<string,string>('wishlist/add',async(id,api)=>{try{await new AddToWishlist(repo()).execute(id);return id;}catch(e){return api.rejectWithValue(readableApiError(e)) as never;}});
export const removeWishlist=createAsyncThunk<string,string>('wishlist/remove',async(id,api)=>{try{await new RemoveFromWishlist(repo()).execute(id);return id;}catch(e){return api.rejectWithValue(readableApiError(e)) as never;}});
const slice=createSlice({name:'wishlist',initialState:{items:[] as WishlistItem[],loading:false,mutating:false,error:null as string|null},reducers:{clearWishlistError:s=>{s.error=null;}},extraReducers:b=>b
.addCase(fetchWishlist.pending,s=>{s.loading=true;s.error=null;})
.addCase(fetchWishlist.fulfilled,(s,a)=>{s.loading=false;s.items=a.payload;})
.addCase(fetchWishlist.rejected,(s,a)=>{s.loading=false;s.error=(a.payload as string)||a.error.message||'Wishlist request failed';})
.addCase(addWishlist.pending,s=>{s.mutating=true;s.error=null;})
.addCase(addWishlist.fulfilled,s=>{s.mutating=false;})
.addCase(addWishlist.rejected,(s,a)=>{s.mutating=false;s.error=(a.payload as string)||a.error.message||'Could not add item';})
.addCase(removeWishlist.pending,s=>{s.mutating=true;s.error=null;})
.addCase(removeWishlist.fulfilled,(s,a)=>{s.mutating=false;s.items=s.items.filter(i=>i.id!==a.payload);})
.addCase(removeWishlist.rejected,(s,a)=>{s.mutating=false;s.error=(a.payload as string)||a.error.message||'Could not remove item';})});
export const {clearWishlistError}=slice.actions;export default slice.reducer;
