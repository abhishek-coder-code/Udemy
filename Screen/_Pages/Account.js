import { View, Text, ScrollView, Pressable } from 'react-native'
import EvilIcons from '@expo/vector-icons/EvilIcons';
import Feather from '@expo/vector-icons/Feather';
import { Entypo } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Account = () => {

  const [userDetails, setUserDetails] = useState()


  const navigation = useNavigation()

  async function fetchUser() {
    const resp = await fetch("https://new.learnsyntax.com/api/user/me", {
      
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Token ${await AsyncStorage.getItem("token")}`
      }
    })
    const data = await resp.json()
    console.log(data)
    setUserDetails(data)

  }

  useEffect(()=>{
     fetchUser()
  },[])

  return (
    <ScrollView style={{ backgroundColor: "black", flex: 1 }}>
      <View style={{ display: "flex", justifyContent: "center", alignItems: "center", }}>
        <EvilIcons name="user" size={200} color="rgba(55, 54, 54, 1)" />
      </View>
      
      <View style={{ flexDirection: "row", justifyContent: "center", alignItems: "center", gap: 10 }}>
        <Feather name="mail" size={28} color="white" />
        <Text style={{ color: "white", fontSize: 16, fontWeight: 300 }}>{ userDetails && userDetails.email}</Text>
      </View>

      <View style={{ display: "flex", justifyContent: "center", alignItems: "center", marginTop: 25 }}>
        <Text style={{ color: "rgba(205, 123, 204, 1)", fontSize: 18, }}>Become an Instructor</Text>
      </View>

      {/* Video preference */}
      <View style={{ padding: 8, marginTop: 20 }}>
        <Text style={{ color: "gray" }}>Video preference</Text>
        {
          [
            "Download option", "Video playback option"
          ].map((video, idx) => (
            <View
              key={idx}
              style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: 20 }}>
              <Text style={{ color: "white", fontWeight: 500 }}>{video}</Text>
              <Entypo name="chevron-small-right" size={24} color="white" />
            </View>
          ))
        }
      </View>




      {/* Account Setting */}
      <View style={{ padding: 8, marginTop: 20 }}>
        <Text style={{ color: "gray" }}>Account Setting</Text>
        {
          [
            "Carrer goal", "Account Security", "Email notification preferenc", "Learning remainders"
          ].map((video, idx) => (
            <View
              key={idx}
              style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: 20 }}>
              <Text style={{ color: "white", fontWeight: 500 }}>{video}</Text>
              <Entypo name="chevron-small-right" size={24} color="white" />
            </View>
          ))
        }
      </View>


      {/* Help and Support */}
      <View style={{ padding: 8, marginTop: 20 }}>
        <Text style={{ color: "gray" }}>Help and Support</Text>
        {
          [
            "About app", "Frequently asked question", "Share the Udemy app", "Learning remainders"
          ].map((video, idx) => (
            <View
              key={idx}
              style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: 20 }}>
              <Text style={{ color: "white", fontWeight: 500 }}>{video}</Text>
              <Entypo name="chevron-small-right" size={24} color="white" />
            </View>
          ))
        }
      </View>

      {/* Diagnostics */}
      <View style={{ padding: 8, marginTop: 20 }}>
        <Text style={{ color: "gray" }}>Diagnostics</Text>
        {
          [
            "Status",
          ].map((video, idx) => (
            <View
              key={idx}
              style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: 20 }}>
              <Text style={{ color: "white", fontWeight: 500 }}>{video}</Text>
              <Entypo name="chevron-small-right" size={24} color="white" />
            </View>
          ))
        }
      </View>



      <Pressable onPress={() => navigation.navigate("Login")} style={{ display: "flex", justifyContent: "center", alignItems: "center", marginTop: 30, marginBottom: 50 }}>
        <Text style={{ color: "rgba(241, 141, 241, 1)", fontSize: 16, fontWeight: 700 }}>Sign out</Text>
      </Pressable>
    </ScrollView>
  )
}

export default Account