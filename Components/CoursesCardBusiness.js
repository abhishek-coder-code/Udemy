import { View, Text, Image, Pressable } from 'react-native'
import React from 'react'

const CoursesCardBusiness = ({ Img, Title, SubTitle, Rating, RatingStars, RatingCount, Price }) => {
    return (
        <View style={{ width: 200, padding: 8 }}>
            <View style={{ margin: 2, overflow: "hidden", marginTop: 20 }}>
                <Image source={{ uri: Img }} style={{ width: "100%", height: 140, borderRadius: 5 }} />
                <View style={{ marginTop: 6 }}>
                    <Text style={{ fontSize: 18, fontWeight: 900, color: "white" }}>{Title}</Text>
                    <Text style={{ fontWeight: 400, marginTop: 3, color: "gray" }}>{SubTitle}</Text>
                    <Text style={{ fontWeight: 900, marginTop: 3 }}>
                        <Text style={{ color: "orange" }}>{Rating} {RatingStars}</Text>
                        <Text style={{ color: "white" }}>{RatingCount}</Text>
                    </Text>
                    <Text style={{ fontWeight: 900, marginTop: 3, fontSize: 15, color: "white" }}>{Price}</Text>
                    <Pressable style={{ width:"50%",marginTop: 6, backgroundColor: 'rgba(235, 239, 14, 1)', paddingVertical: 8, alignItems: 'center' }}>
                        <Text style={{ color: 'Black', fontSize: 14, fontWeight:"bold" }}>Bestseller</Text>
                    </Pressable>
                </View>
            </View>
        </View>
    )
}

export default CoursesCardBusiness;