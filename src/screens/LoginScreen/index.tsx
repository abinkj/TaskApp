import React, { useState } from "react";
import { View, TextInput, Button, Alert, Text } from "react-native";
import { useDispatch } from "react-redux";
import { login } from "../../services/api";
import { loginWithPersistence } from "../../store/authSlice";
import { styles } from "./styles";

const LoginScreen = ({ navigation }: any) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();

  const handleLogin = async () => {
    try {
      const res = await login(email, password);
      if (res.token) {
        dispatch(loginWithPersistence({ token: res.token, email }));
        Alert.alert("Success", "Logged in successfully!");
      }
    } catch (e: any) {
      Alert.alert(
        "Login failed",
        "Use test credentials:\nEmail: eve.holt@reqres.in\nPassword: cityslicka"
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
      <Text>Email: eve.holt@reqres.in Password: cityslicka</Text>
      <Button title="Login" onPress={handleLogin} />
      <View style={styles.spacing} />
      <Button
        title="Go to Register"
        onPress={() => navigation.navigate("Register")}
      />
    </View>
  );
};

export default LoginScreen;
