import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import TaskListScreen from "../screens/TaskList";
import AddEditTaskScreen from "../screens/AddEditTasks";
import TaskDetailsScreen from "../screens/TaskDetail";

const Stack = createNativeStackNavigator();

const MainStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: true }}>
      <Stack.Screen name="TaskList" component={TaskListScreen} />
      <Stack.Screen name="AddEditTask" component={AddEditTaskScreen} />
      <Stack.Screen name="TaskDetails" component={TaskDetailsScreen} />
    </Stack.Navigator>
  );
};

export default MainStack;


