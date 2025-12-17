import { View, Text, TextInput, TouchableOpacity } from 'react-native'
import React from 'react'
import Feather from '@expo/vector-icons/Feather';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getFocusedRouteNameFromRoute } from '@react-navigation/native';
import Search from '../_Pages/Search';




const Header = ({ navigation, route }) => {

    const routeName = getFocusedRouteNameFromRoute(route);



    return (
        <SafeAreaView style={{ backgroundColor: "black", width: "100%", justifyContent: "center", paddingHorizontal: 12, }}>
            <View style={{ display: "flex", flexDirection: "row", alignItems: "center", justifyContent: `${routeName != "Search" ? "flex-end" : "space-between"}` }}>

                {/* {
                    routeName === "Search" ? (<View style={{ width: "88%", borderRadius: 5, borderWidth: 1.5, borderColor: "white", justifyContent: "center" }}>
                        <Feather name="search" size={20} color="white" style={{ position: "absolute", left: 20 }} />
                        <TextInput  placeholder='Search' placeholderTextColor="white" style={{ marginLeft: 60, color: "white", fontSize: 17 }} />
                    </View>) : ("")
                } */}

                {
                    routeName === "Mylearning" && (
                        <View style={{ flexDirection: "row", justifyContent: "space-between", width: "90%" }}>
                            <Text style={{ color: "white", fontSize: 20, fontWeight: "800", }}>My courses</Text>
                            <TouchableOpacity onPress={() => navigation.navigate("Search")} style={{ marginRight: 18 }}>
                                <Feather name="search" size={24} color="white" />
                            </TouchableOpacity>
                        </View>
                    )
                }

                {routeName === "Whishlist" && (
                    <Text style={{ color: "white", fontSize: 20, fontWeight: "800", marginRight: 230 }}>
                        Wishlist
                    </Text>
                )}


                 {routeName === "Account" && (
                    <Text style={{ color: "white", fontSize: 20, fontWeight: "800", marginRight: 230 }}>
                        Account
                    </Text>
                )}



                <View style={{ display: "flex", alignItems: "center", }}>
                    <Feather name="shopping-cart" size={28} color="white" />
                </View>
            </View>

        </SafeAreaView>
    )
}
export default Header;