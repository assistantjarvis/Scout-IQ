import AsyncStorage from "@react-native-async-storage/async-storage";

export const SHORTLIST_STORAGE_KEY = "shortlist";

export const saveJson = async <T>(key: string, value: T) => {
  await AsyncStorage.setItem(key, JSON.stringify(value));
};

export const loadJson = async <T>(key: string): Promise<T | null> => {
  try {
    const stored = await AsyncStorage.getItem(key);
    if (!stored) {
      return null;
    }

    return JSON.parse(stored) as T;
  } catch {
    return null;
  }
};
