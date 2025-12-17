import { View, Text, ScrollView, Image } from 'react-native'
import React from 'react'

const CourseCardList = ({ Img, Title, Description, Language, Price, rating, disPrice }) => {
    return (

        <View style={{ width: 260, padding: 8 }}>
            <View style={{ margin: 2, overflow: "hidden", marginTop: 20 }}>
                {/* <Image source={{ uri: Img }} style={{ width: "100%", height: 140, borderRadius: 5 }} /> */}
                <Image
                    source={{ uri: Img }}   // Important: use { uri: Img }
                    style={{ width: "100%", height: 140, borderRadius: 5 }}
                    resizeMode="cover"
                />
                <View style={{ marginTop: 6 }}>
                    <Text style={{ fontSize: 18, fontWeight: 600, color: "white" }}>{Title}</Text>
                    <Text style={{ fontWeight: 300, marginTop: 3, color: "white" }}>{Description}</Text>
                    <Text style={{ fontWeight: 900, marginTop: 3 }}>
                        <Text style={{ color: "orange" }}>{Language}</Text>

                    </Text>
                    <View style={{ fontWeight: 900, marginTop: 3, flexDirection: "row", alignItems: "center", gap: 6 }}>
                        <Text style={{ color: "orange", }}>{rating}</Text>
                        <Text style={{}}>⭐⭐⭐⭐⭐</Text>
                    </View>

                    {/* price */}
                    <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                        <Text style={{ fontWeight: '900', marginTop: 3, fontSize: 15, color: "white", }}>
                            ₹{disPrice}
                        </Text>
                        <Text style={{ marginTop: 3, fontSize: 12, textDecorationLine: "line-through", color: "white" }}>
                            ₹{Price}
                        </Text>

                    </View>


                </View>
            </View>
        </View>
    )
}
export default CourseCardList