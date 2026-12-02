import { useEffect, useState } from "react";

function TerminalText({ text, speed = 80, delay = 0 }) {
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    setDisplayedText("");

    const startTimer = setTimeout(() => {
      let index = 0;

      const interval = setInterval(() => {
        setDisplayedText(text.slice(0, index + 1));

        index++;

        if (index >= text.length) {
          clearInterval(interval);
        }
      }, speed);

      return () => clearInterval(interval);
    }, delay);

    return () => clearTimeout(startTimer);
  }, [text, speed, delay]);

  return <p>{displayedText}</p>;
}

export default TerminalText;
