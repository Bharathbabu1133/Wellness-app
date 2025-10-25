import React from "react";
import { Provider as PaperProvider } from "react-native-paper";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

// Screens
import Welcome from "./app/welcome";
import Home from "./app/home"; // create home.js

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <PaperProvider>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
  <Stack.Screen name="Welcome" component={Welcome} />
  <Stack.Screen name="Home" component={Home} />
  <Stack.Screen name="Progress" component={Progress} />
  <Stack.Screen name="Goals" component={Goals} />
  <Stack.Screen name="Auth" component={Auth} />
  <Stack.Screen name="Tutorial" component={Tutorial} />
</Stack.Navigator>

      </NavigationContainer>
    </PaperProvider>
  );
}
