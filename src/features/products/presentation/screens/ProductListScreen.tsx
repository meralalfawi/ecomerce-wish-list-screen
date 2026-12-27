import React,{useEffect,useMemo,useState} from 'react';
import {View,Text,TextInput,FlatList,ActivityIndicator,StyleSheet,Alert,TouchableOpacity} from 'react-native';
import {useAppDispatch,useAppSelector} from '../../../../store/hooks';
import {fetchProducts} from '../redux/productsSlice';
import {fetchWishlist,addWishlist,removeWishlist} from '../../../wishlist/presentation/redux/wishlistSlice';
import {addCart} from '../../../cart/presentation/redux/cartSlice';
import ProductCard from '../../../../shared/ProductCard';
export default function ProductListScreen(){
 const dispatch=useAppDispatch();const state=useAppSelector(s=>s.products);const wishlist=useAppSelector(s=>s.wishlist.items);const [search,setSearch]=useState('');
 useEffect(()=>{dispatch(fetchProducts());dispatch(fetchWishlist());},[dispatch]);
 const favorites=useMemo(()=>new Set(wishlist.map(w=>w.product.id)),[wishlist]);
 const shown=state.items.filter(p=>p.title.toLowerCase().includes(search.toLowerCase()));
 async function toggle(id:string){try{const found=wishlist.find(w=>w.product.id===id);if(found)await dispatch(removeWishlist(found.id)).unwrap();else{await dispatch(addWishlist(id)).unwrap();}await dispatch(fetchWishlist());}catch(e:any){Alert.alert('Wishlist',e.message||'Could not update wishlist');}}
 async function add(id:string){try{await dispatch(addCart(id)).unwrap();Alert.alert('Cart','Product added to cart');}catch(e:any){Alert.alert('Cart',e.message||'Cart request failed');}}
 return <View style={s.page}><Text style={s.brand}>Route</Text><Text style={s.heading}>Product list</Text><TextInput value={search} onChangeText={setSearch} placeholder="⌕  What do you search for?" style={s.search}/>
 {state.loading?<ActivityIndicator color="#07518b" style={{marginTop:40}}/>:state.error?<View style={s.center}><Text style={s.error}>{state.error}</Text><TouchableOpacity style={s.retry} onPress={()=>dispatch(fetchProducts())}><Text style={s.retryText}>Try again</Text></TouchableOpacity></View>:<FlatList data={shown} keyExtractor={p=>p.id} numColumns={2} columnWrapperStyle={{gap:10}} contentContainerStyle={{gap:10,paddingBottom:20}} renderItem={({item})=><ProductCard product={item} favorite={favorites.has(item.id)} onFavorite={()=>toggle(item.id)} onAdd={()=>add(item.id)}/>}/>}
 </View>}
const s=StyleSheet.create({page:{flex:1,backgroundColor:'#fff',paddingHorizontal:14},brand:{fontSize:23,color:'#07518b',fontFamily:'serif',marginTop:10},heading:{fontSize:18,fontWeight:'bold',color:'#171747',marginTop:6},search:{borderWidth:1,borderColor:'#07518b',borderRadius:22,paddingHorizontal:14,height:42,marginVertical:14},center:{alignItems:'center',padding:20},error:{color:'#b42318',textAlign:'center'},retry:{backgroundColor:'#07518b',paddingHorizontal:16,paddingVertical:8,borderRadius:8,marginTop:10},retryText:{color:'#fff'}});
