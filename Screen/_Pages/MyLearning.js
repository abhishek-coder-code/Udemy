import { View, Text, ScrollView } from 'react-native'
import React, { useEffect, useState } from 'react'
import FontAwesome from '@expo/vector-icons/FontAwesome';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';

const MyLearning = () => {

  const [course, setCourse] = useState("")

  const courses = async() => {
    const resp = await fetch("https://new.learnsyntax.com/api/course/", {
      method:"GET",
       headers: {
        "Content-Type": "application/Json"
      }
    })
    const cors = await resp.json()
    {
      if(resp.ok){
        setCourse(cors)
      }
    }
  }

 useEffect(() => {
     courses()
   }, [])


  const categories = [
    "All", "Downloads", "Archiever", "Favourites"
  ]

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "black", padding: 12 }}>
      <ScrollView horizontal>
        <View style={{ flexDirection: "row", gap: 15, marginTop: 2, alignItems: "center" }}>
          {categories.map((item, i) => (
            <View key={i}
              style={{
                height: item === "All" ? 50 : 40, width: item === "All" ? 80 : 120, paddingHorizontal: 20,
                borderRadius: 50,
                borderWidth: item === "All" ? 0 : 2,
                borderColor: "white",
                backgroundColor: item === "All" ? "white" : "black",
                justifyContent: "center",
                alignItems: "center"
              }}>
              <Text style={{ color: item === "All" ? "black" : "white", fontWeight: 600 }}>{item}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      <View style={{marginTop:100,flexDirection:"row", justifyContent:"center", gap:30}}>
        <FontAwesome name="book" size={44} color="white" />
        <FontAwesome5 name="photo-video" size={44} color="white" />
      </View>

      <View style={{marginTop:50,flexDirection:"row", justifyContent:"center", gap:30}}>
        <Text style={{color:"white", fontSize:25, fontWeight:700}}>What will you learn first?</Text>
      </View>
      <View style={{marginTop:15,flexDirection:"row", justifyContent:"center", gap:30}}>
        <Text style={{color:"white", fontSize:15,fontWeight:700}}>Your courses will go here.</Text>
      </View>





      <View style={{ marginTop: 50 }}>
        <Text style={{ color: "white", fontSize: 18, fontWeight: "700" }}>
         My Courses
        </Text>

        {/* {[
          "Development", "Business", "Finance & Accounting",
          "IT & Software", "Design", "Marketing",
          "Personal Development", "Photography & Video",
          "Health & Fitness", "Office Productivity"
        ].map((category, index) => (
          <View key={index} style={{ marginTop: 20, paddingVertical: 6, }}>
            <Text style={{ color: "white", fontSize: 14, fontWeight: "400", }}>{category}</Text>
          </View>
        ))} */}

        {
          course&& 
          course.map((co, index) => (
             <View key={index} style={{ marginTop: 20, paddingVertical: 6, }}>
            <Text style={{ color: "white", fontSize: 14, fontWeight: "400", }}>{co.title}</Text>
          </View>

          ))
        }
      </View>
    </ScrollView>
  )
}

export default MyLearning
