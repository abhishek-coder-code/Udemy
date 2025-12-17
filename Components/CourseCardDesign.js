import { View, Text, Image } from 'react-native'
import React from 'react'

const CourseCardDesign = ({Img, Title, Instructor, Rating,Price,}) => {
    return (
        <View style={{ width: 200, padding: 8 }}>
            <View style={{ margin: 2, overflow: "hidden", marginTop: 20 }}>
                <Image source={{ uri:Img }} style={{ width: "100%", height: 140, borderRadius: 5 }} />
                <View style={{ marginTop: 6 }}>
                    <Text style={{ fontSize: 18, fontWeight: 900, color: "white" }}>{Title}</Text>
                    <Text style={{ fontWeight: 400, marginTop: 3, color: "white" }}>{Instructor}</Text>
                    <Text style={{ fontWeight: 900, marginTop: 3 }}>
                        <Text style={{ color: "orange" }}>{Rating}⭐⭐⭐⭐⭐</Text>
                
                    </Text>
                    <Text style={{ fontWeight: 900, marginTop: 3, fontSize: 15, color: "white" }}>{Price}</Text>
                </View>
            </View>

        </View>
    )
}

export default CourseCardDesign