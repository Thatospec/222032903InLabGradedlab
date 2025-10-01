import React, { useState } from "react";
import { View, Text, TextInput, Button, Alert } from "react-native";
import {auth} from "../firebaseConfic";
import {signInWithEmailAndPassword } from "firebase/auth";
import { useRouter } from "expo-router";

export default function Login(){
  const [email,setEmail] = useState("")
  const [password,setPassword] = useState("")
  const router = useRouter()

  const handleLogin = async () => {
    try{
      await signInWithEmailAndPassord(auth,email,password)
      router.push("/home");
    }
    catch(error:any){
      Alert.alert("Login failed", error.message)
    }
  }
  return(
    <View style={{ padding: 20 }}>
      <Text>Email:</Text>
      <TextInput
        style={{ borderWidth: 1, marginBottom: 10, padding: 8 }}
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
      />
      <Text>Password:</Text>
      <TextInput
        style={{ borderWidth: 1, marginBottom: 10, padding: 8 }}
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      <Button title="Login" onPress={handleLogin} />
      <Button title="Go to Register" onPress={() => router.push("/register")} />
    </View>
  )
}