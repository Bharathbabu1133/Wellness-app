// app/progress.js
import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, FlatList, Dimensions, ScrollView, TouchableOpacity, StatusBar } from "react-native";
import * as Animatable from "react-native-animatable";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { FontAwesome5 } from "@expo/vector-icons";

const screenWidth = Dimensions.get("window").width;

export default function Progress() {
  const router = useRouter();
  const [activities, setActivities] = useState([]);
  const [weeklyData, setWeeklyData] = useState([0, 0, 0, 0, 0, 0, 0]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const saved = await AsyncStorage.getItem("activities");
        if (saved) {
          const data = JSON.parse(saved);
          setActivities(data);
          calculateWeekly(data);
        }
      } catch (err) {
        console.log("Error loading activities:", err);
      }
    };
    loadData();
  }, []);

  const calculateWeekly = (data) => {
    const weekly = [0, 0, 0, 0, 0, 0, 0].map(() => {
      const completedCount = data.filter(a => a.completed).length;
      const totalCount = data.length || 1;
      return Math.round((completedCount / totalCount) * Math.random() * 100);
    });
    setWeeklyData(weekly);
  };

  const getDailyProgress = () => {
    if (!activities.length) return 0;
    const completed = activities.filter(a => a.completed).length;
    return Math.round((completed / activities.length) * 100);
  };

  const getDailyEmoji = () => {
    const percent = getDailyProgress();
    if (percent === 100) return "🎉 Perfect!";
    if (percent >= 70) return "👍 Great Job!";
    if (percent >= 40) return "🙂 Keep Going!";
    return "💪 You can do it!";
  };

  const renderActivity = ({ item, index }) => {
    const progressWidth = item.completed ? screenWidth * 0.8 : screenWidth * 0.4;
    const emoji = item.completed ? "✅" : "⬜";
    return (
      <Animatable.View animation="fadeInUp" delay={index * 100} style={styles.activityCard}>
        <Text style={styles.activityName}>{emoji} {item.name}</Text>
        <View style={styles.progressBarBackground}>
          <View style={[styles.progressBarFill, { width: progressWidth }]} />
        </View>
        <Text style={styles.activityTime}>{item.start} - {item.end}</Text>
      </Animatable.View>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      {/* Top Navigation */}
      <View style={styles.topNav}>
        <TouchableOpacity onPress={() => router.push("/home")}>
          <Ionicons name="arrow-back" size={28} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.navTitle}>My Progress</Text>
        <View style={{ width: 28 }} />
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 50 }}>
        {/* Daily Progress */}
        <Animatable.View animation="fadeInDown" style={styles.dailySection}>
          <Text style={styles.dailyTitle}>Daily Progress</Text>
          <LinearGradient
            colors={['#6D5DFB', '#5BC0EB']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.dailyCard}
          >
            <Text style={styles.dailyEmoji}>{getDailyEmoji()}</Text>
            <Text style={styles.dailyPercent}>{getDailyProgress()}%</Text>
          </LinearGradient>
        </Animatable.View>

        {/* Weekly Progress */}
        <Animatable.View animation="fadeInUp" delay={100} style={styles.weeklySection}>
          <Text style={styles.weeklyTitle}>Weekly Progress</Text>
          <View style={styles.weeklyGraph}>
            {weeklyData.map((val, index) => (
              <Animatable.View
                animation="fadeInUp"
                delay={index * 100}
                key={index}
                style={styles.weeklyBar}
              >
                <LinearGradient
                  colors={['#6D5DFB', '#5BC0EB']}
                  start={{ x: 0, y: 1 }}
                  end={{ x: 1, y: 0 }}
                  style={[styles.weeklyBarFill, { height: val }]}
                />
                <Text style={styles.barLabel}>{["S","M","T","W","T","F","S"][index]}</Text>
              </Animatable.View>
            ))}
          </View>
        </Animatable.View>

        {/* Activities List */}
        <Animatable.View animation="fadeInUp" delay={200} style={{ marginTop: 20, paddingHorizontal: 15 }}>
          <Text style={styles.sectionTitle}>Activities List</Text>
          <FlatList
            data={activities}
            keyExtractor={item => item.id}
            renderItem={renderActivity}
            scrollEnabled={false}
          />
        </Animatable.View>
      </ScrollView>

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
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f0f4f8" },

  topNav: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 50,
    paddingBottom: 15,
    paddingHorizontal: 15,
    backgroundColor: "#4B3CB2",
  },
  navTitle: { color: "#fff", fontSize: 18, fontWeight: "bold" },

  bottomNav: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "#4B3CB2",
    paddingVertical: 12,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  navBtn: { alignItems: "center" },
  navText: { color: "#fff", fontSize: 12 },

  dailySection: { alignItems: "center", marginVertical: 25 },
  dailyTitle: { fontSize: 22, fontWeight: "bold", color: "#4B3CB2" },

  dailyCard: {
    width: 400,
    height: 180,
    borderRadius: 25,
    alignItems: "center",
    justifyContent: "center",
    padding: 15,
    borderWidth: 3,
    borderColor: "#fff", // outer border
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },
  dailyPercent: { color: "#fff", fontSize: 32, fontWeight: "bold" },
  dailyEmoji: { fontSize: 28, marginBottom: 10 },

  weeklySection: {
    backgroundColor: "#fff",
    marginHorizontal: 15,
    borderRadius: 18,
    padding: 15,
    elevation: 5,
  },
  weeklyTitle: { fontSize: 18, fontWeight: "bold", color: "#374151", marginBottom: 12 },
  weeklyGraph: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-end", height: 140 },
  weeklyBar: { width: (screenWidth - 50) / 8, borderRadius: 10, justifyContent: "flex-end", alignItems: "center" },
  weeklyBarFill: { width: "100%", borderRadius: 10, backgroundColor: "#FFD700" }, // gold color as example

  barLabel: { color: "#374151", fontSize: 12, marginBottom: 4 },

  sectionTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 10, color: "#4B3CB2" },

  activityCard: { backgroundColor: "#fff", padding: 14, marginBottom: 12, borderRadius: 16, elevation: 4 },
  activityName: { fontSize: 16, fontWeight: "bold", color: "#4B3CB2", marginBottom: 6 },
  progressBarBackground: { height: 12, backgroundColor: "#EDEBFF", borderRadius: 6, overflow: "hidden", marginBottom: 6 },
  progressBarFill: { height: 12, backgroundColor: "#4B3CB2", borderRadius: 6 },
  activityTime: { fontSize: 12, color: "#6B7280" },
});
