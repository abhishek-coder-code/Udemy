import { View, Text, TextInput, Pressable, Alert } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Label } from '@react-navigation/elements'
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import Fontisto from '@expo/vector-icons/Fontisto';
import AntDesign from '@expo/vector-icons/AntDesign';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';




const LoginScreen = () => {

  const navigation = useNavigation();
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");


  const login = async () => {

    if (!userName.trim() || !password) {
      Alert.alert("Error", "Please enter username and password");
      return;
    }

    const resp = await fetch("https://new.learnsyntax.com/api/auth/login/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        email: userName,
        password: password
      })
    })
    const log = await resp.json();
    if (resp.ok) {
      await AsyncStorage.setItem("token", log.token);
      navigation.navigate("main");
    } else {
      Alert.alert("Login failed");
      console.log("Response:", log);
    }
  }



  return (
    <SafeAreaView style={{ backgroundColor: "black", height: "100%" }}>
      <View style={{ flexDirection: "row", justifyContent: "center", alignItems: "center", marginTop: 30, gap: 40 }}>
        <Fontisto name="email" size={50} color="white" />
        <AntDesign name="video-camera-add" size={50} color="white" style={{ marginTop: 100 }} />
        <MaterialCommunityIcons name="web-sync" size={50} color="white" />
      </View>

      <View style={{ display: "flex", justifyContent: "center", alignItems: "center", padding: 16, }}>
        <Text style={{ color: "white", fontSize: 28, textAlign: "center", fontWeight: "700" }}>Log in to Continue Your Learning Journey
        </Text>
      </View>

      <View style={{ padding: 16 }}>
        <Label style={{ color: "white", alignSelf: "flex-start", fontSize: 15, fontWeight: 500 }}>Email</Label>
        <TextInput
          value={userName}
          onChangeText={setUserName}
          style={{ width: "100%", borderBottomWidth: 1.5, borderBottomColor: "white", color: "white", paddingVertical: 1 }} />
      </View>

      <View style={{ padding: 16 }}>
        <Label style={{ color: "white", alignSelf: "flex-start", fontSize: 15, fontWeight: 500 }}>Password</Label>
        <TextInput
          value={password}
          onChangeText={setPassword}
          // secureTextEntry={true}
          style={{ width: "100%", borderBottomWidth: 1.5, borderBottomColor: "white", color: "white", paddingVertical: 1 }} />
      </View>



      <View style={{ alignItems: "flex-end", marginBottom: 5, paddingHorizontal:16, }}>
        <Pressable 
        onPress={() => navigation.navigate('ForgetPassword')}
        
        >
        <Text style={{ color: "rgba(163, 6, 241, 1)", fontSize:15, fontWeight:900 }}>
          Forget password ?
        </Text>
        </Pressable>
      </View>



      <View style={{ paddingHorizontal: 16 , marginTop:5}}>
        <Pressable
          onPress={() => login()}
          style={{
            flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, paddingVertical: 12, paddingHorizontal: 12, backgroundColor: "rgba(163, 6, 241, 1)", elevation: 2,
          }}
        >
          <Fontisto name="email" size={20} color="white" />
          <Text style={{ color: "white", fontSize: 15, fontWeight: "700" }}>Log in with email</Text>
        </Pressable>
      </View>


      <View style={{ paddingHorizontal: 16, }}>
        <View style={{ flexDirection: "row", alignItems: "center", marginVertical: 20 }}>
          <View style={{ flex: 1, height: 1, backgroundColor: "white", marginRight: 12 }} />
          <Text style={{ fontSize: 15, fontWeight: "700", color: "white" }}>
            other login option
          </Text>
          <View style={{ flex: 1, height: 1, backgroundColor: "white", marginLeft: 12 }} />
        </View>
      </View>

      <View style={{ flexDirection: "row", justifyContent: "center", alignItems: "center", gap: 20 }}>
        <FontAwesome5 name="google-plus-square" size={36} color="white" />
        <FontAwesome name="facebook-square" size={36} color="white" />
        <FontAwesome name="apple" size={36} color="white" />
      </View>


      <View style={{flexDirection:"row", marginTop:10, justifyContent:"center", alignItems:"center", gap:3}}>
        <Text style={{color:"white"}}>Don't have an account ?</Text>
        <Pressable
        onPress={() => navigation.navigate('Signup')}
        >
          <Text style={{color:"rgba(163, 6, 241, 1)", fontSize:14,fontWeight:900,  }}>Create Account</Text>
        </Pressable>
      </View>



    </SafeAreaView>
  )
}
export default LoginScreen