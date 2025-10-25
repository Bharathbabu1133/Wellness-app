// app/home.js
import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Image,
  Pressable,
  Alert,
} from "react-native";
import { Ionicons, MaterialIcons, FontAwesome5 } from "@expo/vector-icons";
import * as Animatable from "react-native-animatable";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";

export default function Home() {
  const router = useRouter();
  const [activities, setActivities] = useState([]);
  const [activityName, setActivityName] = useState("");
  const [startHour, setStartHour] = useState("");
  const [startMinute, setStartMinute] = useState("");
  const [endHour, setEndHour] = useState("");
  const [endMinute, setEndMinute] = useState("");

  // Load activities from AsyncStorage
  useEffect(() => {
    const loadData = async () => {
      try {
        const saved = await AsyncStorage.getItem("activities");
        if (saved) setActivities(JSON.parse(saved));
        else addWellnessActivities();
      } catch (err) {
        console.log("Load error:", err);
      }
    };
    loadData();
  }, []);

  const saveData = async (data) => {
    try {
      await AsyncStorage.setItem("activities", JSON.stringify(data));
    } catch (err) {
      console.log("Save error:", err);
    }
  };

  const validateTime = (hour, minute) => {
    const h = parseInt(hour);
    const m = parseInt(minute);
    if (isNaN(h) || isNaN(m)) return false;
    if (h < 0 || h > 23) return false;
    if (m < 0 || m > 59) return false;
    return true;
  };

  const addActivity = async () => {
    if (!activityName) return Alert.alert("Error", "Enter activity name!");
    if (!validateTime(startHour, startMinute) || !validateTime(endHour, endMinute))
      return Alert.alert("Error", "Enter valid HH (0-23) and MM (0-59) for start/end time");

    const startTime = `${startHour.padStart(2, "0")}:${startMinute.padStart(2, "0")}`;
    const endTime = `${endHour.padStart(2, "0")}:${endMinute.padStart(2, "0")}`;

    const startMinutes = parseInt(startHour) * 60 + parseInt(startMinute);
    const endMinutes = parseInt(endHour) * 60 + parseInt(endMinute);
    if (endMinutes <= startMinutes) return Alert.alert("Error", "End time must be after start time");

    const newActivity = {
      id: Date.now().toString(),
      name: activityName,
      start: startTime,
      end: endTime,
      completed: false,
      image: require("../pic/3.png"),
    };

    const updated = [...activities, newActivity];
    setActivities(updated);
    saveData(updated);

    setActivityName("");
    setStartHour("");
    setStartMinute("");
    setEndHour("");
    setEndMinute("");
  };

  const addWellnessActivities = async () => {
    const wellness = [
      { id: "1", name: "Sleep", start: "22:00", end: "06:00", completed: false, image: require("../pic/4.png") },
      { id: "2", name: "Study", start: "08:00", end: "10:00", completed: false, image: require("../pic/5.png") },
      { id: "3", name: "Meditation", start: "06:00", end: "07:00", completed: false, image: require("../pic/2.png") },
      { id: "4", name: "Exercise", start: "07:00", end: "08:00", completed: false, image: require("../pic/6.png") },
      { id: "5", name: "Visualization", start: "09:00", end: "09:30", completed: false, image: require("../pic/7.png") },
    ];
    setActivities(wellness);
    saveData(wellness);
  };

  const toggleCompletion = async (id) => {
    const updated = activities.map((a) =>
      a.id === id ? { ...a, completed: !a.completed } : a
    );
    setActivities(updated);
    saveData(updated);
  };

  const deleteActivity = async (id) => {
    const updated = activities.filter((a) => a.id !== id);
    setActivities(updated);
    saveData(updated);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>🌿 Wellness Tracker</Text>
        <TouchableOpacity
          onPress={() => router.push("/auth")}
          style={{ position: "absolute", right: 20, top: 25 }}
        >
          <Ionicons name="person-circle-outline" size={28} color="#fff" />
        </TouchableOpacity>
      </View>

      <Animatable.View animation="fadeInUpBig" duration={700} style={styles.addContainer}>
  <Text style={styles.sectionTitle}>Add Activity</Text>
  <TextInput
    placeholder="Activity Name"
    style={styles.input}
    value={activityName}
    onChangeText={setActivityName}
  />

  <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
    <View style={{ flex: 1, marginRight: 10 }}>
      <Text style={styles.subHeading}>Start Time (HH:MM)</Text>
      <View style={{ flexDirection: "row" }}>
        <TextInput
          style={[styles.input, { flex: 1, marginRight: 5 }]}
          placeholder="HH"
          keyboardType="numeric"
          value={startHour}
          onChangeText={setStartHour}
          maxLength={2}
        />
        <TextInput
          style={[styles.input, { flex: 1 }]}
          placeholder="MM"
          keyboardType="numeric"
          value={startMinute}
          onChangeText={setStartMinute}
          maxLength={2}
        />
      </View>
    </View>

    <View style={{ flex: 1, marginLeft: 10 }}>
      <Text style={styles.subHeading}>End Time (HH:MM)</Text>
      <View style={{ flexDirection: "row" }}>
        <TextInput
          style={[styles.input, { flex: 1, marginRight: 5 }]}
          placeholder="HH"
          keyboardType="numeric"
          value={endHour}
          onChangeText={setEndHour}
          maxLength={2}
        />
        <TextInput
          style={[styles.input, { flex: 1 }]}
          placeholder="MM"
          keyboardType="numeric"
          value={endMinute}
          onChangeText={setEndMinute}
          maxLength={2}
        />
      </View>
    </View>
  </View>

  <View style={{ flexDirection: "row", marginTop: 10 }}>
    <Pressable
      style={({ pressed }) => [
        styles.addButton,
        {
          backgroundColor: pressed ? "#3728A6" : "#4B3CB2",
          marginRight: 5,
          transform: pressed ? [{ scale: 0.95 }] : [{ scale: 1 }],
          shadowColor: "#000",
          shadowOpacity: pressed ? 0.4 : 0.2,
          shadowRadius: pressed ? 10 : 5,
          elevation: pressed ? 8 : 4,
        },
      ]}
      onPress={() => {
        addActivity();
        // bounce animation when added
        const card = document.getElementById("activityCard");
        if (card) card.animate([{ transform: "translateY(20px)" }, { transform: "translateY(0px)" }], { duration: 300 });
      }}
    >
      <Text style={styles.btnText}>Add Activity</Text>
    </Pressable>

    <Pressable
      style={({ pressed }) => [
        styles.addButton,
        {
          backgroundColor: pressed ? "#1D4ED8" : "#2563EB",
          marginLeft: 5,
          transform: pressed ? [{ scale: 0.95 }] : [{ scale: 1 }],
          shadowColor: "#000",
          shadowOpacity: pressed ? 0.4 : 0.2,
          shadowRadius: pressed ? 10 : 5,
          elevation: pressed ? 8 : 4,
        },
      ]}
      onPress={addWellnessActivities}
    >
      <Text style={styles.btnText}>Add Wellness</Text>
    </Pressable>
  </View>
</Animatable.View>


      <FlatList
        data={activities}
        keyExtractor={(item) => item.id}
        style={styles.list}
        renderItem={({ item }) => (
          <Animatable.View animation="fadeInUp" style={styles.activityCard}>
            {item.image && <Image source={item.image} style={styles.activityImage} />}
            <View style={{ flex: 1, marginLeft: 10 }}>
              <Text style={styles.activityName}>{item.name}</Text>
              <Text style={styles.activityTime}>{item.start} - {item.end}</Text>
            </View>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <TouchableOpacity onPress={() => toggleCompletion(item.id)}>
                <Ionicons
                  name={item.completed ? "checkbox" : "square-outline"}
                  size={28}
                  color={item.completed ? "#10B981" : "#2563EB"}
                />
              </TouchableOpacity>
              <TouchableOpacity onPress={() => deleteActivity(item.id)} style={{ marginLeft: 10 }}>
                <MaterialIcons name="delete-outline" size={28} color="#EF4444" />
              </TouchableOpacity>
            </View>
          </Animatable.View>
        )}
      />

      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navBtn}>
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
  header: { backgroundColor: "#6C63FF", padding: 20, alignItems: "center", justifyContent: "center" },
  headerText: { color: "#fff", fontSize: 24, fontWeight: "bold" },
  
  addContainer: { 
    margin: 15, 
    backgroundColor: "#fff", 
    borderRadius: 20, 
    padding: 20, 
    elevation: 8, 
    borderWidth: 2, 
    borderColor: "#6C63FF" 
  },
  sectionTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 10, color: "#4B3CB2" },
  subHeading: { fontSize: 14, fontWeight: "bold", color: "#374151", marginBottom: 5 },
  
  input: { 
    borderWidth: 2, 
    borderColor: "#6C63FF", 
    borderRadius: 14, 
    padding: 12, 
    marginBottom: 10, 
    backgroundColor: "#f3f3ff" 
  },
  
  timeRow: { flexDirection: "row", justifyContent: "space-between" },
  timeBox: { 
    flex: 1, 
    marginHorizontal: 3, 
    borderRadius: 12, 
    alignItems: "center", 
    paddingVertical: 10, 
    borderWidth: 2, 
    borderColor: "#4B3CB2", 
    backgroundColor: "#EDEBFF" 
  },
  timeLabel: { color: "#4B3CB2", fontWeight: "bold", marginBottom: 2 },
  picker: { height: 50, width: "100%", color: "#4B3CB2", backgroundColor: "#EDEBFF" },
  
  addButton: { 
    flex: 1, 
    padding: 14, 
    borderRadius: 14, 
    alignItems: "center", 
    borderWidth: 2, 
    borderColor: "#4B3CB2",
    elevation: 3
  },
  btnText: { color: "#fff", fontWeight: "600" },

  list: { margin: 10 },
  activityCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 10,
    marginBottom: 10,
    elevation: 3,
    borderWidth: 1,
    borderColor: "#ddd"
  },
  activityImage: { width: 60, height: 60, borderRadius: 12 },
  activityName: { fontSize: 16, fontWeight: "bold" },
  activityTime: { fontSize: 14, color: "#6B7280" },

  bottomNav: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "#4B3CB2",
    paddingVertical: 10,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  navBtn: { alignItems: "center" },
  navText: { color: "#fff", fontSize: 12 },
});
