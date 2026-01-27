import { useState} from "react";
import AccessibilityNewIcon from "@mui/icons-material/AccessibilityNew";
import VolumeUpIcon from "@mui/icons-material/VolumeUp";
import TextIncreaseIcon from "@mui/icons-material/TextIncrease";
import Button from "../Buttons/Button.jsx";
import { useAccessibility } from "../../hooks/useAccessibility.js";
import useSpeak from "../../hooks/useSpeak.js";

const Accessibility = () => {
  const { state, dispatch } = useAccessibility();
  const [isOpen, setIsOpen] = useState(false);

  // Use the accesibility for the buttons
  const mainButtonRef = useSpeak();
  const soundButtonRef = useSpeak();
  const textButtonRef = useSpeak();

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const toggleSound = () => {
    dispatch({ type: "TOGGLE_SOUND" });
  };

  const toggleTextSize = () => {
    dispatch({ type: "TOGGLE_TEXT_SIZE" });
  };

  return (
    <div className="fixed bottom-6 left-6 z-50">
      {/* Button Accesibility */}
      <Button
        ref={mainButtonRef}
        onClick={toggleDropdown}
        className="p-3 bg-white rounded-full shadow-lg hover:bg-(--color-accent) hover:text-white transition-all duration-200 cursor-pointer"
        aria-label="Opciones de accesibilidad"
      >
        <AccessibilityNewIcon fontSize="medium" />
      </Button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute bottom-16 left-0 bg-white rounded-(--radius-card) shadow-xl p-4 flex flex-col gap-3 min-w-[200px]">
          <p className="text-sm font-semibold text-black mb-2">Accesibilidad</p>

          {/* Sound Button */}
          <Button
            ref={soundButtonRef}
            onClick={toggleSound}
            className={`flex items-center gap-3 px-4 py-2 rounded-(--radius-button) transition-colors duration-200 cursor-pointer ${
              state.soundActive
                ? "bg-(--color-accent) text-white"
                : "bg-white text-black border border-gray-300"
            }`}
            aria-label={state.soundActive ? "Desactivar sonido" : "Activar sonido"}
          >
            <VolumeUpIcon fontSize="small" /> 
            <span className="text-sm">
              {state.soundActive ? "Sonido activo" : "Sonido desactivado"}
            </span>
          </Button>

          {/* Text Size Button */}
          <Button
            ref={textButtonRef}
            onClick={toggleTextSize}
            className={`flex items-center gap-3 px-4 py-2 rounded-(--radius-button) transition-colors duration-200 cursor-pointer ${
              state.largeText
                ? "bg-(--color-accent) text-white"
                : "bg-white text-black border border-gray-300"
            }`}
            aria-label={state.largeText ? "Desactivar texto grande" : "Activar texto grande"}
          >
            <TextIncreaseIcon fontSize="small" />
            <span className="text-sm">
              {state.largeText ? "Texto grande activo" : "Activar texto grande"}
            </span>
          </Button>
        </div>
      )}
    </div>
  );
};

export default Accessibility;
