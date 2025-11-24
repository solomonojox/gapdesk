import { useEffect, useState } from "react";

const useLocalStorage = (key, initialValue) => {
  const getInitialValue = () => {
      const storedValue = localStorage.getItem(key);
      try {
        return storedValue ? JSON.parse(storedValue) : initialValue;
      } catch (error) {
        console.error(`Error parsing stored value for key "${key}":`, error);
        return initialValue;
      }
    };

  const [value, setValue] = useState(getInitialValue);
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
};

export default useLocalStorage;
