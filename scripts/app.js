import React from "react";
import { Provider as PaperProvider } from "react-native-paper";
import Welcome from "./app/welcome"; // import your welcome screen

export default function App() {
  return (
    <PaperProvider>
      <Welcome />
    </PaperProvider>
  );
}
