// app/tutorial.js
import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  ScrollView,
  StyleSheet,
  Dimensions,
  Modal,
  Animated,
  Platform,
} from "react-native";
import { Ionicons, FontAwesome5 } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";

const { width, height } = Dimensions.get("window");
const HEADER_HEIGHT = 64;
const BOTTOM_NAV_HEIGHT = 72;
const BUTTONS_HEIGHT = 60; // space for next/prev buttons

export default function TutorialScreen() {
  const router = useRouter();

  const images = [
    require("../pic/a.png"),
    require("../pic/b.png"),
    require("../pic/c.png"),
    require("../pic/d.png"),
  ];

  const [menuVisible, setMenuVisible] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [fullImageVisible, setFullImageVisible] = useState(false);

  const fade = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    Animated.sequence([
      Animated.timing(fade, { toValue: 0, duration: 120, useNativeDriver: true }),
      Animated.timing(fade, { toValue: 1, duration: 320, useNativeDriver: true }),
    ]).start();
  }, [currentIndex]);

  const nextImage = () => setCurrentIndex((p) => (p + 1) % images.length);
  const prevImage = () => setCurrentIndex((p) => (p - 1 + images.length) % images.length);

  const bottomNavZ = Platform.OS === "android" ? 10 : 999;

  return (
    <View style={styles.container}>
      {/* Header */}
      <LinearGradient colors={["#4B3CB2", "#6D5DFB"]} style={styles.header}>
        <TouchableOpacity onPress={() => router.push("/home")} style={styles.headerBtn}>
          <Ionicons name="chevron-back" size={26} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Tutorial</Text>
        <View style={styles.headerBtn} />
      </LinearGradient>

      {/* Hamburger menu below header */}
      <TouchableOpacity style={styles.menuTrigger} onPress={() => setMenuVisible(true)}>
        <View style={styles.menuLine} />
        <View style={styles.menuLine} />
        <View style={styles.menuLine} />
      </TouchableOpacity>

      {/* Side menu */}
      {menuVisible && (
        <View style={styles.sideMenuWrapper}>
          <TouchableOpacity
            style={styles.sideMenuBackdrop}
            onPress={() => setMenuVisible(false)}
          />
          <View style={[styles.sideMenu, { top: HEADER_HEIGHT + 12, bottom: BOTTOM_NAV_HEIGHT + 12 }]}>
            <Text style={styles.sideTitle}>Tutorial Sections</Text>
            {images.map((_, i) => (
              <TouchableOpacity
                key={i}
                style={[styles.sideItem, currentIndex === i && styles.sideItemActive]}
                onPress={() => {
                  setCurrentIndex(i);
                  setMenuVisible(false);
                }}
              >
                <Text style={[styles.sideItemText, currentIndex === i && styles.sideItemTextActive]}>
                  Tutorial {i + 1}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}

      {/* Main Content */}
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <TouchableOpacity activeOpacity={0.95} onPress={() => setFullImageVisible(true)}>
          <Animated.Image
            source={images[currentIndex]}
            style={[
              styles.previewImage,
              { opacity: fade, height: height - HEADER_HEIGHT - BOTTOM_NAV_HEIGHT - BUTTONS_HEIGHT - 24 },
            ]}
            resizeMode="contain"
          />
        </TouchableOpacity>

        {/* Next/Prev Buttons */}
        <View style={styles.controlsRow}>
          <TouchableOpacity style={styles.controlBtn} onPress={prevImage}>
            <Text style={styles.controlText}>⟨ Prev</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.controlBtn} onPress={nextImage}>
            <Text style={styles.controlText}>Next ⟩</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Full screen modal */}
      <Modal
        visible={fullImageVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setFullImageVisible(false)}
      >
        <View style={styles.fullModal}>
          <Image
            source={images[currentIndex]}
            style={styles.fullImage}
            resizeMode="contain"
          />
          <TouchableOpacity
            style={styles.closeFullBtn}
            onPress={() => setFullImageVisible(false)}
          >
            <Ionicons name="close-circle" size={44} color="#fff" />
          </TouchableOpacity>
        </View>
      </Modal>

      {/* Bottom Navigation */}
      <LinearGradient
        colors={["#6D5DFB", "#4B3CB2"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={[styles.bottomNav, { zIndex: bottomNavZ }]}
      >
        <TouchableOpacity style={styles.navBtn} onPress={() => router.push("/home")}>
          <Ionicons name="home-outline" size={26} color="#fff" />
          <Text style={styles.navText}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navBtn} onPress={() => router.push("/progress")}>
          <Ionicons name="stats-chart-outline" size={26} color="#fff" />
          <Text style={styles.navText}>Progress</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navBtn} onPress={() => router.push("/goals")}>
          <FontAwesome5 name="bullseye" size={22} color="#fff" />
          <Text style={styles.navText}>Goals</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navBtn} onPress={() => router.push("/tutorial")}>
          <Ionicons name="book-outline" size={26} color="#fff" />
          <Text style={styles.navText}>Tutorial</Text>
        </TouchableOpacity>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: {
    height: HEADER_HEIGHT,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  headerBtn: { padding: 6 },
  headerTitle: { color: "#fff", fontSize: 20, fontWeight: "700" },

  menuTrigger: { alignSelf: "flex-start", marginTop: 12, marginLeft: 16, zIndex: 5 },
  menuLine: { width: 28, height: 4, backgroundColor: "#4B3CB2", marginVertical: 3, borderRadius: 2 },

  sideMenuWrapper: { ...StyleSheet.absoluteFillObject, zIndex: 10 },
  sideMenuBackdrop: { ...StyleSheet.absoluteFillObject, backgroundColor: "rgba(0,0,0,0.3)" },
  sideMenu: {
    width: 220,
    backgroundColor: "#fff",
    position: "absolute",
    left: 0,
    padding: 12,
    borderRadius: 8,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  sideTitle: { fontSize: 16, fontWeight: "bold", marginBottom: 12, color: "#4B3CB2" },
  sideItem: { paddingVertical: 10, paddingHorizontal: 6, borderRadius: 6 },
  sideItemActive: { backgroundColor: "#4B3CB2" },
  sideItemText: { fontSize: 14, color: "#4B3CB2" },
  sideItemTextActive: { color: "#fff", fontWeight: "700" },

  scrollContent: { paddingHorizontal: 16, paddingTop: 12, paddingBottom: BOTTOM_NAV_HEIGHT + 20, alignItems: "center" },
  previewImage: { width: width - 32, borderRadius: 12 },
  controlsRow: { flexDirection: "row", justifyContent: "space-between", width: width - 32, marginTop: 16, height: BUTTONS_HEIGHT },
  controlBtn: { padding: 12, backgroundColor: "#4B3CB2", borderRadius: 8, flex: 1, marginHorizontal: 6, alignItems: "center" },
  controlText: { color: "#fff", fontWeight: "700" },

  fullModal: { flex: 1, backgroundColor: "#4B3CB2", justifyContent: "center", alignItems: "center" },
  fullImage: { width: width, height: height - HEADER_HEIGHT - BOTTOM_NAV_HEIGHT - BUTTONS_HEIGHT, resizeMode: "contain" },
  closeFullBtn: { position: "absolute", top: 40, right: 20 },

  bottomNav: { flexDirection: "row", justifyContent: "space-around", alignItems: "center", height: BOTTOM_NAV_HEIGHT, position: "absolute", bottom: 0, width: "100%", borderTopLeftRadius: 20, borderTopRightRadius: 20 },
  navBtn: { alignItems: "center" },
  navText: { color: "#fff", fontSize: 12, marginTop: 2 },
});
