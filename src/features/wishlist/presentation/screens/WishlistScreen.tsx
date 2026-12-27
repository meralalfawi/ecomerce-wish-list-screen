import React,{useEffect} from 'react';
import {View,Text,FlatList,Image,TouchableOpacity,ActivityIndicator,StyleSheet,RefreshControl,Alert} from 'react-native';
import {useAppDispatch,useAppSelector} from '../../../../store/hooks';
import {fetchWishlist,removeWishlist} from '../redux/wishlistSlice';
import {addCart} from '../../../cart/presentation/redux/cartSlice';

export default function WishlistScreen(){
 const dispatch=useAppDispatch();const state=useAppSelector(s=>s.wishlist);
 useEffect(()=>{dispatch(fetchWishlist());},[dispatch]);
 return <View style={s.page}>
  <View style={s.top}><Text style={s.logo}>Route</Text><Text style={s.cartGlyph}>♡</Text></View>
  <Text style={s.heading}>Wishlist</Text>
  {state.loading&&state.items.length===0?<ActivityIndicator color="#07518b" style={{marginTop:40}}/>:
   state.error&&state.items.length===0?<View style={s.center}><Text style={s.error}>{state.error}</Text><TouchableOpacity style={s.retry} onPress={()=>dispatch(fetchWishlist())}><Text style={s.retryText}>Try again</Text></TouchableOpacity></View>:
   state.items.length===0?<View style={s.center}><Text style={s.emptyIcon}>♡</Text><Text style={s.emptyTitle}>Your wishlist is empty</Text><Text style={s.emptySub}>Save products you love and find them here.</Text></View>:
   <FlatList data={state.items} keyExtractor={item=>item.id} contentContainerStyle={{paddingBottom:24,gap:10}}
    refreshControl={<RefreshControl refreshing={state.loading} onRefresh={()=>dispatch(fetchWishlist())} tintColor="#07518b"/>}
    renderItem={({item})=><View style={s.card}>
      <Image source={{uri:item.product.image}} style={s.image} resizeMode="contain"/>
      <View style={s.details}><Text numberOfLines={2} style={s.name}>{item.product.title}</Text><Text style={s.category}>{item.product.category}</Text><Text style={s.price}>EGP {item.product.price.toLocaleString()}</Text>
      <View style={s.actions}><TouchableOpacity style={s.addButton} onPress={async()=>{try{await dispatch(addCart(item.product.id)).unwrap();}catch(e:any){Alert.alert("Cart",e.message||"Could not add item to cart");}}}><Text style={s.addText}>Add to Cart</Text></TouchableOpacity>
      <TouchableOpacity accessibilityLabel="Remove from wishlist" onPress={()=>dispatch(removeWishlist(item.id))} style={s.remove}><Text style={s.removeText}>♥</Text></TouchableOpacity></View></View>
    </View>}/>}
  {state.error&&state.items.length>0?<Text style={s.inlineError}>{state.error}</Text>:null}
  {state.mutating?<Text style={s.mutating}>Updating wishlist…</Text>:null}
 </View>
}
const s=StyleSheet.create({page:{flex:1,backgroundColor:'#fff',paddingHorizontal:15},top:{flexDirection:'row',alignItems:'center',justifyContent:'space-between',paddingTop:12,paddingBottom:5},logo:{fontSize:26,color:'#07518b',fontFamily:'serif'},cartGlyph:{fontSize:25,color:'#07518b'},heading:{fontSize:21,color:'#171747',fontWeight:'700',marginBottom:14,marginTop:7},card:{flexDirection:'row',backgroundColor:'#fff',borderWidth:1,borderColor:'#e6e9ed',borderRadius:10,padding:8,minHeight:118},image:{width:108,height:104,backgroundColor:'#f7f7f8',borderRadius:7},details:{flex:1,paddingLeft:10,justifyContent:'center'},name:{fontSize:13,fontWeight:'600',color:'#171747'},category:{fontSize:10,color:'#8d929b',marginTop:3},price:{fontSize:13,fontWeight:'bold',color:'#171747',marginTop:5},actions:{flexDirection:'row',alignItems:'center',gap:8,marginTop:8},addButton:{backgroundColor:'#07518b',borderRadius:7,paddingHorizontal:12,paddingVertical:7},addText:{fontSize:11,color:'#fff',fontWeight:'bold'},remove:{width:30,height:30,borderRadius:15,backgroundColor:'#f1f4f7',alignItems:'center',justifyContent:'center'},removeText:{color:'#07518b',fontSize:16},center:{alignItems:'center',justifyContent:'center',paddingTop:80},emptyIcon:{fontSize:45,color:'#a9b7c7'},emptyTitle:{fontSize:17,color:'#171747',fontWeight:'bold',marginTop:12},emptySub:{fontSize:12,color:'#858b95',marginTop:6,textAlign:'center'},error:{color:'#b42318',textAlign:'center'},retry:{backgroundColor:'#07518b',borderRadius:8,paddingHorizontal:18,paddingVertical:10,marginTop:14},retryText:{color:'#fff',fontWeight:'bold'},inlineError:{color:'#b42318',fontSize:12,marginVertical:6},mutating:{color:'#858b95',fontSize:11,marginVertical:5}});
