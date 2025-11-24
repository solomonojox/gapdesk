import {useState,useEffect} from "react";
const useSessionStorage = (key, initialValue) => {
    const getInitialValue = () => {
        const storedValue = sessionStorage.getItem(key);
        try {
          return storedValue ? JSON.parse(storedValue) : initialValue;
        } catch (error) {
          console.error(`Error parsing stored value for key "${key}":`, error);
          return initialValue;
        }
      };

    const [value, setValue] = useState(getInitialValue);
    useEffect(() => {
      sessionStorage.setItem(key, JSON.stringify(value));
    }, [key, value]);

    return [value, setValue];
  };

  export default useSessionStorage;


