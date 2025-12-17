import { View, Text, TextInput, Pressable, Alert, ScrollView } from "react-native";
import React, { useState } from "react";
import { Label } from "@react-navigation/elements";
import { SafeAreaView } from "react-native-safe-area-context";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation, useRoute } from "@react-navigation/native";




const OtpScren = () => {
  const [otp, setOtp] = useState("");
  const navigation = useNavigation();
  const route = useRoute();

  const { session_id: paramSessionId } = route.params || {};
  const handleOtp = async () => {
    if (!otp) {
      Alert.alert("Error", "Please enter OTP");
      return;
    }

    let session_id = paramSessionId;
    if (!session_id) {
      session_id = await AsyncStorage.getItem("session_id");
    }
    if (!session_id) {
      Alert.alert("Error", "Session id missing — go back and try again");
      return;
    }

    const resp = await fetch(
      "https://new.learnsyntax.com/api/auth/verify_signup_otp/",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          otp: otp,
          session_id: session_id,
        }),
      }
    );
    const data = await resp.json();

    if (resp.ok) {
      await AsyncStorage.setItem("data", String(data.data));
      Alert.alert("Success", "Account Created successfully");
      navigation.navigate("main");
    } else {
      Alert.alert("Failed", data.message || "Invalid OTP");
    }
  };

  return (
    <SafeAreaView style={{ backgroundColor: "black", height: "100%" }}>
      <View style={{ padding: 16, marginTop: 100 }}>
        <Text
          style={{
            color: "white",
            fontSize: 24,
            textAlign: "center",
            fontWeight: 700,
            marginBottom: 50,
          }}
        >
          Verify OTP
        </Text>
      </View>

      <View style={{ padding: 16 }}>
        <Label
          style={{
            color: "white",
            fontSize: 15,
            fontWeight: 500,
            textAlign: "left",
          }}
        >
          otp
        </Label>
        <TextInput
          value={otp}
          onChangeText={setOtp}
          keyboardType="number-pad"
          style={{
            width: "100%",
            borderBottomWidth: 1.5,
            borderBottomColor: "white",
            color: "white",
          }}
        />
      </View>

      <Pressable
        onPress={handleOtp}
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
          paddingVertical: 12,
          backgroundColor: "rgba(163, 6, 241, 1)",
          marginRight:16,
          marginLeft:16

        }}
      >
        <Text style={{ color: "white", fontSize: 15, fontWeight: "700",  }}>
          Verify otp
        </Text>
      </Pressable>
    </SafeAreaView>
  );
};

export default OtpScren;
