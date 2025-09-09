import React, { useState } from "react";
import { View, TextInput, Button } from "react-native";
import { useDispatch } from "react-redux";
import { addTask, updateTask, Task } from "../../store/taskSlice";
import uuid from "react-native-uuid";
import { styles } from "./styles";

const AddEditTaskScreen = ({ route, navigation }: any) => {
  const task: Task | undefined = route.params?.task;
  const dispatch = useDispatch();

  const [title, setTitle] = useState(task?.title || "");
  const [description, setDescription] = useState(task?.description || "");
  const [priority, setPriority] = useState(task?.priority || "Low");

  const handleSave = () => {
    if (task) {
      dispatch(updateTask({ ...task, title, description, priority }));
    } else {
      dispatch(
        addTask({
          id: String(uuid.v4()),
          title,
          description,
          priority,
          completed: false,
        })
      );
    }
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Title"
        value={title}
        onChangeText={setTitle}
        style={styles.input}
      />
      <TextInput
        placeholder="Description"
        value={description}
        onChangeText={setDescription}
        style={styles.input}
      />
      <TextInput
        placeholder="Priority (Low/Medium/High)"
        value={priority}
        onChangeText={setPriority}
        style={styles.input}
      />
      <Button title="Save" onPress={handleSave} />
    </View>
  );
};

export default AddEditTaskScreen;
