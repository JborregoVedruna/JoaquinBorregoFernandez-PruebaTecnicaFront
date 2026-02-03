import StorageAdapter from "../../adapters/storage/StorageAdapter";
import { useState, type Dispatch, type SetStateAction } from "react";

const storageAdapter = new StorageAdapter();

export function useLocalStorage<T>(key: string) {

    const [storedValue, setStoredValue]: [storedValue:(T | null), 
                                        setStoredValue: Dispatch<SetStateAction<T | null>>] = 
            useState(storageAdapter.getItem(key)
    )

    const setValue = (value: T) => {
        storageAdapter.setItem(key, value);
        setStoredValue(value);
  };

    const removeValue = () => {
        storageAdapter.removeItem(key);
        setStoredValue(null);
    };

    return [storedValue, setValue, removeValue] as const;
}