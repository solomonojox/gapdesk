import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css"; // ✅ required for styles

export function ToastProvider({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
}
