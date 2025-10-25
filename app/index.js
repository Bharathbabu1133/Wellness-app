// app/welcome.js
import React from "react";
import { View, StyleSheet, StatusBar } from "react-native";
import * as Animatable from "react-native-animatable";
import { Button, Text } from "react-native-paper";
import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router"; // ✅ import useRouter

export default function Welcome() {
  const router = useRouter(); // ✅ get router

  const handleStartJourney = () => {
    router.push("/home"); // ✅ navigate to home.js
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Animated Image */}
      <Animatable.Image
        animation="bounceIn"
        duration={2000}
        source={require("../pic/1.png")}
        style={styles.image}
        resizeMode="contain"
      />

      {/* Animated Text */}
      <Animatable.View animation="fadeInUp" delay={1000} style={styles.textContainer}>
        <Text style={styles.title}>Welcome to Wellness Tracker</Text>
        <Text style={styles.subtitle}>Track your health and progress easily</Text>
      </Animatable.View>

      {/* Start Your Journey Button */}
      <Animatable.View animation="fadeInUp" delay={1500} style={styles.buttonContainer}>
        <Button
          mode="contained"
          icon={() => <MaterialIcons name="arrow-forward" size={24} color="#fff" />}
          onPress={handleStartJourney}
          buttonColor="#4B3CB2"
          style={styles.button}
          contentStyle={{ flexDirection: 'row-reverse' }}
        >
          Start Your Journey
        </Button>
      </Animatable.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#6C63FF",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  image: {
    width: 250,
    height: 250,
    marginBottom: 30,
  },
  textContainer: {
    alignItems: "center",
    marginBottom: 40,
  },
  title: {
    fontSize: 28,
    color: "#fff",
    fontWeight: "bold",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: "#e0e0e0",
    marginTop: 10,
    textAlign: "center",
  },
  buttonContainer: {
    width: "100%",
    alignItems: "center",
  },
  button: {
    paddingHorizontal: 40,
    paddingVertical: 8,
  },
});
