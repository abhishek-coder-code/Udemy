import { View, Text, ScrollView, Image, Pressable } from "react-native";
import React, { useEffect, useState } from "react";
import AntDesign from "@expo/vector-icons/AntDesign";
import { SafeAreaView } from "react-native-safe-area-context";

const CardDetails = ({ route }) => {
  const { cardId } = route.params;
  const [cardData, setCardData] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchCourseDetails = async () => {
    const response = await fetch(
      `https://new.learnsyntax.com/api/course/${cardId}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    const data = await response.json();

    if (response.ok) {
      setCardData(data);
    } else {
      console.log("API Error:", data);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchCourseDetails();
  }, [cardId]);

  return (
    <ScrollView style={{ padding: 16, backgroundColor: "black" }}>
      {cardData.image_url && (
        <Image
          source={{ uri: cardData.image_url }}
          style={{ width: "100%", height: 200, borderRadius: 10, marginTop: 8 }}
        />
      )}

      <Text
        style={{
          fontSize: 24,
          fontWeight: "600",
          marginTop: 10,
          color: "white",
        }}
      >
        {cardData.title}
      </Text>

      <Text style={{ marginTop: 4, fontSize: 16, color: "white" }}>
        {cardData.description}
      </Text>

      <Text style={{ marginTop: 2, fontSize: 16, color: "orange" }}>
        {cardData.language}
      </Text>

      <View style={{ flexDirection: "row", marginTop: 10 }}>
        <Text style={{ color: "white" }}>{cardData.average_rating}</Text>
        <Text style={{ color: "white", marginLeft: 6 }}>⭐⭐⭐⭐⭐</Text>
      </View>

      <View
        style={{ flexDirection: "row", alignItems: "center", marginTop: 8 }}
      >
        <Text style={{ fontSize: 18, fontWeight: "bold", color: "white" }}>
          ₹{cardData.discount_price}
        </Text>
        <Text
          style={{
            marginLeft: 10,
            fontSize: 14,
            textDecorationLine: "line-through",
            color: "white",
          }}
        >
          ₹{cardData.price}
        </Text>
      </View>

      <View
        style={{
          width: "100%",
          backgroundColor: "rgba(150,10,244,1)",
          marginTop: 20,
          height: 50,
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 8,
        }}
      >
        <Text style={{ color: "white", fontSize: 18, fontWeight: "600" }}>
          Buy now
        </Text>
      </View>

      {/* Add to Cart — the fixed version */}
      <View
        style={{
          flexDirection: "row",
          width: "100%",
          justifyContent: "space-between",
        }}
      >
        <Pressable
          style={{
            width: "48%",
            borderColor: "white",
            borderWidth: 2,
            marginTop: 20,
            height: 50,
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 8,
            backgroundColor: "transparent",
          }}
        >
          <Text style={{ color: "white" }}>Add to Cart</Text>
        </Pressable>

        <Pressable
          style={{
            width: "48%",
            borderColor: "white",
            borderWidth: 2,
            marginTop: 20,
            height: 50,
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 8,
            backgroundColor: "transparent",
          }}
        >
          <Text style={{ color: "white" }}>Add to Wishlist</Text>
        </Pressable>
      </View>

      <Text
        style={{ color: "white", fontWeight: 700, fontSize: 20, marginTop: 20 }}
      >
        What you will learn
      </Text>

      {cardData &&
        cardData.features.map((feat, ind) => (
          <View
            key={ind}
            style={{
              flexDirection: "row",
              alignItems: "center",

              marginTop: 20,
            }}
          >
            <AntDesign name="check" size={20} color="white" />
            <Text style={{ color: "white", fontWeight: "500" }}>
              {feat.title}
            </Text>
          </View>
        ))}

      <View>
        {cardData?.modules?.map((modu, inx) => (
          <View key={inx} style={{ paddingBottom: 20 }}>
            <Text style={{ color: "white", fontSize: 16 }}>{modu.title}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

export default CardDetails;
