import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AccessibilityProvider } from "./contexts/AccessibilityContext.jsx";
import { ThemeProvider } from "./contexts/ThemeContext.jsx";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Accessibility from "./components/Accessibility/Accessibility.jsx";
import { AlertProvider } from "./contexts/AlertContext.jsx";
import PrivateRoute from "./components/PrivateRoute.jsx";

function App() {
  return (
    <BrowserRouter>
      <AccessibilityProvider>
        <ThemeProvider>
          <AlertProvider>
            <Accessibility />
            <Routes>
              {/* Home */}
              <Route
                path="/"
                element={
                  <PrivateRoute>
                    <Home />
                  </PrivateRoute>
                }
              />
              {/* Login */}
              <Route path="/login" element={<Login />} />
            </Routes>
          </AlertProvider>
        </ThemeProvider>
      </AccessibilityProvider>
    </BrowserRouter>
  );
}

export default App;
