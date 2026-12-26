type Shelf = "localStorage" | "sessionStorage";

export function remember(key: string, value: string | null, shelf: Shelf = "localStorage") {
  try {
    if (value === null) window[shelf].removeItem(key);
    else window[shelf].setItem(key, value);
  } catch {
    return;
  }
}

export function recall(key: string, shelf: Shelf = "localStorage") {
  try {
    return window[shelf].getItem(key);
  } catch {
    return null;
  }
}

export function recallObject<T>(key: string): T | null {
  try {
    return JSON.parse(recall(key, "sessionStorage") ?? "null") as T | null;
  } catch {
    return null;
  }
}
