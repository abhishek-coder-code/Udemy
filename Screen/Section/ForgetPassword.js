import { View, Text, TextInput, Pressable, Alert } from "react-native";
import React, { useState } from "react";
import { Label } from "@react-navigation/elements";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";

const ForgetPassword = () => {
  const [email, setEmail] = useState("");
  const navigation = useNavigation();

  const handleEmail = async () => {
    if (!email.trim()) {
      Alert.alert("Please Enter Email");
      return;
    }

    try {
      const resp = await fetch(
        "https://new.learnsyntax.com/api/auth/forget_password/",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        }
      );

      const data = await resp.json();
      console.log("forget password", data);

      if (resp.ok) {
        Alert.alert("Succes", "otp send to your email");
        navigation.navigate("otpScren", { email });
      } else {
        Alert.alert("Failed", data?.message || "User not found");
      }
    } catch (error) {
      Alert.alert("Error", "forget password error");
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
          Verify Email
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
          Email
        </Label>
        <TextInput
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          style={{
            width: "100%",
            borderBottomWidth: 1.5,
            borderBottomColor: "white",
            color: "white",
          }}
        />
      </View>

      <Pressable
        onPress={handleEmail}
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
          paddingVertical: 12,
          backgroundColor: "rgba(163, 6, 241, 1)",
          marginRight: 16,
          marginLeft: 16,
        }}
      >
        <Text style={{ color: "white", fontSize: 15, fontWeight: "700" }}>
          Verify email
        </Text>
      </Pressable>
    </SafeAreaView>
  );
};

export default ForgetPassword;
