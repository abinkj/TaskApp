import AsyncStorage from '@react-native-async-storage/async-storage';
import { Task } from '../../store/taskSlice';

const TASK_KEY='@tasks_v1';
const AUTH_KEY='@auth_v1';

export const saveTask= async(tasks: Task[])=>{
    await AsyncStorage.setItem(TASK_KEY, JSON.stringify(tasks));

};

export const loadTask= async(): Promise<Task[]>=>{
    const raw = await AsyncStorage.getItem(TASK_KEY);
    return raw? JSON.parse(raw) : [];
};

// Auth persistence functions
export const saveAuth = async (token: string, email: string) => {
    const authData = { token, email };
    await AsyncStorage.setItem(AUTH_KEY, JSON.stringify(authData));
};

export const loadAuth = async (): Promise<{ token: string; email: string } | null> => {
    const raw = await AsyncStorage.getItem(AUTH_KEY);
    return raw ? JSON.parse(raw) : null;
};

export const clearAuth = async () => {
    await AsyncStorage.removeItem(AUTH_KEY);
};