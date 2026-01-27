// This is a standar component for the rest of components

import { useState, useEffect } from "react";
import { useMediaQuery } from "react-responsive";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import useSpeak from "@hooks/useSpeak";

const Card = ({ title, icon, children }) => {
  /* Libreria React Responsive:
  https://medium.com/@dwinTech/responsive-design-with-usemediaquery-in-react-8bccf35f306f */
  // Creates an event listener that changes when you resize the window
  const isMobile = useMediaQuery({ query: "(max-width: 768px)" });
  const [isOpen, setIsOpen] = useState(true);

  // Checks if is movile and close all the cards, even when the width changes
  useEffect(() => {
    setIsOpen(!isMobile);
  }, [isMobile]);

  const toggleCard = () => {
    if (isMobile) {
      setIsOpen((prev) => !prev);
    }
  };

  return (
    <section className="bg-(--color-secondary) rounded-(--radius-card) p-(--spacing-card) shadow-md" ref={useSpeak()} ariaLabel={`Card ${title}`}>
      <div
        id="title"
        className="flex items-center justify-between mb-4 "
        onClick={toggleCard}
      >
        <h3 className="text-(--color-text) text-(length:--font-size-h3) font-family-heading font-bold">
          {title}
        </h3>
        <div className="text-(--color-text) text-xl">
          {!isOpen ? <KeyboardArrowUpIcon /> : icon}
        </div>
      </div>
      <div
        id="info"
        className={`flex flex-col items-center justify-center gap-4 overflow-hidden transition-all duration-600 ${
          // If not open NOT show
          isOpen ? "max-h-[2000px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        {children}
      </div>
    </section>
  );
};

export default Card;
