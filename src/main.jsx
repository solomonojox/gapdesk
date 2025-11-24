import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ContextProvider from './context/AppContext.jsx'
import Overlay from './components/Overlay.jsx'
import { Provider } from 'react-redux'
import { store } from "./Store/store.ts"
import { ToastProvider } from './context/Toast.tsx'
import { AuthProvider } from './context/AuthProvider.tsx'

createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <AuthProvider>
      <ContextProvider>
        <ToastProvider />
        <Overlay />
        <App />
      </ContextProvider>
    </AuthProvider>
  </Provider>
);
