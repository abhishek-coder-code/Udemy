import { View, Text, ScrollView } from 'react-native'
import React from 'react'
import { category } from '../data'

const Categories = () => {

    return (
        <View style={{ paddingHorizontal: 12, marginTop: 16 }}>
            <View style={{ display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                <Text style={{ color: "white", fontSize: 30, fontWeight: 800 }}>Categories</Text>
                <Text style={{ color: "purple", fontSize: 14 }}>See all</Text>
            </View>


            <ScrollView horizontal>
                <View style={{ flexDirection: "row", flexWrap: "wrap", width: 650, gap: 10, marginTop: 10, }}>
                    {
                    category.map((item, index) => (
                        <View
                            key={index}
                            style={{ height: 45, width: 120, borderRadius: 50, borderWidth: 1.5, borderColor: "white", justifyContent: "center", alignItems: "center", }}>
                            <Text style={{ color: "white", fontSize: 14, fontWeight: "900", textAlign: "center", }}>{item}</Text>
                        </View>
                    ))}
                </View>
            </ScrollView>










        </View>
    )
}

export default Categories
