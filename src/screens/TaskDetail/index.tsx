import React from "react";
import { View, Text, Button } from "react-native";
import { useSelector } from "react-redux";
import { RootState } from "../../store";
import { styles } from "./styles";

const TaskDetailsScreen = ({ route, navigation }: any) => {
  const { taskId } = route.params;
  const task = useSelector((state: RootState) =>
    state.tasks.list.find((t) => t.id === taskId)
  );

  if (!task) return <Text>Task not found</Text>;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{task.title}</Text>
      <Text style={styles.text}>{task.description}</Text>
      <Text style={styles.text}>Priority: {task.priority}</Text>
      <Text style={styles.text}>Status: {task.completed ? "Completed" : "Pending"}</Text>
      <Button
        title="Edit Task"
        onPress={() => navigation.navigate("AddEditTask", { task })}
      />
    </View>
  );
};

export default TaskDetailsScreen;
