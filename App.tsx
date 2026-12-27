import React, {useEffect} from 'react';
import {Provider} from 'react-redux';
import {NavigationContainer} from '@react-navigation/native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {ActivityIndicator, StatusBar, Text, View} from 'react-native';
import {SafeAreaProvider, SafeAreaView} from 'react-native-safe-area-context';
import {store} from './src/store/store';
import {useAppDispatch, useAppSelector} from './src/store/hooks';
import LoginScreen from './src/features/auth/presentation/screens/LoginScreen';
import ProductListScreen from './src/features/products/presentation/screens/ProductListScreen';
import WishlistScreen from './src/features/wishlist/presentation/screens/WishlistScreen';
import CartScreen from './src/features/cart/presentation/screens/CartScreen';
import {restoreSession} from './src/features/auth/presentation/redux/authSlice';

const Tabs = createBottomTabNavigator();

function Root() {
  const dispatch = useAppDispatch();
  const auth = useAppSelector(s => s.auth);

  useEffect(() => {
    dispatch(restoreSession());
  }, [dispatch]);

  if (auth.restoring) {
    return (
      <View style={{flex: 1, justifyContent: 'center', backgroundColor: '#fff'}}>
        <ActivityIndicator color="#07518b" />
      </View>
    );
  }

  if (!auth.token) {
    return (
      <SafeAreaView style={{flex: 1, backgroundColor: '#fff'}}>
        <LoginScreen />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={{flex: 1, backgroundColor: '#fff'}}>
      <NavigationContainer>
        <Tabs.Navigator
          screenOptions={{
            headerShown: false,
            tabBarActiveTintColor: '#fff',
            tabBarInactiveTintColor: '#c7d8e8',
            tabBarStyle: {backgroundColor: '#07518b'},
            tabBarLabelStyle: {fontSize: 11},
          }}>
          <Tabs.Screen name="Home" component={ProductListScreen} options={{
            tabBarIcon: ({color}) => <Text style={{color, fontSize: 20}}>⌂</Text>,
          }} />
          <Tabs.Screen name="Wishlist" component={WishlistScreen} options={{
            tabBarIcon: ({color}) => <Text style={{color, fontSize: 20}}>♡</Text>,
          }} />
          <Tabs.Screen name="Cart" component={CartScreen} options={{
            tabBarIcon: ({color}) => <Text style={{color, fontSize: 20}}>🛒</Text>,
          }} />
        </Tabs.Navigator>
      </NavigationContainer>
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <StatusBar barStyle="dark-content" />
        <Root />
      </SafeAreaProvider>
    </Provider>
  );
}
