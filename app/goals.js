// app/goals.js
import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Alert,
} from "react-native";
import { Ionicons, FontAwesome5, MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LinearGradient } from "expo-linear-gradient";
import { Swipeable, GestureHandlerRootView } from "react-native-gesture-handler";
import DateTimePicker from "@react-native-community/datetimepicker";

export default function Goals() {
  const router = useRouter();
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Urgent & Important");
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const categories = [
    { name: "Urgent & Important", icon: <Ionicons name="flash-outline" size={18} color="#fff" /> },
    { name: "Important Not Urgent", icon: <FontAwesome5 name="calendar-day" size={18} color="#fff" /> },
    { name: "Urgent Not Important", icon: <Ionicons name="alarm-outline" size={18} color="#fff" /> },
    { name: "Not Urgent Not Important", icon: <MaterialCommunityIcons name="clock-outline" size={18} color="#fff" /> },
  ];

  useEffect(() => { loadTasks(); }, []);

  const loadTasks = async () => {
    try {
      const saved = await AsyncStorage.getItem("tasks");
      if (saved) setTasks(JSON.parse(saved));
    } catch (err) { console.log(err); }
  };

  const saveTasks = async (newTasks) => {
    try { await AsyncStorage.setItem("tasks", JSON.stringify(newTasks)); }
    catch (err) { console.log(err); }
  };

  const handleAddTask = () => {
    if (!title.trim()) { alert("Please enter a task title"); return; }

    if (editingTask) {
      const updatedTasks = tasks.map((t) =>
        t.id === editingTask.id
          ? { ...t, title, category, date: category === "Important Not Urgent" ? date.toLocaleDateString() : null }
          : t
      );
      setTasks(updatedTasks);
      saveTasks(updatedTasks);
      setEditingTask(null);
    } else {
      const newTask = {
        id: Date.now().toString(),
        title,
        category,
        date: category === "Important Not Urgent" ? date.toLocaleDateString() : null,
      };
      const updatedTasks = [...tasks, newTask];
      setTasks(updatedTasks);
      saveTasks(updatedTasks);
    }

    setTitle(""); if (category === "Important Not Urgent") setDate(new Date());
  };

  const handleDeleteTask = (id) => {
    Alert.alert("Delete Task", "Are you sure?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          const updatedTasks = tasks.filter((t) => t.id !== id);
          setTasks(updatedTasks);
          saveTasks(updatedTasks);
        },
      },
    ]);
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setTitle(task.title);
    setCategory(task.category);
    if (task.date) setDate(new Date(task.date));
  };

  const filteredTasks = (cat) => tasks.filter((t) => t.category === cat);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <StatusBar barStyle="light-content" />
      <LinearGradient colors={["#6D5DFB", "#5BC0EB"]} style={styles.container}>
        {/* Top Navigation */}
        <View style={styles.topNav}>
          <TouchableOpacity onPress={() => router.push("/home")}>
            <Ionicons name="arrow-back" size={28} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.navTitle}>Set Your Goals</Text>
          <View style={{ width: 28 }} />
        </View>

        <ScrollView contentContainerStyle={{ paddingBottom: 150 }}>
          <Text style={styles.heading}>Select the Work Category</Text>

          {/* Category Buttons */}
          <View style={styles.categoryContainer}>
            {categories.map((cat) => (
              <TouchableOpacity
                key={cat.name}
                style={[styles.categoryBtn, category === cat.name && { backgroundColor: "#4B3CB2" }]}
                onPress={() => setCategory(cat.name)}
              >
                {cat.icon}
                <Text style={[styles.categoryText, category === cat.name && { color: "#fff" }]}>{cat.name}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Task Input */}
          <View style={styles.inputContainer}>
            <TextInput
              placeholder="Enter Task Title"
              value={title}
              onChangeText={setTitle}
              style={styles.input}
            />
            {category === "Important Not Urgent" && (
              <TouchableOpacity
                style={styles.datePickerBtn}
                onPress={() => setShowDatePicker(true)}
              >
                <Text style={styles.dateText}>Select Date: {date.toLocaleDateString()}</Text>
              </TouchableOpacity>
            )}
            <TouchableOpacity style={styles.addBtn} onPress={handleAddTask}>
              <Text style={styles.addBtnText}>{editingTask ? "Update Task" : "Add Task"}</Text>
            </TouchableOpacity>
          </View>

          {showDatePicker && (
            <DateTimePicker
              value={date}
              mode="date"
              display="default"
              onChange={(event, selectedDate) => {
                setShowDatePicker(false);
                if (selectedDate) setDate(selectedDate);
              }}
            />
          )}

          {/* Tasks Display */}
          {categories.map((cat) => {
            const catTasks = filteredTasks(cat.name);
            if (!catTasks.length) return null;
            return (
              <View key={cat.name} style={styles.taskSection}>
                <Text style={styles.sectionTitle}>{cat.name}</Text>
                {catTasks.map((task) => (
                  <Swipeable
                    key={task.id}
                    renderRightActions={() => (
                      <TouchableOpacity
                        style={styles.deleteBtn}
                        onPress={() => handleDeleteTask(task.id)}
                      >
                        <Text style={styles.deleteText}>Delete</Text>
                      </TouchableOpacity>
                    )}
                  >
                    <LinearGradient
                      colors={["#6D5DFB", "#5BC0EB"]}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 1 }}
                      style={styles.taskCard}
                    >
                      <Text style={styles.taskTitle}>{task.title}</Text>
                      {task.date && <Text style={styles.taskDate}>{task.date}</Text>}
                      <TouchableOpacity
                        style={styles.editBtn}
                        onPress={() => handleEditTask(task)}
                      >
                        <Ionicons name="create-outline" size={18} color="#fff" />
                      </TouchableOpacity>
                    </LinearGradient>
                  </Swipeable>
                ))}
              </View>
            );
          })}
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
      </LinearGradient>
    </GestureHandlerRootView>
  );
}
const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: "#f4f6fb", // softer background
  },

  // Top navigation
  topNav: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 50,
    paddingBottom: 15,
    paddingHorizontal: 15,
    backgroundColor: "#6C63FF", // gradient-like purple feel
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 5,
  },
  navTitle: { 
    color: "#fff", 
    fontSize: 20, 
    fontWeight: "bold", 
    letterSpacing: 0.5,
  },

  heading: { 
    textAlign: "center", 
    fontSize: 18, 
    fontWeight: "bold", 
    marginTop: 20, 
    color: "#f7ff63ff", 
  },

  // Category buttons
  categoryContainer: { 
    flexDirection: "row", 
    flexWrap: "wrap", 
    justifyContent: "space-around", 
    marginVertical: 15 
  },
  categoryBtn: { 
    flexDirection: "row", 
    alignItems: "center", 
    paddingHorizontal: 15, 
    paddingVertical: 10, 
    borderRadius: 30, 
    backgroundColor: "#b8a2a2ff", 
    marginVertical: 5,
    shadowColor: "#3e3eebff",
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 3,
  },
  categoryText: { 
    color: "#0c0f0bff", 
    fontWeight: "700", 
    fontSize: 13, 
    marginLeft: 6 
  },

  // Task input section
  inputContainer: { paddingHorizontal: 20, marginBottom: 20 },
  input: { 
    backgroundColor: "#fff", 
    borderRadius: 20, 
    paddingHorizontal: 18, 
    paddingVertical: 14, 
    marginBottom: 12, 
    fontSize: 15, 
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  datePickerBtn: { 
    backgroundColor: "#DDEBFF", 
    padding: 12, 
    borderRadius: 15, 
    marginBottom: 12,
  },
  dateText: { 
    color: "#4B3CB2", 
    fontWeight: "600",
  },
  addBtn: { 
    backgroundColor: "#4B3CB2", 
    paddingVertical: 16, 
    borderRadius: 25, 
    alignItems: "center",
    shadowColor: "#4B3CB2",
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 5,
  },
  addBtnText: { 
    color: "#fff", 
    fontWeight: "bold", 
    fontSize: 16,
    letterSpacing: 0.5,
  },

  // Task sections
  taskSection: { marginBottom: 20, paddingHorizontal: 20 },
  sectionTitle: { 
    fontSize: 17, 
    fontWeight: "bold", 
    color: "#4B3CB2", 
    marginBottom: 10 
  },
  taskCard: { 
    padding: 15, 
    borderRadius: 20, 
    marginBottom: 10, 
    backgroundColor: "#7C83FD", // pastel blue-purple
    shadowColor: "#6C63FF",
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
    position: "relative",
  },
  taskTitle: { fontSize: 15, fontWeight: "bold", color: "#fff" },
  taskDate: { fontSize: 12, color: "#F0F0F0", marginTop: 5 },
  editBtn: { position: "absolute", right: 15, top: 15 },

  deleteBtn: { 
    backgroundColor: "#FF5C5C", 
    justifyContent: "center", 
    alignItems: "center", 
    width: 75, 
    borderRadius: 15, 
    marginBottom: 10,
    shadowColor: "#FF5C5C",
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 3,
  },
  deleteText: { color: "#fff", fontWeight: "bold", fontSize: 13 },

  // Bottom navigation
  bottomNav: { 
    flexDirection: "row", 
    justifyContent: "space-around", 
    backgroundColor: "#6C63FF", 
    paddingVertical: 14, 
    width: "100%", 
    borderTopLeftRadius: 25, 
    borderTopRightRadius: 25, 
    position: "absolute", 
    bottom: 0,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 8,
  },
  navBtn: { alignItems: "center" },
  navText: { color: "#fff", fontSize: 13, fontWeight: "600" },
});
