import { useReducer, useEffect } from "react";
import { AccessibilityContext } from "./AccessibilityContextDefinition";

const initialState = {
  soundActive: false,
  largeText: false,
};

const reducer = (state, action) => {
  switch (action.type) {
    case "TOGGLE_SOUND":
      return { ...state, soundActive: !state.soundActive };
    case "TOGGLE_TEXT_SIZE":
      return { ...state, largeText: !state.largeText };
    default:
      return state;
  }
};

export const AccessibilityProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  // Text Scale x1.4
  useEffect(() => {
    if (state.largeText) {
      document.documentElement.style.setProperty("--text-scale", "1.40");
    } else {
      document.documentElement.style.setProperty("--text-scale", "1");
    }
  }, [state.largeText]);

  return (
    <AccessibilityContext.Provider value={{ state, dispatch }}>
      {children}
    </AccessibilityContext.Provider>
  );
};
