import { useContext } from "react";
import { AccessibilityContext } from "../contexts/AccessibilityContextDefinition";

export const useAccessibility = () => {
  // Returns the context of accesibility
  const context = useContext(AccessibilityContext);
  if (!context) {
    throw new Error(
      "useAccesbility context not found"
    );
  }
  return context;
};
