// app/auth.js
import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, KeyboardAvoidingView, Platform, Alert, StatusBar, ScrollView } from "react-native";
import { TextInput, Button } from "react-native-paper";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { FontAwesome5 } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

export default function Auth() {
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const validateEmail = (mail) => /\S+@\S+\.\S+/.test(mail);
  const validateMobile = (num) => /^\d{10}$/.test(num);

  const handleAuth = async () => {
    if (!email || !password || (!isLogin && (!name || !mobile || !confirmPassword))) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }

    if (!validateEmail(email)) {
      Alert.alert("Invalid Email", "Please enter a valid email address");
      return;
    }

    if (!isLogin && !validateMobile(mobile)) {
      Alert.alert("Invalid Mobile", "Mobile number must be 10 digits");
      return;
    }

    if (password.length < 8) {
      Alert.alert("Weak Password", "Password must be at least 8 characters");
      return;
    }

    if (!isLogin && password !== confirmPassword) {
      Alert.alert("Password Mismatch", "Password and confirm password must match");
      return;
    }

    setLoading(true);
    try {
      const usersJSON = await AsyncStorage.getItem("users");
      let users = usersJSON ? JSON.parse(usersJSON) : [];

      if (isLogin) {
        const user = users.find(u => u.email === email && u.password === password);
        if (!user) {
          Alert.alert("Login Failed", "Invalid email or password");
        } else {
          Alert.alert("Success", `Welcome back, ${user.name}!`);
          router.replace("/home");
        }
      } else {
        const exists = users.find(u => u.email === email);
        if (exists) {
          Alert.alert("Error", "Email already registered");
        } else {
          users.push({ name, email, mobile, password });
          await AsyncStorage.setItem("users", JSON.stringify(users));
          Alert.alert("Success", "Account created!");
          setIsLogin(true);
          setName(""); setEmail(""); setMobile(""); setPassword(""); setConfirmPassword("");
        }
      }
    } catch (err) {
      console.log(err);
      Alert.alert("Error", "Something went wrong");
    }
    setLoading(false);
  };

  return (
    <LinearGradient colors={["#6D5DFB", "#5BC0EB"]} style={styles.container}>
      <StatusBar barStyle="light-content" />
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : "height"}>
        <ScrollView contentContainerStyle={styles.scroll}>
          <View style={styles.topTitle}>
            <Text style={styles.createText}>{isLogin ? "Welcome Back!" : "Create Your Account"}</Text>
          </View>
          <View style={styles.card}>
            {!isLogin && (
              <TextInput
                label="Name"
                value={name}
                onChangeText={setName}
                style={styles.input}
                left={<TextInput.Icon icon={() => <Ionicons name="person-outline" size={20} color="#4B3CB2" />} />}
              />
            )}

            {!isLogin && (
              <TextInput
                label="Mobile"
                value={mobile}
                onChangeText={setMobile}
                keyboardType="number-pad"
                style={styles.input}
                left={<TextInput.Icon icon={() => <Ionicons name="call-outline" size={20} color="#4B3CB2" />} />}
              />
            )}

            <TextInput
              label="Email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              style={styles.input}
              left={<TextInput.Icon icon={() => <MaterialIcons name="email" size={20} color="#4B3CB2" />} />}
            />

            <View style={styles.passwordContainer}>
              <TextInput
                label="Password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                style={[styles.input, { flex: 1 }]}
                left={<TextInput.Icon icon={() => <Ionicons name="lock-closed-outline" size={20} color="#4B3CB2" />} />}
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.eyeIcon}>
                <Ionicons name={showPassword ? "eye" : "eye-off"} size={24} color="#4B3CB2" />
              </TouchableOpacity>
            </View>

            {!isLogin && (
              <View style={styles.passwordContainer}>
                <TextInput
                  label="Confirm Password"
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  secureTextEntry={!showConfirmPassword}
                  style={[styles.input, { flex: 1 }]}
                  left={<TextInput.Icon icon={() => <Ionicons name="lock-closed-outline" size={20} color="#4B3CB2" />} />}
                />
                <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)} style={styles.eyeIcon}>
                  <Ionicons name={showConfirmPassword ? "eye" : "eye-off"} size={24} color="#4B3CB2" />
                </TouchableOpacity>
              </View>
            )}

            <Button mode="contained" onPress={handleAuth} loading={loading} style={styles.button}>
              {isLogin ? "Login" : "Sign Up"}
            </Button>

            <TouchableOpacity onPress={() => setIsLogin(!isLogin)}>
              <Text style={styles.toggleText}>
                {isLogin ? "Don't have an account? Sign Up" : "Already have an account? Login"}
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navBtn} onPress={() => router.push("/home")}>
          <Ionicons name="home-outline" size={28} color="#fff" />
          <Text style={styles.navText}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navBtn} onPress={() => router.push("/progress")}>
          <Ionicons name="stats-chart-outline" size={28} color="#fff" />
          <Text style={styles.navText}>Progress</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navBtn} onPress={() => router.push("/goals")}>
          <FontAwesome5 name="bullseye" size={28} color="#fff" />
          <Text style={styles.navText}>Goals</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navBtn} onPress={() => router.push("/tutorial")}>
          <Ionicons name="book-outline" size={28} color="#fff" />
          <Text style={styles.navText}>Tutorial</Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { flexGrow: 1, justifyContent: "center", alignItems: "center", paddingVertical: 30 },
  topTitle: { marginBottom: 20 },
  createText: { fontSize: 28, fontWeight: "bold", color: "#fff", textAlign: "center" },
  card: { width: "90%", backgroundColor: "#fff", borderRadius: 25, padding: 25, alignItems: "center", elevation: 5 },
  input: { width: "100%", marginBottom: 15, backgroundColor: "transparent" },
  button: { width: "100%", padding: 8, borderRadius: 15, marginBottom: 10 },
  toggleText: { color: "#4B3CB2", marginTop: 10, textAlign: "center" },
  passwordContainer: { flexDirection: "row", alignItems: "center", width: "100%", marginBottom: 15 },
  eyeIcon: { padding: 5, marginLeft: 10 },

  bottomNav: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "#4B3CB2",
    paddingVertical: 12,
    width: "100%",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    position: "absolute",
    bottom: 0,
  },
  navBtn: { alignItems: "center" },
  navText: { color: "#fff", fontSize: 12 },
});
