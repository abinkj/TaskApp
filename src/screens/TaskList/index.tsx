import React, { useEffect } from "react";
import { View, Text, FlatList, Button, TouchableOpacity } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../store";
import { loadTask, saveTask } from "../../services/storage";
import { setTasks, toggleCompleted, deleteTask } from "../../store/taskSlice";
import { logoutWithPersistence } from "../../store/authSlice";
import { styles } from "./styles";

const TaskListScreen = ({ navigation }: any) => {
  const dispatch = useDispatch();
  const tasks = useSelector((state: RootState) => state.tasks.list);

  useEffect(() => {
    (async () => {
      const stored = await loadTask();
      dispatch(setTasks(stored));
    })();
  }, []);

  useEffect(() => {
    saveTask(tasks);
  }, [tasks]);

  const handleLogout = () => {
    dispatch(logoutWithPersistence());
  };

  return (
    <View style={styles.container}>
      <Button
        title="Add Task"
        onPress={() => navigation.navigate("AddEditTask")}
      />
      {/* <Button
          title="Logout"
          onPress={handleLogout}
        /> */}
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() =>
              navigation.navigate("TaskDetails", { taskId: item.id })
            }
          >
            <View style={[styles.item, item.completed && styles.completed]}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.subtitle}>{item.priority}</Text>
              <Button
                title={item.completed ? "Undo" : "Complete"}
                onPress={() => dispatch(toggleCompleted(item.id))}
              />
              <View style={styles.margin} />
              <Button
                title="Delete"
                onPress={() => dispatch(deleteTask(item.id))}
              />
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

export default TaskListScreen;
