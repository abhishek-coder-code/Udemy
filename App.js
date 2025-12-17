import { View } from 'react-native'
import React, { useState } from 'react'
import Header from './Screen/Section/Header'
import { NavigationContainer } from '@react-navigation/native'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import Feature from './Screen/_Pages/Feature'
import MyLearning from './Screen/_Pages/MyLearning'
import Whislist from './Screen/_Pages/Whislist'
import Account from './Screen/_Pages/Account'
import Feather from '@expo/vector-icons/Feather';
import Search from './Screen/_Pages/Search'
import AntDesign from '@expo/vector-icons/AntDesign';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import { createStackNavigator } from '@react-navigation/stack'
import LoginScreen from './Screen/LoginScreen'
import CardDetails from './Screen/CardDetails'
import Signup from './Screen/Signup'
import OtpScren from './Screen/OtpScren'
import ForgetPassword from './Screen/Section/ForgetPassword'

const Bottom = createBottomTabNavigator()
const Stack = createStackNavigator();


const BottomNav = () => {
  return (

    <View style={{ backgroundColor: "black", height: "100%" }}>
      <Bottom.Navigator screenOptions={{ tabBarStyle: { backgroundColor: "black" }, headerShown: false }}>
        <Bottom.Screen name="Feature" component={Feature} options={{
          tabBarIcon: ({ size, color }) =>
            <Feather name="star" size={24} color="gray" />
        }} />


        <Bottom.Screen name="Search" component={Search} options={{
          tabBarIcon: ({ size, color }) =>
            <Feather name="search" size={24} color="gray" />
        }} />


        <Bottom.Screen name="My learning" component={MyLearning} options={{
          tabBarIcon: ({ size, color }) =>
            <AntDesign name="play-circle" size={24} color="gray" />
        }} />

        <Bottom.Screen name="Whishlist" component={Whislist} options={{
          tabBarIcon: ({ size, color }) =>
            <FontAwesome name="heart-o" size={24} color="gray" />
        }} />

        <Bottom.Screen name="Account" component={Account} options={{
          tabBarIcon: ({ size, color }) =>
            <FontAwesome6 name="user-circle" size={24} color="gray" />

        }} />
      </Bottom.Navigator>
    </View>

  )
}


const StackNav = () => {


  

  return (



    <NavigationContainer>


      <Stack.Navigator initialRouteName={"main"} screenOptions={{ header: ({ navigation, route }) => (<Header navigation={navigation} route={route} />) }}>
        <Stack.Screen name="Login"component={LoginScreen} options={{ headerShown: false }} />
        <Stack.Screen name='main' component={BottomNav} options={{}} />
        <Stack.Screen name="CardDetails" component={CardDetails}/>
        <Stack.Screen name="Signup" component={Signup} options={{headerShown:false}}/>
        <Stack.Screen name="OtpScren" component={OtpScren} options={{headerShown:false}}/>
        <Stack.Screen name="ForgetPassword" component={ForgetPassword} options={{headerShown:false}}/>
      
      </Stack.Navigator>
    </NavigationContainer>
  )
}

export default function App() {
  return (
    <>
      <StackNav />
    </>
  )
}



