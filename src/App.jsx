import "./App.css";
import { use, useState } from "react";

import { scenes } from "./data/scenes";

import Scene from "./components/Scene";
import ChoiceButton from "./components/ChoiceButton";
import EndingScreen from "./components/EndingScreen";
import InventoryPanel from "./components/InventoryPanel";
import StartScreen from "./components/StartScreen";

function App() {
  const [currentScene, setCurrentScene] = useState("start");
  const [choicesMade, setChoicesMade] = useState([]);
  const [inventory, setInventory] = useState([]);
  const [flags, setFlags] = useState([]);
  const [gameStarted, setGameStarted] = useState(false);
  const scene = scenes[currentScene];

  if (!gameStarted) {
    return <StartScreen onStart={() => setGameStarted(true)} />;
  }

  return (
    <main>
      <h1>The Last Signal</h1>

      <InventoryPanel inventory={inventory} flags={flags} />

      <p>Decisions Made: {choicesMade.length}</p>

      <Scene scene={scene} />

      {scene.choices
        .filter((choice) => {
          const hasItem =
            !choice.requires || inventory.includes(choice.requires);

          const hasFlag =
            !choice.requiresFlag || flags.includes(choice.requiresFlag);

          return hasItem && hasFlag;
        })
        .map((choice) => (
          <ChoiceButton
            key={choice.text}
            choice={choice}
            onChoose={() => {
              const nextScene = scenes[choice.nextScene];

              if (nextScene.item && !inventory.includes(nextScene.item)) {
                setInventory([...inventory, nextScene.item]);
              }

              if (nextScene.flag && !flags.includes(nextScene.flag)) {
                setFlags([...flags, nextScene.flag]);
              }

              setChoicesMade([...choicesMade, choice.text]);

              setCurrentScene(choice.nextScene);
            }}
          />
        ))}

      {scene.choices.length === 0 && (
        <EndingScreen
          scene={scene}
          onRestart={() => {
            setCurrentScene("start");
            setChoicesMade([]);
            setInventory([]);
            setFlags([]);
            setGameStarted(false);
          }}
        />
      )}
      <footer>&copy;2026 Johan Lorentz</footer>
    </main>
  );
}

export default App;
