import React, { useState } from "react";
import { View, TextInput, Button, Alert, Text } from "react-native";
import { register } from "../../services/api";
import { styles } from "./styles";

const RegisterScreen = ({ navigation }: any) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    try {
      const res = await register(email, password);
      if (res.token) {
        Alert.alert("Success", "Registered successfully. Please login.");
        navigation.navigate("Login");
      }
    } catch (e: any) {
      Alert.alert(
        "Registration failed",
        "Reqres only allows certain test accounts.\nTry:\nEmail: eve.holt@reqres.in\nPassword: pistol"
      );
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        style={styles.input}
      />
      <TextInput
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={styles.input}
      />
      <Text>Email: eve.holt@reqres.in Password: pistol</Text>
      <Button title="Register" onPress={handleRegister} />
    </View>
  );
};

export default RegisterScreen;
