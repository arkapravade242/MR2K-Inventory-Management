import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StatusBar } from "expo-status-bar";
import LoginScreen from "./src/screens/LoginScreen";
import DashboardScreen from "./src/screens/DashboardScreen";
import ProductsScreen from "./src/screens/ProductsScreen";
import ProductFormScreen from "./src/screens/ProductFormScreen";
import ProductDetailsScreen from "./src/screens/ProductDetailsScreen";
import CategoriesScreen from "./src/screens/CategoriesScreen";
import InventoryScreen from "./src/screens/InventoryScreen";
const Stack=createNativeStackNavigator();
export default function App(){return <><StatusBar style="dark"/><NavigationContainer><Stack.Navigator initialRouteName="Login" screenOptions={{headerStyle:{backgroundColor:"#fff"},headerTintColor:"#1d2940",headerTitleStyle:{fontWeight:"700"},contentStyle:{backgroundColor:"#f5f7fb"}}}><Stack.Screen name="Login" component={LoginScreen} options={{headerShown:false}}/><Stack.Screen name="Dashboard" component={DashboardScreen}/><Stack.Screen name="Products" component={ProductsScreen}/><Stack.Screen name="ProductForm" component={ProductFormScreen} options={{title:"Product form"}}/><Stack.Screen name="ProductDetails" component={ProductDetailsScreen} options={{title:"Product details"}}/><Stack.Screen name="Categories" component={CategoriesScreen}/><Stack.Screen name="Inventory" component={InventoryScreen}/></Stack.Navigator></NavigationContainer></>}
