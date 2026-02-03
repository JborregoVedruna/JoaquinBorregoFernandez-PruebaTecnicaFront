import type { StoragePort } from "../../../domain/ports/StoragePort";

export default class StorageAdapter implements StoragePort {
    getItem<T>(key: string): T | null {
        try {
            const item: string | null = localStorage.getItem(key);
            try {
                return item ? JSON.parse(item) : null;
            } catch {
                return item as unknown as T;
            }
        } catch (error) {
            console.error('Error reading from localStorage', error);
            return null;
        }
    }

    setItem<T>(key: string, value: T): void {
        if (typeof value === 'string') {
            localStorage.setItem(key, value);
        } else {
            localStorage.setItem(key, JSON.stringify(value));
        }
    }
    
    removeItem(key: string): void {
        localStorage.removeItem(key);
    }
}
    
