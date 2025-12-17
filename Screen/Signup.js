import { View, Text, Pressable, Alert, ScrollView } from "react-native";
import React, { useState } from "react";
import { Label } from "@react-navigation/elements";
import { SafeAreaView } from "react-native-safe-area-context";
import { TextInput } from "react-native-gesture-handler";
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";

const Signup = () => {
  const navigation = useNavigation();

  const [firstName, setFirstName] = useState("Abhishek");
  const [lastName, setLastName] = useState("Kumar");
  const [contact, setContact] = useState("9199032431");
  const [email, setEmail] = useState("abhirahul028@gmail.com");
  const [password, setPassword] = useState("abhi@12345");
  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    console.log("click");
    if (
      !email.trim() ||
      !password.trim() ||
      !firstName.trim() ||
      !lastName.trim() ||
      !contact.trim()
    ) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }

    setLoading(true);
    try {
      const resp = await fetch("https://new.learnsyntax.com/api/auth/signup/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          password,
          first_name: firstName,
          last_name: lastName,
          contact_no: contact,
        }),
      });

      const data = await resp.json();

      console.log("signup response", data);

      if (resp.ok) {
        console.log("click2");

        if (data?.session_id) {
          await AsyncStorage.setItem("session_id", String(data.session_id));
        }

        if (data?.token) {
          await AsyncStorage.setItem("token", String(data.token));
        }

        Alert.alert("Success", data.message ?? "Account created successfully");

        navigation.navigate("OtpScren", { session_id: data?.session_id });
      } else {
        Alert.alert("Signup Failed", data.message || "Something went wrong");
      }
    } catch (error) {
      console.log("signup error", error);
      Alert.alert("Error", "Network error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={{ backgroundColor: "black", }}>
      <SafeAreaView>
        <View style={{ marginTop: 100 }}>
          <Text
            style={{
              color: "white",
              fontSize: 24,
              textAlign: "center",
              fontWeight: "700",
              marginBottom: 20,
            }}
          >
            Create account to get started
          </Text>
        </View>

        {/* fillup page */}
        
        <View
          style={{
            flexDirection: "row",
            gap: 12,
            paddingHorizontal: 16,
            marginTop: 10,
          }}
        >
          {/* First Name */}
          <View style={{ flex: 1 }}>
            <Label
              style={{
                color: "white",
                fontSize: 15,
                fontWeight: "500",
                marginBottom: 4,
                textAlign:"left"
              }}
            >
              First name
            </Label>
            <TextInput
              value={firstName}
              onChangeText={setFirstName}
              style={{
                borderBottomWidth: 1.5,
                borderBottomColor: "white",
                color: "white",
                
              }}
            />
          </View>

          {/* Last Name */}
          <View style={{ flex: 1 }}>
            <Label
              style={{
                color: "white",
                fontSize: 15,
                fontWeight: "500",
                marginBottom: 4,
                textAlign:"left"
              }}
            >
              Last name
            </Label>
            <TextInput
              value={lastName}
              onChangeText={setLastName}
              style={{
                borderBottomWidth: 1.5,
                borderBottomColor: "white",
                color: "white",
              }}
            />
          </View>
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
            Contact
          </Label>
          <TextInput
            value={contact}
            onChangeText={setContact}
            style={{
              width: "100%",
              borderBottomWidth: 1.5,
              borderBottomColor: "white",
              color: "white",
            }}
          />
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
            autoCapitalize="none"
            style={{
              width: "100%",
              borderBottomWidth: 1.5,
              borderBottomColor: "white",
              color: "white",
            }}
          />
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
            Password
          </Label>
          <TextInput
            value={password}
            onChangeText={setPassword}
            secureTextEntry={true}
            style={{
              width: "100%",
              borderBottomWidth: 1.5,
              borderBottomColor: "white",
              color: "white",
            }}
          />
        </View>

        <View style={{ paddingHorizontal: 16, marginTop: 5 }}>
          <Pressable
            onPress={() => handleSignup()}
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              paddingVertical: 12,
              backgroundColor: "rgba(163, 6, 241, 1)",
              borderRadius: 8,
            }}
          >
            <Text style={{ color: "white", fontSize: 15, fontWeight: "700" }}>
              {loading ? "Creating..." : "Create account"}
            </Text>
          </Pressable>
        </View>

        <View
          style={{
            flexDirection: "row",
            marginTop: 10,
            justifyContent: "center",
            alignItems: "center",
            gap: 3,
          }}
        >
          <Text style={{ color: "white" }}>Already have an account?</Text>
          <Pressable onPress={() => navigation.navigate("Login")}>
            <Text
              style={{
                color: "rgba(163, 6, 241, 1)",
                fontSize: 14,
                fontWeight: "900",
              }}
            >
              Log in
            </Text>
          </Pressable>
        </View>
      </SafeAreaView>
    </ScrollView>
  );
};
export default Signup;
