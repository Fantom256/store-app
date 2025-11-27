// App.js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native'
import { CartProvider } from './context/CartContext';

import HomeScreen from './screens/HomeScreen';
import ProductDetailsScreen from './screens/ProductDetailsScreen';
import CartScreen from './screens/CartScreen';
import CheckoutScreen from './screens/CheckoutScreen';


const RootStack = createNativeStackNavigator();
const HomeStack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Стек внутри вкладки "Главная" (для перехода: Каталог -> Товар)
function HomeStackScreen() {
  return (
    <HomeStack.Navigator>
      <HomeStack.Screen name="Каталог" component={HomeScreen} />
      <HomeStack.Screen name="Товар" component={ProductDetailsScreen} />
    </HomeStack.Navigator>
  );
}

// Сам Tab Navigator: только две вкладки
function TabNavigator() {
  return (
    <Tab.Navigator
  screenOptions={({ route }) => ({
    tabBarIcon: () => {
      if (route.name === "Главная") {
        return <Text style={{ fontSize: 22 }}>🏠</Text>;
      }
      if (route.name === "Корзина") {
        return <Text style={{ fontSize: 22 }}>🛒</Text>;
      }
    },
    tabBarLabelStyle: { fontSize: 12 }
  })}
>
    <Tab.Screen name="Главная" component={HomeStackScreen} />
    <Tab.Screen name="Корзина" component={CartScreen} />
  </Tab.Navigator>
  );
}

// Корневой стек: внутри — TabNavigator + отдельный экран Checkout
export default function App() {
  return (
    <CartProvider>
      <NavigationContainer>
        <RootStack.Navigator>
          {/* TabNavigator — один экран в корневом стеке */}
          <RootStack.Screen
            name="MainTabs"
            component={TabNavigator}
            options={{ headerShown: false }}
          />
          {/* Checkout — отдельно, открывается поверх вкладок */}
          <RootStack.Screen
            name="Checkout"
            component={CheckoutScreen}
            options={{
              title: 'Оформление заказа',
              // presentation: 'modal' // можно раскомментировать для модального вида на iOS/Android
            }}
          />
        </RootStack.Navigator>
      </NavigationContainer>
    </CartProvider>
  );
}
