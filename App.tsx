import React, { useEffect } from "react";
import { Provider, useSelector, useDispatch } from "react-redux";
import { store, RootState } from "./src/store";
import { NavigationContainer } from "@react-navigation/native";
import AuthStack from "./src/navigation/AuthStack";
import MainStack from "./src/navigation/MainStack";
import { restoreAuth } from "./src/store/authSlice";
import { View, ActivityIndicator } from "react-native";

const AppContent = () => {
  const { isLoggedIn, isLoading } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch();

  useEffect(() => {
    // Restore auth state from AsyncStorage when app starts
    dispatch(restoreAuth());
  }, [dispatch]);

  // Show loading screen while checking auth state
  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      {isLoggedIn ? <MainStack /> : <AuthStack />}
    </NavigationContainer>
  );
};

export default function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}
