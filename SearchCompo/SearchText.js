import { View, Text, ScrollView } from "react-native";
import React, { useEffect, useState } from "react";
import { category } from "../data";
import Feather from "@expo/vector-icons/Feather";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { TextInput } from "react-native-gesture-handler";

const SearchText = () => {
  const [category, setCategory] = useState("");
  const [search, setSearch] = useState("");

  const cat = async () => {
    const resp = await fetch(
      `https://new.learnsyntax.com/api/category/?search=${search}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/Json",
        },
      }
    );

    const cate = await resp.json();
    {
      if (resp.ok) {
        setCategory(cate);
      }
    }
  };
  useEffect(() => {
    cat();
  }, [search]);
  return (
    <ScrollView style={{ flex: 1, padding: 8 }}>
     {/* Search bar */}
      <View
        style={{
          width: "88%",
          borderRadius: 5,
          borderWidth: 1.5,
          borderColor: "white",
          justifyContent: "center",
          
        }}
      >
        <Feather
          name="search"
          size={20}
          color="white"
          style={{ position: "absolute", left: 20 }}
        />
        <TextInput

        onChangeText={setSearch}
        value={search}
          placeholder="Search"
          placeholderTextColor="white"
          style={{ marginLeft: 60, color: "white", fontSize: 17 }}
        />
      </View>

      



      <Text style={{ color: "white", fontSize: 20, fontWeight: 900 , marginTop:20}}>
        Top Search
      </Text>
      <View
        style={{
          flexDirection: "row",
          flexWrap: "wrap",
          gap: 5,
          marginTop: 20,
        }}
      >
        {[
          "Python",
          "excel",
          "Java",
          "Power bi",
          "Sql",
          "C#",
          "Java Script",
          "aws",
          "react",
          "ai",
        ].map((item, i) => (
          <View
            key={i}
            style={{
              height: 40,
              width: 75,
              borderRadius: 50,
              borderWidth: 1.5,
              borderColor: "white",
              justifyContent: "center",
              alignItems: "center",
              marginBottom: 10,
            }}
          >
            <Text style={{ color: "white" }}>{item}</Text>
          </View>
        ))}
      </View>

      <View style={{ marginTop: 20 }}>
        <Text style={{ color: "white", fontSize: 20, fontWeight: 900 }}>
          Browser Categories
        </Text>

        {category &&
          category.map((cat) => (
            <View
              key={cat.id}
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                marginTop: 20,
              }}
            >
              <Text style={{ color: "white", fontSize: 15, fontWeight: "500" }}>
                {cat.name}
              </Text>
              <Feather name="arrow-right" size={24} color="white" />
            </View>
          ))}
      </View>
    </ScrollView>
  );
};

export default SearchText;
