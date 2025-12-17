import { View, Text, ScrollView } from 'react-native'
import React from 'react'
import FontAwesome from '@expo/vector-icons/FontAwesome';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';

const Whislist = () => {
  return (
    <ScrollView style={{ flex: 1, backgroundColor: "black", padding: 12 }}>

      <View style={{ marginTop: 100, flexDirection: "row", justifyContent: "center", gap: 30 }}>
        <FontAwesome name="book" size={44} color="white" />
        <FontAwesome5 name="photo-video" size={44} color="white" />
      </View>

      <View style={{ marginTop: 50, flexDirection: "row", justifyContent: "center" }}>
        <Text style={{ color: "white", fontSize: 25, fontWeight: 700, textAlign: "center",}}>Want to save something for {"\n"} later?</Text>
      </View>
      <View style={{ marginTop: 15, flexDirection: "row", justifyContent: "center" }}>
        <Text style={{ color: "white", fontSize: 15, fontWeight: 700 }}>Your whislist will go here.</Text>
      </View>

      <View style={{ marginTop: 100 }}>
        <Text style={{ color: "white", fontSize: 18, fontWeight: "700" }}>
          Browser Categories
        </Text>

        {[
          "Development", "Business", "Finance & Accounting",
          "IT & Software", "Design", "Marketing",
          "Personal Development", "Photography & Video",
          "Health & Fitness", "Office Productivity"
        ].map((category, index) => (
          <View key={index} style={{ marginTop: 20, paddingVertical: 6, }}>
            <Text style={{ color: "white", fontSize: 14, fontWeight: "400", }}>{category}</Text>
          </View>
        ))}
      </View>
    </ScrollView>

  )
}

export default Whislist